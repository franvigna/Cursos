import React from 'react';
import {useCurrentFrame} from 'remotion';
import {entrada, mover} from '../animacion';
import {mono, sans} from '../ui/fonts';
import {colors, ramas as coloresRama} from '../ui/theme';

export type CommitG = {
  id: string;
  /** Rama en cuyo carril se dibuja. */
  rama: string;
  /** Ids de los padres (dos en un merge). */
  padres?: string[];
  /** Frame (relativo a la escena) en que aparece. */
  desde: number;
  /** Rótulo corto bajo el commit (hash abreviado del log o mensaje). */
  texto?: string;
  tono?: 'error' | 'ok';
};

export type RamaG = {nombre: string; carril: number; /** índice en `ramas` de theme.ts */ color?: number};

type Props = {
  ramas: RamaG[];
  /** En orden de columna: el commit i va en la columna i. */
  commits: CommitG[];
  /**
   * Dónde apunta cada rama a lo largo del tiempo. Si una rama no figura, apunta a su último commit visible.
   * Sirve para fast-forward: la etiqueta se desliza al commit nuevo sin crear uno.
   */
  punteros?: {rama: string; pasos: {f: number; commit: string}[]}[];
  /** A qué rama apunta HEAD a lo largo del tiempo. */
  head?: {f: number; rama: string}[];
  /** Commit resaltado con el acento (lo que se mira ahora). */
  foco?: {commit: string; desde: number; hasta?: number}[];
};

const DX = 150;
const DY = 160;
const R = 24;
const M = 70;

/**
 * Grafo de commits declarado como datos (docs/estilo-visual.md): carriles por rama, líneas que crecen, etiquetas
 * de rama que se mueven, HEAD. SVG con viewBox: escala solo dentro del slot del Layout.
 */
export const GrafoCommits: React.FC<Props> = ({ramas, commits, punteros = [], head = [], foco = []}) => {
  const frame = useCurrentFrame();
  const carriles = Math.max(...ramas.map((r) => r.carril)) + 1;
  // tamaño mínimo: con pocos commits el grafo no se agiganta; el contenido queda centrado
  const anchoReal = M * 2 + (commits.length - 1) * DX + 140;
  const altoReal = M * 2 + 120 + (carriles - 1) * DY + 50;
  const ancho = Math.max(anchoReal, 900);
  const alto = Math.max(altoReal, 520);
  const ox = (ancho - anchoReal) / 2;
  const oy = (alto - altoReal) / 2;
  const rama = Object.fromEntries(ramas.map((r) => [r.nombre, r]));
  const col = Object.fromEntries(commits.map((c, i) => [c.id, i]));
  const pos = (id: string) => {
    const c = commits[col[id]];
    if (!c) throw new Error(`GrafoCommits: no existe el commit "${id}"`);
    return {x: ox + M + col[id] * DX, y: oy + M + 120 + rama[c.rama].carril * DY};
  };
  const color = (r: string) => coloresRama[rama[r]?.color ?? rama[r]?.carril ?? 0];

  // dónde está cada etiqueta de rama en este frame
  const etiquetas = ramas
    .map((r) => {
      const p = punteros.find((x) => x.rama === r.nombre);
      if (p) {
        const pasos = p.pasos.filter((s) => s.f <= frame);
        if (pasos.length === 0) return null;
        const kf = p.pasos.map((s) => ({f: s.f, v: pos(s.commit).x}));
        const kfy = p.pasos.map((s) => ({f: s.f, v: pos(s.commit).y}));
        return {r, x: mover(frame, kf), y: mover(frame, kfy), desde: p.pasos[0].f};
      }
      const visibles = commits.filter((c) => c.rama === r.nombre && c.desde <= frame);
      if (visibles.length === 0) return null;
      const ult = visibles[visibles.length - 1];
      const primero = commits.find((c) => c.rama === r.nombre)!;
      const kf = visibles.map((c) => ({f: c.desde, v: pos(c.id).x}));
      return {r, x: mover(frame, kf), y: pos(ult.id).y, desde: primero.desde};
    })
    .filter(Boolean) as {r: RamaG; x: number; y: number; desde: number}[];
  // etiquetas que caen en el mismo commit se apilan hacia arriba
  const apiladas = etiquetas.map((e, i) => ({...e, nivel: etiquetas.slice(0, i).filter((o) => Math.abs(o.x - e.x) < 40 && Math.abs(o.y - e.y) < 10).length}));
  const headActual = [...head].filter((h) => h.f <= frame).pop();

  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} style={{width: '100%', height: '100%'}} preserveAspectRatio="xMidYMid meet">
      {commits.flatMap((c) =>
        (c.padres ?? []).map((pid) => {
          const a = pos(pid);
          const b = pos(c.id);
          const d = a.y === b.y ? `M ${a.x} ${a.y} L ${b.x} ${b.y}` : `M ${a.x} ${a.y} C ${a.x + DX * 0.6} ${a.y}, ${b.x - DX * 0.6} ${b.y}, ${b.x} ${b.y}`;
          const p = entrada(frame, c.desde - 8, 12);
          return <path key={`${pid}-${c.id}`} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} fill="none" stroke={color(c.rama)} strokeWidth={5} opacity={0.8} />;
        }),
      )}
      {commits.map((c) => {
        const {x, y} = pos(c.id);
        const p = entrada(frame, c.desde, 10);
        const enFoco = foco.some((f) => f.commit === c.id && frame >= f.desde && (f.hasta === undefined || frame < f.hasta));
        const borde = c.tono === 'error' ? colors.error : c.tono === 'ok' ? colors.ok : color(c.rama);
        return (
          <g key={c.id} opacity={p} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`}>
            {enFoco && <circle r={R + 12} fill="none" stroke={colors.acento} strokeWidth={4} />}
            <circle r={R} fill={colors.fondo} stroke={borde} strokeWidth={6} />
            {c.texto && (
              <text y={R + 40} textAnchor="middle" fontFamily={mono} fontSize={24} fill={colors.secundario}>
                {c.texto}
              </text>
            )}
          </g>
        );
      })}
      {apiladas.map((e) => {
        const y = e.y - R - 34 - e.nivel * 50;
        const w = e.r.nombre.length * 15 + 36;
        const esHead = headActual?.rama === e.r.nombre;
        const p = entrada(frame, e.desde, 10);
        return (
          <g key={e.r.nombre} opacity={p}>
            <rect x={e.x - w / 2} y={y - 22} width={w} height={40} rx={20} fill={color(e.r.nombre)} />
            <text x={e.x} y={y + 7} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={24} fill={colors.fondo}>
              {e.r.nombre}
            </text>
            {esHead && (
              <text x={e.x + w / 2 + 14} y={y + 7} fontFamily={mono} fontWeight={600} fontSize={22} fill={colors.acento}>
                ← HEAD
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};
