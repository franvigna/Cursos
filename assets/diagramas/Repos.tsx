import React from 'react';
import {useCurrentFrame} from 'remotion';
import {entrada, salida} from '../animacion';
import {mono, sans} from '../ui/fonts';
import {colors} from '../ui/theme';

export type CajaRepo = 'trabajo' | 'staging' | 'local' | 'remoto';

type Tono = 'error' | 'ok' | 'acento';

type Props = {
  /** Cajas que se ven (por defecto, las cuatro). */
  visibles?: CajaRepo[];
  /** Nombres a mostrar (por defecto: Carpeta de trabajo, Staging, Repositorio local, GitHub · origin). */
  nombres?: Partial<Record<CajaRepo, string>>;
  /** Flechas con el comando que mueve los cambios, cada una con su frame de entrada (anclado a la voz). */
  flechas?: {de: CajaRepo; a: CajaRepo; texto: string; desde: number; hasta?: number; tono?: Tono}[];
  /** Archivos (o commits) como fichas dentro de una caja, entre `desde` y `hasta`. */
  fichas?: {caja: CajaRepo; texto: string; desde: number; hasta?: number; tono?: Tono}[];
  /** Caja resaltada con el acento. */
  foco?: {caja: CajaRepo; desde: number; hasta?: number}[];
};

const CAJAS: Record<CajaRepo, {x: number; y: number; w: number; h: number}> = {
  remoto: {x: 300, y: 20, w: 400, h: 170},
  trabajo: {x: 35, y: 340, w: 225, h: 270},
  staging: {x: 387, y: 340, w: 225, h: 270},
  local: {x: 740, y: 340, w: 225, h: 270},
};
/** Marco punteado "Tu computadora" alrededor de las cajas locales. */
const MARCO = {x: 20, y: 280, w: 960, h: 350};
const NOMBRES: Record<CajaRepo, string> = {trabajo: 'Carpeta de trabajo', staging: 'Staging', local: 'Repositorio local', remoto: 'GitHub · origin'};

const centro = (c: CajaRepo) => ({x: CAJAS[c].x + CAJAS[c].w / 2, y: CAJAS[c].y + CAJAS[c].h / 2});

/** Punto donde el segmento desde el centro de la caja hacia `hacia` cruza su borde. */
const borde = (c: CajaRepo, hacia: {x: number; y: number}) => {
  const k = CAJAS[c];
  const o = centro(c);
  const dx = hacia.x - o.x;
  const dy = hacia.y - o.y;
  const t = Math.min(dx ? k.w / 2 / Math.abs(dx) : Infinity, dy ? k.h / 2 / Math.abs(dy) : Infinity);
  return {x: o.x + dx * t, y: o.y + dy * t};
};

/**
 * Las cuatro áreas de Git (carpeta de trabajo, staging, repositorio local, remoto) y los comandos que mueven
 * cambios entre ellas. SVG con viewBox 1000x640: escala solo dentro del slot del Layout.
 */
