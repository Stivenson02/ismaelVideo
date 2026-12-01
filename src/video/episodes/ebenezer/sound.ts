import { valueAt, type Keys } from '../../stage/layered';

// HIST-011 · música y efectos (plan docs/plans/HIST-011-plan.md, tarea 5; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10–§11. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO: quedan marcados para la revisión.
// No se usa s06-viento-vento-na-vela-426551 (IA, vela de barco). S27 (explosión) solo como refuerzo grave, muy bajo.
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles: lección de HIST-009/010 (con el RMS medio del archivo la música quedaba a −54/−60 dBFS). Se midió la
// envolvente del tramo usado de cada archivo (ventanas de 0,1–0,5 s) y luego la mezcla de review-01.
// Objetivos: voz ≈ −22/−26 dBFS, cama de música −36/−45, ambientes −44/−50, golpes audibles bajo la voz.
// Trueno y pirotecnia traen picos sobre 0 dBFS: el pico de la mezcla queda por debajo de −1 dBFS.
// `trimBefore` salta el silencio inicial (o elige la toma) para que el golpe caiga en su cuadro.

export type Cue = {
  id: string;
  file: string;
  from: number;
  to: number;
  /** Cuadros del archivo que se saltan al empezar (selección del fragmento). */
  trimBefore?: number;
  /** Repite el archivo (nuevo en HIST-011: el viento dura 11 s y cubre 30 s). */
  loop?: boolean;
  level: Keys;
};

const MUSIC = 'assets/audio/music';
const SFX = 'assets/audio/sfx/terceros';

const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · nostalgia
const MONEDAS = `${SFX}/s16-monedas-som-de-moedas-226160.mp3`; // tintineos en 1,8 s y 3,7 s del archivo
const TOQUE = `${SFX}/s13-toque.wav`;

export const cues: Cue[] = [
  // E1 · el reloj de péndulo (tic ≈ −40 dBFS), cortado seco cuando se apaga la vela (152). Sin música.
  { id: 'S24 reloj', file: `${SFX}/s24-reloj-pendulo-tictac-337031.mp3`, from: 0, to: 152, level: [[0, 1.2]] },
  // Dos tintineos cortos de monedas (cuenta): en 4 y en 40.
  { id: 'S16 monedas 1', file: MONEDAS, from: 4, to: 20, trimBefore: 52, level: [[4, 0.2], [16, 0.2], [19, 0]] },
  { id: 'S16 monedas 2', file: MONEDAS, from: 40, to: 56, trimBefore: 109, level: [[40, 0.2], [52, 0.2], [55, 0]] },

  // Viento de ambiente en bucle (−28 dBFS en el archivo): muy bajo en E2, sigue en Mizpa, suave en E6.
  {
    id: 'S06 viento',
    file: `${SFX}/s06-viento-ambiente-159611.mp3`,
    from: 164,
    to: 1076,
    trimBefore: 6,
    loop: true,
    level: [[164, 0], [176, 0.08], [295, 0.08], [305, 0.13], [700, 0.13], [730, 0.09], [851, 0.1], [1040, 0.08], [1075, 0]],
  },
  // «lejos» (389): una ráfaga corta.
  { id: 'S06 ráfaga', file: `${SFX}/s06-viento-rafagas-45272.mp3`, from: 380, to: 470, trimBefore: 20, level: [[380, 0], [392, 1.0], [450, 0.8], [469, 0]] },
  // E3a · el pueblo que se lamenta, muy bajo.
  { id: 'S08 multitud', file: `${SFX}/s08-multitud-preocupada-90368.mp3`, from: 301, to: 441, level: [[301, 0], [312, 0.45], [430, 0.45], [440, 0]] },

  // Tambores lejanos desde «filisteos» (546), crecen un poco y se cortan en «tronó» (718).
  { id: 'S25 tambores', file: `${SFX}/s25-tambores-guerra-103870.mp3`, from: 546, to: 718, level: [[546, 0], [556, 0.04], [660, 0.07], [717, 0.07]] },
  // El trueno: ataque en 718 (el archivo arranca en 0,45 s); la cola baja 760–790.
  { id: 'S11 trueno', file: `${SFX}/s11-trueno-fuerte-521194.mp3`, from: 716, to: 791, trimBefore: 13, level: [[716, 0.18], [760, 0.18], [790, 0]] },
  { id: 'S27 refuerzo grave', file: `${SFX}/s27-explosion-3-386885.mp3`, from: 718, to: 760, level: [[718, 0.07], [745, 0.05], [759, 0]] },

  // M15 (1): entra grave en «Ebenezer» (174), baja en Mizpa y calla en 718. El archivo empieza con 1,5 s de silencio.
  {
    id: 'M15 relato',
    file: M15,
    from: 170,
    to: 719,
    trimBefore: 44,
    level: [[170, 0], [178, 0.3], [300, 0.3], [320, 0.15], [690, 0.15], [710, 0.12], [717, 0]],
  },
  // M15 (2): otra parte del archivo (24,1 s): muy suave en 870 y abre en «Hasta» (1016), donde la frase sube
  // (28,5–29,5 s del archivo); baja en E7 y resuelve hacia 1320.
  {
    id: 'M15 revelación',
    file: M15,
    from: 870,
    to: 1321,
    trimBefore: 724,
    level: [[870, 0], [890, 0.07], [1004, 0.07], [1018, 0.36], [1076, 0.36], [1100, 0.3], [1290, 0.3], [1320, 0]],
  },

  // E6 · la piedra queda derecha («piedra», 894).
  { id: 'S12 golpe piedra', file: `${SFX}/s12-golpe-corto-suave-44138.mp3`, from: 894, to: 912, trimBefore: 0, level: [[894, 0.6], [906, 0.6], [911, 0]] },
  // E7 · toques en la pantalla.
  { id: 'S13 toque 1', file: TOQUE, from: 1100, to: 1106, level: [[1100, 0.4]] },
  { id: 'S13 toque 2', file: TOQUE, from: 1156, to: 1162, level: [[1156, 0.4]] },
  // Pirotecnia lejana desde 1086: tramo del archivo desde 20 s, casi sin estallidos (dos lejanos, en ≈ 1221 y 1296).
  { id: 'S26 pirotecnia', file: `${SFX}/s26-pirotecnia-207366.mp3`, from: 1086, to: 1335, trimBefore: 600, level: [[1086, 0], [1096, 0.6], [1250, 0.55], [1320, 0.45], [1334, 0]] },
  // E8 · la piedra pequeña sobre la mesa («pedirle», 1207), recortada a ~0,4 s.
  { id: 'S28 piedra sobre madera', file: `${SFX}/s28-piedra-sobre-madera-82327.mp3`, from: 1207, to: 1219, trimBefore: 3, level: [[1207, 0.1], [1215, 0.1], [1218, 0]] },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
