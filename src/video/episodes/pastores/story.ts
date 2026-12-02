// HIST-015 · Eco «Los pastores: la noticia llegó al turno de noche» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/15-pastores.md (Lucas 2:8-20; citas textuales RVR1960 de Lc 2:10-11, fragmento
// con dos elipsis y «CRISTO» en mayúsculas, y Lc 2:14, fragmento). Tiempos medidos con `tools/ismv_prep.py voz` sobre
// public/assets/audio/narration/15-pastores-*.mp3 (`*.words.json`) y hoja de animación en
// docs/episodes/15-pastores-preproduccion.md §7; plan en docs/plans/HIST-015-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («brindan y», «dijo.», «temáis,», «señal,»,
// «alturas!», «mañana.», «Cristo»).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '15-pastores-L01-gancho.mp3', from: 0, frames: 127, voice: 'Joss' },
  { file: '15-pastores-L02-puente.mp3', from: 144, frames: 77, voice: 'Joss' },
  { file: '15-pastores-L03-pastores.mp3', from: 233, frames: 90, voice: 'Joss' },
  { file: '15-pastores-L04-angel.mp3', from: 337, frames: 98, voice: 'Joss' },
  { file: '15-pastores-L05-pero.mp3', from: 451, frames: 31, voice: 'Joss' },
  { file: '15-pastores-L06-cita-lc-2-10-11.mp3', from: 490, frames: 158, voice: 'Joss' },
  { file: '15-pastores-L07-senal.mp3', from: 664, frames: 77, voice: 'Joss' },
  { file: '15-pastores-L08-multitud.mp3', from: 758, frames: 66, voice: 'Joss' },
  { file: '15-pastores-L09-cita-lc-2-14.mp3', from: 832, frames: 52, voice: 'Joss' },
  { file: '15-pastores-L10-fueron.mp3', from: 914, frames: 163, voice: 'Joss' },
  { file: '15-pastores-L11-volvieron.mp3', from: 1096, frames: 100, voice: 'Joss' },
  { file: '15-pastores-L12-remate.mp3', from: 1226, frames: 82, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1318;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'bridge'
  | 'watch'
  | 'angel'
  | 'spoke'
  | 'fearnot'
  | 'sign'
  | 'host'
  | 'hurried'
  | 'found'
  | 'told'
  | 'returned'
  | 'closing'
  | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 138, narration: 'Nochebuena. Todos brindan… y él sigue de turno en la portería.', reference: '' },
  { id: 'bridge', from: 138, to: 229, narration: 'La primera Navidad se anunció en un turno de noche.', reference: 'Lucas 2' },
  { id: 'watch', from: 229, to: 331, narration: 'Cerca de Belén, unos pastores velaban su rebaño.', reference: 'Lucas 2:8' },
  { id: 'angel', from: 331, to: 445, narration: 'De pronto, un ángel… y una luz que los envolvió.', reference: 'Lucas 2:9' },
  { id: 'spoke', from: 445, to: 490, narration: 'Pero el ángel dijo:', reference: 'Lucas 2:10' },
  { id: 'fearnot', from: 490, to: 656, narration: '«No temáis… os ha nacido hoy… un Salvador, que es CRISTO el Señor»', reference: 'Lucas 2:10-11' },
  { id: 'sign', from: 656, to: 752, narration: '¿La señal? Un niño acostado en un pesebre.', reference: 'Lucas 2:12' },
  { id: 'host', from: 752, to: 912, narration: 'Y una multitud del cielo alababa: «¡Gloria a Dios en las alturas…!»', reference: 'Lucas 2:13-14' },
  { id: 'hurried', from: 912, to: 1002, narration: 'No lo dejaron para mañana: fueron apresuradamente', reference: 'Lucas 2:15-16' },
  { id: 'found', from: 1002, to: 1091, narration: 'y hallaron a María, a José y al niño.', reference: 'Lucas 2:16' },
  { id: 'told', from: 1091, to: 1143, narration: 'Lo contaron a todos,', reference: 'Lucas 2:17-18' },
  { id: 'returned', from: 1143, to: 1212, narration: 'y volvieron glorificando a Dios.', reference: 'Lucas 2:20' },
  { id: 'closing', from: 1212, to: SCENE_FRAMES, narration: 'La mejor noticia no esperó a que terminara tu turno.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip o hasta el siguiente.
 * «velaban su rebaño», «un ángel… y una luz que los envolvió», «¿La señal? Un niño acostado en un pesebre»,
 * «una multitud del cielo alababa», «No lo dejaron para mañana» (inferencia), «fueron apresuradamente y hallaron…»,
 * «Lo contaron a todos» y «volvieron glorificando a Dios» son paráfrasis o inferencias: van como narración, no como cita.
 */
export const captions: Caption[] = [
  { from: 0, to: 72, text: 'Nochebuena. Todos brindan…' },
  { from: 72, to: 127, text: 'y él sigue de turno en la portería.' },
  { from: 144, to: 221, text: 'La primera Navidad se anunció en un turno de noche.' },
  { from: 233, to: 323, text: 'Cerca de Belén, unos pastores velaban su rebaño.' },
  { from: 337, to: 388, text: 'De pronto, un ángel…' },
  { from: 388, to: 430, text: 'y una luz que los envolvió.' },
  { from: 451, to: 489, text: 'Pero el ángel dijo:' },
  { from: 664, to: 741, text: '¿La señal? Un niño acostado en un pesebre.' },
  { from: 758, to: 828, text: 'Y una multitud del cielo alababa:' },
  { from: 914, to: 960, text: 'No lo dejaron para mañana:' },
  { from: 963, to: 1001, text: 'fueron apresuradamente' },
  { from: 1002, to: 1077, text: 'y hallaron a María, a José y al niño.' },
  { from: 1096, to: 1142, text: 'Lo contaron a todos,' },
  { from: 1143, to: 1196, text: 'y volvieron glorificando a Dios.' },
];

/** Palabra que entra en un cuadro global (tiempos de los `*.words.json`). */
export type TimedWord = { text: string; at: number };

/** Citas textuales RVR1960, palabra por palabra; se distinguen visualmente de la narración. Las dos son fragmentos. */
export type Quote = { from: number; to: number; words: TimedWord[]; reference: string };

export const quotes: Quote[] = [
  {
    from: 490,
    to: 655,
    reference: 'Lc 2:10-11',
    words: [
      { text: '«No', at: 490 },
      { text: 'temáis…', at: 496 },
      { text: 'os', at: 525 },
      { text: 'ha', at: 530 },
      { text: 'nacido', at: 533 },
      { text: 'hoy…', at: 544 },
      { text: 'un', at: 566 },
      { text: 'Salvador,', at: 572 },
      { text: 'que', at: 606 },
      { text: 'es', at: 609 },
      { text: 'CRISTO', at: 614 },
      { text: 'el', at: 629 },
      { text: 'Señor»', at: 635 },
    ],
  },
  {
    from: 832,
    to: 905,
    reference: 'Lc 2:14',
    words: [
      { text: '«¡Gloria', at: 832 },
      { text: 'a', at: 845 },
      { text: 'Dios', at: 849 },
      { text: 'en', at: 854 },
      { text: 'las', at: 860 },
      { text: 'alturas…!»', at: 863 },
    ],
  },
];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  title: { from: 0, to: 72, text: 'Navidad en turno de noche' },
  labels: [{ from: 150, to: 222, text: 'Lucas 2' }],
  /**
   * Frase remate: aplicación, no cita; dicha por el narrador (L12) y escrita palabra por palabra, sin subtítulo aparte.
   * Se retira al entrar el sting (lección de HIST-010 y HIST-014): el símbolo ocupa la misma franja alta.
   */
  closing: {
    from: 1226,
    to: SCENE_FRAMES,
    words: [
      { text: 'La', at: 1226 },
      { text: 'mejor', at: 1231 },
      { text: 'noticia', at: 1238 },
      { text: 'no', at: 1252 },
      { text: 'esperó', at: 1258 },
      { text: 'a', at: 1268 },
      { text: 'que', at: 1270 },
      { text: 'terminara', at: 1273 },
      { text: 'tu', at: 1286 },
      { text: 'turno.', at: 1291 },
    ] as TimedWord[],
  },
};
