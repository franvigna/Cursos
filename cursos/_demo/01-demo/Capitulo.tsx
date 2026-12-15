import React from 'react';
import {CapituloBase} from '../../../assets/CapituloBase';
import {EscenaClonar, EscenaCommit, EscenaPush, EscenaResumen, EscenaTitulo} from './Escenas';
import {EVENTOS} from './Eventos';
import {CAPS} from './Subtitulos';
import {CLIP, DUR, DURACION_FRAMES, ESC, finClip, FPS, fr} from './Tiempos';

export {DURACION_FRAMES, FPS};

export const Capitulo: React.FC = () => (
  <CapituloBase
    curso="Demo"
    capitulo="01 · Tu primer cambio"
    carpeta="_demo/01-demo/audio"
    encabezadoDesde={ESC.clonar}
    linea={{CLIP, fr, finClip}}
    caps={CAPS}
    duracion={DURACION_FRAMES}
    escenas={[
      {id: 'titulo', desde: ESC.titulo, dur: DUR.titulo, el: <EscenaTitulo />},
      {id: 'clonar', desde: ESC.clonar, dur: DUR.clonar, el: <EscenaClonar />},
      {id: 'commit', desde: ESC.commit, dur: DUR.commit, el: <EscenaCommit />},
      {id: 'push', desde: ESC.push, dur: DUR.push, el: <EscenaPush />},
      {id: 'resumen', desde: ESC.resumen, dur: DUR.resumen, el: <EscenaResumen />},
    ]}
    sfx={[
      {nombre: 'tecla', en: ESC.commit + EVENTOS.commit.add},
      {nombre: 'tecla', en: ESC.commit + EVENTOS.commit.commit},
      {nombre: 'click', en: ESC.push + EVENTOS.push.push},
    ]}
  />
);
