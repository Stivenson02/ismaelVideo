import { random } from 'remotion';
import type { Size } from './camera';
import type { FigureArt, Keys } from './layered';

// Ayudantes para hojas de sprites procesadas con tools/ismv_prep.py (docs/technical/ANIMACION-POR-CAPAS.md §6).
// Cada set comparte lienzo y ancla (centro inferior de la figura, del `*.set.json`), así que los cuadros
// se intercambian sin reescalar ni registrar en el código.

export type SpriteSet = {
  /** Carpeta bajo public/, sin barra final. */
  dir: string;
  /** Prefijo de archivo: `<prefix>-<cuadro>.png`. */
  prefix: string;
  size: Size;
  anchor: { x: number; y: number };
  frames: readonly string[];
};

/** `arts` de un FigureLayer a partir de un set: un id por cuadro. */
export const spriteArts = (set: SpriteSet): Record<string, FigureArt> =>
  Object.fromEntries(set.frames.map((name) => [name, { src: `${set.dir}/${set.prefix}-${name}.png`, anchor: set.anchor, size: set.size }]));

/** Cortes de un ciclo (p. ej. caminata) desde `start` hasta `end`, `hold` cuadros por dibujo (2 = 12 fps en doses). Ver también `loopCuts`. */
export const cycleCuts = (frames: readonly string[], start: number, end: number, hold = 2): Array<[number, string]> => {
  const cuts: Array<[number, string]> = [];
  for (let f = start, i = 0; f < end; f += hold, i++) cuts.push([f, frames[i % frames.length]]);
  return cuts;
};

/** Parpadeo determinista (llama, antorcha): valores alrededor de `base` con amplitud `amp`, una clave cada `step` cuadros. */
export const flicker = (seed: string, start: number, end: number, base: number, amp: number, step = 3): Keys => {
  const keys: Keys = [];
  for (let f = start; f <= end; f += step) keys.push([f, base + (random(`${seed}-${f}`) * 2 - 1) * amp]);
  return keys;
};

/* ───────────── Movimientos continuos (ANIMACION-POR-CAPAS.md §8) ───────────── */

/**
 * Cortes de un ciclo atados a un reloj común (`clock0`): un dibujo cada `hold` cuadros.
 * Dos capas con el mismo reloj caen en la misma fase (cuerpo y pelo, o varios caminantes),
 * y un plano que empieza a mitad de ciclo no reinicia el paso.
 * `pingpong`: recorre la hoja ida y vuelta (A B C D C B), para bucles que no se dibujaron cerrados (pelo, velo, llama).
 */
export const loopCuts = (
  frames: readonly string[],
  from: number,
  to: number,
  { hold = 2, clock0 = from, pingpong = false }: { hold?: number; clock0?: number; pingpong?: boolean } = {},
): Array<[number, string]> => {
  const order = pingpong && frames.length > 2 ? [...frames, ...frames.slice(1, -1).reverse()] : [...frames];
  const cuts: Array<[number, string]> = [];
  for (let f = from; f < to; f += hold) {
    const i = Math.floor((f - clock0) / hold);
    cuts.push([f, order[((i % order.length) + order.length) % order.length]]);
  }
  return cuts;
};

/**
 * Claves de x para que una figura que camina o corre avance sin patinar: la distancia por ciclo
 * (`stride`, en px de pantalla con la escala del plano) se recorre en `frames.length × hold` cuadros.
 * `dir` 1 = hacia la derecha, −1 = hacia la izquierda.
 */
export const strideKeys = (x0: number, from: number, to: number, stride: number, cycleFrames: number, dir: 1 | -1 = 1): Keys => [
  [from, x0],
  [to, x0 + dir * (stride * (to - from)) / cycleFrames],
];

/** Vaivén suave en grados (tela colgada, cartel, rama, lámpara): claves de `rot` alrededor de `base`. */
export const sway = (start: number, end: number, amp: number, period = 90, base = 0, step = 3): Keys => {
  const keys: Keys = [];
  for (let f = start; f <= end; f += step) keys.push([f, base + Math.sin((2 * Math.PI * (f - start)) / period) * amp]);
  return keys;
};

/** Rebote vertical de un ciclo de carrera o caminata cuando la hoja no lo trae: claves de `y` (dos subidas por ciclo). */
export const bob = (y0: number, start: number, end: number, amp: number, cycleFrames: number, step = 2): Keys => {
  const keys: Keys = [];
  for (let f = start; f <= end; f += step) keys.push([f, y0 - Math.abs(Math.sin((2 * Math.PI * (f - start)) / cycleFrames)) * amp]);
  return keys;
};
