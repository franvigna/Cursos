// Núcleo del validador de capítulos (ver docs/validacion.md). Cada regla corresponde a un error que ya apareció
// (heredado de videosProgramacion) o que no puede pasar en un curso: un comando en pantalla sin verificar (E08).
// Lo ejecuta scripts/validar/validar.mjs con los datos del capítulo.
type Palabra = {w: string; t: number};
type Cap = {clip: string; desde: string | number; n?: number; texto: string; sinVerificar?: boolean};
type Paso = {seccion: string; cmd: string; salida: string[]; rc: number};

export type Contexto = {
  dir: string;
  T: {
    FPS: number;
    CLIP: Record<string, {desde: number; dur: number; palabras: Palabra[]}>;
    ESC: Record<string, number>;
    DUR: Record<string, number>;
    DURACION_FRAMES: number;
    TOPE_SEGUNDOS?: number;
    fr: (clip: string, palabra: string | number, n?: number) => number;
    finClip: (clip: string) => number;
  };
  CAPS: Cap[];
  /** Comandos que se ven en la terminal del capítulo (Eventos.ts). */
  COMANDOS: readonly string[];
  /** verificacion.json del capítulo, o null si no existe. */
  VERIF: Paso[] | null;
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

export const validar = (ctx: Contexto) => {
  const {T, CAPS} = ctx;
  const errores: string[] = [];
  const avisos: string[] = [];
  const falla = (id: string, msg: string) => errores.push(`${id} ${msg}`);
  const aviso = (id: string, msg: string) => avisos.push(`${id} ${msg}`);

  // ---- E01: cada subtítulo encuentra su palabra y entra en orden dentro de su clip ----
  const inicios: {cap: Cap; seg: number; i: number}[] = [];
  CAPS.forEach((c, i) => {
    const clip = T.CLIP[c.clip];
    if (!clip) return falla('E01', `subtítulo "${c.texto}": el clip ${c.clip} no existe`);
    let seg: number;
    if (typeof c.desde === 'number') seg = c.desde;
    else {
      const hallas = clip.palabras.filter((p) => norm(p.w) === norm(c.desde as string));
      const p = hallas[c.n ?? 0];
      if (!p) return falla('E01', `subtítulo "${c.texto}": no encuentro la palabra "${c.desde}" (#${c.n ?? 0}) en el clip ${c.clip}`);
      seg = p.t;
    }
    inicios.push({cap: c, seg, i});
  });
  const porClip: Record<string, typeof inicios> = {};
  inicios.forEach((x) => (porClip[x.cap.clip] ||= []).push(x));
  Object.entries(porClip).forEach(([id, lista]) => {
    for (let k = 1; k < lista.length; k++) {
      if (lista[k].seg <= lista[k - 1].seg) falla('E01', `clip ${id}: "${lista[k].cap.texto}" (${lista[k].seg.toFixed(2)} s) entra antes que "${lista[k - 1].cap.texto}" (${lista[k - 1].seg.toFixed(2)} s)`);
    }
  });

  // ---- E02: el subtítulo dice lo que dice la voz en ese momento ----
  inicios.forEach(({cap, seg}) => {
    if (cap.sinVerificar) return;
    const palabras = T.CLIP[cap.clip].palabras;
    let j = palabras.findIndex((p) => p.t >= seg - 0.06);
    if (j < 0) j = palabras.length - 1;
    const esNumerico = (t: string) => /^\d+$/.test(t) || t === 'mil' || t === 'millones';
    const util = cap.texto.split(/\s+/).filter((t) => !t.includes('(')).map(norm).filter((t) => t.length > 1 && !esNumerico(t));
    if (util.length === 0) return; // solo números: los cubre E05
    const ventana = palabras.slice(Math.max(0, j - 1), j + util.length + 3).map((p) => norm(p.w));
    const pegada = ventana.join('');
    const coincide = (t: string) => ventana.some((v) => v === t || (t.length > 3 && v.length > 3 && (v.startsWith(t) || t.startsWith(v)))) || (t.length >= 3 && pegada.includes(t));
    const ratio = util.filter(coincide).length / util.length;
    if (ratio < 0.5) falla('E02', `clip ${cap.clip}: "${cap.texto}" no coincide con lo que se dice a los ${seg.toFixed(2)} s ("${palabras.slice(j, j + util.length + 1).map((p) => p.w).join(' ')}")`);
    else if (ratio < 0.75) aviso('E02', `clip ${cap.clip}: "${cap.texto}" coincide solo ${(ratio * 100).toFixed(0)}% con lo que se dice ("${palabras.slice(j, j + util.length + 1).map((p) => p.w).join(' ')}"); revisar a mano`);
  });

  // ---- E03: dos subtítulos no están en pantalla a la vez ----
  const ventanas = CAPS.map((c, i) => {
    const de = T.fr(c.clip, c.desde, c.n);
    const sig = CAPS[i + 1];
    const a = sig && sig.clip === c.clip ? T.fr(sig.clip, sig.desde, sig.n) : T.finClip(c.clip) + 6;
    return {de, a, texto: c.texto};
  }).sort((x, y) => x.de - y.de);
  for (let k = 1; k < ventanas.length; k++) {
    const solape = ventanas[k - 1].a - ventanas[k].de;
    if (solape > 3) falla('E03', `se pisan ${solape} frames: "${ventanas[k - 1].texto}" y "${ventanas[k].texto}" (cerca del seg ${(ventanas[k].de / T.FPS).toFixed(1)})`);
  }


  // ---- E07: duración ----
  // Ideal 60 s; hasta 75 s no es problema. Tope 100 s, o `export const TOPE_SEGUNDOS = N` en Tiempos.ts si el
  // usuario lo decide (anotado en el comentario de esa constante).
  const seg = T.DURACION_FRAMES / T.FPS;
  const tope = typeof T.TOPE_SEGUNDOS === 'number' ? T.TOPE_SEGUNDOS : 100;
  if (seg > tope) falla('E07', `el capítulo dura ${seg.toFixed(1)} s y el tope es ${tope} s`);
  else if (seg > 75) aviso('E07', `el capítulo dura ${seg.toFixed(1)} s (ideal 60 s, tope ${tope} s): ¿son dos capítulos?`);

  // ---- E08: todo comando en pantalla está verificado ----
  // La terminal solo muestra comandos que corrió verificacion.sh, con su salida real (verificacion.json).
  if (ctx.COMANDOS.length) {
    if (!ctx.VERIF) falla('E08', 'falta verificacion.json: correr npm run verificar -- <curso> <NN>');
    else {
      const corridos = new Set(ctx.VERIF.map((p) => p.cmd));
      ctx.COMANDOS.forEach((c) => {
        if (!corridos.has(c)) falla('E08', `el comando "${c}" se muestra pero no está en verificacion.json (agregarlo a verificacion.sh y correr npm run verificar)`);
      });
    }
  }

  console.log(`\nValidación de ${ctx.dir}\n`);
  console.log(`  subtítulos: ${CAPS.length}, comandos: ${ctx.COMANDOS.length}, duración: ${seg.toFixed(1)} s\n`);
  avisos.forEach((a) => console.log(`  AVISO  ${a}`));
  errores.forEach((e) => console.log(`  ERROR  ${e}`));
  console.log(errores.length ? `\n${errores.length} errores, ${avisos.length} avisos\n` : `\nOK: 0 errores, ${avisos.length} avisos\n`);
  return errores.length === 0;
};
