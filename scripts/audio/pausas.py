"""Lista las pausas reales de una grabación (envolvente de energía, no silencedetect).

Uso: .venv/Scripts/python scripts/audio/pausas.py cursos/<curso>/<NN-slug>/audio/Toma.m4a [min_seg=0.30] [umbral=0.10]
Calcula la energía RMS cada 20 ms; es silencio donde cae por debajo de `umbral` x (percentil 95).
Imprime el inicio, el fin y la duración de cada pausa >= min_seg, y el inicio y fin de la voz.
Sirve para fijar los puntos de `cortes.json` (junto con las palabras de transcribir.py).
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _ffmpeg import FFMPEG  # noqa: E402

ruta = sys.argv[1]
min_seg = float(sys.argv[2]) if len(sys.argv) > 2 else 0.30
umbral = float(sys.argv[3]) if len(sys.argv) > 3 else 0.10
with tempfile.TemporaryDirectory() as tmp:
    wav = Path(tmp) / "x.wav"
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", ruta, "-ar", "16000", "-ac", "1", str(wav)], check=True)
    audio, sr = sf.read(str(wav), dtype="float32")
paso = int(sr * 0.02)
n = len(audio) // paso
rms = np.sqrt((audio[: n * paso].reshape(n, paso) ** 2).mean(axis=1))
silencio = rms < umbral * np.percentile(rms, 95)
voz = np.where(~silencio)[0]
if len(voz) == 0:
    sys.exit("sin voz")
print(f"voz de {voz[0] * 0.02:.2f} a {(voz[-1] + 1) * 0.02:.2f} s (total {len(audio) / sr:.2f} s)")
i = voz[0]
while i <= voz[-1]:
    if silencio[i]:
        j = i
        while j <= voz[-1] and silencio[j]:
            j += 1
        if (j - i) * 0.02 >= min_seg:
            print(f"pausa {i * 0.02:.2f} - {j * 0.02:.2f}  ({(j - i) * 0.02:.2f} s)")
        i = j
    else:
        i += 1
