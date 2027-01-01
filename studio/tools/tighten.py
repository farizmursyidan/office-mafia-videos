"""Cut a raw voice take into its spoken segments and rejoin them with short gaps (fast-paced style).

usage: python3 tighten.py <raw.wav> <out.wav> <timeline.json> "start:end:gap_after:text" ...
Writes the new wav and a json list [{text, start, end}] with the new times, for captions and cuts.
"""
import sys, json, numpy as np, soundfile as sf
raw, out, tl = sys.argv[1:4]
a, sr = sf.read(raw, dtype="float32")
if a.ndim > 1: a = a.mean(1)
pos, chunks, res = 0.0, [], []
PAD = 0.045
for spec in sys.argv[4:]:
    s, e, g, text = spec.split(":", 3); s, e, g = float(s), float(e), float(g)
    c = a[int((s - PAD) * sr):int((e + PAD) * sr)].copy(); n = int(0.012 * sr)
    c[:n] *= np.linspace(0, 1, n); c[-n:] *= np.linspace(1, 0, n)
    res.append({"text": text, "start": round(pos + PAD, 3), "end": round(pos + len(c) / sr - PAD, 3)})
    gap = max(0, g - 2 * PAD); chunks += [c, np.zeros(int(gap * sr), "float32")]; pos += len(c) / sr + int(gap * sr) / sr
y = np.concatenate(chunks); sf.write(out, y, sr); json.dump(res, open(tl, "w"), indent=1)
print(f"{len(y)/sr:.2f}s"); [print(r) for r in res]
