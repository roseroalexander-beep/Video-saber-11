"""huecos.py ts.json audio.wav → segmentos de voz y silencios de 80 ms o más.
Sirve para separar enumeraciones («cinco, cuatro y tres»), donde los tiempos por palabra son interpolados."""
import json, sys, wave
import numpy as np
for q in json.load(open(sys.argv[1]))['segs']: print(q)
w = wave.open(sys.argv[2]); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float)
if w.getnchannels() > 1: a = a.reshape(-1, w.getnchannels()).mean(1)
h = int(sr * .02); e = np.array([np.sqrt((a[i:i + h] ** 2).mean()) for i in range(0, len(a) - h, h)]); th = e.max() * .035
on, out = None, []
for i, x in enumerate(e):
    if x < th and on is None: on = i
    if x >= th and on is not None:
        if (i - on) * .02 >= .08: out.append((round(on * .02, 2), round(i * .02, 2)))
        on = None
print(*out)
