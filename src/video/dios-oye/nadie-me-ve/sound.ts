import { valueAt, type Keys } from '../../stage/layered';
import { MENSAJES } from './chat';
import { clips, SCENE_FRAMES, STING_FRAMES, TOTAL_FRAMES } from './story';

// HIST-013 · música y efectos del animatic (plan, tarea 5). Licencias en docs/youtube/MUSICA.md (M06, M15, S06, S13,
// S32–S38); los archivos viven fuera de git. Todos los cuadros son globales; `level` es la ganancia lineal antes de que
// la música baje bajo la voz. Sin escuchar todavía: el ajuste fino llega con la revisión.
// M15 dura 88 s y las historias 3,6 min: M15 suena en la primera historia (Gn 16) y otra vez, desde el inicio, en la
// segunda (Gn 21) hasta «Y lloró»; M06 (la «esperanza», cama del programa) en el presente, en el clímax de B10 y desde
// «Y oyó Dios» hasta el final.

export type Cue = { id: string; file: string; from: number; to: number; trimBefore?: number; level: Keys; duck?: boolean };

const MUSIC = 'assets/audio/music';
const SFX = 'assets/audio/sfx/terceros';
const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · 38534292 · piano y cuerdas
const M06 = `${MUSIC}/m06-esperanza-melodic-piano.mp3`; // Pixabay · The_Mountain (IA, declarada)

