import { valueAt, type Keys } from '../../stage/layered';
import { clips } from './story';

// HIST-006 · música y efectos (hoja de entradas del plan, docs/plans/HIST-006-plan.md «Música y efectos»).
// Licencias y pruebas en docs/youtube/MUSICA.md §6 y §9. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/).
// M07 es de Bensound: solo cortes, fundidos y volumen (sin filtros ni cambios de velocidad).
// M16 entra como derivado de paso bajo (m16-fiesta-apagada.wav): una fiesta lejana cuya letra no se entiende.
// Todos los cuadros son globales; `level` es la ganancia lineal antes de bajar la música bajo la voz.

export type Cue = {
  id: string;
  file: string;
  from: number;
  to: number;
  /** Cuadros del archivo que se saltan al empezar (selección del fragmento). */
  trimBefore?: number;
  level: Keys;
  /** La música baja mientras suena la voz. */
  duck?: boolean;
};

const MUSIC = 'assets/audio/music';
const SFX = 'assets/audio/sfx/terceros';

const M07 = `${MUSIC}/m07-hilo-piano-echo-of-sadness.mp3`; // Bensound · TURNIQUE (código de HIST-006)
const M06 = `${MUSIC}/m06-esperanza-melodic-piano.mp3`; // Pixabay · The_Mountain (IA, declarada)
const M10 = `${MUSIC}/m10-tristeza-bible-soundtrack-17.mp3`; // Pixabay · Misselle (IA, declarada)
const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · nostalgia
const M16 = `${MUSIC}/m16-fiesta-apagada.wav`; // derivado de M16 «A Little Peril» (IA, declarada): paso bajo ~1000 Hz

export const cues: Cue[] = [
  // P1: el piano solo, muy bajo; sale antes del corte al pasado.
  { id: 'M07 gancho', file: M07, from: 0, to: 153, duck: true, level: [[0, 0], [12, 0.22], [120, 0.22], [152, 0]] },
  // P2–P5: la infancia, la ciudad y la tía (39 s).
  { id: 'M15 el pasado', file: M15, from: 143, to: 1343, duck: true, level: [[143, 0], [185, 0.24], [1300, 0.24], [1342, 0]] },
  // P6a: la fiesta, lejana y filtrada; se apaga con las luces en «dejé de sentir» (1698).
  { id: 'M16 fiesta lejana', file: M16, from: 1323, to: 1710, duck: true, level: [[1323, 0], [1345, 0.14], [1685, 0.14], [1709, 0]] },
  // N1–P8c: la lejanía, muy baja; casi en silencio un segundo en «Dios no estaba» (re-gancho).
  {
    id: 'M10 lejanía',
    file: M10,
    from: 1739,
    to: 3214,
    duck: true,
    level: [[1739, 0], [1790, 0.12], [2130, 0.12], [2146, 0.02], [2170, 0.02], [2186, 0.12], [3190, 0.12], [3213, 0]],
  },
  // P8d–P9: el piano sube en «y la leí» (3214); se calla antes de «una puerta se abrió».
  { id: 'M07 la cartilla', file: M07, from: 3200, to: 3767, duck: true, level: [[3200, 0], [3214, 0.2], [3735, 0.2], [3766, 0]] },
  // Silencio de 3767 a 3829: solo la voz y el crujido de la puerta.
  // P9–P11: la esperanza desde su segundo 12,4; sostiene el hogar y baja en el mensaje.
  {
    id: 'M06 la puerta y el hogar',
    file: M06,
    from: 3829,
    to: 4867,
    trimBefore: 372,
    duck: true,
    level: [[3829, 0], [3870, 0.26], [4650, 0.26], [4700, 0.12], [4850, 0.12], [4866, 0]],
  },
  // El regreso a Lucía; se apaga antes del silencio previo a la frase remate (4922–4967).
  { id: 'M07 el regreso', file: M07, from: 4875, to: 4937, duck: true, level: [[4875, 0], [4890, 0.2], [4915, 0.2], [4936, 0]] },

  // Pantalla final (5158–5518): la misma pieza de esperanza, desde su segundo 47 (donde la dejó el hogar), baja y sin voz.
  { id: 'M06 pantalla final', file: M06, from: 5150, to: 5518, trimBefore: 1410, level: [[5150, 0], [5205, 0.2], [5400, 0.2], [5517, 0]] },

  // Ambientes y efectos. S09 y S13 son recortes derivados de HIST-007 (el crujido sin el golpe y un solo toque).
  { id: 'S08 calle', file: `${SFX}/s08-calle-baja-fidelidad-68169.mp3`, from: 468, to: 804, level: [[468, 0], [490, 0.12], [780, 0.12], [803, 0]] },
  { id: 'S07 pasos (llegada)', file: `${SFX}/s07-pasos-suaves-02-68341.mp3`, from: 468, to: 568, level: [[468, 0.18], [555, 0.18], [567, 0]] },
  { id: 'S08 murmullo (fiesta)', file: `${SFX}/s08-murmullo-ferry-72366.mp3`, from: 1323, to: 1698, level: [[1323, 0], [1345, 0.1], [1680, 0.1], [1697, 0]] },
  { id: 'S08 murmullo (cuadra)', file: `${SFX}/s08-murmullo-ferry-72366.mp3`, from: 2196, to: 2422, level: [[2196, 0], [2215, 0.1], [2400, 0.1], [2421, 0]] },
  { id: 'S07 pasos (loseta)', file: `${SFX}/s07-pasos-suaves-loseta-68342.mp3`, from: 2196, to: 2422, level: [[2196, 0], [2215, 0.16], [2400, 0.16], [2421, 0]] },
  { id: 'S08 multitud', file: `${SFX}/s08-multitud-preocupada-90368.mp3`, from: 2442, to: 2657, level: [[2442, 0], [2460, 0.08], [2640, 0.08], [2656, 0]] },
  { id: 'S09 puerta', file: `${SFX}/s09-puerta-crujido.wav`, from: 3812, to: 3853, level: [[0, 0.45]] },
  { id: 'S10 pájaros', file: `${SFX}/s10-pajaros-birdsong-3.mp3`, from: 4080, to: 4636, trimBefore: 120, level: [[4080, 0], [4120, 0.12], [4600, 0.12], [4635, 0]] },
  { id: 'S13 toque del celular', file: `${SFX}/s13-toque.wav`, from: 4750, to: 4756, level: [[0, 0.7]] },
  { id: 'S14 entrada a la app', file: `${SFX}/s14-entrada-app-notification.mp3`, from: 4756, to: 4776, level: [[0, 0.3]] },
];

/** Cuánto baja la música mientras hay voz (0,45 = −7 dB), con rampas de 8 cuadros al entrar y 12 al salir. */
const DUCK = 0.45;
const voice = clips.map((c) => [c.from, c.from + c.frames] as const);

export const duckAt = (frame: number) => {
  let presence = 0;
  for (const [a, b] of voice) {
    if (frame < a - 8 || frame > b + 12) continue;
    const p = frame < a ? (frame - (a - 8)) / 8 : frame > b ? 1 - (frame - b) / 12 : 1;
    presence = Math.max(presence, p);
  }
  return 1 - (1 - DUCK) * presence;
};

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level) * (cue.duck ? duckAt(frame) : 1);
