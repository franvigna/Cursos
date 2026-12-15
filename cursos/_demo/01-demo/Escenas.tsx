import React from 'react';
import {GrafoCommits} from '../../../assets/diagramas/GrafoCommits';
import {Repos} from '../../../assets/diagramas/Repos';
import {Layout} from '../../../assets/ui/Layout';
import {TarjetaResumen} from '../../../assets/ui/TarjetaResumen';
import {Terminal} from '../../../assets/ui/Terminal';
import {TituloCapitulo} from '../../../assets/ui/TituloCapitulo';
import {crearSalidas, PasoVerif} from '../../../assets/verificacion';
import {EVENTOS} from './Eventos';
import verif from './verificacion.json';

const {paso, bloque} = crearSalidas(verif as PasoVerif[]);
/** Hash real del commit, tal como lo dio verificacion.sh. */
const hash = paso('git log --oneline').salida[0].split(' ')[0];

export const EscenaTitulo: React.FC = () => (
  <TituloCapitulo curso="Demo" numero="Capítulo 1" titulo="Tu primer cambio en GitHub" objetivo="Clonar, guardar un cambio y subirlo para que lo vea el equipo." objetivoDesde={EVENTOS.titulo.objetivo} />
);

export const EscenaClonar: React.FC = () => {
  const E = EVENTOS.clonar;
  return (
    <Layout
      a={<Repos visibles={['remoto', 'trabajo', 'local']} flechas={[{de: 'remoto', a: 'local', texto: 'git clone', desde: E.clone, tono: 'acento'}]} fichas={[{caja: 'remoto', texto: 'web', desde: 0}, {caja: 'local', texto: 'web (copia)', desde: E.copia, tono: 'ok'}]} foco={[{caja: 'local', desde: E.copia}]} />}
      b={<Terminal titulo="Ana · ~" prompt="~ $" lineas={bloque('git clone https://github.com/equipo/web.git', E.clone - 6, {lineas: [0, 1]})} />}
    />
  );
};

export const EscenaCommit: React.FC = () => {
  const E = EVENTOS.commit;
  return (
    <Layout
      a={
        <Repos
          visibles={['trabajo', 'staging', 'local']}
          fichas={[
            {caja: 'trabajo', texto: 'index.html', desde: E.archivo, hasta: E.add},
            {caja: 'staging', texto: 'index.html', desde: E.add + 6, hasta: E.commit},
            {caja: 'local', texto: `${hash} portada`, desde: E.commit + 6, tono: 'ok'},
          ]}
          flechas={[
            {de: 'trabajo', a: 'staging', texto: 'git add', desde: E.add, tono: 'acento', hasta: E.commit},
            {de: 'staging', a: 'local', texto: 'git commit', desde: E.commit, tono: 'acento'},
          ]}
        />
      }
      b={<Terminal titulo="Ana · web" prompt="web $" lineas={[...bloque('git status --short', E.archivo), ...bloque('git add index.html', E.add), ...bloque('git commit -m "Agrega la portada"', E.commit)]} />}
    />
  );
};

export const EscenaPush: React.FC = () => {
  const E = EVENTOS.push;
  return (
    <Layout
      a={<GrafoCommits ramas={[{nombre: 'main', carril: 0}, {nombre: 'origin/main', carril: 0, color: 1}]} commits={[{id: 'c1', rama: 'main', desde: 0, texto: hash}]} punteros={[{rama: 'origin/main', pasos: [{f: E.push + 20, commit: 'c1'}]}]} head={[{f: 0, rama: 'main'}]} foco={[{commit: 'c1', desde: E.equipo}]} />}
      b={<Terminal titulo="Ana · web" prompt="web $" lineas={[...bloque('git push origin main', E.push - 4), ...bloque('git log --oneline', E.equipo)]} />}
    />
  );
};

export const EscenaResumen: React.FC = () => {
  const [a, b, c, d] = EVENTOS.resumen.items;
  return (
    <TarjetaResumen
      items={[
        {cmd: 'git clone <url>', desc: 'Copia el repo a tu compu', desde: a},
        {cmd: 'git add <archivo>', desc: 'Prepara el cambio', desde: b},
        {cmd: 'git commit -m "..."', desc: 'Lo guarda en tu repo', desde: c},
        {cmd: 'git push', desc: 'Lo sube a GitHub', desde: d},
      ]}
      proximo={{texto: 'Traer los cambios del equipo', desde: d + 20}}
    />
  );
};
