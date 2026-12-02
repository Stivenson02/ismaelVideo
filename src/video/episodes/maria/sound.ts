import { valueAt, type Keys } from '../../stage/layered';

// HIST-014 · música y efectos (plan docs/plans/HIST-014-plan.md, tarea 4; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10–§11. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO. Sin lápiz sobre papel (no existe) ni M06 (IA).
// S18 (síncopa suave) sustituye al «brillo» cuando entra la luz.
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles de partida tomados de la mezcla medida de HIST-010 (M18 0,22; M15 0,3–0,5) y ajustados al medir este render
// (ver el registro de ejecución del plan): en review-01 M15 a 0,4 medía −31/−32 dBFS en el centro del relato y S18 a 0,15
// subía la cama a −27; se bajaron M15 (0,25 en el relato, 0,45 al abrir) y S18 (0,06).

export type Cue = {
  id: string;
  file: string;
  from: number;
  to: number;
  /** Cuadros del archivo que se saltan al empezar (selección del fragmento). */
  trimBefore?: number;
  level: Keys;
};

const MUSIC = 'assets/audio/music';
const SFX = 'assets/audio/sfx/terceros';

const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · nostalgia (el relato)
const M18 = `${MUSIC}/m18-villancico-that-christmas-176114.mp3`; // Pixabay · villancico (solo el escritorio de hoy)
const TIC = `${SFX}/s12-golpe-corto-suave-44138.mp3`; // primer golpe en el cuadro 6 del archivo
const VIENTO = `${SFX}/s06-viento-ambiente-159611.mp3`;
const SINCOPA = `${SFX}/s18-sincopa-suave-47274.mp3`;

export const cues: Cue[] = [
  // M1 · el villancico lejano, «desde otra habitación»; se apaga en la disolvencia por luz (160–170).
  { id: 'M18 villancico (gancho)', file: M18, from: 0, to: 170, level: [[0, 0.22], [160, 0.22], [169, 0]] },
  // «Tic»: el lápiz cae sobre la página (`suelta`, 140).
  { id: 'S12 tic lápiz (M1)', file: TIC, from: 138, to: 156, trimBefore: 4, level: [[138, 0.35], [150, 0.35], [155, 0]] },

  // M15 · entra muy baja en la disolvencia; sube con la luz (390); casi a cero en la pregunta (650–722); vuelve en 724;
  // abre en «He aquí» (1007); respiro en P8; resuelve en M9 y se apaga bajo el sting.
  {
    id: 'M15 nostalgia',
    file: M15,
    from: 162,
    to: 1345,
    // El archivo empieza con 1,5 s de silencio: se salta para que la primera nota caiga en 162.
    trimBefore: 44,
    level: [
      [162, 0], [176, 0.4], [226, 0.4], [240, 0.3], [388, 0.3], [398, 0.38], [445, 0.38], [460, 0.25], [584, 0.25], [650, 0.06],
      [722, 0.06], [734, 0.25], [1000, 0.25], [1012, 0.45], [1128, 0.45], [1140, 0.15], [1182, 0.15], [1195, 0.3], [1300, 0.25], [1344, 0],
    ],
  },

  // P3a–P3b · viento suave en la calle, más bajo dentro de la casa; se apaga cuando entra la luz.
  { id: 'S06 viento (calle)', file: VIENTO, from: 224, to: 401, level: [[224, 0.25], [305, 0.12], [390, 0.12], [400, 0]] },
  // P4a · la luz entra en la puerta (sustituto del «brillo»).
  { id: 'S18 síncopa (luz)', file: SINCOPA, from: 390, to: 470, level: [[390, 0.06], [455, 0.06], [469, 0]] },
  // P8 · viento muy bajo por la puerta vacía (el respiro).
  { id: 'S06 viento (puerta vacía)', file: VIENTO, from: 1132, to: 1186, trimBefore: 300, level: [[1132, 0], [1148, 0.1], [1170, 0.1], [1185, 0]] },

  // M9 · el villancico vuelve lejano, desde donde se cortó, y se apaga bajo el sting.
  { id: 'M18 villancico (remate)', file: M18, from: 1182, to: 1346, trimBefore: 170, level: [[1182, 0], [1196, 0.2], [1320, 0.2], [1345, 0]] },
  // «Tic»: el lápiz vuelve a la página (`reposa`, 1310).
  { id: 'S12 tic lápiz (M9)', file: TIC, from: 1308, to: 1326, trimBefore: 4, level: [[1308, 0.35], [1320, 0.35], [1325, 0]] },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
