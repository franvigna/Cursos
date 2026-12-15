import {ESC, rel} from './Tiempos';

// Eventos de cada escena en frames relativos a su escena, anclados a una palabra: rel(ESC.escena, clip, palabra).
// Para mover algo se cambia la palabra. Escenas, terminal y SFX leen de acá.
export const EVENTOS = {
  titulo: {
    objetivo: rel(ESC.titulo, '01', 0),
  },
};

/** Comandos que se ven en la terminal: el validador (E08) exige que estén en verificacion.json. */
export const COMANDOS: readonly string[] = [];
