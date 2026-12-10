#!/usr/bin/env python3
"""audio.py -> mix.wav · sonido ambiente de la muestra (sin voz): finca, desierto y laboratorio, con cruces de 0,4 s."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR, DUR = 44100, 21.0; N = int(SR * DUR); t = np.arange(N) / SR; R = np.random.default_rng(7)
bp = lambda x, lo, hi: sosfilt(butter(4, [lo, hi], 'band', fs=SR, output='sos'), x)
lp = lambda x, f: sosfilt(butter(4, f, 'low', fs=SR, output='sos'), x)
def ventana(a, b, f=.4): return np.clip(np.minimum((t - a + f / 2) / f, (b + f / 2 - t) / f), 0, 1)
def pega(dst, x, t0, v=1.0):
    i = int(t0 * SR); m = min(len(x), N - i)
    if i >= 0 and m > 0: dst[i:i + m] += x[:m] * v
L = np.zeros(N); Rr = np.zeros(N)
def est(x, pan=.5, v=1.0): global L, Rr; L += x * (1 - pan) * v; Rr += x * pan * v
# ---- finca: pájaros, lluvia, brisa ----
aves = np.zeros(N)
for k in range(26):
    t0 = R.uniform(0, 6.8); n = int(R.uniform(.06, .14) * SR); tt = np.arange(n) / SR; f0 = R.uniform(2600, 4200); f1 = f0 * R.uniform(.7, 1.4)
    ch = np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / SR) * np.sin(np.pi * tt / tt[-1]) ** 2
    for r in range(int(R.integers(1, 4))): pega(aves, ch * .5, t0 + r * .11, R.uniform(.05, .1))
lluvia = bp(R.normal(0, 1, N), 900, 7000) * .045 * np.clip((t - .8) / 1.5, 0, 1)
gotas = np.zeros(N)
for k in range(140):
    n = int(.03 * SR); tt = np.arange(n) / SR; pega(gotas, bp(R.normal(0, 1, n), 2000, 9000) * np.exp(-tt * 140), R.uniform(1, 7), R.uniform(.02, .06))
brisa = lp(R.normal(0, 1, N), 400) * .05
fA = ventana(-1, 7)
est((aves) * fA, .62); est((aves) * fA, .38, .6); est((lluvia + gotas) * fA, .45); est((lluvia + gotas) * fA, .55); est(brisa * fA, .5)
# ---- desierto: viento con ráfagas, grillos de noche, motor de la cúpula ----
racha = 1 + 1.6 * np.clip(np.sin((t - 8) * 1.2), 0, None)
viento = lp(R.normal(0, 1, N), 700) * .09 * racha + bp(R.normal(0, 1, N), 1500, 3500) * .012 * racha
grillo = np.zeros(N)
for k in range(30):
    t0 = 9.3 + k * .15 + R.uniform(0, .05); n = int(.07 * SR); tt = np.arange(n) / SR
    pega(grillo, np.sin(2 * np.pi * 4700 * tt) * (np.sin(2 * np.pi * 55 * tt) > 0) * np.sin(np.pi * tt / tt[-1]), t0, .03)
mot = (2 * ((t * 92) % 1) - 1); motor = lp(mot, 400) * .05 * ventana(8.8, 11.0, .5)
fB = ventana(7, 14)
est(viento * fB, .4); est(viento * fB, .6); est(grillo * fB, .7); est(motor * fB, .4)
# ---- laboratorio: zumbido de sala, agitador, burbujas y gotas de la bureta ----
sala = (np.sin(2 * np.pi * 120 * t) * .012 + np.sin(2 * np.pi * 240 * t) * .005 + lp(R.normal(0, 1, N), 900) * .012)
agit = np.sin(2 * np.pi * 47 * t) * .01 * (1 + .3 * np.sin(2 * np.pi * 9 / (2 * np.pi) * t))
burb = np.zeros(N)
for k in range(70):
    n = int(.05 * SR); tt = np.arange(n) / SR; f0 = R.uniform(500, 1300)
    pega(burb, np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f0 * 1.8, n)) / SR) * np.exp(-tt * 70), R.uniform(14, 21), R.uniform(.015, .035))
gota = np.zeros(N); n = int(.18 * SR); tt = np.arange(n) / SR; pl = np.sin(2 * np.pi * np.cumsum(np.linspace(1900, 1000, n)) / SR) * np.exp(-tt * 28)
for k in range(40):
    tg = (k + .9) / 1.4
    if 14 <= tg <= 21: pega(gota, pl, tg, .07)
fC = ventana(14, 22)
est((sala + agit) * fC, .5); est((sala + agit) * fC, .5); est(burb * fC, .45); est(gota * fC, .4)
# ---- transiciones: soplo de papel ----
for tc in (6.8, 13.8):
    n = int(.5 * SR); w = bp(R.normal(0, 1, n), 300, 2400) * np.sin(np.linspace(0, np.pi, n)) ** 2 * .14; pega(L, w, tc); pega(Rr, w, tc)
# ---- colchón musical muy suave ----
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (196.0, 246.94, 293.66), (164.81, 196.0, 246.94)]; pad = np.zeros(N)
for k in range(6):
    a, b = int(k * 3.5 * SR), min(N, int((k + 1) * 3.5 * SR + .5 * SR))
    if a >= N: break
    tt = np.arange(b - a) / SR; w = np.minimum(1, np.minimum(tt / .5, (tt[-1] - tt) / .5 + .001))
    pad[a:b] += sum(np.sin(2 * np.pi * f * (tt + a / SR)) for f in chords[k % 4]) * w
pad = lp(pad, 1200) * .016; L += pad; Rr += pad
fade = np.clip(np.minimum(t / .6, (DUR - t) / 1.2), 0, 1); L *= fade; Rr *= fade
pk = max(np.abs(L).max(), np.abs(Rr).max()); g = .5 / pk
X = (np.stack([L, Rr], 1) * g * 32767).astype(np.int16)
with wave.open('mix.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(X.tobytes())
print('mix.wav', DUR, 's, pico', round(pk, 3))
