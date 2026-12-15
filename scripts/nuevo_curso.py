"""Crea un curso nuevo desde cursos/_template-curso/.

Uso: python scripts/nuevo_curso.py <curso> "Nombre del curso"
Crea cursos/<curso>/curso.md e investigacion/. Siguiente paso: skill investigar-tema.
"""
import shutil
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parent.parent

if len(sys.argv) != 3:
    sys.exit(__doc__)
curso, nombre = sys.argv[1], sys.argv[2]
destino = RAIZ / "cursos" / curso
if destino.exists():
    sys.exit(f"Ya existe {destino}")
shutil.copytree(RAIZ / "cursos" / "_template-curso", destino)
(destino / "investigacion").mkdir()
md = destino / "curso.md"
md.write_text(md.read_text(encoding="utf-8").replace("[Nombre del curso]", nombre), encoding="utf-8")
print(f"Creado {destino}. Siguiente: investigación (skill investigar-tema) y temario en curso.md.")
