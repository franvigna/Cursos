import tiempos from './audio/voz-tiempos.json';
import {ClipJson, crearLinea} from '../../../assets/tiempos';

// Línea de tiempo derivada de la voz grabada (audio/voz-tiempos.json, docs/audio.md). Acá solo se define cuándo
// arranca cada escena: cada una 6 frames antes de su primer clip (el fundido va centrado en el corte).

export const FPS = 30;
const GAP = 6; // silencio entre clips de la misma escena
const CORTE = 12; // antes del primer clip de una escena nueva

const ANTES: Record<string, number> = {
  '01': 10,
  // '03': CORTE,
};
void CORTE;

export const {CLIP, finClip, seg, fr, rel} = crearLinea(tiempos as ClipJson[], ANTES, GAP, FPS);

export const ESC = {
  titulo: 0,
  // concepto: CLIP['02'].desde - 6,
  // demo: CLIP['04'].desde - 6,
  // regla: CLIP['07'].desde - 6,
  // resumen: CLIP['08'].desde - 6,
};

const ULTIMO = Object.keys(CLIP).pop() ?? '01';
export const DURACION_FRAMES = CLIP[ULTIMO] ? finClip(ULTIMO) + 45 : 1;

const orden = Object.keys(ESC) as (keyof typeof ESC)[];
export const DUR = Object.fromEntries(orden.map((k, i) => [k, (i + 1 < orden.length ? ESC[orden[i + 1]] : DURACION_FRAMES) - ESC[k]])) as Record<keyof typeof ESC, number>;
