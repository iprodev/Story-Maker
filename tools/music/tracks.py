"""استوری‌ساز — the tracks. Each build(dur) writes one piece for a video `dur` seconds long.
All melodies and arrangements here are original. Persian modes use real quarter tones (k = koron)."""
from engine import *

V = {'X': 0, 'x': 1, 'o': 2}
def hits(t, key, b0, beats, pat, note, vel=(104, 80, 52), swing=0.0):
    """a drum line: pat is one character per step over `beats` beats; X accent, x normal, o ghost"""
    step = beats / len(pat)
    for i, ch in enumerate(pat):
        if ch in V:
            b = b0 + i * step
            if swing and i % 2: b += step * swing
            t.n(key, b, step * .9, note, vel[V[ch]])

def riz(t, key, beat, dur, pitch, vel, cents=0, rate=12):
    """santur tremolo: quick alternate strokes on one note, the way santur players hold a long note"""
    step = t.bpm / 60 / rate; k = 0; b = beat
    while b < beat + dur - step * .5:
        t.n(key, b, step * 1.6, pitch, vel - (12 if k % 2 else 0) - min(16, k), cents); b += step; k += 1

def mel(t, key, b0, unit, notes, vel=92, tremolo=None, octave=0, legato=.95, accent=True):
    """notes: [('D5', units) or ('-', units)] played from beat b0; unit = beats per unit"""
    b = b0
    for j, (name, u) in enumerate(notes):
        d = u * unit
        if name != '-':
            p, c = P(name); p += 12 * octave
            v = vel + (6 if accent and j == 0 else 0)
            if tremolo and d >= tremolo: riz(t, key, b, d, p, v, c)
            else: t.n(key, b, d * legato, p, v, c)
        b += d

def last_note(theme_bar):
    names = [nm for nm, _ in theme_bar if nm != '-']
    return P(names[-1])[0] if names else 60

def chord(t, key, b, d, notes, vel, strum=0.0):
    for i, p in enumerate(notes): t.n(key, b + i * strum, d, p, vel - i * 2)

def M(*names): return [P(n)[0] for n in names]

# ====================== آرام: ر بزرگ، پیانو و گیتار کلاسیک و پد گرم ======================
def calm(dur):
    n, bpm = fit(dur, 78, 4); t = Track(bpm, 4, dur)
    t.add('piano', 'keys', 0, vol=100, pan=58, rev=60)
    t.add('gtr', 'gtr', 24, vol=96, pan=82, rev=45)
    t.add('pad', 'pad', 89, vol=72, rev=80)
    t.add('bass', 'bass', 32, vol=92, rev=20)
    t.add('perc', 'perc', 0, drum=True, vol=70, rev=40)
    theme = [[('F#5', 2), ('E5', 1), ('D5', 1)], [('D5', 2), ('B4', 1), ('A4', 1)], [('B4', 1.5), ('A4', .5), ('B4', 1), ('D5', 1)],
             [('E5', 3), ('-', 1)], [('F#5', 2), ('A5', 1), ('F#5', 1)], [('E5', 2), ('C#5', 1), ('A4', 1)],
             [('B4', 1), ('C#5', 1), ('E5', 1), ('D5', .5), ('C#5', .5)]]
    CH = [M('D3', 'A3', 'E4', 'F#4'), M('B2', 'F#3', 'A3', 'D4'), M('G2', 'D3', 'A3', 'B3'), M('A2', 'E3', 'G3', 'D4'),
          M('D3', 'A3', 'E4', 'F#4'), M('F#2', 'C#3', 'E3', 'A3'), M('A2', 'E3', 'G3', 'C#4')]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            chord(t, 'piano', b0, 4, M('D3', 'A3', 'E4', 'F#4', 'A4', 'D5'), 72, .06); t.n('bass', b0, 4, P('D2')[0], 84)
            chord(t, 'pad', b0, 4, M('D3', 'A3', 'F#4'), 58); t.n('gtr', b0 + .02, 4, P('D3')[0], 70); continue
        c = CH[bi]
        mel(t, 'piano', b0, 1, theme[bi], 86)
        # guitar picks the chord in eighths; the piano answers low on 1 and 3
        for e in range(8):
            p = [c[0], c[2], c[3], c[2] + 12 if c[2] + 12 < 74 else c[1], c[3], c[2], c[1] + 12, c[2]][e]
            t.n('gtr', b0 + e * .5, .9, p, 74 if e % 4 == 0 else 60)
        chord(t, 'piano', b0, 1.8, c[1:], 54); chord(t, 'piano', b0 + 2, 1.8, c[1:], 48)
        t.n('bass', b0, 2.8, c[0] - 12 if c[0] >= 43 else c[0], 82); t.n('bass', b0 + 3, .9, c[0] - 12 + 7 if c[0] >= 43 else c[0] + 7, 66)
        if k > 0 or n <= 3: chord(t, 'pad', b0, 4, [c[0] + 12, c[2] + 12, c[3] + 12], 44)
        if k > 0:
            hits(t, 'perc', b0, 4, '..x...x.', 75, (60, 48, 34))   # claves, soft
            hits(t, 'perc', b0, 4, 'oxoxoxox', 70, (50, 36, 26))   # shaker
    t.levels = {'keys': 0, 'gtr': -4, 'pad': -13, 'bass': -9, 'perc': -16}
    return t

