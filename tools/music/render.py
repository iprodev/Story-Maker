"""python3 render.py OUTDIR [ids...] — every track at 6, 8, 12 and 15 seconds"""
import sys, os, json
from engine import save_mp3, SR
import tracks
out = sys.argv[1]; ids = sys.argv[2:] or list(tracks.TRACKS)
os.makedirs(out, exist_ok=True)
for tid in ids:
    for d in (6, 8, 12, 15):
        x = tracks.TRACKS[tid](d).render()
        save_mp3(x, os.path.join(out, f'{tid}-{d}.mp3'))
        print(tid, d, f'{len(x)/SR:.2f}s peak {abs(x).max():.2f}', flush=True)
