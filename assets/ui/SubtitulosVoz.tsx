import React from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import {entrada} from '../animacion';
import {sans} from './fonts';
import {useFormato, ZONAS} from './formato';
import {colors, tipo} from './theme';

export type Cap = {
  clip: string;
  /** Palabra del clip (o segundo) donde entra el subtítulo. */
  desde: string | number;
  /** Si la palabra se repite en el clip: cuál aparición (0 = la primera). */
  n?: number;
  /** Lo que se dice, con tildes y signos (Whisper no los pone). */
  texto: string;
  /** Palabras en color acento (comandos, términos del glosario). */
  hl?: string[];
  /** Términos que Whisper transcribe mal (comandos en inglés): E02 no los compara con la voz. */
  sinVerificar?: boolean;
};

type Props = {
  caps: Cap[];
  /** `fr` y `finClip` de la línea de tiempo del capítulo (assets/tiempos.ts). */
  fr: (clip: string, palabra: string | number, n?: number) => number;
  finClip: (clip: string) => number;
  /** Frame final del video: el último subtítulo dura hasta ahí. */
  finVideo: number;
  /** Clip cuyo último subtítulo se queda hasta el final. */
  ultimoClip: string;
  escala?: number;
};

const limpiar = (w: string) => w.replace(/[.,;:¿?¡!()"]/g, '');
/** Palabras resaltadas: cada frase de `hl` aporta todas sus palabras. */
const resaltadas = (hl: string[]) => new Set(hl.flatMap((h) => h.split(' ').map(limpiar)));

const Subtitulo: React.FC<{texto: string; hl: string[]; escala: number}> = ({texto, hl, escala}) => {
  const frame = useCurrentFrame();
  const f = useFormato();
  const z = ZONAS[f].subtitulos;
  const p = entrada(frame, 0, 6);
  const hls = resaltadas(hl);
  return (
    <div style={{position: 'absolute', left: z.x, top: z.y, width: z.w, height: z.h, display: 'flex', alignItems: 'flex-start', justifyContent: 'center'}}>
      <div style={{maxWidth: z.w, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: Math.round(tipo[f].subtitulo * escala), lineHeight: 1.3, color: colors.texto, opacity: p, transform: `translateY(${(1 - p) * 8}px)`}}>
        {texto.split(' ').map((w, i) => (
          <span key={i} style={{color: hls.has(limpiar(w)) ? colors.acento : colors.texto}}>
            {w}{' '}
          </span>
        ))}
      </div>
    </div>
  );
};

/** Subtítulos sincronizados con la voz: cada uno dura hasta que entra el siguiente del mismo clip. */
export const SubtitulosVoz: React.FC<Props> = ({caps, fr, finClip, finVideo, ultimoClip, escala = 1}) => (
  <>
    {caps.map((c, i) => {
      const de = fr(c.clip, c.desde, c.n);
      const sig = caps[i + 1];
      const a = sig && sig.clip === c.clip ? fr(sig.clip, sig.desde, sig.n) : c.clip === ultimoClip ? finVideo : finClip(c.clip) + 6;
      if (sig && sig.clip === c.clip && a <= de) throw new Error(`Subtítulos: "${sig.texto}" entra antes que "${c.texto}" en el clip ${c.clip} (¿falta el índice n de una palabra repetida?)`);
      return (
        <Sequence key={`${c.clip}-${de}`} from={de} durationInFrames={Math.max(1, a - de)}>
          <Subtitulo texto={c.texto} hl={c.hl ?? []} escala={escala} />
        </Sequence>
      );
    })}
  </>
);