# ====================== لوکس: می‌بمل بزرگ، پیانوی بزرگ، زهی‌های آرام، چنگ ======================
def luxe(dur):
    n, bpm = fit(dur, 84, 4); t = Track(bpm, 4, dur)
    t.add('piano', 'keys', 0, vol=110, pan=60, rev=62)
    t.add('arp', 'keys2', 0, vol=86, pan=70, rev=62)
    t.add('strings', 'str', 49, vol=92, pan=64, rev=85)
    t.add('cello', 'low', 42, vol=92, pan=54, rev=60)
    t.add('harp', 'harp', 46, vol=90, pan=80, rev=70)
    theme = [[('G5', 1.5), ('F5', .5), ('G5', 1), ('Bb5', 1)], [('C6', 1.5), ('Bb5', .5), ('G5', 2)], [('Ab5', 1), ('C6', 1), ('Eb5', 1.5), ('F5', .5)],
             [('F5', 3), ('D5', 1)], [('G5', 1.5), ('Bb5', .5), ('Eb6', 1.5), ('D6', .5)], [('C6', 2), ('Ab5', 1), ('Eb5', 1)],
             [('F5', 1), ('D5', 1), ('Ab5', 1), ('F5', 1)]]
    CH = [M('Eb3', 'G3', 'Bb3', 'F4'), M('C3', 'Eb3', 'G3', 'Bb3'), M('Ab2', 'C3', 'Eb3', 'Bb3'), M('Bb2', 'D3', 'F3', 'Ab3'),
          M('G2', 'Eb3', 'G3', 'Bb3'), M('Ab2', 'C3', 'Eb3', 'Bb3'), M('Bb2', 'F3', 'Ab3', 'D4')]
    order = plan(n)
    # a harp glissando opens the piece
    for i, p in enumerate(M('Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5', 'D5', 'Eb5', 'F5', 'G5', 'Bb5', 'Eb6')): t.n('harp', i * .06, 1.6, p, 50 + i * 3)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            chord(t, 'piano', b0, 4, M('Eb2', 'Bb2', 'G3', 'Bb3', 'F4', 'G4', 'Bb4', 'Eb5'), 76, .05)
            chord(t, 'strings', b0, 4, M('Eb3', 'Bb3', 'G4', 'Eb5'), 62); t.n('cello', b0, 4, P('Eb2')[0], 74)
            for i, p in enumerate(M('Bb4', 'Eb5', 'G5', 'Bb5', 'Eb6')): t.n('harp', b0 + .5 + i * .12, 2, p, 46); continue
        c = CH[bi]
        mel(t, 'piano', b0, 1, theme[bi], 92)
        if k >= 1: mel(t, 'piano', b0, 1, theme[bi], 58, octave=-1)
        for e in range(8): t.n('arp', b0 + e * .5, .95, [c[0], c[1] + 12, c[2] + 12, c[3] + 12][(0, 1, 2, 3, 2, 1, 2, 3)[e]], 52 if e % 2 else 60)
        chord(t, 'strings', b0, 4, [c[1] + 12, c[2] + 12, c[3] + 12], 52 if k else 40)
        t.n('cello', b0, 3.9, c[0] - 12 if c[0] >= 40 else c[0], 70)
    t.levels = {'keys': 0, 'keys2': -9, 'str': -7, 'low': -10, 'harp': -10}
    return t

