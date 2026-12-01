// HIST-011 · Eco «Ebenezer: hasta aquí nos ayudó Jehová» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/11-ebenezer.md (1 Samuel 7:2-12; cita textual RVR1960 de 1 S 7:12, fragmento final).
// Tiempos medidos con `tools/ismv_prep.py voz` sobre public/assets/audio/narration/11-ebenezer-*.mp3
// (`*.words.json`) y hoja de animación en docs/episodes/11-ebenezer-preproduccion.md §7; plan en docs/plans/HIST-011-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («20», «Ayudo», «Piedra de Ayuda», «Ebenezer» junto en L11).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '11-ebenezer-L01-gancho.mp3', from: 0, frames: 91, voice: 'Joss' },
  { file: '11-ebenezer-L02-guino.mp3', from: 99, frames: 55, voice: 'Joss' },
  { file: '11-ebenezer-L03-significado.mp3', from: 174, frames: 76, voice: 'Joss' },
  { file: '11-ebenezer-L04-biblia.mp3', from: 256, frames: 38, voice: 'Joss' },
  { file: '11-ebenezer-L05-lamento.mp3', from: 306, frames: 113, voice: 'Joss' },
  { file: '11-ebenezer-L06-vuelven.mp3', from: 429, frames: 58, voice: 'Joss' },
  { file: '11-ebenezer-L07-filisteos.mp3', from: 501, frames: 103, voice: 'Joss' },
  { file: '11-ebenezer-L08-miedo.mp3', from: 612, frames: 36, voice: 'Joss' },
  { file: '11-ebenezer-L09-trueno.mp3', from: 660, frames: 107, voice: 'Joss' },
  { file: '11-ebenezer-L10-vencido.mp3', from: 791, frames: 40, voice: 'Joss' },
  { file: '11-ebenezer-L11-piedra.mp3', from: 851, frames: 155, voice: 'Joss' },
  { file: '11-ebenezer-L12-cita.mp3', from: 1016, frames: 46, voice: 'Joss' },
  { file: '11-ebenezer-L13-presente.mp3', from: 1086, frames: 93, voice: 'Joss' },
  { file: '11-ebenezer-L14-remate.mp3', from: 1193, frames: 127, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1335;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId = 'hook' | 'bridge' | 'conflict' | 'threat' | 'thunder' | 'reveal' | 'present' | 'closing' | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 164, narration: 'El avaro más famoso de la Navidad se llamaba Ebenezer. Y seguro no sabía lo que significaba.', reference: '' },
  { id: 'bridge', from: 164, to: 301, narration: 'Ebenezer quiere decir piedra de ayuda. Y viene de la Biblia.', reference: '1 Samuel 7:12' },
  { id: 'conflict', from: 301, to: 501, narration: 'Israel llevaba veinte años lamentándose, lejos de Dios. Hasta que volvieron a él de todo corazón.', reference: '1 Samuel 7:2-4, 7:6' },
  { id: 'threat', from: 501, to: 660, narration: 'Pero justo entonces, los filisteos subieron contra ellos. Y el pueblo tuvo miedo.', reference: '1 Samuel 7:7' },
  { id: 'thunder', from: 660, to: 851, narration: 'Samuel clamó a Dios… y Dios tronó con gran estruendo. El enemigo fue vencido.', reference: '1 Samuel 7:9-11' },
  { id: 'reveal', from: 851, to: 1086, narration: 'Entonces Samuel tomó una piedra, la llamó Eben-ezer, y dijo: «Hasta aquí nos ayudó Jehová».', reference: '1 Samuel 7:12' },
  { id: 'present', from: 1086, to: 1187, narration: 'El año se acaba, y es fácil ver solo lo que salió mal.', reference: '' },
  { id: 'closing', from: 1187, to: SCENE_FRAMES, narration: 'Antes de pedirle algo al año nuevo, mira hasta dónde te trajo Dios.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip o hasta el siguiente.
 * «Piedra de ayuda», «lejos de Dios», «tronó con gran estruendo» y «el enemigo fue vencido» son narración o paráfrasis, no cita.
 */
export const captions: Caption[] = [
  { from: 0, to: 91, text: 'El avaro más famoso de la Navidad se llamaba Ebenezer.' },
  { from: 99, to: 154, text: 'Y seguro no sabía lo que significaba.' },
  { from: 174, to: 250, text: 'Ebenezer quiere decir piedra de ayuda.' },
  { from: 256, to: 294, text: 'Y viene de la Biblia.' },
  { from: 306, to: 389, text: 'Israel llevaba veinte años lamentándose,' },
  { from: 389, to: 419, text: 'lejos de Dios.' },
  { from: 429, to: 487, text: 'Hasta que volvieron a él de todo corazón.' },
  { from: 501, to: 546, text: 'Pero justo entonces,' },
  { from: 546, to: 604, text: 'los filisteos subieron contra ellos.' },
  { from: 612, to: 648, text: 'Y el pueblo tuvo miedo.' },
  { from: 660, to: 692, text: 'Samuel clamó a Dios…' },
  { from: 692, to: 730, text: 'y Dios tronó' },
  { from: 730, to: 767, text: 'con gran estruendo.' },
  { from: 791, to: 831, text: 'El enemigo fue vencido.' },
  { from: 851, to: 920, text: 'Entonces Samuel tomó una piedra,' },
  { from: 920, to: 979, text: 'la llamó Eben-ezer,' },
  { from: 979, to: 1006, text: 'y dijo:' },
  { from: 1086, to: 1111, text: 'El año se acaba,' },
  { from: 1111, to: 1179, text: 'y es fácil ver solo lo que salió mal.' },
];

/** Cita textual RVR1960 (fragmento final del versículo, como en el guion); se distingue de la narración. */
export type Quote = { from: number; to: number; text: string; reference: string };

export const quotes: Quote[] = [{ from: 1016, to: 1080, text: 'Hasta aquí nos ayudó Jehová', reference: '1 S 7:12' }];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  title: { from: 0, to: 90, text: '¿Ebenezer?' },
  /** Significado del hebreo, no cita: sin comillas. */
  meaning: { from: 210, to: 252, text: 'Eben-ezer = piedra de ayuda' },
  labels: [{ from: 263, to: 300, text: '1 Samuel 7' }],
  /** Frase remate: aplicación, no cita; dicha por el narrador (L14) y escrita, sin subtítulo aparte. */
  closing: { from: 1193, to: SCENE_FRAMES, text: 'Antes de pedirle algo al año nuevo, mira hasta dónde te trajo Dios.' },
};
