import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {entrada} from '../animacion';
import {sans} from './fonts';
import {useFormato, ZONAS} from './formato';
import {colors, tipo} from './theme';

type Props = {
  /** Nombre corto del curso ("Git y GitHub"). */
  curso: string;
  /** Número y título corto del capítulo ("03 · El ciclo básico"). */
  capitulo: string;
  /** Frame desde el que aparece el encabezado (después de la tarjeta de título). */
  encabezadoDesde?: number;
  children?: React.ReactNode;
};

/** Fondo fijo de todo capítulo: grafito liso, encabezado discreto y una línea de progreso arriba. */
export const Marco: React.FC<Props> = ({curso, capitulo, encabezadoDesde = 0, children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const f = useFormato();
  const z = ZONAS[f].encabezado;
  const progreso = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  return (
    <AbsoluteFill style={{background: colors.fondo}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${progreso * 100}%`, background: colors.acento, opacity: 0.85}} />
      {frame >= encabezadoDesde && (
        <div style={{opacity: entrada(frame, encabezadoDesde), position: 'absolute', left: z.x, top: z.y, width: z.w, height: z.h, display: 'flex', alignItems: 'center', gap: 16, fontFamily: sans, fontSize: tipo[f].encabezado, letterSpacing: 0.4}}>
          <span style={{color: colors.acento, fontWeight: 700}}>{curso}</span>
          <span style={{color: colors.apagado}}>/</span>
          <span style={{color: colors.secundario, fontWeight: 600}}>{capitulo}</span>
        </div>
      )}
      {children}
    </AbsoluteFill>
  );
};
