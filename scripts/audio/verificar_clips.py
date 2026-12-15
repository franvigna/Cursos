"""Transcribe cada clip cortado (audio/voz-NN.wav) para comprobar que dice lo que debe y no se comió palabras.

Uso: .venv/Scripts/python scripts/audio/verificar_clips.py cursos/<curso>/<NN-slug>
Imprime una línea por clip. Whisper suele omitir la primera palabra de un clip y escribir mal números y
términos técnicos: comparar contra audio/guion-grabacion.md y escuchar solo los clips que dudan (ver docs/audio.md).
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import soundfile as sf
from faster_whisper import WhisperModel

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _ffmpeg import FFMPEG  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")
raiz = Path(__file__).resolve().parents[2]
audio = Path(sys.argv[1]).resolve() / "audio"
modelo = WhisperModel("small", device="cpu", compute_type="int8", download_root=str(raiz / ".cache/whisper"))
with tempfile.TemporaryDirectory() as tmp:
    for clip in sorted(audio.glob("voz-[0-9][0-9].wav")):
        wav = Path(tmp) / "x.wav"
        subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(clip), "-ar", "16000", "-ac", "1", str(wav)], check=True)
        datos, _ = sf.read(str(wav), dtype="float32")
        segmentos, _ = modelo.transcribe(datos, language="es")
        print(clip.stem[4:], " ".join(s.text.strip() for s in segmentos))
