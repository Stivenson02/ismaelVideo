import type { SpriteSet } from '../../stage/sprites';

// HIST-011 · todo lo que depende del arte del avaro, en un solo lugar (plan, «El avaro, en un solo lugar»).
// shots.ts no escribe ningún número del avaro: saca la escala de `figureHeight` y coloca `deskRow` en el borde del escritorio.
// La persona eligió el avaro v3 (2026-11-28, «v3 ese me gusta más, sí da una sensación de Scrooge»), basado en el libro de
// Dickens y procesado en public/assets/characters/hist-011/avaro-v3/. Las versiones anteriores quedan en el repo como historial.

export type AvaroArt = SpriteSet & {
  version: 'v1' | 'v2' | 'v3';
  /** Alto del `bbox` del set (px de celda): la figura mide lo mismo en pantalla con cualquier versión. */
  figureHeight: number;
  /** Fila de celda que queda en el borde del escritorio (justo bajo las manos con las monedas): lo de abajo lo tapa `l1`. */
  deskRow: number;
};

const FRAMES = ['cuenta', 'mira', 'levanta', 'parpadeo'] as const;

/** v1 (lote A, 2026-11-26): parecido al Scrooge de cine; no se publica. `bbox` 9–503 × 40–750. */
export const AVARO_V1: AvaroArt = {
  version: 'v1',
  dir: 'assets/characters/hist-011/avaro/s1',
  prefix: 's1',
  size: { width: 512, height: 768 },
  anchor: { x: 256, y: 750 },
  frames: FRAMES,
  figureHeight: 710,
  deskRow: 560,
};

/** v2 (2026-11-28, corpulento con gorro y anteojos): procesado, pero no elegido. `bbox` 10–503 × 33–747. */
export const AVARO_V2: AvaroArt = {
  version: 'v2',
  dir: 'assets/characters/hist-011/avaro-v2/s1',
  prefix: 's1',
  size: { width: 512, height: 768 },
  anchor: { x: 256, y: 747 },
  frames: FRAMES,
  figureHeight: 714,
  deskRow: 560,
};

/**
 * v3 (2026-11-28, elegido): del libro de Dickens, abrigo raído y bufanda. `s1.set.json`: celda 512 × 768, ancla (256, 760),
 * `bbox` 3–509 × 25–760. La cara ocupa las filas ~120–310 y la mano con las monedas termina en ~545.
 */
export const AVARO_V3: AvaroArt = {
  version: 'v3',
  dir: 'assets/characters/hist-011/avaro-v3/s1',
  prefix: 's1',
  size: { width: 512, height: 768 },
  anchor: { x: 256, y: 760 },
  frames: FRAMES,
  figureHeight: 735,
  deskRow: 560,
};

/** La única línea que cambia si se cambia el avaro. */
export const AVARO: AvaroArt = AVARO_V3;
