"""Crea la carpeta de un capítulo con lo que va ANTES de grabar (voz primero).

Uso: python scripts/nuevo_capitulo.py <curso> <NN-slug> "Título"
Copia cursos/_template-capitulo/previo/: guion.md, audio/guion-grabacion.md, verificacion.sh, revision.md, README.md.
Los archivos de animación se agregan después de grabar, con scripts/animar_capitulo.py.
"""
import shutil
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parent.parent

if len(sys.argv) != 4:
    sys.exit(__doc__)
curso, slug, titulo = sys.argv[1:]
nn = slug.split("-")[0]
if not (len(nn) == 2 and nn.isdigit()):
    sys.exit("El slug empieza con dos dígitos: 03-ciclo-basico")
base = RAIZ / "cursos" / curso
if not base.exists():
    sys.exit(f"No existe el curso {base} (crear con scripts/nuevo_curso.py)")
if any(d.name.startswith(nn + "-") for d in base.iterdir()):
    sys.exit(f"Ya hay un capítulo {nn} en {base}")
destino = base / slug
shutil.copytree(RAIZ / "cursos" / "_template-capitulo" / "previo", destino)
(destino / "output").mkdir(exist_ok=True)
(destino / "output" / ".gitkeep").touch()
for f in destino.rglob("*"):
    if f.is_file() and f.suffix in {".md", ".sh"}:
        s = f.read_text(encoding="utf-8").replace("[curso]", curso).replace("[NN]", nn).replace("[título]", titulo)
        f.write_text(s, encoding="utf-8", newline="\n")
print(f"Creado {destino}. Siguiente: verificacion.sh (npm run verificar -- {curso} {nn}) y guion (skill crear-guion).")
