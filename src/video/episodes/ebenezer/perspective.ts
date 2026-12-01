// HIST-011 · homografía para componer la galería sobre la pantalla del celular pintada en F4 (E8).
// Lleva un rectángulo de w × h (origen arriba a la izquierda, `transform-origin: 0 0`) a un cuadrilátero en pantalla.

export type Pt = { x: number; y: number };

/**
 * `matrix3d` CSS que lleva (0,0), (w,0), (w,h), (0,h) a p0, p1, p2, p3 (arriba-izq., arriba-der., abajo-der., abajo-izq.).
 * Fórmula cuadrado → cuadrilátero de Heckbert, escalada al tamaño del rectángulo.
 */
export const quadMatrix = (w: number, h: number, [p0, p1, p2, p3]: [Pt, Pt, Pt, Pt]) => {
  const dx1 = p1.x - p2.x;
  const dx2 = p3.x - p2.x;
  const dx3 = p0.x - p1.x + p2.x - p3.x;
  const dy1 = p1.y - p2.y;
  const dy2 = p3.y - p2.y;
  const dy3 = p0.y - p1.y + p2.y - p3.y;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = (p1.x - p0.x + g * p1.x) / w;
  const b = (p3.x - p0.x + hh * p3.x) / h;
  const d = (p1.y - p0.y + g * p1.y) / w;
  const e = (p3.y - p0.y + hh * p3.y) / h;
  const gw = g / w;
  const hhh = hh / h;
  // Orden columna a columna de matrix3d.
  return `matrix3d(${[a, d, 0, gw, b, e, 0, hhh, 0, 0, 1, 0, p0.x, p0.y, 0, 1].join(',')})`;
};

/** Agranda un cuadrilátero alrededor de su centro (para no dejar un filo gris del celular pintado). */
export const grow = (q: [Pt, Pt, Pt, Pt], s: number): [Pt, Pt, Pt, Pt] => {
  const cx = (q[0].x + q[1].x + q[2].x + q[3].x) / 4;
  const cy = (q[0].y + q[1].y + q[2].y + q[3].y) / 4;
  return q.map((p) => ({ x: cx + (p.x - cx) * s, y: cy + (p.y - cy) * s })) as [Pt, Pt, Pt, Pt];
};
