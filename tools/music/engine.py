"""استوری‌ساز — the music engine: notes are written in Python, played by FluidSynth
with the FluidR3 GM sound font (MIT), one stem at a time, then mixed and mastered here.

A track is written as bars of a theme; it is fitted to a length (6, 8, 12 or 15 s) by
choosing the number of bars and nudging the tempo, and always ends on a cadence bar."""
import os, subprocess, tempfile
import numpy as np, mido, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt

SF2 = os.environ.get("SF2", "/usr/share/sounds/sf2/FluidR3_GM.sf2")
SR = 44100
TPB = 960
KORON, SORI = -50, 50     # Persian quarter tones, in cents

class Inst:
    def __init__(s, stem, prog, bank=0, vol=100, pan=64, rev=40, cho=0, micro=False, drum=False):
        s.stem, s.prog, s.bank, s.vol, s.pan, s.rev, s.cho, s.micro, s.drum = stem, prog, bank, vol, pan, rev, cho, micro, drum

class Track:
    def __init__(s, bpm, beats_per_bar, dur):
        s.bpm, s.bpb, s.dur = bpm, beats_per_bar, dur
        s.inst, s.notes, s.extra = {}, [], []   # extra: (stem, function(np array length) -> stereo)
        s.kicks = []                              # beats where the kick lands, for sidechain ducking
        s.gains, s.levels, s.duck, s.eq = {}, {}, {}, {}
    def add(s, key, *a, **k): s.inst[key] = Inst(*a, **k)
    def n(s, key, beat, dur, pitch, vel=90, cents=0):
        if beat < 0 or vel <= 0: return
        s.notes.append((key, beat, max(.05, dur), int(pitch), int(min(127, vel)), cents))
    def sec(s, beat): return beat * 60.0 / s.bpm

    # ---------- rendering ----------
    def _midi(s, stem):
        mf = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mf.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=int(60e6 / s.bpm), time=0))
        chans, nxt, ev = {}, 0, []
        for key, ins in s.inst.items():
            if ins.stem != stem: continue
            if ins.drum: chans[key] = {0: 9}
            else:
                cs = {}
                for c in ([0, KORON, SORI] if ins.micro else [0]):
                    if nxt == 9: nxt += 1
                    cs[c] = nxt; nxt += 1
                chans[key] = cs
            for cents, ch in chans[key].items():
                if ins.drum: ev.append((0, -1, mido.Message('program_change', channel=9, program=ins.prog)))
                else:
                    ev += [(0, -3, mido.Message('control_change', channel=ch, control=0, value=ins.bank)),
                           (0, -2, mido.Message('program_change', channel=ch, program=ins.prog))]
                    if cents: ev.append((0, -1, mido.Message('pitchwheel', channel=ch, pitch=int(8192 * cents / 200))))
                ev += [(0, -1, mido.Message('control_change', channel=ch, control=7, value=ins.vol)),
                       (0, -1, mido.Message('control_change', channel=ch, control=10, value=ins.pan)),
                       (0, -1, mido.Message('control_change', channel=ch, control=91, value=ins.rev)),
                       (0, -1, mido.Message('control_change', channel=ch, control=93, value=ins.cho))]
        if not chans: return None
        for key, beat, dur, p, vel, cents in s.notes:
            if key not in chans: continue
            ch = chans[key].get(cents, chans[key][0])
            t0, t1 = int(beat * TPB), int((beat + dur) * TPB)
            ev.append((t0, 1, mido.Message('note_on', channel=ch, note=p, velocity=vel)))
            ev.append((t1, 0, mido.Message('note_off', channel=ch, note=p, velocity=0)))
        end = int((s.dur * s.bpm / 60 + 4) * TPB)   # room for the last ring
        ev.append((end, 2, mido.Message('control_change', channel=0, control=121, value=0)))
        ev.sort(key=lambda e: (e[0], e[1])); t = 0
        for tk, _, m in ev: tr.append(m.copy(time=tk - t)); t = tk
        return mf

    def render_stem(s, stem, gain=.6):
        mf = s._midi(stem)
        if mf is None: return None
        with tempfile.TemporaryDirectory() as d:
            mid, wav = os.path.join(d, 's.mid'), os.path.join(d, 's.wav')
            mf.save(mid)
            subprocess.run(['fluidsynth', '-ni', '-q', '-a', 'file', '-g', str(gain), '-r', str(SR),
                            '-o', 'synth.reverb.room-size=0.62', '-o', 'synth.reverb.damp=0.35', '-o', 'synth.reverb.width=0.9',
                            '-o', 'synth.reverb.level=0.75', '-o', 'synth.chorus.level=1.2', '-o', 'synth.polyphony=512', '-o', 'audio.file.format=float',
                            '-F', wav, SF2, mid], check=True, capture_output=True)
            x, _ = sf.read(wav, dtype='float32')
        return x

    def render(s):
        L = int(round(s.dur * SR)); mix = np.zeros((L, 2), np.float32)
        stems = sorted({i.stem for i in s.inst.values()})
        meter = pyln.Meter(SR)
        def level(st, y):
            # every stem is brought to its own loudness (dB, relative to the lead at 0), whatever its samples' level
            if st not in s.levels: return y * s.gains.get(st, 1.0)
            lv = meter.integrated_loudness(y.astype(np.float64))
            if not np.isfinite(lv): lv = 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
            return y * (10 ** ((-20 + s.levels[st] - lv) / 20))
        for st in stems:
            x = s.render_stem(st)
            if x is None: continue
            y = np.zeros((L, 2), np.float32); m = min(L, len(x)); y[:m] = x[:m]
            if st in s.eq: y = s.eq[st](y)
            if st in s.duck: y *= s._duck_env(L, *s.duck[st])[:, None]
            mix += level(st, y)
        for st, fn in s.extra:
            y = fn(L).astype(np.float32)
            if st in s.duck: y *= s._duck_env(L, *s.duck[st])[:, None]
            mix += level(st, y)
        return master(mix, s.dur)

    def _duck_env(s, L, depth=.55, rel=.18):
        env = np.ones(L, np.float32); t = np.arange(int(rel * SR) * 2) / SR
        shape = 1 - depth * np.exp(-t / (rel / 3))
        for b in s.kicks:
            i = int(s.sec(b) * SR)
            if i >= L: continue
            j = min(L, i + len(shape)); env[i:j] = np.minimum(env[i:j], shape[:j - i])
        return env

