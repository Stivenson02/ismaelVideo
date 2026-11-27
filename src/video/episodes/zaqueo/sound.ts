import { valueAt, type Keys } from '../../stage/layered';

// HIST-008 · música y efectos (plan docs/plans/HIST-008-plan.md, tarea 4; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO: van bajos y quedan marcados para la revisión.
// No se usan S17 (grillos) ni s12-plato-roto. Las risas enlatadas S15 (s15-risas-de-programas) se omiten:
// el plan pide omitirlas si no hay forma de comprobarlas.
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles calibrados en la ejecución midiendo el RMS de cada archivo (no por oído): los del plan suponían archivos
// normalizados y dejaban los ambientes inaudibles (−50 a −70 dBFS). `trimBefore` salta el silencio inicial de cada
// archivo para que el golpe caiga en su cuadro. Voz ≈ −21 a −26 dBFS; ambientes ≈ −44 a −50; música ≈ −40 a −45.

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

const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · nostalgia

export const cues: Cue[] = [
  // M1 · la cena lejana: murmullo de interior y cubiertos; sin música.
  { id: 'S15 cena lejana (gancho)', file: `${SFX}/s15-gente-interior-murmullo-22783.mp3`, from: 0, to: 160, level: [[0, 0.8], [150, 0.8], [159, 0]] },
  { id: 'S12 cubiertos', file: `${SFX}/s12-cubiertos-tenedor-169735.mp3`, from: 0, to: 160, trimBefore: 45, level: [[0, 0.45], [150, 0.45], [159, 0]] },
  // Aviso de mensaje, bajo, en cada burbuja.
  { id: 'S14 burbuja 1', file: `${SFX}/s14-entrada-app-notification.mp3`, from: 52, to: 72, level: [[0, 0.15]] },
  { id: 'S14 burbuja 2', file: `${SFX}/s14-entrada-app-notification.mp3`, from: 104, to: 124, level: [[0, 0.15]] },

  // P2–P5a · la multitud de Jericó; se corta seco en «se detuvo justo ahí» (596): silencio súbito.
  { id: 'S08 murmullo Jericó', file: `${SFX}/s08-murmullo-ferry-72366.mp3`, from: 160, to: 596, level: [[160, 0], [170, 0.3], [595, 0.3]] },
  { id: 'S07 pasos (gente que pasa)', file: `${SFX}/s07-pasos-suaves-02-68341.mp3`, from: 235, to: 378, level: [[235, 0], [243, 0.2], [370, 0.2], [377, 0]] },
  // Carrera hacia el árbol (J-cut): entra en P3b y termina en P4.
  { id: 'S07 carrera', file: `${SFX}/s07-pasos-461702.mp3`, from: 485, to: 500, level: [[485, 0.3], [496, 0.3], [499, 0]] },
  // P4 · hojas al trepar.
  { id: 'S20 hojas (corrió)', file: `${SFX}/s20-hojas-romper-81407.mp3`, from: 508, to: 520, trimBefore: 28, level: [[508, 0.5], [516, 0.5], [519, 0]] },
  { id: 'S20 hojas (se subió)', file: `${SFX}/s20-hojas-romper-81407.mp3`, from: 521, to: 533, trimBefore: 40, level: [[521, 0.5], [529, 0.5], [532, 0]] },
  { id: 'S20 crujido (sentado)', file: `${SFX}/s20-hojas-crujir-89419.mp3`, from: 533, to: 553, trimBefore: 110, level: [[533, 0.5], [545, 0.5], [552, 0]] },

  // P5c–P6a · puente de audio: el murmullo de la multitud entra antes del corte, sube y se corta seco en 892.
  { id: 'S08 todos murmuraban', file: `${SFX}/s08-multitud-preocupada-90368.mp3`, from: 835, to: 892, level: [[835, 0], [845, 0.3], [851, 0.35], [891, 0.6]] },

  // M15 · primera nota en «hoy» (776), casi a cero en P6a, vuelve en P6b, abre en «Hoy» (1148) y resuelve hacia 1316.
  {
    id: 'M15 nostalgia',
    file: M15,
    from: 776,
    to: 1316,
    // El archivo empieza con 1,5 s de silencio: se salta para que la primera nota caiga en 776.
    trimBefore: 44,
    level: [[776, 0.15], [845, 0.15], [858, 0.03], [893, 0.03], [910, 0.18], [1140, 0.18], [1150, 0.32], [1280, 0.32], [1315, 0]],
  },

  // P7 · un tintineo de monedas, recortado, en «doy».
  { id: 'S16 monedas', file: `${SFX}/s16-monedas-coin-spill-105867.mp3`, from: 1062, to: 1092, trimBefore: 22, level: [[1062, 0.3], [1080, 0.3], [1091, 0]] },

  // M9 · la cena lejana vuelve, muy baja, y el plato se apoya en 1234.
  { id: 'S15 cena lejana (remate)', file: `${SFX}/s15-gente-interior-murmullo-22783.mp3`, from: 1216, to: 1350, trimBefore: 160, level: [[1216, 0], [1230, 0.6], [1335, 0.6], [1349, 0]] },
  { id: 'S12 plato', file: `${SFX}/s12-golpe-corto-suave-44138.mp3`, from: 1234, to: 1252, trimBefore: 4, level: [[1234, 0.5], [1246, 0.5], [1251, 0]] },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
