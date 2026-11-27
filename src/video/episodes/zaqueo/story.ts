// HIST-008 · Eco «Zaqueo» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/08-zaqueo.md (Lucas 19:1-10; citas textuales RVR1960 de Lc 19:5, 19:8 y 19:9).
// Tiempos medidos con `tools/ismv_prep.py voz` sobre public/assets/audio/narration/08-zaqueo-*.mp3
// (`*.words.json`) y hoja de animación en docs/episodes/08-zaqueo-preproduccion.md §7; plan en docs/plans/HIST-008-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («saqueo», «bajo», «Jerico»).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '08-zaqueo-L01-gancho-silla.mp3', from: 0, frames: 68, voice: 'Joss' },
  { file: '08-zaqueo-L02-gancho-invitar.mp3', from: 78, frames: 70, voice: 'Joss' },
  { file: '08-zaqueo-L03-puente.mp3', from: 160, frames: 67, voice: 'Joss' },
  { file: '08-zaqueo-L04-conflicto.mp3', from: 235, frames: 135, voice: 'Joss' },
  { file: '08-zaqueo-L05-multitud.mp3', from: 378, frames: 111, voice: 'Joss' },
  { file: '08-zaqueo-L06-arbol.mp3', from: 495, frames: 58, voice: 'Joss' },
  { file: '08-zaqueo-L07-llamada.mp3', from: 559, frames: 137, voice: 'Joss' },
  { file: '08-zaqueo-L08-cita-lc19-5.mp3', from: 706, frames: 133, voice: 'Joss' },
  { file: '08-zaqueo-L09-murmuran.mp3', from: 851, frames: 36, voice: 'Joss' },
  { file: '08-zaqueo-L10-baja.mp3', from: 893, frames: 83, voice: 'Joss' },
  { file: '08-zaqueo-L11-cita-lc19-8.mp3', from: 984, frames: 105, voice: 'Joss' },
  { file: '08-zaqueo-L12-respuesta.mp3', from: 1099, frames: 43, voice: 'Joss' },
  { file: '08-zaqueo-L13-cita-lc19-9.mp3', from: 1148, frames: 58, voice: 'Joss' },
  { file: '08-zaqueo-L14-remate.mp3', from: 1226, frames: 90, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1350;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'bridge'
  | 'conflict'
  | 'crowd'
  | 'climb'
  | 'call'
  | 'quote519'
  | 'murmur'
  | 'down'
  | 'give'
  | 'reveal'
  | 'closing'
  | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 160, narration: 'En la cena de Navidad hay una silla vacía. Es la de alguien a quien todos dejaron de invitar.', reference: '' },
  { id: 'bridge', from: 160, to: 235, narration: 'En Jericó, ese era Zaqueo.', reference: 'Lucas 19:1-2' },
  { id: 'conflict', from: 235, to: 378, narration: 'Jefe de los cobradores de impuestos, rico… y despreciado por todos.', reference: 'Lucas 19:2, 7' },
  { id: 'crowd', from: 378, to: 495, narration: 'Quería ver a Jesús, pero era pequeño, y la multitud no lo dejaba pasar.', reference: 'Lucas 19:3' },
  { id: 'climb', from: 495, to: 559, narration: 'Así que corrió y se subió a un árbol.', reference: 'Lucas 19:4' },
  { id: 'call', from: 559, to: 706, narration: 'Jesús se detuvo justo ahí, miró hacia arriba y lo llamó por su nombre:', reference: 'Lucas 19:5' },
  { id: 'quote519', from: 706, to: 851, narration: '«Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa».', reference: 'Lucas 19:5' },
  { id: 'murmur', from: 851, to: 893, narration: 'Todos murmuraban.', reference: 'Lucas 19:7' },
  { id: 'down', from: 893, to: 938, narration: 'Pero Zaqueo bajó feliz,', reference: 'Lucas 19:6' },
  { id: 'give', from: 938, to: 1099, narration: 'se puso de pie y dijo: «He aquí, Señor, la mitad de mis bienes doy a los pobres».', reference: 'Lucas 19:8' },
  { id: 'reveal', from: 1099, to: 1216, narration: 'Y Jesús le respondió: «Hoy ha venido la salvación a esta casa».', reference: 'Lucas 19:9' },
  { id: 'closing', from: 1216, to: SCENE_FRAMES, narration: 'Jesús no esperó a que Zaqueo cambiara para entrar a su casa.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip.
 * «Cobradores de impuestos», «era pequeño» y «bajó feliz» son paráfrasis: van como narración, no como cita.
 */
export const captions: Caption[] = [
  { from: 0, to: 68, text: 'En la cena de Navidad hay una silla vacía.' },
  { from: 78, to: 148, text: 'Es la de alguien a quien todos dejaron de invitar.' },
  { from: 160, to: 227, text: 'En Jericó, ese era Zaqueo.' },
  { from: 235, to: 296, text: 'Jefe de los cobradores de impuestos,' },
  { from: 296, to: 370, text: 'rico… y despreciado por todos.' },
  { from: 378, to: 410, text: 'Quería ver a Jesús,' },
  { from: 410, to: 489, text: 'pero era pequeño, y la multitud no lo dejaba pasar.' },
  { from: 495, to: 553, text: 'Así que corrió y se subió a un árbol.' },
  { from: 559, to: 619, text: 'Jesús se detuvo justo ahí,' },
  { from: 619, to: 696, text: 'miró hacia arriba y lo llamó por su nombre:' },
  { from: 851, to: 887, text: 'Todos murmuraban.' },
  { from: 893, to: 938, text: 'Pero Zaqueo bajó feliz,' },
  { from: 938, to: 976, text: 'se puso de pie y dijo:' },
  { from: 1099, to: 1142, text: 'Y Jesús le respondió:' },
];

/** Citas textuales RVR1960; se distinguen visualmente de la narración. 19:8 y 19:9 son fragmentos, como en el guion. */
export type Quote = { from: number; to: number; text: string; reference: string };

export const quotes: Quote[] = [
  { from: 706, to: 845, text: 'Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa', reference: 'Lc 19:5' },
  { from: 984, to: 1094, text: 'He aquí, Señor, la mitad de mis bienes doy a los pobres', reference: 'Lc 19:8' },
  { from: 1148, to: 1210, text: 'Hoy ha venido la salvación a esta casa', reference: 'Lc 19:9' },
];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  /** Visible desde el primer cuadro (desvío registrado en el plan: la hoja decía 4–80). */
  title: { from: 0, to: 80, text: 'La silla vacía' },
  /** Burbujas de un chat familiar sin nombres ni fotos; `mine`: quien escribe (derecha) o quien responde (izquierda). */
  bubbles: [
    { from: 52, text: '¿Lo invitamos?', mine: true },
    { from: 104, text: 'Mejor no.', mine: false },
  ],
  bubblesTo: 159,
  labels: [{ from: 166, to: 228, text: 'Lucas 19' }],
  /** Frase remate: aplicación, no cita; dicha por el narrador (L14) y escrita, sin subtítulo aparte. */
  closing: { from: 1226, to: SCENE_FRAMES, text: 'Jesús no esperó a que Zaqueo cambiara para entrar a su casa.' },
};
