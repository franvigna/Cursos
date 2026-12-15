import React from 'react';
import {Composition} from 'remotion';
import {FORMATOS, Formato} from '../../assets/ui/formato';
import {CAPITULOS} from '../../cursos/registro';

// Cada capítulo del registro da dos composiciones con la misma voz y las mismas escenas:
// <curso>-<NN>-desktop (1920x1080) y <curso>-<NN>-mobile (1080x1920). Ver docs/formatos.md.
export const Root: React.FC = () => (
  <>
    {CAPITULOS.flatMap((c) =>
      (Object.keys(FORMATOS) as Formato[]).map((f) => (
        <Composition key={`${c.id}-${f}`} id={`${c.id}-${f}`} component={c.Componente} durationInFrames={c.duracion} fps={c.fps} width={FORMATOS[f].width} height={FORMATOS[f].height} />
      )),
    )}
  </>
);