# ====================== شاد: دو بزرگ، یوکللی، گلوکن‌اشپیل، دست‌زدن ======================
def happy(dur):
    n, bpm = fit(dur, 116, 4); t = Track(bpm, 4, dur)
    t.add('uke', 'gtr', 24, bank=8, vol=104, pan=44, rev=30)
    t.add('glock', 'mel', 9, vol=96, pan=72, rev=50)
    t.add('whistle', 'mel2', 78, vol=74, pan=60, rev=55)
    t.add('bass', 'bass', 33, vol=100, rev=10)
    t.add('drums', 'drums', 0, drum=True, vol=112, rev=18)
    theme = [[('E5', .5), ('G5', .5), ('C6', 1), ('B5', .5), ('A5', .5), ('G5', 1)], [('D5', .5), ('G5', .5), ('B5', 1), ('A5', .5), ('G5', .5), ('D5', 1)],
             [('E5', .5), ('A5', .5), ('C6', 1), ('B5', .5), ('A5', .5), ('E5', 1)], [('F5', .5), ('A5', .5), ('C6', .5), ('A5', .5), ('G5', 2)],
             [('E5', .5), ('G5', .5), ('C6', 1), ('B5', .5), ('A5', .5), ('G5', 1)], [('D5', .5), ('G5', .5), ('B5', 1), ('D6', 1), ('B5', 1)],
             [('G5', .5), ('B5', .5), ('D6', .5), ('B5', .5), ('A5', 1), ('B5', 1)]]
    CH = [M('C4', 'E4', 'G4', 'C5'), M('B3', 'D4', 'G4', 'B4'), M('C4', 'E4', 'A4', 'C5'), M('C4', 'F4', 'A4', 'C5'),
          M('C4', 'E4', 'G4', 'C5'), M('B3', 'D4', 'G4', 'B4'), M('B3', 'D4', 'G4', 'B4')]
    ROOT = M('C2', 'G1', 'A1', 'F1', 'C2', 'G1', 'G1')
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            chord(t, 'uke', b0, 3, M('C4', 'E4', 'G4', 'C5'), 92, .02); mel(t, 'glock', b0, 1, [('C6', 2)], 96)
            t.n('bass', b0, 2, P('C2')[0], 100); t.n('drums', b0, 1, 36, 110); t.n('drums', b0, 2, 49, 90); t.n('drums', b0, .5, 39, 90); continue
        c = CH[bi]; r = ROOT[bi]
        mel(t, 'glock', b0, 1, theme[bi], 94)
        if k >= max(2, n // 2): mel(t, 'whistle', b0, 1, theme[bi], 70, octave=-1)
        # strum: down on the beats, up on the "and"s, a skip before beat 3
        for e, v in enumerate([90, 0, 70, 66, 0, 70, 84, 64]):
            if v: chord(t, 'uke', b0 + e * .5, .45, c if e % 2 == 0 else c[::-1], v, .012)
        for e, (p, v) in enumerate([(r, 96), (0, 0), (r + 12, 76), (r, 84), (r + 7, 80), (0, 0), (r + 12, 76), (r + 7, 70)]):
            if v: t.n('bass', b0 + e * .5, .42, p, v)
        if k > 0 or n <= 3:
            hits(t, 'drums', b0, 4, 'X...x.o.X...x...', 36); hits(t, 'drums', b0, 4, '....X.......X...', 39, (96, 80, 50))
            hits(t, 'drums', b0, 4, 'xoxoxoxoxoxoxoxo', 70, (70, 52, 36)); t.kicks += [b0, b0 + 2]
        else: hits(t, 'drums', b0, 4, '....X.......X...', 39, (86, 70, 50))
    t.levels = {'gtr': -4, 'mel': 0, 'mel2': -7, 'bass': -6, 'drums': -4}
    return t

# ====================== پرانرژی: می کوچک، گیتار الکتریک، بیس سینت، درام کوبنده ======================
def energy(dur):
    n, bpm = fit(dur, 124, 4); t = Track(bpm, 4, dur)
    t.add('gtr', 'gtr', 30, vol=86, pan=36, rev=22)
    t.add('gtr2', 'gtr', 28, vol=80, pan=92, rev=22)
    t.add('lead', 'lead', 81, vol=92, pan=64, rev=40, cho=40)
    t.add('bass', 'bass', 38, vol=104, rev=8)
    t.add('pad', 'pad', 89, vol=70, rev=70)
    t.add('drums', 'drums', 16, drum=True, vol=118, rev=16)
    theme = [[('B4', .5), ('B4', .5), ('D5', .5), ('E5', 1), ('D5', .5), ('B4', 1)], [('C5', .5), ('C5', .5), ('E5', .5), ('G5', 1), ('E5', .5), ('C5', 1)],
             [('B4', .5), ('D5', .5), ('G5', 1), ('A5', .5), ('G5', .5), ('D5', 1)], [('F#5', .5), ('E5', .5), ('D5', .5), ('A4', .5), ('D5', 2)],
             [('E5', .5), ('E5', .5), ('G5', .5), ('B5', 1), ('A5', .5), ('G5', 1)], [('E5', .5), ('G5', .5), ('C6', 1), ('D6', .5), ('C6', .5), ('G5', 1)],
             [('D5', .5), ('E5', .5), ('F#5', .5), ('G5', .5), ('A5', 1), ('B5', 1)]]
    ROOT = M('E2', 'C2', 'G2', 'D2', 'E2', 'C2', 'D2')
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            r = P('E2')[0]; chord(t, 'gtr', b0, 3.5, [r + 12, r + 19, r + 24], 104); t.n('bass', b0, 3, r, 110); mel(t, 'lead', b0, 1, [('E5', 3)], 100)
            t.n('drums', b0, 1, 36, 120); t.n('drums', b0, 3, 49, 110); t.n('drums', b0, .5, 38, 110); t.kicks.append(b0); continue
        r = ROOT[bi]; intro = k == 0 and n > 3
        if not intro: mel(t, 'lead', b0, 1, theme[bi], 96)
        for e in range(8):
            chord(t, 'gtr2' if intro else 'gtr', b0 + e * .5, .42, [r + 12, r + 19, r + 24], 92 if e % 2 == 0 else 78)
            t.n('bass', b0 + e * .5, .4, r if e % 2 == 0 else r + 12, 100 if e % 2 == 0 else 82)
        chord(t, 'pad', b0, 4, [r + 24, r + 28 if bi in (2,) else r + 27 if bi in (0, 4) else r + 28, r + 31], 46)
        if intro: hits(t, 'drums', b0, 4, 'X...X...X...X.x.', 36); hits(t, 'drums', b0, 4, '..x...x...x...x.', 42, (80, 64, 40))
        else:
            hits(t, 'drums', b0, 4, 'X..x..X.X..x..X.', 36, (112, 96, 60)); hits(t, 'drums', b0, 4, '....X.......X...', 38, (112, 90, 60))
            hits(t, 'drums', b0, 4, 'xoxoxoxoxoxoxoxo', 42, (84, 60, 44)); t.kicks += [b0 + i * .25 for i, ch in enumerate('X..x..X.X..x..X.') if ch != '.']
            if k == 1 or (k > 1 and bi == 0): t.n('drums', b0, 2, 49, 100)
    t.duck = {'pad': (.5, .2), 'bass': (.35, .12)}
    t.levels = {'gtr': -5, 'lead': 0, 'bass': -8, 'pad': -12, 'drums': -3}
    return t

# ====================== ایرانی: چهارگاه، شش‌هشتم، سنتور و کمانچه و تنبک ======================
def persian(dur):
    n, bpm = fit(dur, 96, 2); t = Track(bpm, 2, dur); U = 1 / 3
    t.add('santur', 'mel', 15, vol=118, pan=70, rev=40, micro=True)
    t.add('kaman', 'mel2', 40, vol=90, pan=44, rev=55, micro=True)
    t.add('drone', 'pad', 49, vol=70, rev=75)
    t.add('bass', 'bass', 32, vol=96, rev=12)
    t.add('perc', 'perc', 0, drum=True, vol=112, rev=24)
    theme = [[('G4', 2), ('Ak4', 1), ('B4', 2), ('C5', 1)], [('B4', 1), ('Ak4', 1), ('G4', 1), ('F4', 3)], [('E4', 1), ('F4', 1), ('G4', 1), ('Ak4', 2), ('G4', 1)],
             [('F4', 1), ('E4', 1), ('Dk4', 1), ('E4', 3)], [('C5', 2), ('B4', 1), ('C5', 2), ('Dk5', 1)], [('C5', 1), ('B4', 1), ('Ak4', 1), ('G4', 3)],
             [('Ak4', 1), ('G4', 1), ('F4', 1), ('E4', 1), ('F4', 1), ('Dk4', 1)]]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 2
        if bi == -1:
            riz(t, 'santur', b0, 1.9, P('C5')[0], 100); t.n('santur', b0, 2, P('C4')[0], 80); t.n('kaman', b0, 1.9, P('C4')[0], 84)
            chord(t, 'drone', b0, 2, M('C3', 'G3', 'C4'), 56); t.n('bass', b0, 1.5, P('C2')[0], 100)
            t.n('perc', b0, .5, 64, 112); t.n('perc', b0, .3, 54, 92); continue
        mel(t, 'santur', b0, U, theme[bi], 98, tremolo=1.9 * U)
        mel(t, 'santur', b0, U, theme[bi], 60, octave=-1, accent=False)
        if k >= max(1, n // 2) - 1: mel(t, 'kaman', b0, U, theme[bi], 78)
        chord(t, 'drone', b0, 2, M('C3', 'G3'), 46)
        t.n('bass', b0, .9, P('C2')[0], 94); t.n('bass', b0 + 1, .9, P('G2')[0], 80)
        if k > 0 or n <= 4:
            for e, (note, v) in enumerate([(64, 104), (62, 60), (62, 78), (64, 96), (62, 82), (63, 66)]):
                t.n('perc', b0 + e * U, U, note, v); t.n('perc', b0 + e * U, U, 54, 66 if e in (0, 3) else 40)
            t.kicks.append(b0)
    t.levels = {'mel': 0, 'mel2': -6, 'pad': -14, 'bass': -8, 'perc': -4}
    return t

# ====================== بندری: حجاز ر، سرنا (شهنای) و آکاردئون، دمّام و دست ======================
def bandari(dur):
    n, bpm = fit(dur, 112, 2); t = Track(bpm, 2, dur); U = 1 / 3
    t.add('sorna', 'mel', 111, vol=104, pan=60, rev=38)
    t.add('acc', 'mel2', 21, bank=8, vol=92, pan=40, rev=34)
    t.add('bass', 'bass', 38, vol=106, rev=8)
    t.add('drums', 'drums', 0, drum=True, vol=118, rev=20)
    theme = [[('A4', 1), ('Bb4', 1), ('A4', 1), ('G4', 1), ('F#4', 1), ('G4', 1)], [('A4', 3), ('-', 1), ('D5', 1), ('C5', 1)],
             [('Bb4', 1), ('A4', 1), ('G4', 1), ('F#4', 1), ('Eb4', 1), ('F#4', 1)], [('D4', 3), ('-', 1), ('F#4', 1), ('G4', 1)],
             [('A4', 1), ('D5', 1), ('C5', 1), ('Bb4', 1), ('A4', 1), ('G4', 1)], [('A4', 1), ('Bb4', 1), ('C5', 1), ('D5', 3)],
             [('C5', 1), ('Bb4', 1), ('A4', 1), ('G4', 1), ('F#4', 1), ('Eb4', 1)]]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 2
        if bi == -1:
            mel(t, 'sorna', b0, U, [('D5', 5)], 100); mel(t, 'acc', b0, U, [('D4', 5)], 90); t.n('bass', b0, 1, P('D2')[0], 112)
            t.n('drums', b0, .5, 36, 120); t.n('drums', b0, .5, 39, 110); t.n('drums', b0, 1.5, 49, 90); continue
        mel(t, 'sorna', b0, U, theme[bi], 96, legato=.9)
        if k >= 1 or n <= 3: mel(t, 'acc', b0, U, theme[bi], 74, octave=-1, legato=.85)
        for e, (p, v) in enumerate([('D2', 110), ('-', 0), ('A2', 84), ('D2', 100), ('-', 0), ('D3', 80)]):
            if v: t.n('bass', b0 + e * U, U * .9, P(p)[0], v)
        # the bandari beat: DUM . tak DUM tak tak, the hand-claps on the off-beats
        hits(t, 'drums', b0, 2, 'X..X..', 36, (116, 100, 60)); hits(t, 'drums', b0, 2, 'X..x..', 43, (90, 76, 50))
        if k > 0 or n <= 4:
            hits(t, 'drums', b0, 2, '..X.xx', 39, (104, 86, 60)); hits(t, 'drums', b0, 2, 'xoxxox', 54, (86, 62, 44))
        t.kicks += [b0, b0 + 1]
    t.duck = {'mel2': (.25, .12)}
    t.levels = {'mel': 0, 'mel2': -6, 'bass': -4, 'drums': -2}
    return t

# ====================== نوروز: ماهور، شش‌هشتم شاد، سنتور و کمانچه و تنبک و دف ======================
def nowruz(dur):
    n, bpm = fit(dur, 100, 2); t = Track(bpm, 2, dur); U = 1 / 3
    t.add('santur', 'mel', 15, vol=118, pan=70, rev=40)
    t.add('santurL', 'acc', 15, vol=94, pan=52, rev=36)
    t.add('kaman', 'mel2', 110, vol=84, pan=40, rev=52)
    t.add('ney', 'mel3', 75, vol=82, pan=78, rev=60)
    t.add('strings', 'pad', 49, vol=68, rev=72)
    t.add('bass', 'bass', 32, vol=100, rev=10)
    t.add('perc', 'perc', 0, drum=True, vol=112, rev=24)
    theme = [[('D5', 2), ('B4', 1), ('D5', 2), ('E5', 1)], [('D5', 1), ('C5', 1), ('B4', 1), ('A4', 3)],
             [('B4', 2), ('G4', 1), ('B4', 2), ('C5', 1)], [('B4', 1), ('A4', 1), ('G4', 1), ('F#4', 1), ('G4', 1), ('A4', 1)],
             [('D5', 2), ('B4', 1), ('D5', 2), ('G5', 1)], [('F#5', 1), ('E5', 1), ('D5', 1), ('E5', 2), ('C5', 1)],
             [('B4', 1), ('D5', 1), ('G5', 1), ('F#5', 1), ('E5', 1), ('F#5', 1)]]
    chords = [['G', 'G'], ['D', 'D'], ['G', 'G'], ['G', 'D'], ['G', 'G'], ['D', 'Am'], ['G', 'D']]
    CH = {'G': M('G3', 'B3', 'D4'), 'D': M('D3', 'F#3', 'A3'), 'C': M('C3', 'E3', 'G3'), 'Am': M('A2', 'C3', 'E3')}
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 2; full = k > 0 or n <= 3
        if bi == -1:
            g = 'G5' if (last_note(theme[order[k - 1]]) if k else 60) >= P('D5')[0] else 'G4'
            riz(t, 'santur', b0, 1.9, P(g)[0], 102); chord(t, 'santurL', b0, 2, M('G3', 'D4', 'G4'), 80, .04)
            t.n('kaman', b0, 1.9, P(g)[0] - 12, 80); chord(t, 'strings', b0, 2, M('G3', 'B3', 'D4'), 56)
            t.n('bass', b0, 1.5, P('G2')[0], 100); t.n('perc', b0, .5, 64, 112); t.n('perc', b0, .3, 54, 96); t.n('perc', b0, .8, 41, 80); continue
        mel(t, 'santur', b0, U, theme[bi], 98, tremolo=2.5 * U)
        if full and k >= max(1, n // 2) - 1: mel(t, 'kaman', b0, U, theme[bi], 74, octave=-1)
        if full and n >= 8 and k >= n - 4: mel(t, 'ney', b0, U, theme[bi], 70)
        for h, cn in enumerate(chords[bi]):
            c = CH[cn]; hb = b0 + h
            for e, p in enumerate([c[0], c[2], c[1] + 12]): t.n('santurL', hb + e * U, U * 1.5, p, 66 - e * 4)
            t.n('bass', hb, .9, c[0] - 12, 96 if h == 0 else 84)
            if full: chord(t, 'strings', hb, 1, c, 44)
        if full or n <= 4:
            for e, (note, v) in enumerate([(64, 104), (0, 0), (62, 74), (64, 94), (62, 82), (63, 62)]):
                if note: t.n('perc', b0 + e * U, U, note, v)
                t.n('perc', b0 + e * U, U, 54, 72 if e in (0, 3) else 42)
            t.n('perc', b0, .4, 41, 74); t.n('perc', b0 + 1, .4, 41, 60); t.kicks.append(b0)
        else: t.n('perc', b0, U, 54, 60); t.n('perc', b0 + 1, U, 54, 50)
    t.levels = {'mel': 0, 'acc': -6, 'mel2': -7, 'mel3': -9, 'pad': -13, 'bass': -8, 'perc': -4}
    return t

# ====================== یلدا: شور ر، نی و سنتور، دف آرام، بم‌های نگه‌داشته ======================
def yalda(dur):
    n, bpm = fit(dur, 76, 2); t = Track(bpm, 2, dur); U = 1 / 3
    t.add('ney', 'mel', 77, vol=108, pan=58, rev=72, micro=True)
    t.add('santur', 'acc', 15, vol=104, pan=74, rev=56, micro=True)
    t.add('strings', 'pad', 49, vol=76, rev=86)
    t.add('cello', 'low', 42, vol=86, pan=50, rev=60)
    t.add('perc', 'perc', 0, drum=True, vol=96, rev=40)
    theme = [[('A4', 3), ('G4', 1), ('F4', 1), ('Ek4', 1)], [('F4', 2), ('G4', 1), ('A4', 3)], [('Bb4', 2), ('A4', 1), ('G4', 1), ('A4', 1), ('Bb4', 1)],
             [('A4', 3), ('G4', 1), ('F4', 1), ('G4', 1)], [('A4', 1), ('C5', 1), ('Bb4', 1), ('A4', 1), ('G4', 1), ('F4', 1)],
             [('G4', 2), ('A4', 1), ('F4', 1), ('Ek4', 1), ('F4', 1)], [('G4', 1), ('F4', 1), ('Ek4', 1), ('F4', 1), ('Ek4', 1), ('D4', 1)]]
    ARP = [M('D4', 'A4', 'D5', 'A4', 'F5', 'A4'), M('D4', 'A4', 'D5', 'A4', 'F5', 'A4'), M('G3', 'D4', 'G4', 'Bb4', 'D5', 'Bb4'), M('D4', 'A4', 'D5', 'A4', 'F5', 'A4'),
           M('F3', 'C4', 'F4', 'A4', 'C5', 'A4'), M('G3', 'D4', 'G4', 'Bb4', 'D5', 'Bb4'), M('D4', 'A4', 'D5', 'A4', 'F5', 'A4')]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 2
        if bi == -1:
            mel(t, 'ney', b0, U, [('D5', 5)] if (last_note(theme[order[k - 1]]) if k else 0) > P('A4')[0] else [('D4', 5)], 96)
            riz(t, 'santur', b0, 1.8, P('D5')[0], 84); t.n('santur', b0, 2, P('D4')[0], 70); chord(t, 'strings', b0, 2, M('D3', 'A3', 'D4', 'F4'), 54)
            t.n('cello', b0, 2, P('D2')[0], 70); t.n('perc', b0, .6, 41, 78); t.n('perc', b0, .3, 54, 60); continue
        mel(t, 'ney', b0, U, theme[bi], 92, legato=.98)
        for e, p in enumerate(ARP[bi]): t.n('santur', b0 + e * U, U * 1.4, p, 64 if e % 3 == 0 else 52)
        if k >= max(1, n // 2): mel(t, 'santur', b0, U, theme[bi], 58, tremolo=2.5 * U, octave=1, accent=False)
        chord(t, 'strings', b0, 2, M('D3', 'D4'), 46 if k else 34); t.n('cello', b0, 2, P('D2')[0], 60)
        if k > 0 or n <= 4: t.n('perc', b0, .6, 41, 70); t.n('perc', b0 + 1, .3, 54, 46); t.n('perc', b0 + 1 + U * 2, .3, 54, 34)
    t.levels = {'mel': 0, 'acc': -5, 'pad': -11, 'low': -10, 'perc': -12}
    return t

# ====================== رمضان: اصفهان دو، نی، زهی و هم‌خوانی آرام، دف نرم ======================
def ramadan(dur):
    n, bpm = fit(dur, 66, 4); t = Track(bpm, 4, dur)
    t.add('ney', 'mel', 77, vol=108, pan=60, rev=88, micro=True)
    t.add('santur', 'acc', 15, vol=92, pan=74, rev=70, micro=True)
    t.add('strings', 'pad', 49, vol=80, rev=95)
    t.add('choir', 'pad2', 52, vol=66, rev=100)
    t.add('cello', 'low', 42, vol=84, pan=50, rev=70)
    t.add('perc', 'perc', 0, drum=True, vol=90, rev=55)
    theme = [[('G4', 2), ('Ak4', 1), ('G4', 1)], [('F4', 1.5), ('Eb4', .5), ('D4', 1), ('Eb4', 1)], [('F4', 1), ('G4', 1), ('Ak4', .5), ('B4', .5), ('C5', 1)],
             [('B4', .5), ('Ak4', .5), ('G4', 1), ('F4', 1), ('G4', 1)], [('C5', 2), ('B4', 1), ('Ak4', 1)], [('G4', 1.5), ('F4', .5), ('Eb4', 1), ('F4', 1)],
             [('G4', 1), ('F4', .5), ('Eb4', .5), ('D4', 2)]]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            mel(t, 'ney', b0, 1, [('C4', 3.6)], 92); chord(t, 'strings', b0, 4, M('C3', 'G3', 'C4', 'Eb4'), 56); chord(t, 'choir', b0, 4, M('C4', 'G4'), 46)
            t.n('cello', b0, 4, P('C2')[0], 66); t.n('santur', b0 + .5, 3, P('C5')[0], 60); t.n('perc', b0, .8, 41, 66); continue
        mel(t, 'ney', b0, 1, theme[bi], 90, legato=.99)
        for e, p in enumerate(M('C4', 'G4', 'C5', 'G4')): t.n('santur', b0 + e, 1.2, p, 54 if e == 0 else 44)
        chord(t, 'strings', b0, 4, M('C3', 'G3') + ([P('Eb4')[0]] if bi in (4,) else []), 44 if k else 34)
        if k >= 1: chord(t, 'choir', b0, 4, M('C4', 'G4'), 34)
        t.n('cello', b0, 4, P('C2')[0], 56)
        t.n('perc', b0, .8, 41, 62); t.n('perc', b0 + 2, .6, 41, 48); t.n('perc', b0 + 2, .3, 54, 30)
    t.levels = {'mel': 0, 'acc': -9, 'pad': -9, 'pad2': -13, 'low': -10, 'perc': -14}
    return t

# ====================== عاشقانه: فا بزرگ، والس، جعبه‌موسیقی و سلستا و چنگ ======================
def love(dur):
    n, bpm = fit(dur, 112, 3); t = Track(bpm, 3, dur)
    t.add('box', 'mel', 10, vol=112, pan=62, rev=62)
    t.add('celesta', 'mel2', 8, vol=86, pan=74, rev=60)
    t.add('harp', 'harp', 46, vol=96, pan=46, rev=60)
    t.add('strings', 'pad', 49, vol=74, rev=82)
    t.add('pizz', 'bass', 45, vol=96, pan=58, rev=30)
    t.add('glock', 'mel3', 9, vol=74, pan=80, rev=70)
    theme = [[('A5', 2), ('C6', 1)], [('Bb5', 1), ('A5', 1), ('G5', 1)], [('F5', 2), ('A5', 1)], [('G5', 3)],
             [('A5', 2), ('C6', 1)], [('D6', 1), ('C6', 1), ('Bb5', 1)], [('A5', 1), ('G5', 1), ('E5', 1)]]
    CH = [M('F3', 'A3', 'C4'), M('C3', 'G3', 'E4'), M('D3', 'F3', 'A3'), M('C3', 'E3', 'G3'), M('F3', 'A3', 'C4'), M('Bb2', 'F3', 'D4'), M('C3', 'G3', 'E4')]
    ROOT = M('F2', 'C2', 'D2', 'C2', 'F2', 'Bb1', 'C2')
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 3
        if bi == -1:
            mel(t, 'box', b0, 1, [('F5', 3)], 100); mel(t, 'celesta', b0, 1, [('F4', 3)], 76); chord(t, 'strings', b0, 3, M('F3', 'A3', 'C4', 'F4'), 54)
            t.n('pizz', b0, 1, P('F2')[0], 90)
            for i, p in enumerate(M('F4', 'A4', 'C5', 'F5', 'A5', 'C6')): t.n('harp', b0 + i * .14, 2, p, 60)
            t.n('glock', b0 + .5, 2, P('F6')[0], 60); continue
        c = CH[bi]
        mel(t, 'box', b0, 1, theme[bi], 96)
        if k >= max(1, n // 2): mel(t, 'celesta', b0, 1, theme[bi], 70, octave=-1)
        for e, p in enumerate([c[0], c[1] + 12, c[2] + 12, c[1] + 12, c[2] + 12, c[0] + 12]): t.n('harp', b0 + e * .5, .95, p, 58 if e == 0 else 48)
        t.n('pizz', b0, .9, ROOT[bi], 90); chord(t, 'pizz', b0 + 1, .5, [c[1], c[2]], 56); chord(t, 'pizz', b0 + 2, .5, [c[1], c[2]], 52)
        if k > 0 or n <= 3: chord(t, 'strings', b0, 3, c, 40)
    t.levels = {'mel': 0, 'mel2': -7, 'harp': -5, 'pad': -11, 'bass': -9, 'mel3': -12}
    return t

# ====================== حراج: لا کوچک، هاوس ۱۲۶، کیک چهارضرب، بیس و لید سینت ======================
def sale(dur):
    n, bpm = fit(dur, 126, 4); t = Track(bpm, 4, dur)
    t.add('lead', 'lead', 81, vol=96, pan=64, rev=42, cho=60)
    t.add('stab', 'stab', 62, vol=84, pan=70, rev=40)
    t.add('bass', 'bass', 38, vol=110, rev=6)
    t.add('pad', 'pad', 89, vol=82, rev=70)
    t.add('drums', 'drums', 24, drum=True, vol=118, rev=12)
    t.add('fx', 'fx', 119, vol=90, rev=40)
    U8 = .5
    theme = [[('E5', 1), ('A5', 1), ('C6', 1), ('A5', 1), ('E6', 2), ('D6', 1), ('C6', 1)], [('F5', 1), ('A5', 1), ('C6', 1), ('A5', 1), ('F6', 2), ('C6', 1), ('A5', 1)],
             [('G5', 1), ('C6', 1), ('E6', 1), ('C6', 1), ('G6', 2), ('E6', 1), ('C6', 1)], [('G5', 1), ('B5', 1), ('D6', 1), ('B5', 1), ('D6', 2), ('B5', 1), ('G5', 1)],
             [('E5', 1), ('A5', 1), ('C6', 1), ('A5', 1), ('E6', 2), ('D6', 1), ('C6', 1)], [('F5', 1), ('A5', 1), ('C6', 1), ('A5', 1), ('F6', 2), ('C6', 1), ('A5', 1)],
             [('G5', 1), ('B5', 1), ('D6', 1), ('G6', 1), ('F6', 1), ('E6', 1), ('D6', 1), ('B5', 1)]]
    CH = [M('A3', 'C4', 'E4'), M('F3', 'A3', 'C4'), M('C4', 'E4', 'G4'), M('G3', 'B3', 'D4'), M('A3', 'C4', 'E4'), M('F3', 'A3', 'C4'), M('G3', 'B3', 'D4')]
    ROOT = M('A1', 'F1', 'C2', 'G1', 'A1', 'F1', 'G1')
    order = plan(n); intro = n >= 5
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            chord(t, 'stab', b0, 1.5, M('A3', 'C4', 'E4', 'A4'), 104); mel(t, 'lead', b0, 1, [('A5', 2)], 104)
            t.n('bass', b0, 2, P('A1')[0], 112); t.n('drums', b0, 1, 36, 124); t.n('drums', b0, 3, 49, 110); t.n('drums', b0, .5, 39, 100); t.kicks.append(b0); continue
        c = CH[bi]; r = ROOT[bi]; build = intro and k == 0
        if not build: mel(t, 'lead', b0, U8, theme[bi], 94, legato=.8)
        for e in range(8):
            if e % 2: t.n('bass', b0 + e * .5, .42, r + 12, 104)
        for st in ([0, 1.5, 3] if not build else []): chord(t, 'stab', b0 + st, .35, c, 84)
        chord(t, 'pad', b0, 4, [p + 12 for p in c], 56)
        hits(t, 'drums', b0, 4, 'X...X...X...X...', 36, (124, 100, 70)); t.kicks += [b0, b0 + 1, b0 + 2, b0 + 3]
        if not build:
            hits(t, 'drums', b0, 4, '....X.......X...', 39, (108, 90, 60)); hits(t, 'drums', b0, 4, '..x...x...x...x.', 46, (78, 64, 40))
            hits(t, 'drums', b0, 4, 'oxoxoxoxoxoxoxox', 42, (70, 56, 38))
        else:
            hits(t, 'drums', b0, 4, '..x...x...x...x.', 42, (70, 60, 40)); t.n('fx', b0 + 2, 2, 60, 96)   # the reverse cymbal into the drop
        if k == 1 and intro: t.n('drums', b0, 2, 49, 110)
    if intro:
        sec = 4 * 60 / bpm
        def riser(L):   # white noise that opens up over the first bar
            m = int(sec * SR); x = np.zeros((L, 2), np.float32); nz = noise(m, 7)
            from scipy.signal import sosfilt as sfl
            parts = [sfl(butter(2, 300 + 7000 * (i / 8) ** 2, 'lp', fs=SR, output='sos'), nz[i * m // 8:(i + 1) * m // 8], axis=0) for i in range(8)]
            y = np.concatenate(parts)[:m] * np.linspace(0, .22, m)[:, None] ** 1.5; x[:m] = y; return x
        t.extra.append(('fx2', riser))
    t.duck = {'pad': (.6, .2), 'bass': (.45, .14), 'stab': (.3, .12)}
    t.levels = {'lead': 0, 'stab': -6, 'bass': -6, 'pad': -11, 'drums': -2, 'fx': -12, 'fx2': -10}
    return t

# ====================== کافه: لوفای جز، رودز، کنترباس، براش، صدای صفحهٔ گرامافون ======================
def cafe(dur):
    n, bpm = fit(dur, 86, 4); t = Track(bpm, 4, dur)
    t.add('rhodes', 'keys', 4, vol=100, pan=56, rev=40, cho=50)
    t.add('vib', 'mel', 11, vol=92, pan=74, rev=50)
    t.add('bass', 'bass', 32, vol=104, rev=12)
    t.add('drums', 'drums', 40, drum=True, vol=104, rev=26)
    SW = 1 / 3   # swing: the off-beat eighth comes late
    theme = [[('E5', 1.5), ('D5', .5), ('C5', 1), ('A4', 1)], [('B4', 1.5), ('A4', .5), ('G4', 2)], [('E5', 1), ('G5', 1), ('D5', 1.5), ('C5', .5)],
             [('C#5', 2), ('E5', 1), ('G5', 1)], [('E5', 1.5), ('D5', .5), ('C5', 1), ('A4', 1)], [('B4', 1), ('D5', 1), ('F5', 1.5), ('E5', .5)],
             [('D5', 1), ('B4', 1), ('G4', 1), ('F5', 1)]]
    CH = [M('F3', 'A3', 'C4', 'E4'), M('F3', 'B3', 'E4', 'A4'), M('E3', 'G3', 'B3', 'D4'), M('G3', 'C#4', 'F4', 'Bb4'),
          M('F3', 'A3', 'C4', 'E4'), M('F3', 'B3', 'E4', 'A4'), M('F3', 'B3', 'D4', 'G4')]
    WALK = [M('D2', 'F2', 'A2', 'C3'), M('G2', 'B2', 'D3', 'F2'), M('C2', 'E2', 'G2', 'B2'), M('A1', 'C#2', 'E2', 'G2'),
            M('D2', 'F2', 'A2', 'C3'), M('G2', 'B2', 'D3', 'B2'), M('G2', 'F2', 'D2', 'B1')]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            chord(t, 'rhodes', b0, 4, M('C3', 'E3', 'G3', 'B3', 'D4'), 74, .05); mel(t, 'vib', b0, 1, [('E5', 3)], 84); t.n('bass', b0, 3, P('C2')[0], 90)
            t.n('drums', b0, .5, 36, 80); t.n('drums', b0, 2, 51, 60); continue
        c = CH[bi]
        swung = [(nm, u) for nm, u in theme[bi]]
        mel(t, 'vib', b0, 1, swung, 84)
        # rhodes comps: on 1, then a pushed chord on the "and" of 2
        chord(t, 'rhodes', b0, 1.4, c, 66, .02); chord(t, 'rhodes', b0 + 1.5 + SW * .5, 1.8, c, 58, .02)
        for e, p in enumerate(WALK[bi]): t.n('bass', b0 + e, .95, p, 92 if e == 0 else 80)
        if k > 0 or n <= 3:
            hits(t, 'drums', b0, 4, 'X......x..X.....', 36, (84, 70, 50)); hits(t, 'drums', b0, 4, '....x.......x...', 38, (76, 64, 40))
            for e in range(8): t.n('drums', b0 + e * .5 + (SW * .5 if e % 2 else 0), .4, 51, 62 if e % 2 == 0 else 48)
            t.n('drums', b0 + 3.5 + SW * .5, .3, 38, 36)
    def crackle(L):   # an old record: quiet hiss and a few clicks
        r = np.random.default_rng(3); x = bp(noise(L, 5) * .012, lo=900, hi=6000)
        for i in r.integers(0, L - 40, int(L / SR * 9)): x[i:i + 3] += r.uniform(-.2, .2, (3, 2)).astype(np.float32) * r.uniform(.2, 1)
        return x
    t.extra.append(('vinyl', crackle))
    lofi = lambda y: bp(y, lo=60, hi=6800)
    t.eq = {'keys': lofi, 'mel': lofi, 'bass': lambda y: bp(y, hi=3000), 'drums': lofi}
    t.levels = {'keys': -2, 'mel': 0, 'bass': -5, 'drums': -6, 'vinyl': -22}
    return t

# ====================== سینمایی: ر کوچک، زهی‌های تند، برنج، تیمپانی و تایکو، هم‌خوانی ======================
def cinema(dur):
    n, bpm = fit(dur, 92, 4); t = Track(bpm, 4, dur)
    t.add('ost', 'str', 48, vol=104, pan=60, rev=60)
    t.add('low', 'low', 42, vol=100, pan=50, rev=55)
    t.add('brass', 'brass', 61, vol=96, pan=70, rev=70)
    t.add('hi', 'hi', 48, vol=92, pan=64, rev=80)
    t.add('choir', 'choir', 52, vol=86, rev=90)
    t.add('timp', 'perc', 47, vol=110, pan=60, rev=60)
    t.add('taiko', 'perc2', 116, vol=112, pan=64, rev=50)
    t.add('kit', 'perc3', 48, drum=True, vol=104, rev=60)
    MEL = [[('A4', 4)], [('Bb4', 2), ('D5', 2)], [('C5', 4)], [('E5', 2), ('C5', 2)], [('F5', 4)], [('D5', 4)], [('E5', 2), ('C#5', 2)]]
    CH = [M('D3', 'F3', 'A3'), M('Bb2', 'D3', 'F3'), M('F2', 'A2', 'C3'), M('C3', 'E3', 'G3'), M('D3', 'F3', 'A3'), M('G2', 'Bb2', 'D3'), M('A2', 'C#3', 'E3')]
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4; grow = k / max(1, n - 1)
        if bi == -1:
            chord(t, 'brass', b0, 4, M('D3', 'A3', 'D4', 'F4'), 110); chord(t, 'choir', b0, 4, M('D4', 'A4', 'D5'), 90); chord(t, 'hi', b0, 4, M('D5', 'F5', 'A5'), 80)
            t.n('low', b0, 4, P('D2')[0], 110); t.n('timp', b0, 1, P('D2')[0], 120); t.n('taiko', b0, 2, 40, 124); t.n('kit', b0, 3, 49, 110); t.n('kit', b0, 3, 57, 100); continue
        c = CH[bi]; r = c[0]
        for e in range(8):   # the spiccato ostinato
            t.n('ost', b0 + e * .5, .22, [r + 12, r + 12, c[2] + 12, r + 12, c[1] + 12, r + 12, c[2] + 12, c[1] + 12][e], int(78 + 30 * grow) if e % 2 == 0 else int(64 + 24 * grow))
            t.n('low', b0 + e * .5, .25, r - 12 if r - 12 >= 36 else r, int(80 + 24 * grow))
        if k >= 1 or n <= 3: chord(t, 'brass', b0, 4, c, int(60 + 40 * grow))
        if k >= max(1, n // 2): mel(t, 'hi', b0, 1, MEL[bi], int(70 + 30 * grow), octave=1); chord(t, 'choir', b0, 4, [p + 12 for p in c], int(50 + 30 * grow))
        t.n('timp', b0, .8, r if r >= 40 else r + 12, int(90 + 30 * grow)); t.n('timp', b0 + 2, .8, c[2] - 12 if c[2] - 12 >= 40 else c[2], int(76 + 30 * grow))
        t.n('taiko', b0, 1, 40, int(96 + 28 * grow))
        if k == n - 2:   # the build into the last hit
            for i in range(8): t.n('taiko', b0 + 2 + i * .25, .2, 40, 70 + i * 6)
    t.levels = {'str': -2, 'low': -5, 'brass': -3, 'hi': -2, 'choir': -7, 'perc': -3, 'perc2': -3, 'perc3': -8}
    return t

# ====================== رترو: دیسکو فانک، باس اسلپ، گیتار فانک، برنج، زهی ======================
def retro(dur):
    n, bpm = fit(dur, 116, 4); t = Track(bpm, 4, dur)
    t.add('bass', 'bass', 36, vol=108, rev=8)
    t.add('gtr', 'gtr', 28, bank=8, vol=88, pan=86, rev=20)
    t.add('keys', 'keys', 4, vol=80, pan=40, rev=40)
    t.add('brass', 'brass', 61, vol=98, pan=56, rev=40)
    t.add('strings', 'str', 48, vol=86, pan=70, rev=60)
    t.add('drums', 'drums', 0, drum=True, vol=116, rev=14)
    HOOK = [[('-', 1), ('B4', .5), ('D5', .5), ('E5', 1), ('-', .5), ('G5', .5)], [('E5', 1), ('C#5', .5), ('B4', .5), ('A4', 1), ('-', 1)],
            [('-', 1), ('B4', .5), ('D5', .5), ('E5', 1), ('-', .5), ('A5', .5)], [('G5', 1), ('E5', .5), ('D5', .5), ('E5', 2)],
            [('-', 1), ('B4', .5), ('D5', .5), ('E5', 1), ('-', .5), ('G5', .5)], [('A5', 1), ('G5', .5), ('E5', .5), ('D5', 1), ('-', 1)],
            [('F#5', 1), ('D#5', .5), ('B4', .5), ('F#5', 1), ('A5', 1)]]
    CH = [M('E3', 'G3', 'B3', 'D4'), M('A3', 'C#4', 'E4', 'G4'), M('E3', 'G3', 'B3', 'D4'), M('A3', 'C#4', 'E4', 'G4'),
          M('C4', 'E4', 'G4', 'B4'), M('A3', 'C4', 'E4', 'G4'), M('B3', 'D#4', 'F#4', 'A4')]
    ROOT = M('E2', 'A1', 'E2', 'A1', 'C2', 'A1', 'B1')
    order = plan(n)
    for k, bi in enumerate(order):
        b0 = k * 4
        if bi == -1:
            chord(t, 'brass', b0, 1.5, M('E4', 'G4', 'B4', 'D5'), 108); chord(t, 'strings', b0, 3, M('E4', 'B4', 'E5', 'G5'), 84)
            t.n('bass', b0, 1.5, P('E2')[0], 110); t.n('drums', b0, 1, 36, 120); t.n('drums', b0, 2.5, 49, 104); t.n('drums', b0, .5, 39, 100); continue
        c = CH[bi]; r = ROOT[bi]
        for e in range(8): t.n('bass', b0 + e * .5, .32, r if e % 2 == 0 else r + 12, 104 if e % 2 == 0 else 90)   # disco octaves
        for e, ch in enumerate('x.xx.x.xx.x..xx.'):
            if ch == 'x': chord(t, 'gtr', b0 + e * .25, .14, c[1:], 78 if e % 4 == 0 else 64, .006)
        chord(t, 'keys', b0, 1.6, c, 54); chord(t, 'keys', b0 + 2.5, 1.2, c, 48)
        if k > 0 or n <= 3:
            mel(t, 'brass', b0, 1, HOOK[bi], 98, legato=.7)
            hits(t, 'drums', b0, 4, 'X...X...X...X...', 36, (116, 100, 70)); hits(t, 'drums', b0, 4, '....X.......X...', 38, (104, 90, 60))
            hits(t, 'drums', b0, 4, '....X.......X...', 39, (90, 80, 50)); hits(t, 'drums', b0, 4, '..x...x...x...x.', 46, (84, 70, 50))
            hits(t, 'drums', b0, 4, 'xoxoxoxoxoxoxoxo', 42, (66, 50, 36)); t.kicks += [b0 + i for i in range(4)]
        if k >= max(2, n // 2): t.n('strings', b0, 1.5, c[3] + 12, 70); t.n('strings', b0 + 2, 2, c[2] + 12, 76)
    t.duck = {'str': (.3, .15)}
    t.levels = {'bass': -3, 'gtr': -8, 'keys': -11, 'brass': 0, 'str': -7, 'drums': -2}
    return t

TRACKS = {'calm': calm, 'luxe': luxe, 'happy': happy, 'energy': energy, 'persian': persian, 'bandari': bandari, 'nowruz': nowruz,
          'yalda': yalda, 'ramadan': ramadan, 'love': love, 'sale': sale, 'cafe': cafe, 'cinema': cinema, 'retro': retro}
