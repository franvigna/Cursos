import React from 'react';
import * as demo01 from './_demo/01-demo/Capitulo';

// Registro de capítulos que se pueden renderizar. Un capítulo entra acá recién cuando tiene la voz grabada y cortada
// (antes no hay línea de tiempo). `id` = <curso>-<NN> (sin el guion bajo de _demo). Ver docs/pipeline.md.
export type CapituloRegistrado = {id: string; Componente: React.FC; duracion: number; fps: number};

const cap = (id: string, m: {Capitulo: React.FC; DURACION_FRAMES: number; FPS: number}): CapituloRegistrado => ({id, Componente: m.Capitulo, duracion: m.DURACION_FRAMES, fps: m.FPS});

export const CAPITULOS: CapituloRegistrado[] = [cap('demo-01', demo01)];
