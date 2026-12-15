"""Transcribe una grabación propia con tiempos por palabra (Whisper local).

Uso: .venv/Scripts/python scripts/audio/transcribir.py cursos/<curso>/<NN-slug>/audio/mi-voz.mp4 [--json salida.json]
Imprime cada segmento y cada palabra con su inicio y fin en segundos: sirve para
armar cursos/<curso>/<NN-slug>/cortes.json (ver docs/audio.md). Con --json guarda además
[{"w": palabra, "ini": s, "fin": s}, ...] (lo usa cortar_voz_grabada.py para los
tiempos de subtítulos). El modelo 'small' se baja una vez a .cache/whisper.
Whisper no escribe tildes ni signos de forma confiable, y después de una pausa
larga suele estirar hacia atrás el inicio de la palabra: confirmar los cortes con
la envolvente de energía.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import soundfile as sf
from faster_whisper import WhisperModel

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _ffmpeg import FFMPEG  # noqa: E402

raiz = Path(__file__).resolve().parents[2]

with tempfile.TemporaryDirectory() as tmp:
    wav = Path(tmp) / "voz-16k.wav"
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", sys.argv[1], "-ar", "16000", "-ac", "1", str(wav)], check=True)
    audio, _ = sf.read(str(wav), dtype="float32")

# Se pasa el audio como array: con la versión actual de av, abrir por ruta falla (metadata_errors).
modelo = WhisperModel("small", device="cpu", compute_type="int8", download_root=str(raiz / ".cache/whisper"))
segmentos, _ = modelo.transcribe(audio, language="es", word_timestamps=True)
palabras = []
for s in segmentos:
    print(f"[{s.start:.2f}-{s.end:.2f}] {s.text.strip()}")
    for w in s.words:
        print(f"    {w.start:.2f}-{w.end:.2f} {w.word}")
        palabras.append({"w": w.word.strip(), "ini": round(w.start, 3), "fin": round(w.end, 3)})

if "--json" in sys.argv:
    destino = Path(sys.argv[sys.argv.index("--json") + 1])
    destino.write_text(json.dumps(palabras, ensure_ascii=False, indent=1), encoding="utf-8")
