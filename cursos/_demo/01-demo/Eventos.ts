import {ESC, rel} from './Tiempos';

// Eventos de cada escena en frames relativos a su escena, anclados a una palabra: rel(ESC.escena, clip, palabra).
// Para mover algo se cambia la palabra. Las escenas, la terminal y los SFX leen de acá.
export const EVENTOS = {
  titulo: {
    objetivo: rel(ESC.titulo, '01', 'subir'),
  },
  clonar: {
    clone: rel(ESC.clonar, '02', 'clonás'),
    copia: rel(ESC.clonar, '02', 'copia'),
  },
  commit: {
    archivo: rel(ESC.commit, '03', 'archivo'),
    add: rel(ESC.commit, '03', 'staging'),
    commit: rel(ESC.commit, '03', 'guardás'),
  },
  push: {
    push: rel(ESC.push, '04', 'push'),
    equipo: rel(ESC.push, '04', 'historial'),
  },
  resumen: {
    items: [rel(ESC.resumen, '05', 'clone'), rel(ESC.resumen, '05', 'add'), rel(ESC.resumen, '05', 'commit'), rel(ESC.resumen, '05', 'push')],
  },
};

/** Comandos que se ven en la terminal: el validador (E08) exige que estén en verificacion.json. */
export const COMANDOS = [
  'git clone https://github.com/equipo/web.git',
  'git status --short',
  'git add index.html',
  'git commit -m "Agrega la portada"',
  'git push origin main',
  'git log --oneline',
] as const;
