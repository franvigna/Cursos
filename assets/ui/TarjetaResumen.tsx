import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {entrada} from '../animacion';
import {mono, sans} from './fonts';
import {useFormato, ZONAS} from './formato';
import {colors, tipo} from './theme';

type Props = {
  /** Comandos o ideas del capítulo, cada uno con su frame de entrada (anclado a la voz). */
  items: {cmd: string; desc: string; desde: number}[];
  /** Lo que viene en el próximo capítulo (una línea). */
  proximo?: {texto: string; desde: number};
  titulo?: string;
};

/** Cierre del capítulo: los comandos que se vieron, con una línea de qué hace cada uno. */
export const TarjetaResumen: React.FC<Props> = ({items, proximo, titulo = 'En resumen'}) => {
  const frame = useCurrentFrame();
  const f = useFormato();
  const t = tipo[f];
  const z = ZONAS[f].principal;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: z.x, top: z.y, width: z.w, height: z.h, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: f === 'desktop' ? 26 : 34, fontFamily: sans}}>
        <div style={{color: colors.secundario, fontSize: t.cuerpo * 0.8, fontWeight: 600, letterSpacing: 1, opacity: entrada(frame, 0)}}>{titulo.toUpperCase()}</div>
        {items.map((it, i) => {
          const p = entrada(frame, it.desde);
          return (
            <div key={i} style={{display: 'flex', flexDirection: f === 'desktop' ? 'row' : 'column', alignItems: f === 'desktop' ? 'baseline' : 'flex-start', gap: f === 'desktop' ? 36 : 8, opacity: p, transform: `translateX(${(1 - p) * 30}px)`}}>
              <div style={{fontFamily: mono, fontSize: t.terminal * 1.15, color: colors.acento, minWidth: f === 'desktop' ? 520 : undefined}}>{it.cmd}</div>
              <div style={{fontSize: t.cuerpo * 0.9, color: colors.texto}}>{it.desc}</div>
            </div>
          );
        })}
        {proximo && (
          <div style={{marginTop: 24, paddingTop: 24, borderTop: `1px solid ${colors.borde}`, color: colors.secundario, fontSize: t.cuerpo * 0.85, opacity: entrada(frame, proximo.desde)}}>
            Próximo capítulo: <span style={{color: colors.texto, fontWeight: 600}}>{proximo.texto}</span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
