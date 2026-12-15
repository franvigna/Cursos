"""Agrega a un capítulo ya grabado los archivos de animación y lo registra para renderizar.

Uso: python scripts/animar_capitulo.py <curso> <NN> "Nombre corto del curso"
Requiere audio/voz-tiempos.json con clips (lo genera cortar_voz_grabada.py) y verificacion.json (npm run verificar).
Copia cursos/_template-capitulo/animacion/ (Tiempos, Subtitulos, Eventos, Escenas, Capitulo) y suma el capítulo a
cursos/registro.ts. No pisa archivos que ya existan.
"""
import json
import re
import shutil
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parent.parent

if len(sys.argv) != 4:
    sys.exit(__doc__)
curso, nn, nombre_curso = sys.argv[1], sys.argv[2].zfill(2), sys.argv[3]
base = RAIZ / "cursos" / curso
dirs = [d for d in base.iterdir() if d.is_dir() and d.name.startswith(nn + "-")]
if not dirs:
    sys.exit(f"No existe el capítulo {nn} en {base}")
cap = dirs[0]
tiempos = cap / "audio" / "voz-tiempos.json"
if not tiempos.exists() or not json.loads(tiempos.read_text(encoding="utf-8")):
    sys.exit("Falta la voz: grabar, transcribir y cortar primero (docs/audio.md).")
if not (cap / "verificacion.json").exists():
    sys.exit(f"Falta verificacion.json: npm run verificar -- {curso} {nn}")

guion = (cap / "guion.md").read_text(encoding="utf-8")
m = re.search(r"^# Guion · \S+ \d\d · (.+)$", guion, re.M)
titulo = m.group(1).strip() if m else cap.name
for f in (RAIZ / "cursos" / "_template-capitulo" / "animacion").iterdir():
    destino = cap / f.name
    if destino.exists():
        print(f"ya existe, no se toca: {destino.name}")
        continue
    s = f.read_text(encoding="utf-8")
    s = s.replace("__CURSO__", nombre_curso).replace("__NN__", nn).replace("__N__", str(int(nn))).replace("__TITULO__", titulo).replace("__CARPETA__", f"{curso}/{cap.name}")
    destino.write_text(s, encoding="utf-8")
    print(f"creado {destino.name}")

registro = RAIZ / "cursos" / "registro.ts"
r = registro.read_text(encoding="utf-8")
alias = re.sub(r"\W", "", curso) + nn
ident = f"{curso.lstrip('_')}-{nn}"
if f"'{ident}'" in r:
    print(f"{ident} ya estaba en el registro")
else:
    imports = [l for l in r.splitlines() if l.startswith("import * as")]
    r = r.replace(imports[-1], imports[-1] + f"\nimport * as {alias} from './{curso}/{cap.name}/Capitulo';")
    r = re.sub(r"(export const CAPITULOS: CapituloRegistrado\[\] = \[)(.*?)(\];)", lambda mm: f"{mm.group(1)}{mm.group(2)}, cap('{ident}', {alias}){mm.group(3)}", r, flags=re.S)
    registro.write_text(r, encoding="utf-8")
    print(f"registrado {ident} en cursos/registro.ts (composiciones {ident}-desktop y {ident}-mobile)")
