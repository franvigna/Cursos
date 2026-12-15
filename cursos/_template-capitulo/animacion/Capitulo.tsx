import React from 'react';
import {CapituloBase} from '../../../assets/CapituloBase';
import {EscenaTitulo} from './Escenas';
import {CAPS} from './Subtitulos';
import {CLIP, DUR, DURACION_FRAMES, ESC, finClip, FPS, fr} from './Tiempos';

export {DURACION_FRAMES, FPS};

export const Capitulo: React.FC = () => (
  <CapituloBase
    curso="__CURSO__"
    capitulo="__NN__ · __TITULO__"
    carpeta="__CARPETA__/audio"
    encabezadoDesde={DUR.titulo}
    linea={{CLIP, fr, finClip}}
    caps={CAPS}
    duracion={DURACION_FRAMES}
    escenas={[{id: 'titulo', desde: ESC.titulo, dur: DUR.titulo, el: <EscenaTitulo />}]}
  />
);
