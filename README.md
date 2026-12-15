# Cursos

Cursos cortos de programación por capítulos de ~1 minuto, en formato desktop (1920x1080) y mobile (1080x1920).
Cada capítulo explica una sola idea con un diagrama, una terminal con comandos reales y la voz del autor.

Animación por código con [Remotion](https://www.remotion.dev/). Ver `CLAUDE.md` para el proceso completo.

## Cursos

| Curso | Estado |
|---|---|
| [Git y GitHub para el equipo](cursos/git/curso.md) | 5 capítulos con guion, listos para grabar |

## Quickstart

```bash
npm install
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt   # Linux/macOS: .venv/bin/python

npm run studio                       # vista previa de los capítulos registrados
npm run verificar -- git 03          # corre los comandos del capítulo en un sandbox
npm run validar -- _demo 01          # validador (subtítulos, comandos verificados, duración, criterios)
npm run stills -- _demo 01 40 300    # stills de revisión en desktop y mobile
npm run render -- _demo 01           # render de los dos formatos en output/
```

Requisitos: Node 22, Python 3.11+, Git (en Windows, Git Bash para `verificar`). ffmpeg viene con `imageio-ffmpeg`.

## Flujo

```
investigación -> temario -> verificación -> guion -> revisión -> [grabación] -> cortes -> animación -> validar -> stills -> render x2
```
