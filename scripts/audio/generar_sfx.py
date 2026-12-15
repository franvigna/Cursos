"""Genera los SFX discretos compartidos por todos los capítulos (síntesis propia, sin licencias de terceros).

Uso: .venv/Scripts/python scripts/audio/generar_sfx.py
Escribe cursos/_sfx/tecla.wav, click.wav y paso.wav. Se usan con <Sfx nombre="..."/> (assets/audio/Sonido.tsx).
El estilo es minimalista: sonidos cortos y suaves, nunca por encima de la voz (docs/audio.md).
Sin música de fondo por defecto: los cursos son capacitación y la voz manda.
"""
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 44100
rng = np.random.default_rng(3)
destino = Path(__file__).resolve().parents[2] / "cursos" / "_sfx"
destino.mkdir(parents=True, exist_ok=True)


def t_(d):
    return np.arange(int(d * SR)) / SR


def env(n, ataque=0.002, caida=0.04):
    t = np.arange(n) / SR
    return np.minimum(t / ataque, 1) * np.exp(-t / caida)


def guardar(nombre, x, pico=0.5):
    x = x / max(1e-9, np.max(np.abs(x))) * pico
    sf.write(str(destino / f"{nombre}.wav"), x.astype(np.float32), SR)
    print(destino / f"{nombre}.wav")


# tecla: golpe corto de ruido filtrado (una tecla mecánica suave)
n = int(0.06 * SR)
ruido = rng.standard_normal(n)
ruido = np.convolve(ruido, np.ones(6) / 6, mode="same")
guardar("tecla", ruido * env(n, 0.001, 0.012), 0.35)

# click: tono breve y agudo (confirmación de un paso)
t = t_(0.09)
guardar("click", np.sin(2 * np.pi * 1650 * t) * env(len(t), 0.001, 0.018), 0.3)

# paso: dos tonos suaves ascendentes (transición entre ideas)
t = t_(0.22)
x = np.sin(2 * np.pi * 660 * t) * env(len(t), 0.004, 0.05)
x2 = np.zeros_like(x)
d = int(0.07 * SR)
x2[d:] = (np.sin(2 * np.pi * 880 * t) * env(len(t), 0.004, 0.06))[: len(t) - d]
guardar("paso", x + x2, 0.28)
