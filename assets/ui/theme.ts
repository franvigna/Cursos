// Identidad visual de Cursos (docs/estilo-visual.md). Minimalista: grafito, un solo acento, rojo y verde solo
// cuando significan error y correcto. Ningún capítulo usa hex sueltos: todo color sale de acá (criterio C03).
export const colors = {
  fondo: '#111418',
  superficie: '#1A1F26',
  borde: '#2A313B',
  texto: '#E8E6E1',
  secundario: '#8A919C',
  apagado: '#4A525E',
  /** Lo que se mira en este momento. Uno por momento. */
  acento: '#F2B544',
  /** Error, conflicto, rechazo. */
  error: '#E5675C',
  /** Correcto, integrado, al día. */
  ok: '#5DBB8A',
};

/** Colores fijos de ramas: main neutro; las demás en tonos sobrios, siempre en este orden. */
export const ramas = ['#D9D6CF', '#7FA7D9', '#B58FD1', '#6FC2C0'] as const;

/** Tamaños de texto por formato (px). */
export const tipo = {
  desktop: {titulo: 84, subtitulo: 40, cuerpo: 34, terminal: 27, etiqueta: 24, encabezado: 24},
  mobile: {titulo: 92, subtitulo: 48, cuerpo: 40, terminal: 30, etiqueta: 28, encabezado: 30},
};
