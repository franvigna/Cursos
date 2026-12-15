import React from 'react';
import {Sequence} from 'remotion';
import {Sfx, Voz} from './audio/Sonido';
import {Marco} from './ui/Marco';
import {Cap, SubtitulosVoz} from './ui/SubtitulosVoz';
import {Transicion} from './ui/Transicion';

export type EscenaCap = {id: string; desde: number; dur: number; el: React.ReactNode};

type Props = {
  curso: string;
  /** "03 · El ciclo básico" */
  capitulo: string;
  /** "<curso>/<NN-slug>/audio" */
  carpeta: string;
  escenas: EscenaCap[];
  caps: Cap[];
  linea: {CLIP: Record<string, {desde: number}>; fr: (c: string, p: string | number, n?: number) => number; finClip: (c: string) => number};
  duracion: number;
  /** El encabezado aparece desde este frame (después de la tarjeta de título). */
  encabezadoDesde?: number;
  sfx?: {nombre: 'tecla' | 'click' | 'paso'; en: number; volumen?: number}[];
};

/**
 * Esqueleto común de todo capítulo: marco, escenas en secuencia con fundido en cada corte, voz, subtítulos y SFX.
 * Cada capítulo solo declara sus escenas (Escenas.tsx) y los datos de tiempo, subtítulos y eventos.
 */
export const CapituloBase: React.FC<Props> = ({curso, capitulo, carpeta, escenas, caps, linea, duracion, encabezadoDesde = 0, sfx = []}) => {
  const ids = Object.keys(linea.CLIP);
  const ultimo = ids[ids.length - 1];
  return (
    <Marco curso={curso} capitulo={capitulo} encabezadoDesde={encabezadoDesde}>
      {escenas.map((e) => (
        <Sequence key={e.id} from={e.desde} durationInFrames={e.dur} name={e.id}>
          {e.el}
        </Sequence>
      ))}
      {escenas.slice(1).map((e) => (
        <Sequence key={`t-${e.id}`} from={e.desde - 6} durationInFrames={12} name={`corte ${e.id}`}>
          <Transicion dur={12} />
        </Sequence>
      ))}
      <SubtitulosVoz caps={caps} fr={linea.fr} finClip={linea.finClip} finVideo={duracion} ultimoClip={ultimo} />
      {ids.map((id) => (
        <Voz key={id} carpeta={carpeta} id={id} desde={linea.CLIP[id].desde} />
      ))}
      {sfx.map((s, i) => (
        <Sfx key={i} nombre={s.nombre} en={s.en} volumen={s.volumen} />
      ))}
    </Marco>
  );
};
