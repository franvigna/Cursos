import React from 'react';
import {useCurrentFrame} from 'remotion';
import {entrada} from '../animacion';
import {mono} from './fonts';
import {useFormato} from './formato';
import {colors, tipo} from './theme';

export type LineaTerminal =
  /** Comando que se tipea a partir del frame `desde`. */
  | {cmd: string; desde: number}
  /** Salida que aparece entera en `desde`. `tono` colorea la línea (error, ok, apagado). */
  | {texto: string; desde: number; tono?: 'error' | 'ok' | 'apagado' | 'acento'};

type Props = {
  lineas: LineaTerminal[];
  /** Texto del prompt, por ejemplo "~/web (main)". */
  prompt?: string;
  /** Rótulo de la ventana, por ejemplo "Ana" o "Terminal". */
  titulo?: string;
  /** Caracteres por frame al tipear. */
  velocidad?: number;
  /** Máximo de líneas visibles: las viejas se van hacia arriba. Por defecto, según el formato. */
  maxLineas?: number;
};

/** Cuántos frames tarda en tiparse un comando (para encadenar la salida justo después). */
export const duracionTipeo = (cmd: string, velocidad = 1.4) => Math.ceil(cmd.length / velocidad);

/**
 * Terminal minimalista. Las salidas tienen que venir de `verificacion.json` (helper `crearSalidas` de
 * assets/verificacion.ts): nunca se escribe a mano lo que "devolvería" un comando.
 */
export const Terminal: React.FC<Props> = ({lineas, prompt = '$', titulo = 'Terminal', velocidad = 1.4, maxLineas}) => {
  const frame = useCurrentFrame();
  const f = useFormato();
  const fs = tipo[f].terminal;
  const max = maxLineas ?? (f === 'desktop' ? 15 : 14);
  const visibles = lineas.filter((l) => frame >= l.desde);
  const desde = Math.max(0, visibles.length - max);
  const tonos = {error: colors.error, ok: colors.ok, apagado: colors.secundario, acento: colors.acento};
  const ultimo = visibles[visibles.length - 1];
  const cursorOn = Math.floor(frame / 15) % 2 === 0;
  return (
    <div style={{width: '100%', height: '100%', background: colors.superficie, border: `1px solid ${colors.borde}`, borderRadius: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column', opacity: entrada(frame, 0, 10)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '14px 22px', borderBottom: `1px solid ${colors.borde}`}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: colors.apagado}} />
        ))}
        <span style={{marginLeft: 12, fontFamily: mono, fontSize: fs * 0.75, color: colors.secundario}}>{titulo}</span>
      </div>
      <div style={{flex: 1, padding: '18px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', gap: fs * 0.32}}>
        {visibles.slice(desde).map((l, i) => {
          if ('cmd' in l) {
            const n = Math.min(l.cmd.length, Math.floor((frame - l.desde) * velocidad));
            const tipeando = l === ultimo;
            return (
              <div key={`${desde + i}`} style={{fontFamily: mono, fontSize: fs, color: colors.texto, whiteSpace: 'pre-wrap', wordBreak: 'break-all'}}>
                <span style={{color: colors.acento}}>{prompt} </span>
                {l.cmd.slice(0, n)}
                {tipeando && cursorOn && <span style={{color: colors.acento}}>▍</span>}
              </div>
            );
          }
          return (
            <div key={`${desde + i}`} style={{fontFamily: mono, fontSize: fs * 0.92, color: l.tono ? tonos[l.tono] : colors.secundario, whiteSpace: 'pre-wrap', opacity: entrada(frame, l.desde, 6)}}>
              {l.texto || ' '}
            </div>
          );
        })}
      </div>
    </div>
  );
};
