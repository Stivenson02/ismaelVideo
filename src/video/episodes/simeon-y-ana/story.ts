// HIST-016 · Eco «Simeón y Ana: la espera que valió la pena» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/16-simeon-y-ana.md (Lucas 2:25-38; cita textual RVR1960 de Lc 2:29-30, fragmento de
// 2:29-32, escrita seguida y en minúscula). Tiempos medidos con `tools/ismv_prep.py voz` sobre
// public/assets/audio/narration/16-simeon-y-ana-*.mp3 (`*.words.json`) y hoja de animación en
// docs/episodes/16-simeon-y-ana-preproduccion.md §7; plan en docs/plans/HIST-016-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («Si Meón», «espíritu», «Dios.», «palabra,», «templo,»).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '16-simeon-y-ana-L01-gancho.mp3', from: 0, frames: 152, voice: 'Joss' },
  { file: '16-simeon-y-ana-L02-puente.mp3', from: 168, frames: 52, voice: 'Joss' },
  { file: '16-simeon-y-ana-L03-promesa.mp3', from: 232, frames: 89, voice: 'Joss' },
  { file: '16-simeon-y-ana-L04-templo.mp3', from: 336, frames: 154, voice: 'Joss' },
  { file: '16-simeon-y-ana-L05-brazos.mp3', from: 500, frames: 56, voice: 'Joss' },
  { file: '16-simeon-y-ana-L06-cita-lc-2-29-30.mp3', from: 568, frames: 201, voice: 'Joss' },
  { file: '16-simeon-y-ana-L07-ana.mp3', from: 790, frames: 137, voice: 'Joss' },
  { file: '16-simeon-y-ana-L08-gracias.mp3', from: 936, frames: 100, voice: 'Joss' },
  { file: '16-simeon-y-ana-L09-remate.mp3', from: 1080, frames: 84, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1170;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'bridge'
  | 'promise'
  | 'temple'
  | 'arrive'
  | 'sees'
  | 'arms'
  | 'nunc-dimittis'
  | 'anna'
  | 'thanks'
  | 'closing'
  | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 160, narration: 'Cuelgas el calendario nuevo… y lo que le pides a Dios hace años sigue pendiente.', reference: '' },
  { id: 'bridge', from: 160, to: 232, narration: 'Simeón sabía lo que era esperar.', reference: 'Lucas 2:25' },
  { id: 'promise', from: 232, to: 330, narration: 'El Espíritu Santo le había revelado que vería al Mesías.', reference: 'Lucas 2:26' },
  { id: 'temple', from: 330, to: 414, narration: 'Movido por el Espíritu, fue al templo…', reference: 'Lucas 2:27' },
  { id: 'arrive', from: 414, to: 472, narration: '…justo cuando José y María llegaban con el niño.', reference: 'Lucas 2:27' },
  { id: 'sees', from: 472, to: 532, narration: 'Lo tomó en brazos', reference: 'Lucas 2:28' },
  { id: 'arms', from: 532, to: 568, narration: 'y bendijo a Dios:', reference: 'Lucas 2:28' },
  { id: 'nunc-dimittis', from: 568, to: 784, narration: '«Ahora, Señor, despides a tu siervo en paz, conforme a tu palabra; porque han visto mis ojos tu salvación»', reference: 'Lucas 2:29-30' },
  { id: 'anna', from: 784, to: 934, narration: 'En ese momento llegó Ana, una viuda muy anciana que no se apartaba del templo.', reference: 'Lucas 2:36-37' },
  { id: 'thanks', from: 934, to: 1060, narration: 'Daba gracias a Dios y hablaba del niño a todos los que esperaban.', reference: 'Lucas 2:38' },
  { id: 'closing', from: 1060, to: SCENE_FRAMES, narration: 'Esperar cerca de Dios nunca es tiempo perdido.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip o hasta el siguiente.
 * «Movido por el Espíritu», «no se apartaba del templo», «daba gracias a Dios» y «hablaba del niño a todos los que
 * esperaban» son narración (paráfrasis), no cita. «Mesías» resume 2:26: sin comillas.
 */
export const captions: Caption[] = [
  { from: 0, to: 58, text: 'Cuelgas el calendario nuevo…' },
  { from: 58, to: 152, text: 'y lo que le pides a Dios hace años sigue pendiente.' },
  { from: 168, to: 222, text: 'Simeón sabía lo que era esperar.' },
  { from: 232, to: 321, text: 'El Espíritu Santo le había revelado que vería al Mesías.' },
  { from: 336, to: 414, text: 'Movido por el Espíritu, fue al templo…' },
  { from: 414, to: 490, text: 'justo cuando José y María llegaban con el niño.' },
  { from: 500, to: 556, text: 'Lo tomó en brazos y bendijo a Dios:' },
  { from: 790, to: 838, text: 'En ese momento llegó Ana,' },
  { from: 840, to: 927, text: 'una viuda muy anciana que no se apartaba del templo.' },
  { from: 936, to: 970, text: 'Daba gracias a Dios' },
  { from: 973, to: 1036, text: 'y hablaba del niño a todos los que esperaban.' },
];

/** Palabra que entra en un cuadro global (tiempos de los `*.words.json`). */
export type TimedWord = { text: string; at: number };

/** Cita textual RVR1960, palabra por palabra; se distingue visualmente de la narración. Es un fragmento. */
export type Quote = { from: number; to: number; words: TimedWord[]; reference: string };

export const quotes: Quote[] = [
  {
    from: 568,
    to: 784,
    reference: 'Lc 2:29-30',
    words: [
      { text: '«Ahora,', at: 568 },
      { text: 'Señor,', at: 581 },
      { text: 'despides', at: 605 },
      { text: 'a', at: 617 },
      { text: 'tu', at: 622 },
      { text: 'siervo', at: 624 },
      { text: 'en', at: 635 },
      { text: 'paz,', at: 637 },
      { text: 'conforme', at: 660 },
      { text: 'a', at: 675 },
      { text: 'tu', at: 676 },
      { text: 'palabra;', at: 678 },
      { text: 'porque', at: 709 },
      { text: 'han', at: 713 },
      { text: 'visto', at: 719 },
      { text: 'mis', at: 726 },
      { text: 'ojos', at: 732 },
      { text: 'tu', at: 740 },
      { text: 'salvación»', at: 747 },
    ],
  },
];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  title: { from: 0, to: 90, text: '¿Todavía esperando?' },
  labels: [{ from: 172, to: 228, text: 'Lucas 2' }],
  /** Referencia pequeña de Ana (opcional en el guion; opción 9 de la preproducción). */
  refs: [{ from: 1007, to: 1050, text: 'Lc 2:38' }],
  /**
   * Frase remate: aplicación, no cita; dicha por el narrador (L09) y escrita palabra por palabra, sin subtítulo aparte.
   * Se retira al entrar el sting (lección de HIST-010, HIST-014 y HIST-015).
   */
  closing: {
    from: 1080,
    to: SCENE_FRAMES,
    words: [
      { text: 'Esperar', at: 1080 },
      { text: 'cerca', at: 1095 },
      { text: 'de', at: 1101 },
      { text: 'Dios', at: 1108 },
      { text: 'nunca', at: 1114 },
      { text: 'es', at: 1129 },
      { text: 'tiempo', at: 1136 },
      { text: 'perdido.', at: 1144 },
    ] as TimedWord[],
  },
};