# ---------- small tools ----------
def bp(x, lo=None, hi=None, order=2):
    if lo: x = sosfilt(butter(order, lo, 'hp', fs=SR, output='sos'), x, axis=0)
    if hi: x = sosfilt(butter(order, hi, 'lp', fs=SR, output='sos'), x, axis=0)
    return x.astype(np.float32)

def limiter(x, ceil=.89, look=.004, rel=.08):
    a = np.abs(x).max(axis=1); n = int(look * SR)
    need = np.minimum(1, ceil / np.maximum(a, 1e-9))
    # the gain falls ahead of a peak and comes back slowly
    from scipy.ndimage import minimum_filter1d
    g = minimum_filter1d(need, size=2 * n + 1)
    k = np.exp(-1 / (rel * SR)); out = np.empty_like(g); cur = 1.0
    for i in range(len(g)):
        cur = g[i] if g[i] < cur else g[i] + (cur - g[i]) * k
        out[i] = cur
    return x * out[:, None]

def master(x, dur, lufs=-15.0):
    x = bp(x, lo=32)                                   # no rumble
    L = len(x); f = int(min(.7, dur * .08) * SR)       # the end rings, then closes
    x[L - f:] *= np.linspace(1, 0, f)[:, None] ** 1.6
    fi = int(.006 * SR); x[:fi] *= np.linspace(0, 1, fi)[:, None]
    meter = pyln.Meter(SR); lv = meter.integrated_loudness(x.astype(np.float64))
    x = x * (10 ** ((lufs - lv) / 20))
    return np.clip(limiter(x), -1, 1).astype(np.float32)

def noise(L, seed=1): return np.random.default_rng(seed).standard_normal((L, 2)).astype(np.float32)

def fit(dur, bpm, bpb, lo=.85, hi=1.18):
    """how many bars, and the tempo that makes them fill exactly `dur` seconds"""
    best = None
    for n in range(2, 40):
        b = 60 * bpb * n / dur
        if lo * bpm <= b <= hi * bpm:
            d = abs(np.log(b / bpm))
            if best is None or d < best[0]: best = (d, n, b)
    if best is None:
        n = max(2, round(dur * bpm / 60 / bpb)); return n, 60 * bpb * n / dur
    return best[1], best[2]

def plan(n, theme=8, pre=6, loop=6):
    """bar order: the theme from the top, the pre-cadence bar, then the cadence (index -1)"""
    body = [i % loop for i in range(max(0, n - 2))]
    return body + ([pre] if n >= 2 else []) + [-1]

NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def P(s):
    """'D5', 'Bb4', 'F#3', 'Ek4' (k = koron, quarter flat), 'Fs4' (s = sori) -> (midi, cents)"""
    name, octv = s[:-1], int(s[-1]); m = NOTE[name[0]] + 12 * (octv + 1); c = 0
    for ch in name[1:]:
        if ch == 'b': m -= 1
        elif ch == '#': m += 1
        elif ch == 'k': c = KORON
        elif ch == 's': c = SORI
    if c == KORON: m, c = m, KORON         # E koron = E bent down a quarter tone
    return m, c

def save_mp3(x, path, kbps=128):
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'm.wav'); sf.write(w, x, SR, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', '-ar', str(SR), path], check=True)
