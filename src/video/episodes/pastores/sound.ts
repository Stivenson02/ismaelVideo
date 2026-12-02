import { valueAt, type Keys } from '../../stage/layered';

// HIST-015 · música y efectos (plan docs/plans/HIST-015-plan.md, tarea 4; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10–§11. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO. Sin ovejas, fogata ni grillos (no existen) ni M06 (IA).
// S18 (síncopa suave) sustituye al «brillo» cuando entra la luz. M18 es instrumental (campanas, sin coro).
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles de partida tomados de la mezcla medida de HIST-010 y HIST-014 y del RMS de cada tramo del archivo
// (M18 abre suave, −30 dBFS, sus primeros 14 s y luego sube a −15; M15 ronda −23/−30), ajustados al medir
// este render (ver el registro de ejecución del plan).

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
const M18 = `${MUSIC}/m18-villancico-that-christmas-176114.mp3`; // Pixabay · villancico (la portería y las huestes)
const PASOS = `${SFX}/s07-pasos-461702.mp3`;
const MURMULLO = `${SFX}/s08-murmullo-ferry-72366.mp3`;
const SINCOPA = `${SFX}/s18-sincopa-suave-47274.mp3`;
const RELOJ = `${SFX}/s24-reloj-tictac-467486.mp3`;
const PIROTECNIA = `${SFX}/s26-pirotecnia-207366.mp3`;
const VIENTO = `${SFX}/s32-viento-noche-26448.mp3`; // 5,04 s: se encadena en dos tramos
const PAJAROS = `${SFX}/s34-pajaros-alba-53470.mp3`;
const CIUDAD = `${SFX}/s37-noche-ciudad-76337.mp3`;

export const cues: Cue[] = [
  // M1 · la portería: villancico lejano «tras el vidrio» (la intro suave del archivo), se corta en el match cut.
  { id: 'M18 villancico (gancho)', file: M18, from: 0, to: 140, level: [[0, 0.22], [130, 0.22], [139, 0]] },
  // Pirotecnia lejana: un tramo con estallidos sueltos (24 s del archivo: golpes en ≈ 15, 30, 105 y 135).
  { id: 'S26 pirotecnia', file: PIROTECNIA, from: 0, to: 138, trimBefore: 720, level: [[0, 0.35], [128, 0.35], [137, 0]] },
  { id: 'S24 reloj', file: RELOJ, from: 0, to: 41, level: [[0, 0.2], [28, 0.2], [40, 0]] },
  { id: 'S37 noche de ciudad', file: CIUDAD, from: 0, to: 138, level: [[0, 0.08], [128, 0.08], [137, 0]] },

  // El campo: viento de noche, se apaga cuando entra la luz.
  { id: 'S32 viento (campo 1)', file: VIENTO, from: 138, to: 288, level: [[138, 0], [146, 0.12], [287, 0.12]] },
  { id: 'S32 viento (campo 2)', file: VIENTO, from: 286, to: 346, trimBefore: 20, level: [[286, 0.12], [331, 0.12], [345, 0]] },

  // M15 · entra muy baja en P2; sube con la luz; casi a cero en «¿La señal?»; se retira con las huestes; vuelve con la
  // caminata; recogida en P9; abre en «glorificando» (1157); resuelve en M2 y se apaga bajo el sting.
  {
    id: 'M15 nostalgia',
    file: M15,
    from: 142,
    to: 1342,
    // El archivo empieza con 1,5 s de silencio: se salta para que la primera nota caiga en 142.
    trimBefore: 44,
    level: [
      [142, 0], [160, 0.45], [330, 0.45], [340, 0.3], [420, 0.42], [490, 0.38], [640, 0.38], [650, 0.06], [700, 0.06], [720, 0.3],
      [775, 0.3], [800, 0], [905, 0], [930, 0.35], [1002, 0.35], [1010, 0.3], [1150, 0.25], [1160, 0.36], [1212, 0.32],
      [1230, 0.22], [1318, 0.2], [1341, 0],
    ],
  },

  // P4 · la luz entra (sustituto del «brillo»).
  { id: 'S18 síncopa (luz)', file: SINCOPA, from: 331, to: 420, level: [[331, 0.1], [405, 0.1], [419, 0]] },

  // P7 · M18 crece con las huestes desde la parte con campanas (14 s del archivo en «¡Gloria», 832) y se apaga con las luces.
  { id: 'M18 villancico (huestes)', file: M18, from: 780, to: 912, trimBefore: 368, level: [[780, 0], [832, 0.14], [884, 0.14], [911, 0]] },

  // P8 · pasos rápidos y viento bajo.
  { id: 'S07 pasos', file: PASOS, from: 912, to: 1002, level: [[912, 0.3], [992, 0.3], [1001, 0]] },
  { id: 'S32 viento (caminata)', file: VIENTO, from: 912, to: 1002, level: [[912, 0.08], [990, 0.08], [1001, 0]] },

  // P10–P11 · murmullo amable y pájaros del alba.
  { id: 'S08 murmullo', file: MURMULLO, from: 1091, to: 1143, level: [[1091, 0.15], [1134, 0.15], [1142, 0]] },
  { id: 'S34 pájaros (alba)', file: PAJAROS, from: 1091, to: 1212, level: [[1091, 0], [1100, 0.12], [1211, 0.12]] },
  // M2 · los pájaros siguen, muy bajos, por la ventana.
  { id: 'S34 pájaros (ventana)', file: PAJAROS, from: 1212, to: 1331, trimBefore: 121, level: [[1212, 0.06], [1300, 0.06], [1330, 0]] },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
