// Ubicación de capítulos: cursos/<curso>/<NN>-<slug>/. Lo usan verificar, validar, render y stills.
import {existsSync, readdirSync} from 'fs';
import path from 'path';

export const carpetaCapitulo = (curso, num) => {
  const base = path.join('cursos', curso);
  if (!existsSync(base)) throw new Error(`No existe el curso ${base}`);
  const nn = String(num).padStart(2, '0');
  const d = readdirSync(base).find((x) => x.startsWith(`${nn}-`));
  if (!d) throw new Error(`No existe el capítulo ${nn} en ${base}`);
  return path.join(base, d);
};

/** Id de composición de Remotion: <curso>-<NN>-<formato> (el curso _demo queda "demo"). */
export const idComposicion = (curso, num, formato) => `${curso.replace(/^_/, '')}-${String(num).padStart(2, '0')}-${formato}`;