export const cues: Cue[] = [
  // ── Música ──
  // H1–H2 sin música: manda el chat. H3–H5: el piano de M06, muy bajo, desde el dolor.
  { id: 'M06 el dolor', file: M06, from: 680, to: 1570, duck: true, level: [[680, 0], [760, 0.14], [1480, 0.14], [1569, 0]] },
  // B1–B9: M15 (Gn 16), entra con la luz de Shur.
  { id: 'M15 Gn 16', file: M15, from: 1541, to: 4184, duck: true, level: [[1541, 0], [1600, 0.24], [4100, 0.24], [4183, 0]] },
  // B10: «Tú eres Dios que ve», la esperanza crece y sostiene el respiro.
  { id: 'M06 Dios que ve', file: M06, from: 4170, to: 4760, trimBefore: 372, duck: true, level: [[4170, 0], [4240, 0.26], [4680, 0.3], [4759, 0]] },
  // C1–C5: M15 otra vez (Gn 21); baja casi a nada antes de «Y lloró» y se queda así hasta «Y oyó Dios».
  { id: 'M15 Gn 21', file: M15, from: 4740, to: 6560, duck: true, level: [[4740, 0], [4800, 0.22], [6150, 0.22], [6235, 0.02], [6540, 0.02], [6559, 0]] },
  // C7 en adelante: vuelve cálida en «Y oyó Dios» y lleva la fuente, el texto y el regreso al cuarto.
  { id: 'M06 Dios oyó', file: M06, from: 6545, to: 9600, trimBefore: 0, duck: true, level: [[6545, 0], [6600, 0.26], [8040, 0.26], [8090, 0.34], [8133, 0.26], [9500, 0.2], [9599, 0]] },
  // A1–R1 y pantalla final: el mismo piano, bajo; se calla 2 s antes de la frase remate y vuelve con el sting.
  { id: 'M06 cierre', file: M06, from: 9590, to: TOTAL_FRAMES, trimBefore: 1410, duck: true,
    level: [[9590, 0], [9640, 0.16], [9960, 0.16], [9995, 0.04], [10170, 0.04], [SCENE_FRAMES + STING_FRAMES + 30, 0.22], [TOTAL_FRAMES - 60, 0.22], [TOTAL_FRAMES - 1, 0]] },

  // ── Cuarto de noche (S37) ──
  { id: 'S37 noche 1', file: `${SFX}/s37-noche-ciudad-76337.mp3`, from: 0, to: 1000, level: [[0, 0.16], [960, 0.16], [999, 0]] },
  { id: 'S37 noche 2', file: `${SFX}/s37-noche-ciudad-76337.mp3`, from: 980, to: 1556, level: [[980, 0], [1010, 0.14], [1520, 0.14], [1555, 0]] },
  { id: 'S37 noche (C6)', file: `${SFX}/s37-noche-ciudad-76337.mp3`, from: 6300, to: 6486, level: [[6300, 0], [6320, 0.14], [6470, 0.14], [6485, 0]] },
  { id: 'S37 noche (T3–R1)', file: `${SFX}/s37-noche-ciudad-76337.mp3`, from: 9095, to: 10183, level: [[9095, 0], [9140, 0.12], [10140, 0.12], [10182, 0]] },
  // Mensajes del grupo (H1): un toque bajo por cada llegada.
  ...MENSAJES.map((m, i): Cue => ({ id: `S13 mensaje ${i + 1}`, file: `${SFX}/s13-toque.wav`, from: m.at, to: m.at + 8, level: [[0, i < 5 ? 0.35 : 0.22]] })),

  // ── Desierto ──
  { id: 'S06 viento (B1)', file: `${SFX}/s06-viento-ambiente-159611.mp3`, from: 1541, to: 1716, level: [[1541, 0], [1570, 0.2], [1690, 0.2], [1715, 0]] },
  { id: 'S06 viento (B5)', file: `${SFX}/s06-viento-ambiente-159611.mp3`, from: 2733, to: 2888, level: [[2733, 0], [2750, 0.2], [2870, 0.2], [2887, 0]] },
  { id: 'S33 fuente (B6–B10)', file: `${SFX}/s33-agua-fuente-24366.mp3`, from: 2882, to: 4740, level: [[2882, 0], [2930, 0.12], [4680, 0.12], [4739, 0]] },
  { id: 'S32 viento (C3)', file: `${SFX}/s32-viento-40437.mp3`, from: 5570, to: 5748, level: [[5570, 0], [5590, 0.22], [5720, 0.22], [5747, 0]] },
  { id: 'S32 viento (C4)', file: `${SFX}/s32-viento-noche-26448.mp3`, from: 5942, to: 6093, level: [[5942, 0], [5960, 0.16], [6070, 0.16], [6092, 0]] },
  { id: 'S33 fuente (C9–T1)', file: `${SFX}/s33-agua-fuente-24366.mp3`, from: 7440, to: 8698, level: [[7440, 0], [7523, 0.14], [8600, 0.1], [8697, 0]] },
  { id: 'S32 viento (T2)', file: `${SFX}/s32-viento-noche-26448.mp3`, from: 8698, to: 8849, level: [[8698, 0], [8715, 0.14], [8830, 0.14], [8848, 0]] },

  // ── Campamento de madrugada (C2) ──
  { id: 'S34 amanecer', file: `${SFX}/s34-amanecer-55572.mp3`, from: 5294, to: 5570, level: [[5294, 0], [5320, 0.16], [5540, 0.16], [5569, 0]] },
  { id: 'S38 tela (hombro)', file: `${SFX}/s38-tela-tienda-93925.mp3`, from: 5396, to: 5437, level: [[0, 0.3]] },
  { id: 'S38 tela (se va)', file: `${SFX}/s38-tela-tienda-93925.mp3`, from: 5489, to: 5530, level: [[0, 0.24]] },

  // ── Objetos ──
  // El odre vacío: botellas con poco brillo (S36), bajo; sustituto del cuero (registro en MUSICA.md).
  { id: 'S36 odre vacío', file: `${SFX}/s36-botellas-80033.mp3`, from: 5886, to: 5940, level: [[0, 0.18]] },
  // El agua que llena el odre y el muchacho que bebe (C10).
  { id: 'S35 agua al odre', file: `${SFX}/s35-agua-cayendo-vaso-102533.mp3`, from: 7700, to: 7830, level: [[7700, 0], [7712, 0.2], [7810, 0.2], [7829, 0]] },
];

/** Cuánto baja la música mientras hay voz (0,4 ≈ −8 dB), con rampas de 8 cuadros al entrar y 12 al salir. */
const DUCK = 0.4;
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

export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level) * (cue.duck ? duckAt(frame) : 1);
