"""Corta las grabaciones propias en un clip por frase.

Uso: .venv/Scripts/python scripts/audio/cortar_voz_grabada.py cursos/<curso>/<NN-slug> [archivo_por_defecto]
Lee cursos/<curso>/<NN-slug>/cortes.json:
  [{"id": "01", "archivo": "problema.mp4", "speed": 1.0, "partes": [[ini, fin], ...], "pausa": 0.25}, ...]
Cada parte son segundos de la grabación (sacados de la transcripción y de la envolvente de energía).
`archivo` es opcional por corte (si falta se usa archivo_por_defecto): permite mezclar varias tomas.
Una parte puede llevar un tercer elemento con otra grabación, [ini, fin, "Otra toma.m4a"], para traer una
palabra suelta de otra toma (ej: un "más" que faltó; 011, frase 7).
Si hay varias partes se unen con `pausa` segundos de silencio (recorta pausas largas del medio).
Normaliza cada grabación entera, aplica fade corto en cada corte y ajusta velocidad con atempo.
Escribe cursos/<curso>/<NN-slug>/audio/voz-<id>.wav e imprime duraciones.
Si existe audio/<grabacion>.palabras.json (transcribir.py --json) escribe además
audio/voz-tiempos.json: duración de cada clip y segundo de cada palabra dentro del clip ya cortado
(descontando pausas recortadas y velocidad), para sincronizar subtítulos y eventos.
"""
import json
import subprocess

import soundfile as sf
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _ffmpeg import FFMPEG  # noqa: E402

video = Path(sys.argv[1])
por_defecto = sys.argv[2] if len(sys.argv) > 2 else None
FADE = 0.03

tiempos = []
for corte in json.loads((video / "cortes.json").read_text(encoding="utf-8")):
    nombre = corte.get("archivo", por_defecto)
    grabacion = video / "audio" / nombre
    partes = corte["partes"]
    pausa = corte.get("pausa", 0.25)
    speed = corte.get("speed", 1.0)
    # cada parte puede venir de otra grabación (tercer elemento); cada grabación se normaliza entera
    archivos = [nombre] + sorted({p[2] for p in partes if len(p) > 2 and p[2] != nombre})
    arch_de = [p[2] if len(p) > 2 else nombre for p in partes]
    usos = {a: arch_de.count(a) for a in archivos}
    filtros = []
    for k, a in enumerate(archivos):
        n_usos = max(1, usos[a])
        salidas = "".join(f"[n{k}_{j}]" for j in range(n_usos))
        filtros.append(f"[{k}:a]highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=7,asplit={n_usos}{salidas}")
    usado = {a: 0 for a in archivos}
    partes = [p[:2] for p in partes]
    etiquetas = []
    for i, (ini, fin) in enumerate(partes):
        dur = fin - ini
        a = arch_de[i]
        fuente = f"[n{archivos.index(a)}_{usado[a]}]"
        usado[a] += 1
        filtros.append(
            f"{fuente}atrim={ini}:{fin},asetpts=PTS-STARTPTS,"
            f"afade=t=in:d={FADE},afade=t=out:st={dur - FADE:.3f}:d={FADE}[p{i}]"
        )
        etiquetas.append(f"[p{i}]")
        if i < len(partes) - 1:
            filtros.append(f"anullsrc=r=48000:cl=mono,atrim=0:{pausa}[s{i}]")
            etiquetas.append(f"[s{i}]")
    filtros.append(f"{''.join(etiquetas)}concat=n={len(etiquetas)}:v=0:a=1,atempo={speed}[o]")
    destino = video / "audio" / f"voz-{corte['id']}.wav"
    entradas = []
    for a in archivos:
        entradas += ["-i", str(video / "audio" / a)]
    subprocess.run(
        [FFMPEG, "-y", "-v", "error", *entradas, "-filter_complex", ";".join(filtros),
         "-map", "[o]", "-ar", "48000", "-ac", "1", str(destino)],
        check=True,
    )
    dur = sf.info(str(destino)).duration  # sin ffprobe: la duración sale del wav
    print(f"{corte['id']}: {dur:.2f}s")

    palabras = []
    offsets = []
    acc = 0.0
    for ini, fin in partes:
        offsets.append(acc)
        acc += (fin - ini) + pausa
    for a in archivos:
        json_palabras = (video / "audio" / a).with_suffix(".palabras.json")
        if not json_palabras.exists():
            continue
        todas = json.loads(json_palabras.read_text(encoding="utf-8"))
        ks = [i for i in range(len(partes)) if arch_de[i] == a]
        # Whisper estira hacia atrás el inicio de la palabra que sigue a una pausa (a veces hasta 1-2 s),
        # así que el punto medio puede caer en la pausa recortada. Cada palabra va a la parte donde
        # termina; si termina fuera de todas, a la de mayor solapamiento (y se descarta si no toca ninguna).
        for p in todas:
            k = next((i for i in ks if partes[i][0] < p["fin"] <= partes[i][1]), None)
            if k is None:
                solapes = {i: min(partes[i][1], p["fin"]) - max(partes[i][0], p["ini"]) for i in ks}
                mejor = max(solapes, key=solapes.get)
                if solapes[mejor] <= 0.05:
                    continue
                k = mejor
            ini, fin = partes[k]
            # no antes del inicio de la parte
            palabras.append({"w": p["w"], "t": round((offsets[k] + min(max(p["ini"], ini), fin) - ini) / speed, 3)})
    palabras.sort(key=lambda x: x["t"])  # las partes pueden ir en otro orden que la grabación
    tiempos.append({"id": corte["id"], "dur": round(dur, 3), "palabras": palabras})

(video / "audio" / "voz-tiempos.json").write_text(json.dumps(tiempos, ensure_ascii=False, indent=1), encoding="utf-8")
