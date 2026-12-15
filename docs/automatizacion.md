# Automatización

Norma (también en `CLAUDE.md`): lo mecánico, repetible o verificable va en código; la IA queda para el temario, el
guion, la imagen que explica la idea y la revisión con criterio.

## Ya automatizado

| Qué | Dónde |
|---|---|
| Crear curso y capítulo (solo lo previo a grabar) | `scripts/nuevo_curso.py`, `scripts/nuevo_capitulo.py` |
| Agregar los archivos de animación y registrar el capítulo | `scripts/animar_capitulo.py` |
| Correr los comandos de un capítulo en un sandbox, con GitHub simulado y hashes reproducibles | `scripts/verificacion/lib.sh`, `npm run verificar` |
| Terminal con salidas reales del log | `assets/verificacion.ts` (`crearSalidas`, `bloque`) |
| Transcribir, ubicar pausas, cortar la voz, verificar clips | `scripts/audio/` |
| Línea de tiempo "voz primero" y eventos anclados a palabras | `assets/tiempos.ts` |
| Esqueleto común del capítulo (marco, escenas, fundidos, voz, subtítulos, SFX) | `assets/CapituloBase.tsx` |
| Dos formatos desde un solo capítulo | `assets/ui/formato.ts`, `Layout`, `scripts/render/Root.tsx` |
| Validador (subtítulos, duración, comandos verificados) y criterios con firma | `npm run validar`, `npm run criterios` |
| Frames sugeridos para revisar | `npm run eventos -- <curso> <NN> --stills` |
| Stills de los dos formatos con un solo empaquetado | `npm run stills` |
| Render de los dos formatos, solo si valida | `npm run render` |
| SFX compartidos | `scripts/audio/generar_sfx.py` |

Mejoras respecto de `videosProgramacion`: scripts genéricos con argumentos en lugar de 4 scripts de npm por video,
registro de capítulos en un solo archivo, esqueleto de video como componente (`CapituloBase`), ffmpeg sin
configurar el PATH y andamiaje en dos pasos (antes y después de grabar).

## Candidatos pendientes

1. **Cortes automáticos:** proponer `cortes.json` a partir de `pausas.py`, la transcripción y las frases de
   `guion-grabacion.md`. Es lo que más tiempo lleva en la fase de audio.
2. **Subtítulos propuestos:** generar un `Subtitulos.ts` inicial desde la transcripción y el guion (cortes cada 4-9
   palabras), para corregir en vez de escribir.
3. **Chequeo de salida:** después del render, duración, pista de audio y pico de volumen de los dos MP4.
4. **Hoja de contacto** de stills (desktop y mobile lado a lado) para revisar de una pasada.

## Registro de decisiones

- 2026-12-15, base del repo: Remotion 4.0.250 (la versión que ya andaba en `videosProgramacion`), sin Three.js.
  Verificación en Git Bash con configuración aislada; `pull.rebase=false` fijado por decisión del curso de Git.
