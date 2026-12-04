import { valueAt, type Keys } from '../../stage/layered';

// HIST-016 · música y efectos (plan docs/plans/HIST-016-plan.md, tarea 4; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10–§11. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO. Sin tórtolas (no hay efecto registrado) ni M06 (IA).
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles: los de partida del plan se corrigieron con el RMS medido de cada archivo (S15 ronda −47 dBFS, S07 −42,
// S24 −50 con tics de −36, S34 −45/−30): con las ganancias del plan quedaban por debajo de −60 dBFS. Ajustados
// después al medir el render (ver el registro de ejecución del plan).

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

const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · nostalgia (todo el relato)
const PASOS = `${SFX}/s07-pasos-suaves-loseta-68342.mp3`;
const MURMULLO = `${SFX}/s15-gente-interior-murmullo-22783.mp3`;
const SINCOPA = `${SFX}/s18-sincopa-suave-47274.mp3`;
const PAPEL = `${SFX}/s21-pergamino-crujir-57668.mp3`;
const PAGINAS = `${SFX}/s21-paginas-libro-640957.mp3`; // 1 s
const MADERA = `${SFX}/s23-golpes-madera-89420.mp3`; // golpes cada ~0,55 s
const RELOJ = `${SFX}/s24-reloj-pared-67047.mp3`;
const PAJAROS = `${SFX}/s34-pajaros-alba-53470.mp3`;

export const cues: Cue[] = [
  // M1 · la casa en enero: reloj de pared, el papel del calendario y un solo golpecito en el clavo.
  { id: 'S24 reloj (gancho)', file: RELOJ, from: 0, to: 160, level: [[0, 0.7], [150, 0.7], [159, 0]] },
  // Papel: tramo con crujidos desde 3,2 s del archivo (los dos primeros segundos son casi silencio).
  { id: 'S21 papel (calendario)', file: PAPEL, from: 0, to: 22, trimBefore: 96, level: [[0, 0.3], [16, 0.3], [21, 0]] },
  // Golpe de 0,9 s del archivo (cuadro 27) en el cuadro 18; el siguiente (1,5 s) queda fuera del tramo.
  { id: 'S23 golpecito (enganche)', file: MADERA, from: 14, to: 28, trimBefore: 23, level: [[14, 0.3], [27, 0.3]] },

  // El atrio: murmullo de templo muy bajo y lejano.
  { id: 'S15 murmullo (atrio)', file: MURMULLO, from: 160, to: 495, level: [[160, 0], [175, 0.6], [480, 0.6], [494, 0]] },

  // M15 · entra muy baja con el barrido de luz; sube en P3; crece en P4b y en la cita; queda arriba en el silencio
  // (769–790); se reanima en P7; abre en P8c; resuelve en M2 y se apaga bajo el sting.
  {
    id: 'M15 nostalgia',
    file: M15,
    from: 152,
    to: 1196,
    // Desde 30,7 s del archivo (no desde el principio): el tema tiene valles de ~1 s (−40/−47 dBFS) y con el arranque
    // del archivo caían justo en el aire antes de la cita y en el silencio después de ella (la cama medía −56 y −46).
    // Con este tramo esos dos momentos caen en frases llenas (−28 dBFS en el archivo).
    trimBefore: 920,
    level: [
      // Niveles de review-01 (2.ª pasada): con este tramo del archivo, los del plan dejaban la cama en −30/−34 dBFS.
      [152, 0], [160, 0.18], [240, 0.2], [430, 0.24], [600, 0.27], [769, 0.3], [790, 0.3], [840, 0.24], [1016, 0.27], [1080, 0.2],
      [1150, 0.15], [1195, 0],
    ],
  },

  // P3 · la luz baja.
  { id: 'S18 síncopa (luz)', file: SINCOPA, from: 230, to: 296, level: [[230, 0.1], [285, 0.1], [295, 0]] },

  // P4a–P4b · pasos sobre loseta, lejanos y luego más cerca.
  { id: 'S07 pasos (templo)', file: PASOS, from: 340, to: 472, level: [[340, 0], [350, 0.35], [414, 0.35], [424, 0.6], [462, 0.6], [471, 0]] },
  // P7 · un par de pasos de Ana.
  { id: 'S07 pasos (Ana)', file: PASOS, from: 784, to: 822, trimBefore: 300, level: [[784, 0.5], [810, 0.5], [821, 0]] },

  // P8c · el murmullo vuelve, un poco más alto, y se va con la salida.
  { id: 'S15 murmullo (los que esperaban)', file: MURMULLO, from: 1000, to: 1063, trimBefore: 300, level: [[1000, 0.6], [1016, 0.8], [1050, 0.8], [1062, 0]] },

  // M2 · abre la Biblia; reloj y pájaros muy bajos por la ventana.
  { id: 'S21 páginas (Biblia)', file: PAGINAS, from: 1062, to: 1092, level: [[1062, 0.35], [1091, 0.35]] },
  { id: 'S24 reloj (remate)', file: RELOJ, from: 1060, to: 1200, trimBefore: 150, level: [[1060, 0], [1070, 0.35], [1185, 0.35], [1199, 0]] },
  { id: 'S34 pájaros (ventana)', file: PAJAROS, from: 1060, to: 1200, trimBefore: 90, level: [[1060, 0], [1072, 0.25], [1185, 0.25], [1199, 0]] },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
