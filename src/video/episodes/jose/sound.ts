import { valueAt, type Keys } from '../../stage/layered';

// HIST-010 · música y efectos (plan docs/plans/HIST-010-plan.md, tarea 4; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10–§11. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO: van bajos y quedan marcados para la revisión.
// No se usan s31 (cepillo de dientes) ni s23-rasgunos. S20 (papel de seda, opcional «solo si suena a papel»)
// se omite: no hay forma de comprobarlo sin escucharlo. Sin chisporroteo de lámpara ni brillo del ángel (no existen).
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles calculados con el RMS medido de cada archivo (lección de HIST-008: la biblioteca no viene normalizada),
// y vueltos a medir sobre la mezcla de review-01: M15 es mucho más baja antes de «Jesús» (−34/−38 dBFS en los tramos
// usados, frente a −27 de media) y M18 mide −30 (no −16,7); con los niveles del plan quedaban a −54/−60.
// Tras el ajuste:
// voz ≈ −20 dBFS; música ≈ −40/−45 (más alta al abrir); ambientes ≈ −42/−48; golpes puntuales ≈ −32/−36.
// `trimBefore` salta el silencio inicial para que el golpe caiga en su cuadro.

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
const M18 = `${MUSIC}/m18-villancico-that-christmas-176114.mp3`; // Pixabay · villancico (solo la sala de hoy)
const TIC = `${SFX}/s12-golpe-corto-suave-44138.mp3`; // primer golpe en el cuadro 6 del archivo
const MADERA = `${SFX}/s23-golpes-madera-89420.mp3`; // golpes en 12, 28, 47, 65… del archivo

export const cues: Cue[] = [
  // M1 · el villancico, «desde otra habitación» (−40 dBFS); se corta seco con el match cut (184).
  { id: 'M18 villancico (gancho)', file: M18, from: 0, to: 184, level: [[0, 0.22]] },
  // «Tic»: la base de María toca la mesa al soltarla (58).
  { id: 'S12 tic María', file: TIC, from: 56, to: 74, trimBefore: 4, level: [[56, 0.5], [68, 0.5], [73, 0]] },

  // P2–P3b · el taller: un golpe de madera cada vez (186, 236 y el último en 344, «antes»).
  { id: 'S23 golpe 1', file: MADERA, from: 186, to: 200, trimBefore: 26, level: [[186, 0.25], [196, 0.25], [199, 0]] },
  { id: 'S23 golpe 2', file: MADERA, from: 236, to: 250, trimBefore: 26, level: [[236, 0.25], [246, 0.25], [249, 0]] },
  { id: 'S23 golpe 3', file: MADERA, from: 344, to: 358, trimBefore: 26, level: [[344, 0.25], [354, 0.25], [357, 0]] },
  // P3a · llega María: la puerta cruje, muy bajo.
  { id: 'S09 puerta (crujido)', file: `${SFX}/s09-puerta-crujido.wav`, from: 286, to: 330, trimBefore: 2, level: [[286, 0.19], [322, 0.19], [329, 0]] },

  // M15 · entra muy baja (190), más baja en «suyo» (429), casi a cero en P4a, contenida en P4b, casi en silencio
  // en P5, vuelve en «e hizo» (992), abre en «Jesús» (1218) y resuelve en el remate, cruzándose con M18.
  {
    id: 'M15 nostalgia',
    file: M15,
    from: 190,
    to: 1374,
    // El archivo empieza con 1,5 s de silencio: se salta para que la primera nota caiga en 190.
    trimBefore: 44,
    level: [
      [190, 0.5], [425, 0.5], [437, 0.3], [455, 0.3], [466, 0.08], [537, 0.08], [548, 0.3], [750, 0.3], [772, 0.12],
      [985, 0.12], [1000, 0.4], [1212, 0.4], [1224, 0.28], [1260, 0.28], [1300, 0.2], [1373, 0],
    ],
  },

  // P4a · el murmullo del pueblo: entra antes del corte (J-cut), sube en «avergonzarla» y se apaga en el corte.
  { id: 'S08 murmullo pueblo', file: `${SFX}/s08-multitud-preocupada-90368.mp3`, from: 450, to: 538, level: [[450, 0], [458, 0.5], [475, 0.8], [529, 0.8], [537, 0]] },

  // P5 · la respiración de José dormido, baja, con fundido de salida.
  { id: 'S29 respiración', file: `${SFX}/s29-respiracion-dormido-98931.mp3`, from: 770, to: 900, trimBefore: 14, level: [[770, 0], [780, 0.25], [880, 0.25], [899, 0]] },

  // P6b · María ya está dentro: la puerta se cierra, muy bajo.
  { id: 'S09 puerta (se cierra)', file: `${SFX}/s09-puerta-cerrandose.mp3`, from: 1066, to: 1110, trimBefore: 36, level: [[1066, 0.18], [1100, 0.18], [1109, 0]] },

  // M2 · el villancico vuelve bajo en la sala de hoy (desde donde se cortó) y se apaga bajo el sting.
  { id: 'M18 villancico (remate)', file: M18, from: 1248, to: 1406, trimBefore: 184, level: [[1248, 0], [1262, 0.22], [1386, 0.22], [1405, 0]] },
  // «Tic»: la base de José toca la mesa al soltarla (1302, «exponer»).
  { id: 'S12 tic José', file: TIC, from: 1300, to: 1318, trimBefore: 4, level: [[1300, 0.5], [1312, 0.5], [1317, 0]] },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