export const Repos: React.FC<Props> = ({visibles = ['trabajo', 'staging', 'local', 'remoto'], nombres = {}, flechas = [], fichas = [], foco = []}) => {
  const frame = useCurrentFrame();
  const tonos: Record<Tono, string> = {error: colors.error, ok: colors.ok, acento: colors.acento};
  const vivo = (desde: number, hasta?: number) => entrada(frame, desde) * (hasta === undefined ? 1 : salida(frame, hasta));
  const hayLocal = visibles.some((v) => v !== 'remoto');
  // el viewBox se ajusta a lo visible: sin el remoto no queda un hueco arriba
  const y0 = visibles.includes('remoto') ? 0 : MARCO.y - 20;
  const y1 = hayLocal ? MARCO.y + MARCO.h + 10 : CAJAS.remoto.y + CAJAS.remoto.h + 20;
  return (
    <svg viewBox={`0 ${y0} 1000 ${y1 - y0}`} style={{width: '100%', height: '100%'}} preserveAspectRatio="xMidYMid meet">
      <defs>
        {Object.entries({base: colors.secundario, ...tonos}).map(([k, c]) => (
          <marker key={k} id={`punta-${k}`} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={c} />
          </marker>
        ))}
      </defs>
      {hayLocal && (
        <g>
          <rect x={MARCO.x} y={MARCO.y} width={MARCO.w} height={MARCO.h} rx={22} fill="none" stroke={colors.borde} strokeWidth={2} strokeDasharray="10 10" />
          <text x={MARCO.x + 20} y={MARCO.y + 32} fontFamily={sans} fontSize={22} fontWeight={600} fill={colors.secundario}>
            Tu computadora
          </text>
        </g>
      )}
      {visibles.map((c) => {
        const k = CAJAS[c];
        const enFoco = foco.some((f) => f.caja === c && frame >= f.desde && (f.hasta === undefined || frame < f.hasta));
        return (
          <g key={c}>
            <rect x={k.x} y={k.y} width={k.w} height={k.h} rx={18} fill={colors.superficie} stroke={enFoco ? colors.acento : colors.borde} strokeWidth={enFoco ? 4 : 2} />
            <text x={k.x + 18} y={k.y + 40} fontFamily={sans} fontSize={21} fontWeight={700} fill={enFoco ? colors.acento : colors.texto}>
              {nombres[c] ?? NOMBRES[c]}
            </text>
          </g>
        );
      })}
      {visibles.map((c) =>
        fichas
          .filter((f) => f.caja === c && frame >= f.desde && (f.hasta === undefined || frame < f.hasta + 10))
          .map((f, i) => {
            const k = CAJAS[c];
            const p = vivo(f.desde, f.hasta);
            const col = f.tono ? tonos[f.tono] : colors.secundario;
            return (
              <g key={`${c}-${f.texto}-${f.desde}`} opacity={p} transform={`translate(0 ${(1 - p) * 10})`}>
                <rect x={k.x + 16} y={k.y + 66 + i * 52} width={k.w - 32} height={42} rx={8} fill={colors.fondo} stroke={col} strokeWidth={2} />
                <text x={k.x + 30} y={k.y + 95 + i * 52} fontFamily={mono} fontSize={21} fill={f.tono ? col : colors.texto}>
                  {f.texto}
                </text>
              </g>
            );
          }),
      )}
      {flechas.map((fl, i) => {
        const ida = flechas.some((o) => o.de === fl.a && o.a === fl.de);
        const ca = centro(fl.de);
        const cb = centro(fl.a);
        const largo = Math.hypot(cb.x - ca.x, cb.y - ca.y);
        // si hay flecha de vuelta, cada una se corre a un costado para no pisarse
        const nx = ida ? (-(cb.y - ca.y) / largo) * 26 : 0;
        const ny = ida ? ((cb.x - ca.x) / largo) * 26 : 0;
        const a = borde(fl.de, cb);
        const b = borde(fl.a, ca);
        const p = entrada(frame, fl.desde, 14);
        const op = fl.hasta === undefined ? 1 : salida(frame, fl.hasta);
        const col = fl.tono ? tonos[fl.tono] : colors.secundario;
        // el rótulo va al costado de la línea (arriba si es horizontal), nunca encima de la punta
        const horizontal = Math.abs(cb.x - ca.x) > Math.abs(cb.y - ca.y);
        const mx = (a.x + b.x) / 2 + (horizontal ? 0 : nx * 2.6 || 0) + (!horizontal && !ida ? 90 : 0);
        const my = (a.y + b.y) / 2 + (horizontal ? -26 : ny * 2.6);
        return (
          <g key={i} opacity={op * Math.min(1, p * 3)}>
            <path d={`M ${a.x + nx} ${a.y + ny} L ${b.x + nx} ${b.y + ny}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} stroke={col} strokeWidth={4} fill="none" markerEnd={p > 0.95 ? `url(#punta-${fl.tono ?? 'base'})` : undefined} />
            <text x={mx} y={my + 8} textAnchor="middle" fontFamily={mono} fontWeight={600} fontSize={21} fill={fl.tono ? col : colors.texto} opacity={p} stroke={colors.fondo} strokeWidth={8} paintOrder="stroke">
              {fl.texto}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
