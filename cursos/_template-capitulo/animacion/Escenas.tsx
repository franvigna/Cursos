import React from 'react';
import {TituloCapitulo} from '../../../assets/ui/TituloCapitulo';
import {crearSalidas, PasoVerif} from '../../../assets/verificacion';
import {EVENTOS} from './Eventos';
import verif from './verificacion.json';

// Escenas del capítulo. Antes de construir algo, mirar assets/CATALOGO.md. Layout + Repos/GrafoCommits + Terminal
// cubren casi todo; la terminal SOLO muestra bloques de verificacion.json (bloque(cmd, desde)).
const {bloque} = crearSalidas(verif as PasoVerif[]);
void bloque;

export const EscenaTitulo: React.FC = () => (
  <TituloCapitulo curso="__CURSO__" numero="Capítulo __N__" titulo="__TITULO__" objetivo="[objetivo]" objetivoDesde={EVENTOS.titulo.objetivo} />
);
