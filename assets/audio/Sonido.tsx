import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

/** Clip de voz (audio/voz-NN.wav) que arranca en `desde` (frame global). `carpeta` = "<curso>/<NN-slug>/audio". */
export const Voz: React.FC<{carpeta: string; id: string; desde: number}> = ({carpeta, id, desde}) => (
  <Sequence from={desde}>
    <Audio src={staticFile(`${carpeta}/voz-${id}.wav`)} volume={1} />
  </Sequence>
);

/** Efecto de sonido discreto (assets compartidos en cursos/_sfx/<nombre>.wav) en el frame `en`. */
export const Sfx: React.FC<{nombre: 'tecla' | 'click' | 'paso'; en: number; volumen?: number}> = ({nombre, en, volumen = 0.25}) => (
  <Sequence from={en} durationInFrames={30}>
    <Audio src={staticFile(`_sfx/${nombre}.wav`)} volume={volumen} />
  </Sequence>
);
