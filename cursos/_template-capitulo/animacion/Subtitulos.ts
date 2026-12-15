import type {Cap} from '../../../assets/ui/SubtitulosVoz';

// Subtítulos: lo que SE DIJO (de la transcripción, no del guion), con tildes y signos. `desde` es una palabra del
// clip (audio/voz-tiempos.json) o un segundo; si la palabra se repite en el clip, agregar `n` (0 = primera).
// Cortos (4 a 9 palabras). Comandos y términos en inglés que Whisper escribe mal: `sinVerificar: true`.
// Se validan con npm run validar (E01, E02, E03).
export const CAPS: Cap[] = [{clip: '01', desde: 0, texto: 'Primer subtítulo', hl: []}];
