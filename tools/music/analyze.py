import sys, glob, os, numpy as np, soundfile as sf, subprocess, tempfile, pyloudnorm as pyln
from scipy.signal import welch
def load(p):
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'a.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, w], check=True); x, sr = sf.read(w)
    return x, sr
print(f"{'file':16} {'LUFS':>6} {'peak':>5} {'crest':>5} | {'<120':>5} {'-500':>5} {'-2k':>5} {'-6k':>5} {'>6k':>5} | loudness over time (dB, 1s)")
for p in sorted(glob.glob(sys.argv[1] + '/*-15.mp3')) + sorted(glob.glob(sys.argv[1] + '/*-6.mp3')):
    x, sr = load(p); m = x.mean(1)
    lu = pyln.Meter(sr).integrated_loudness(x); pk = np.abs(x).max(); crest = 20 * np.log10(pk / np.sqrt((m ** 2).mean()))
    f, P = welch(m, sr, nperseg=8192); tot = P.sum()
    bands = [P[(f >= a) & (f < b)].sum() / tot for a, b in [(0, 120), (120, 500), (500, 2000), (2000, 6000), (6000, 22050)]]
    env = [20 * np.log10(np.sqrt((m[i:i + sr] ** 2).mean()) + 1e-9) for i in range(0, len(m) - sr // 2, sr)]
    print(f"{os.path.basename(p):16} {lu:6.1f} {pk:5.2f} {crest:5.1f} | " + ' '.join(f'{b*100:5.1f}' for b in bands) + ' | ' + ' '.join(f'{e:.0f}' for e in env))
