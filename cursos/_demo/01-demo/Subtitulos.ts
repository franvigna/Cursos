import type {Cap} from '../../../assets/ui/SubtitulosVoz';

// Subtítulos: lo que se dice, con tildes y signos. `desde` es una palabra del clip (audio/voz-tiempos.json) o un
// segundo; si la palabra se repite en el clip, agregar `n` (0 = primera). Se validan con npm run validar.
// Cortos (4 a 9 palabras): en mobile entran en dos líneas.
export const CAPS: Cap[] = [
  {clip: '01', desde: 0, texto: 'En este capítulo vas a subir', hl: []},
  {clip: '01', desde: 'tu', texto: 'tu primer cambio a GitHub.', hl: ['GitHub']},
  {clip: '02', desde: 0, texto: 'Primero clonás el repositorio:', hl: ['clonás']},
  {clip: '02', desde: 'te', texto: 'te queda una copia completa en tu computadora.', hl: ['copia completa']},
  {clip: '03', desde: 0, texto: 'Creás un archivo,', hl: []},
  {clip: '03', desde: 'lo', texto: 'lo agregás al staging con git add', hl: ['git add']},
  {clip: '03', desde: 'y', texto: 'y lo guardás con git commit.', hl: ['git commit']},
  {clip: '04', desde: 0, texto: 'Con git push lo subís a GitHub,', hl: ['git push']},
  {clip: '04', desde: 'y', texto: 'y el historial ya lo ve todo el equipo.', hl: ['todo el equipo']},
  {clip: '05', desde: 0, texto: 'En resumen: clone, add, commit y push.', hl: ['clone', 'add', 'commit', 'push']},
];
