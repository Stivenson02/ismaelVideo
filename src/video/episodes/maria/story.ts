// HIST-014 · Eco «María: He aquí la sierva del Señor» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/14-maria.md (Lucas 1:26-38; citas textuales RVR1960 de Lc 1:34 y Lc 1:37, fragmentos,
// y Lc 1:38 hasta «palabra»). Tiempos medidos con `tools/ismv_prep.py voz` sobre public/assets/audio/narration/14-maria-*.mp3
// (`*.words.json`) y hoja de animación en docs/episodes/14-maria-preproduccion.md §7; plan en docs/plans/HIST-014-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («temiera,», «dijo.», «Señor.», la «y» del «…»).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '14-maria-L01-gancho.mp3', from: 0, frames: 159, voice: 'Joss' },
  { file: '14-maria-L02-puente.mp3', from: 176, frames: 39, voice: 'Joss' },
  { file: '14-maria-L03-conflicto.mp3', from: 226, frames: 159, voice: 'Joss' },
  { file: '14-maria-L04-noticia.mp3', from: 404, frames: 168, voice: 'Joss' },
  { file: '14-maria-L05-pregunta.mp3', from: 584, frames: 74, voice: 'Joss' },
  { file: '14-maria-L06-cita-lc1-34.mp3', from: 672, frames: 29, voice: 'Joss' },
  { file: '14-maria-L07-respuesta.mp3', from: 724, frames: 164, voice: 'Joss' },
  { file: '14-maria-L08-cita-lc1-37.mp3', from: 900, frames: 48, voice: 'Joss' },
  { file: '14-maria-L09-entonces.mp3', from: 961, frames: 36, voice: 'Joss' },
  { file: '14-maria-L10-cita-lc1-38.mp3', from: 1007, frames: 120, voice: 'Joss' },
  { file: '14-maria-L11-remate.mp3', from: 1190, frames: 108, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1320;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'bridge'
  | 'sent'
  | 'virgin'
  | 'troubled'
  | 'fearnot'
  | 'question'
  | 'answer'
  | 'upon'
  | 'impossible'
  | 'yes'
  | 'departed'
  | 'closing'
  | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 170, narration: 'Le escribes a Dios una pregunta… y enseguida te da culpa, como si preguntar fuera dudar.', reference: '' },
  { id: 'bridge', from: 170, to: 224, narration: 'María también preguntó.', reference: 'Lucas 1' },
  { id: 'sent', from: 224, to: 305, narration: 'En Nazaret, Dios envió al ángel Gabriel', reference: 'Lucas 1:26' },
  { id: 'virgin', from: 305, to: 390, narration: 'a una virgen comprometida con José: María.', reference: 'Lucas 1:27' },
  { id: 'troubled', from: 390, to: 445, narration: 'Ella se inquietó.', reference: 'Lucas 1:29' },
  { id: 'fearnot', from: 445, to: 580, narration: 'El ángel le dijo que no temiera: tendría un hijo, y lo llamaría Jesús.', reference: 'Lucas 1:30-31' },
  { id: 'question', from: 580, to: 722, narration: 'Pero ella no entendía cómo, y preguntó: «¿Cómo será esto?»', reference: 'Lucas 1:34' },
  { id: 'answer', from: 722, to: 824, narration: 'El ángel no la regañó: le explicó que el Espíritu Santo', reference: 'Lucas 1:35' },
  { id: 'upon', from: 824, to: 898, narration: 'vendría sobre ella, y dijo:', reference: 'Lucas 1:35' },
  { id: 'impossible', from: 898, to: 957, narration: '«nada hay imposible para Dios».', reference: 'Lucas 1:37' },
  { id: 'yes', from: 957, to: 1132, narration: 'Entonces María dijo: «He aquí la sierva del Señor; hágase conmigo conforme a tu palabra.»', reference: 'Lucas 1:38' },
  { id: 'departed', from: 1132, to: 1182, narration: '', reference: 'Lucas 1:38' },
  { id: 'closing', from: 1182, to: SCENE_FRAMES, narration: 'Puedes preguntarle a Dios cómo… y aun así decirle que sí.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip o hasta el siguiente.
 * «Dios envió al ángel Gabriel a una virgen comprometida con José», «Ella se inquietó», «le dijo que no temiera…»,
 * «no entendía cómo», «El ángel no la regañó» y «le explicó que el Espíritu Santo vendría sobre ella» son paráfrasis
 * o inferencias: van como narración, no como cita.
 */
export const captions: Caption[] = [
  { from: 0, to: 63, text: 'Le escribes a Dios una pregunta…' },
  { from: 63, to: 159, text: 'y enseguida te da culpa, como si preguntar fuera dudar.' },
  { from: 176, to: 215, text: 'María también preguntó.' },
  { from: 226, to: 305, text: 'En Nazaret, Dios envió al ángel Gabriel' },
  { from: 305, to: 385, text: 'a una virgen comprometida con José: María.' },
  { from: 404, to: 445, text: 'Ella se inquietó.' },
  { from: 445, to: 501, text: 'El ángel le dijo que no temiera:' },
  { from: 501, to: 572, text: 'tendría un hijo, y lo llamaría Jesús.' },
  { from: 584, to: 660, text: 'Pero ella no entendía cómo, y preguntó:' },
  { from: 724, to: 775, text: 'El ángel no la regañó:' },
  { from: 775, to: 824, text: 'le explicó que el Espíritu Santo' },
  { from: 824, to: 888, text: 'vendría sobre ella, y dijo:' },
  { from: 961, to: 1000, text: 'Entonces María dijo:' },
];

/** Palabra que entra en un cuadro global (tiempos de los `*.words.json`). */
export type TimedWord = { text: string; at: number };

/** Citas textuales RVR1960, palabra por palabra; se distinguen visualmente de la narración. Lc 1:34 y 1:37 son fragmentos. */
export type Quote = { from: number; to: number; words: TimedWord[]; reference: string };

export const quotes: Quote[] = [
  {
    from: 672,
    to: 722,
    reference: 'Lc 1:34',
    words: [
      { text: '«¿Cómo', at: 672 },
      { text: 'será', at: 679 },
      { text: 'esto?»', at: 685 },
    ],
  },
  {
    from: 900,
    to: 957,
    reference: 'Lc 1:37',
    words: [
      { text: '«nada', at: 900 },
      { text: 'hay', at: 910 },
      { text: 'imposible', at: 916 },
      { text: 'para', at: 931 },
      { text: 'Dios»', at: 936 },
    ],
  },
  {
    from: 1007,
    to: 1132,
    reference: 'Lc 1:38',
    words: [
      { text: '«He', at: 1007 },
      { text: 'aquí', at: 1013 },
      { text: 'la', at: 1020 },
      { text: 'sierva', at: 1024 },
      { text: 'del', at: 1034 },
      { text: 'Señor;', at: 1038 },
      { text: 'hágase', at: 1065 },
      { text: 'conmigo', at: 1076 },
      { text: 'conforme', at: 1090 },
      { text: 'a', at: 1108 },
      { text: 'tu', at: 1109 },
      { text: 'palabra»', at: 1111 },
    ],
  },
];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  title: { from: 0, to: 90, text: '¿Se vale preguntarle a Dios?' },
  labels: [{ from: 182, to: 222, text: 'Lucas 1' }],
  /** Letra manuscrita del cuaderno (parte del escenario, no subtítulo): se escribe en M1 y sigue escrita en M9. */
  handwriting: {
    lines: ['Dios, ¿cómo va', 'a salir esto?'],
    /** Cuadros de M1 en que se escribe cada renglón. */
    lineFrames: [
      [4, 28],
      [30, 46],
    ] as Array<[number, number]>,
    yes: { text: 'Sí.', from: 1270, to: 1292 },
  },
  /**
   * Frase remate: aplicación, no cita; dicha por el narrador (L11) y escrita palabra por palabra, sin subtítulo aparte.
   * Se retira al entrar el sting (como en HIST-010): el símbolo ocupa la misma franja alta.
   */
  closing: {
    from: 1190,
    to: SCENE_FRAMES,
    words: [
      { text: 'Puedes', at: 1190 },
      { text: 'preguntarle', at: 1200 },
      { text: 'a', at: 1216 },
      { text: 'Dios', at: 1219 },
      { text: 'cómo…', at: 1224 },
      { text: 'y', at: 1237 },
      { text: 'aun', at: 1256 },
      { text: 'así', at: 1260 },
      { text: 'decirle', at: 1269 },
      { text: 'que', at: 1284 },
      { text: 'sí.', at: 1288 },
    ] as TimedWord[],
  },
};
