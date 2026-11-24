import { valueAt, type Keys } from '../../stage/layered';
import { clips } from './story';

// HIST-007 · música y efectos (plan aprobado con música, docs/plans/HIST-007-plan.md «Ajuste aprobado»).
// Licencias y pruebas en docs/youtube/MUSICA.md §6 y §8. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/).
// M07 es de Bensound: solo cortes, fundidos y volumen (sin filtros ni cambios de velocidad).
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

const M07 = `${MUSIC}/m07-hilo-piano-echo-of-sadness.mp3`; // Bensound · TURNIQUE
const M06 = `${MUSIC}/m06-esperanza-melodic-piano.mp3`; // Pixabay · The_Mountain (IA, declarada)
const M10 = `${MUSIC}/m10-tristeza-bible-soundtrack-17.mp3`; // Pixabay · Misselle (IA, declarada)

export const cues: Cue[] = [
  // P1–P4: el piano solo entra con el gancho; baja en el silencio tras «les hice daño».
  { id: 'M07 gancho y antes', file: M07, from: 0, to: 1730, duck: true, level: [[0, 0], [12, 0.24], [1655, 0.24], [1700, 0.05], [1729, 0]] },
  // P5–P7: el piano de la hija (otra vez desde el inicio); al frente en el inserto de las manos; se calla en 3127.
  {
    id: 'M07 la hija',
    file: M07,
    from: 1730,
    to: 3130,
    duck: true,
    level: [[1730, 0], [1745, 0.24], [1880, 0.24], [1895, 0.38], [1960, 0.38], [1975, 0.24], [2820, 0.22], [3030, 0.1], [3127, 0]],
  },
  // Silencio de 3127 a 3326. P8–P14: la tristeza; muy baja en P9–P12; sale antes de «ahí».
  {
    id: 'M10 tristeza',
    file: M10,
    from: 3326,
    to: 7995,
    duck: true,
    level: [
      [3326, 0], [3360, 0.24], [4060, 0.24], [4100, 0.1], [6300, 0.1], [6340, 0.22],
      [6770, 0.22], [6779, 0.06], [6797, 0.06], [6810, 0.22], [7880, 0.22], [7904, 0.16], [7985, 0],
    ],
  },
  // P15–P20: la esperanza desde su segundo 12,4 hasta el final (pedido de la persona en review-01: volver a M07
  // en P17 rompía el ánimo). Su respiración (0:27) cae en el fundido a luz dorada; baja un poco en «cómo aconseja hoy»;
  // silencio antes del remate y regreso con la frase; sale bajo el sting.
  {
    id: 'M06 esperanza hasta el final',
    file: M06,
    from: 8021,
    to: 10534,
    trimBefore: 372,
    duck: true,
    level: [
      [8021, 0], [8060, 0.24], [8440, 0.24], [8475, 0.28], [8935, 0.26], [9010, 0.22],
      [10330, 0.22], [10343, 0.02], [10368, 0.02], [10380, 0.26], [10498, 0.26], [10533, 0],
    ],
  },

  // Efectos (Pixabay). S09 y S13 son recortes derivados: el crujido sin el golpe y un solo toque.
  { id: 'S09 puerta de la iglesia', file: `${SFX}/s09-puerta-crujido.wav`, from: 165, to: 206, level: [[0, 0.45]] },
  { id: 'S09 puerta de la hija', file: `${SFX}/s09-puerta-crujido.wav`, from: 6573, to: 6614, level: [[0, 0.4]] },
  { id: 'S10 pájaros', file: `${SFX}/s10-pajaros-birdsong-3.mp3`, from: 8475, to: 8965, trimBefore: 120, level: [[8475, 0], [8510, 0.14], [8930, 0.14], [8964, 0]] },
  { id: 'S13 toque del celular', file: `${SFX}/s13-toque.wav`, from: 9730, to: 9736, level: [[0, 0.7]] },
  { id: 'S14 entrada a la app', file: `${SFX}/s14-entrada-app-notification.mp3`, from: 9738, to: 9758, level: [[0, 0.3]] },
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
