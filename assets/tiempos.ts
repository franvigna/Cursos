// Línea de tiempo común "voz primero": arma, a partir de audio/voz-tiempos.json (ver docs/audio.md), cuándo
// arranca cada clip de voz y devuelve utilidades para anclar escenas y eventos a una palabra.
// Cada video lo usa en su Tiempos.ts: crearLinea(tiempos, ANTES, GAP, FPS) y define ahí sus escenas (ESC, DUR).

export type Palabra = {w: string; t: number};
export type ClipJson = {id: string; dur: number; palabras: Palabra[]};
export type ClipVoz = {desde: number; dur: number; palabras: Palabra[]};

/** Palabra sin tildes ni signos, para buscarla en la transcripción. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

/**
 * @param clips contenido de audio/voz-tiempos.json
 * @param antes frames de silencio antes de cada clip por id; los que faltan usan `gap`
 */
export const crearLinea = (clips: ClipJson[], antes: Record<string, number>, gap: number, fps: number) => {
  const CLIP: Record<string, ClipVoz> = {};
  let cursor = 0;
  for (const c of clips) {
    cursor += antes[c.id] ?? gap;
    const dur = Math.round(c.dur * fps);
    CLIP[c.id] = {desde: cursor, dur, palabras: c.palabras};
    cursor += dur;
  }
  const finClip = (id: string) => CLIP[id].desde + CLIP[id].dur;
  /** Segundo (dentro del clip) en que se dice la palabra `n`-ésima con ese texto, o el número tal cual. */
  const seg = (id: string, palabra: string | number, n = 0): number => {
    if (typeof palabra === 'number') return palabra;
    const hallas = CLIP[id].palabras.filter((p) => norm(p.w) === norm(palabra));
    if (!hallas[n]) throw new Error(`Tiempos: no encuentro "${palabra}" (#${n}) en el clip ${id}`);
    return hallas[n].t;
  };
  /** Frame global en que se dice esa palabra. */
  const fr = (id: string, palabra: string | number, n = 0): number => CLIP[id].desde + Math.round(seg(id, palabra, n) * fps);
  /** Frame de una palabra relativo al inicio de una escena (para los eventos dentro de la escena). */
  const rel = (escena: number, id: string, palabra: string | number, n = 0) => fr(id, palabra, n) - escena;
  return {CLIP, finClip, seg, fr, rel};
};
