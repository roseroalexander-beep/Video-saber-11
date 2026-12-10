#!/usr/bin/env python3
"""mix.py DIR audio.mp3 -> DIR/mix.wav  (voz + colchón con ducking + efectos de papel)"""
import sys, json, subprocess, numpy as np
from scipy.signal import butter, sosfilt
d, au = sys.argv[1], sys.argv[2]
SR = 44100
cfg = json.load(open(d + '/sfx.json'))
DUR, OFF = cfg['dur'], cfg['off']
N = int(DUR * SR)
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(OFF), '-i', au, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True).stdout, np.float32).reshape(-1, 2)
voice = np.zeros((N, 2), np.float32); voice[:min(N, len(v))] = v[:N]
rng = np.random.default_rng(3)
def bp(x, lo, hi, o=4): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=4): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); ia, ir = int(a * SR), int(r * SR)
    if ia: e[:ia] = np.linspace(0, 1, ia)
    if ir: e[-ir:] *= np.linspace(1, 0, ir)
    return e
S = {}
n = int(.35 * SR); S['paper'] = bp(rng.normal(0, 1, n), 700, 3800) * env(n, .02, .25) * .10
n = int(.5 * SR); S['whoosh'] = bp(rng.normal(0, 1, n), 300, 2400) * np.sin(np.linspace(0, np.pi, n)) ** 2 * .16
n = int(.45 * SR); tt = np.arange(n) / SR; S['thud'] = np.sin(2 * np.pi * np.cumsum(np.linspace(108, 38, n)) / SR) * np.exp(-tt * 9) * .5
n = int(1.2 * SR); tt = np.arange(n) / SR; S['ding'] = sum(np.sin(2 * np.pi * 1318.5 * k * tt) / k ** 1.6 for k in (1, 2, 3)) * np.exp(-tt * 4) * .14
n = int(.06 * SR); S['tick'] = bp(rng.normal(0, 1, n), 2000, 7000) * env(n, .001, .05) * .12
n = int(.18 * SR); tt = np.arange(n) / SR; S['pop'] = np.sin(2 * np.pi * (500 + 900 * tt / tt[-1]) * tt) * np.exp(-tt * 22) * .2
n = int(.4 * SR); S['pencil'] = bp(rng.normal(0, 1, n), 2500, 8000) * (0.6 + .4 * np.sin(np.arange(n) / SR * 2 * np.pi * 14)) * env(n, .03, .1) * .05
n = int(.7 * SR); tt = np.arange(n) / SR; S['err'] = (np.sign(np.sin(2 * np.pi * 150 * tt)) * .5 + np.sin(2 * np.pi * 155 * tt)) * np.exp(-tt * 5) * .05
n = int(1.0 * SR); tt = np.arange(n) / SR; S['wind'] = lp(rng.normal(0, 1, n), 600) * np.sin(np.linspace(0, np.pi, n)) * .25
# película 3D (dic-2026): pasos al caminar y al correr, cortina metálica, campanita de llegada y tic-tac de reloj
n = int(.12 * SR); tt = np.arange(n) / SR; S['paso'] = (lp(rng.normal(0, 1, n), 1400) * np.exp(-tt / .03) * 3 + np.sin(2 * np.pi * 85 * tt) * np.exp(-tt / .025) * .6) * .09
S['carrera'] = (lp(rng.normal(0, 1, n), 1900) * np.exp(-tt / .03) * 3 + np.sin(2 * np.pi * 85 * tt) * np.exp(-tt / .025) * .6) * .12
n = int(.7 * SR); tt = np.arange(n) / SR; S['metal'] = sum(np.sin(2 * np.pi * f * tt + k) for k, f in enumerate([1210, 1730, 2380, 3150])) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 14 * tt))) * np.sin(np.pi * tt / tt[-1]) * .015
n = int(1.2 * SR); tt = np.arange(n) / SR; S['campana'] = sum((np.sin(2 * np.pi * f * tt) + .3 * np.sin(4 * np.pi * f * tt)) * np.exp(-(tt - d) / .35) * (tt >= d) for f, d in [(659.3, 0), (987.8, .18)]) * .06
n = int(.02 * SR); S['tac'] = bp(rng.normal(0, 1, n), 1500, 5000) * env(n, .0005, .015) * .12
# Reto 4 (dic-2026): motor encendido, viento largo del desierto, clavar en la tierra, pitido de aparato
n = int(2.0 * SR); tt = np.arange(n) / SR; S['motor'] = lp(np.sign(np.sin(2 * np.pi * 43 * tt)) * .6 + np.sin(2 * np.pi * 86 * tt) * .4 + rng.normal(0, .5, n), 260) * (.8 + .2 * np.sin(2 * np.pi * 11 * tt)) * env(n, .25, .4) * .20
n = int(3.2 * SR); tt = np.arange(n) / SR; S['viento'] = bp(rng.normal(0, 1, n), 180, 900) * (.6 + .4 * np.sin(2 * np.pi * .45 * tt)) * env(n, .9, 1.2) * .10
n = int(.35 * SR); tt = np.arange(n) / SR; S['clavar'] = (lp(rng.normal(0, 1, n), 900) * np.exp(-tt * 16) * 1.3 + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 14)) * .32
n = int(.14 * SR); tt = np.arange(n) / SR; S['bip'] = np.sin(2 * np.pi * 1760 * tt) * env(n, .005, .05) * .07
n = int(.9 * SR); tt = np.arange(n) / SR; S['alarma'] = (np.sin(2 * np.pi * 880 * tt) * (tt < .42) + np.sin(2 * np.pi * 660 * tt) * (tt >= .42)) * env(n, .01, .08) * .07
n = int(.07 * SR); tt = np.arange(n) / SR; S['tecla'] = (bp(rng.normal(0, 1, n), 1200, 5200) * np.exp(-tt * 70) + np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 60)) * .16
n = int(3.2 * SR); tt = np.arange(n) / SR; S['lluvia'] = bp(rng.normal(0, 1, n), 900, 7000) * (.8 + .2 * np.sin(2 * np.pi * 1.3 * tt)) * env(n, .8, 1.0) * .05
n = int(2.6 * SR); tt = np.arange(n) / SR; S['trueno'] = lp(rng.normal(0, 1, n), 150) * (np.exp(-tt * 1.6) + .6 * np.exp(-((tt - .7) / .3) ** 2)) * env(n, .06, .8) * 1.5
n = int(.16 * SR); tt = np.arange(n) / SR; S['gota'] = np.sin(2 * np.pi * np.cumsum(np.linspace(620, 1500, n)) / SR) * np.exp(-tt * 26) * .22
fx = np.zeros((N, 2))
for e in cfg['sfx']:
    k = e['k']
    if k not in S: continue
    i = int((e['t'] - OFF) * SR)
    if i < 0 or i >= N: continue
    x = S[k] * e.get('v', 1); m = min(len(x), N - i)
    pan = .5 + .2 * np.sin(i * .001)
    fx[i:i + m, 0] += x[:m] * (1 - pan) * 2 * .7; fx[i:i + m, 1] += x[:m] * pan * 2 * .7
