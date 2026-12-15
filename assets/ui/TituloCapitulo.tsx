import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {entrada, salida} from '../animacion';
import {sans} from './fonts';
import {useFormato} from './formato';
import {colors, tipo} from './theme';

type Props = {
  curso: string;
  /** "Capítulo 3" */
  numero: string;
  titulo: string;
  /** Qué vas a poder hacer al terminar el capítulo, en una línea. */
  objetivo: string;
  /** Frame (relativo) en que aparece el objetivo: anclarlo a la palabra de la voz. */
  objetivoDesde?: number;
};

/** Tarjeta de apertura: curso, número, título y objetivo. Se va con fundido en sus últimos 10 frames. */
export const TituloCapitulo: React.FC<Props> = ({curso, numero, titulo, objetivo, objetivoDesde = 18}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const f = useFormato();
  const t = tipo[f];
  const fuera = salida(frame, durationInFrames - 10);
  const sube = (desde: number) => ({opacity: entrada(frame, desde) * fuera, transform: `translateY(${(1 - entrada(frame, desde)) * 24}px)`});
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: f === 'desktop' ? '0 200px' : '0 80px', fontFamily: sans}}>
      <div style={{...sube(0), color: colors.acento, fontSize: t.encabezado * 1.1, fontWeight: 700, letterSpacing: 1}}>
        {curso.toUpperCase()} · {numero.toUpperCase()}
      </div>
      <div style={{...sube(4), color: colors.texto, fontSize: t.titulo, fontWeight: 700, lineHeight: 1.08, marginTop: 24}}>{titulo}</div>
      <div style={{...sube(8), width: 120, height: 4, background: colors.acento, marginTop: 40}} />
      <div style={{...sube(objetivoDesde), color: colors.secundario, fontSize: t.cuerpo, fontWeight: 400, lineHeight: 1.35, marginTop: 40, maxWidth: 1200}}>{objetivo}</div>
    </AbsoluteFill>
  );
};
