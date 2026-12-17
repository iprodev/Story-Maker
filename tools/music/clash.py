"""Find harsh clashes: a lead note starting on a beat against an accompaniment note a semitone (or a minor 9th) away."""
import sys
import tracks
LEAD = {'calm': 'piano', 'luxe': 'piano', 'happy': 'glock', 'energy': 'lead', 'persian': 'santur', 'bandari': 'sorna', 'nowruz': 'santur',
        'yalda': 'ney', 'ramadan': 'ney', 'love': 'box', 'sale': 'lead', 'cafe': 'vib', 'cinema': 'hi', 'retro': 'brass'}
for tid in sys.argv[1:] or tracks.TRACKS:
    t = tracks.TRACKS[tid](15); lead = LEAD[tid]; bad = []
    acc = [(k, b, d, p, c) for k, b, d, p, v, c in t.notes if k != lead and not t.inst[k].drum]
    for k, b, d, p, v, c in t.notes:
        if k != lead or abs(b - round(b)) > 1e-6: continue
        for k2, b2, d2, p2, c2 in acc:
            if b2 <= b + 1e-6 < b2 + d2 - .05:
                iv = (p * 100 + c - p2 * 100 - c2) / 100.0
                if abs(iv) % 12 in (1, 11) and abs(iv) >= 1: bad.append((round(b, 2), p, k2, p2))
    seen = sorted(set(bad))
    print(tid, len(seen), seen[:8])