# colchón: acordes suaves
t = np.arange(N) / SR
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (196.0, 246.94, 293.66), (164.81, 196.0, 246.94)]
pad = np.zeros(N); per = 4.0
for ci, ch in enumerate(chords):
    for f in ch:
        pad += np.sin(2 * np.pi * f * t) * .5 + np.sin(2 * np.pi * 2 * f * t) * .12
    pass
# envolver por acorde con fundido cruzado
pad = np.zeros(N)
for k in range(int(DUR / per) + 1):
    ch = chords[k % 4]; a = int(k * per * SR); b = min(N, int((k + 1) * per * SR + .5 * SR))
    if a >= N: break
    tt = np.arange(b - a) / SR; w = np.minimum(1, np.minimum(tt / .5, (tt[-1] - tt) / .5 + .001))
    pad[a:b] += sum(np.sin(2 * np.pi * f * (tt + a / SR)) + .15 * np.sin(4 * np.pi * f * (tt + a / SR)) for f in ch) * w
pad = lp(pad, 1400) * .025
import os
if os.environ.get('MIX_SIN_COLCHON'): pad[:] = 0   # rehacer desde un MP4: la voz ya trae su música
# ducking con la envolvente de la voz
ve = np.abs(voice[:, 0]); win = int(.12 * SR)
ve = np.convolve(ve, np.ones(win) / win, 'same'); duck = 1 - .78 * np.clip(ve / (np.percentile(ve, 90) + 1e-6), 0, 1)
duck = np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
pad *= duck * env(N, 1.0, 2.0)
mix = voice + fx + pad[:, None]
mix = np.clip(mix, -1, 1).astype(np.float32)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', d + '/mix.wav'], input=mix.tobytes(), check=True)
print('mix ok', DUR)
