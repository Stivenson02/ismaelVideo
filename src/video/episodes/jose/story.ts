// HIST-010 · Eco «José, el héroe callado de la Navidad» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/10-jose.md (Mateo 1:18-25; citas textuales RVR1960 de Mt 1:19 y Mt 1:20, fragmento).
// Tiempos medidos con `tools/ismv_prep.py voz` sobre public/assets/audio/narration/10-jose-*.mp3
// (`*.words.json`) y hoja de animación en docs/episodes/10-jose-preproduccion.md §7; plan en docs/plans/HIST-010-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («recibirá María», «dice.»).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '10-jose-L01-gancho.mp3', from: 0, frames: 179, voice: 'Joss' },
  { file: '10-jose-L02-puente.mp3', from: 189, frames: 83, voice: 'Joss' },
  { file: '10-jose-L03-conflicto.mp3', from: 284, frames: 162, voice: 'Joss' },
  { file: '10-jose-L04-podia.mp3', from: 458, frames: 122, voice: 'Joss' },
  { file: '10-jose-L05-cita-mt-1-19.mp3', from: 590, frames: 160, voice: 'Joss' },
  { file: '10-jose-L06-sueno.mp3', from: 770, frames: 85, voice: 'Joss' },
  { file: '10-jose-L07-cita-mt-1-20.mp3', from: 865, frames: 82, voice: 'Joss' },
  { file: '10-jose-L08-desperto.mp3', from: 965, frames: 88, voice: 'Joss' },
  { file: '10-jose-L09-ni-una-palabra.mp3', from: 1063, frames: 71, voice: 'Joss' },
  { file: '10-jose-L10-jesus.mp3', from: 1144, frames: 89, voice: 'Joss' },
  { file: '10-jose-L11-remate.mp3', from: 1260, frames: 113, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1386;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'bridge'
  | 'betrothed'
  | 'news'
  | 'town'
  | 'decision'
  | 'dream'
  | 'wake'
  | 'receives'
  | 'name'
  | 'closing'
  | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 184, narration: 'Armamos el pesebre: el niño, María, los pastores… y siempre hay uno que se queda en la caja.', reference: '' },
  { id: 'bridge', from: 184, to: 284, narration: 'Es José. Y sin él, no habría pesebre.', reference: 'Mateo 1:18' },
  { id: 'betrothed', from: 284, to: 340, narration: 'María estaba comprometida con él.', reference: 'Mateo 1:18' },
  { id: 'news', from: 340, to: 458, narration: 'Y antes de vivir juntos, esperaba un hijo que no era suyo.', reference: 'Mateo 1:18' },
  { id: 'town', from: 458, to: 538, narration: 'José podía avergonzarla delante de todo el pueblo.', reference: 'Mateo 1:19' },
  {
    id: 'decision',
    from: 538,
    to: 770,
    narration: 'Pero la Biblia dice: «José su marido, como era justo, y no quería infamarla, quiso dejarla secretamente».',
    reference: 'Mateo 1:19',
  },
  { id: 'dream', from: 770, to: 965, narration: 'Entonces, en sueños, un ángel le habló: «no temas recibir a María tu mujer».', reference: 'Mateo 1:20' },
  { id: 'wake', from: 965, to: 1063, narration: 'José despertó e hizo lo que el ángel le había mandado.', reference: 'Mateo 1:24' },
  { id: 'receives', from: 1063, to: 1144, narration: 'La Biblia no guarda ni una palabra suya.', reference: 'Mateo 1:24' },
  { id: 'name', from: 1144, to: 1248, narration: 'Solo dice que obedeció… y le puso por nombre Jesús.', reference: 'Mateo 1:25' },
  { id: 'closing', from: 1248, to: SCENE_FRAMES, narration: 'Ser justo no siempre es exponer; a veces, es proteger.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip o hasta el siguiente.
 * «esperaba un hijo que no era suyo», «podía avergonzarla delante de todo el pueblo», «La Biblia no guarda ni una palabra suya»
 * y «Solo dice que obedeció… y le puso por nombre Jesús» son paráfrasis: van como narración, no como cita.
 */
export const captions: Caption[] = [
  { from: 0, to: 122, text: 'Armamos el pesebre: el niño, María, los pastores…' },
  { from: 122, to: 179, text: 'y siempre hay uno que se queda en la caja.' },
  { from: 189, to: 218, text: 'Es José.' },
  { from: 218, to: 272, text: 'Y sin él, no habría pesebre.' },
  { from: 284, to: 333, text: 'María estaba comprometida con él.' },
  { from: 333, to: 446, text: 'Y antes de vivir juntos, esperaba un hijo que no era suyo.' },
  { from: 458, to: 544, text: 'José podía avergonzarla delante de todo el pueblo.' },
  { from: 544, to: 580, text: 'Pero la Biblia dice:' },
  { from: 770, to: 855, text: 'Entonces, en sueños, un ángel le habló:' },
  { from: 965, to: 1053, text: 'José despertó e hizo lo que el ángel le había mandado.' },
  { from: 1063, to: 1134, text: 'La Biblia no guarda ni una palabra suya.' },
  { from: 1144, to: 1181, text: 'Solo dice que obedeció…' },
  { from: 1181, to: 1233, text: 'y le puso por nombre Jesús.' },
];

/** Citas textuales RVR1960; se distinguen visualmente de la narración. Mt 1:20 es un fragmento, como en el guion. */
export type Quote = { from: number; to: number; text: string; reference: string };

export const quotes: Quote[] = [
  { from: 590, to: 748, text: 'José su marido, como era justo, y no quería infamarla, quiso dejarla secretamente', reference: 'Mt 1:19' },
  { from: 865, to: 945, text: 'no temas recibir a María tu mujer', reference: 'Mt 1:20' },
];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  title: { from: 0, to: 90, text: 'El que siempre olvidamos' },
  labels: [{ from: 195, to: 265, text: 'Mateo 1' }],
  /** Frase remate: aplicación, no cita; dicha por el narrador (L11) y escrita, sin subtítulo aparte. */
  closing: { from: 1260, to: SCENE_FRAMES, text: 'Ser justo no siempre es exponer; a veces, es proteger.' },
};
