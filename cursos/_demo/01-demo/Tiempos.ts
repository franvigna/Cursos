import tiempos from './audio/voz-tiempos.json';
import {ClipJson, crearLinea} from '../../../assets/tiempos';

// Línea de tiempo derivada de la voz (audio/voz-tiempos.json, docs/audio.md). En el demo los tiempos son de muestra
// y los clips son silencio: sirve para probar la base sin grabar.

export const FPS = 30;
const GAP = 6; // silencio entre clips de la misma escena
const CORTE = 12; // antes del primer clip de una escena nueva

const ANTES: Record<string, number> = {'01': 10, '02': CORTE, '03': CORTE, '04': CORTE, '05': CORTE};

export const {CLIP, finClip, seg, fr, rel} = crearLinea(tiempos as ClipJson[], ANTES, GAP, FPS);

// Cada escena arranca 6 frames antes de su primer clip (el fundido va centrado en el corte).
export const ESC = {
  titulo: 0,
  clonar: CLIP['02'].desde - 6,
  commit: CLIP['03'].desde - 6,
  push: CLIP['04'].desde - 6,
  resumen: CLIP['05'].desde - 6,
};

export const DURACION_FRAMES = finClip('05') + 45;

const orden = Object.keys(ESC) as (keyof typeof ESC)[];
export const DUR = Object.fromEntries(orden.map((k, i) => [k, (i + 1 < orden.length ? ESC[orden[i + 1]] : DURACION_FRAMES) - ESC[k]])) as Record<keyof typeof ESC, number>;
