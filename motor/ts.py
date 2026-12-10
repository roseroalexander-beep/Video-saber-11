#!/usr/bin/env python3
"""Transcribe un audio con sherpa-onnx whisper-small, segmentando por silencios.
uso: ts.py audio salida.json [max_seg]
salida: {"dur":..., "lead":silencio_inicial, "segs":[[ini,fin,texto],...]}"""
import sys, subprocess, re, json, wave, numpy as np, sherpa_onnx, os

src, out = sys.argv[1], sys.argv[2]
mx = float(sys.argv[3]) if len(sys.argv) > 3 else None
M = os.path.expanduser('~/smodel/sherpa-onnx-whisper-small')
tmp = out + '.16k.wav'
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '16000']
if mx: cmd += ['-t', str(mx)]
subprocess.run(cmd + [tmp], check=True)
w = wave.open(tmp); sr = w.getframerate()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close()
dur = len(x) / sr
log = subprocess.run(['ffmpeg', '-i', tmp, '-af', 'silencedetect=noise=-30dB:d=0.3', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
ss = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', log)]
se = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', log)]
# tramos con voz
lead = se[0] if ss and ss[0] < 0.05 and se else 0.0
voz, cur = [], lead
for a, b in zip(ss, se + [dur]):
    if a <= cur + 0.05: cur = max(cur, b); continue
    voz.append([cur, a]); cur = b
if cur < dur - 0.1: voz.append([cur, dur])
# partir tramos largos (> 25 s) por el punto de menor energía
def partir(a, b):
    if b - a <= 25: return [[a, b]]
    i0, i1 = int((a + 10) * sr), int((b - 5) * sr)
    seg = x[i0:i1]; win = int(0.2 * sr)
    e = np.convolve(seg ** 2, np.ones(win), 'valid')
    c = a + 10 + (np.argmin(e) + win // 2) / sr
    return partir(a, c) + partir(c, b)
T = []
for a, b in voz: T += partir(a, b)
rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=f'{M}/small-encoder.int8.onnx', decoder=f'{M}/small-decoder.int8.onnx',
    tokens=f'{M}/small-tokens.txt', language='es', task='transcribe', num_threads=2)
segs = []
for a, b in T:
    i0, i1 = max(0, int((a - .12) * sr)), min(len(x), int((b + .12) * sr))
    s = rec.create_stream(); s.set_option('max_tokens_per_second', '20'); s.accept_waveform(sr, x[i0:i1]); rec.decode_stream(s)
    t = s.result.text.strip()
    if t: segs.append([round(a, 3), round(b, 3), t])
os.remove(tmp)
json.dump({'dur': dur, 'lead': lead, 'segs': segs}, open(out, 'w'), ensure_ascii=False, indent=1)
print(out, round(dur, 1), 'lead', round(lead, 2), '|', ' '.join(s[2] for s in segs)[:160])
