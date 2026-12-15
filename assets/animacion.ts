import {Easing, interpolate} from 'remotion';

// Movimiento del estilo minimalista: entradas y salidas cortas con easing, nada de rebotes (docs/estilo-visual.md).

/** 0..1 entre `desde` y `desde + dur`, con salida suave. */
export const entrada = (frame: number, desde: number, dur = 12) =>
  interpolate(frame, [desde, desde + dur], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/** 1..0 entre `desde` y `desde + dur`. */
export const salida = (frame: number, desde: number, dur = 10) => 1 - entrada(frame, desde, dur);

/** Valor que pasa de un keyframe al siguiente con easing (para punteros que se mueven de un commit a otro). */
export const mover = (frame: number, kf: {f: number; v: number}[], dur = 14) => {
  let v = kf[0].v;
  for (let k = 1; k < kf.length; k++) {
    if (frame >= kf[k].f) v = kf[k - 1].v + (kf[k].v - kf[k - 1].v) * entrada(frame, kf[k].f, dur);
  }
  return v;
};

/** Índice del último paso ya iniciado (-1 si ninguno). */
export const pasoActual = (frame: number, inicios: number[]) => inicios.reduce((acc, f, k) => (frame >= f ? k : acc), -1);
