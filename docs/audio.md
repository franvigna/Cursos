# Audio: voz propia

La voz la graba el usuario y va primero: no se anima hasta tener la grabación, y la animación se ajusta a lo que se
dijo. No hay voz sintética ni música de fondo por defecto (capacitación: la voz manda). Los SFX son mínimos y
compartidos (`cursos/_sfx/`: `tecla`, `click`, `paso`; se regeneran con `scripts/audio/generar_sfx.py`).

## Grabar

- Celular (Notas de voz) o micrófono de la compu, a 15-20 cm, cuarto sin eco ni ventilador.
- Una toma seguida por bloque, con 1-2 s de pausa entre frases. Si hay error, repetir la frase completa.
- Copiar el archivo a `cursos/<curso>/<NN-slug>/audio/` (m4a, mp4 o wav).

## Transcribir y cortar

Los scripts usan el Python del entorno (`.venv/Scripts/python` en Windows) y encuentran ffmpeg solos
(`scripts/audio/_ffmpeg.py`).

1. **Transcribir** con tiempos por palabra (Whisper local, modelo `small`, caché en `.cache/whisper`):
   `python scripts/audio/transcribir.py <cap>/audio/toma.m4a --json <cap>/audio/toma.palabras.json`.
   Whisper no pone tildes y escribe mal comandos en inglés: los subtítulos se corrigen a mano.
2. **Pausas reales:** `python scripts/audio/pausas.py <cap>/audio/toma.m4a [min_seg] [umbral]`. Los cortes van
   dentro de pausas que caen entre palabras de la transcripción.
3. **`cortes.json`** en la carpeta del capítulo, una entrada por frase:
   `{"id": "01", "archivo": "toma.m4a", "speed": 1.0, "partes": [[ini, fin]], "pausa": 0.25}`. Varias partes se unen
   con `pausa` segundos; una parte puede traer una palabra de otra toma: `[ini, fin, "otra.m4a"]`.
4. **Cortar:** `python scripts/audio/cortar_voz_grabada.py <cap>`. Genera `audio/voz-NN.wav` (normalizado, con fade)
   y `audio/voz-tiempos.json` (duración de cada clip y segundo de cada palabra).
5. **Verificar clips:** `python scripts/audio/verificar_clips.py <cap>` transcribe cada clip para comprobar que no se
   comió palabras.

## Velocidad

No acelerar la voz para entrar en 60 s. Si sobra tiempo, recortar silencios entre frases (0,15-0,25 s). Hasta un
10 % de `speed` se nota poco; más, suena raro.

## Control final

Después del render, el MP4 tiene pista de audio y no satura (pico por debajo de 0 dB).
