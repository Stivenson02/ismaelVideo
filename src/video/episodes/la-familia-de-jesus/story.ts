// HIST-009 · Eco «La familia de Jesús no era de postal» · 30 fps · 1080 × 1920.
// Guion v1 aprobado en docs/episodes/09-la-familia-de-jesus.md (Mateo 1:1-6, 16; citas RVR1960 de Mt 1:6 y Mt 1:16,
// fragmentos). Tiempos medidos con `tools/ismv_prep.py voz` sobre public/assets/audio/narration/09-familia-*.mp3
// (`*.words.json`) y hoja de animación en docs/episodes/09-la-familia-de-jesus-preproduccion.md §7;
// plan en docs/plans/HIST-009-plan.md.
// Solo texto, tiempo y referencia; las decisiones visuales viven en shots.ts, overlays.tsx y Composition.tsx.
// El texto sale del guion, nunca de la transcripción automática («RAAB», «Ruth», «Urias», «mateo»).

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz narradora (Joss). */
export type Clip = { file: string; from: number; frames: number; voice: string };

export const clips: Clip[] = [
  { file: '09-familia-L01-gancho.mp3', from: 0, frames: 134, voice: 'Joss' },
  { file: '09-familia-L02-puente.mp3', from: 144, frames: 171, voice: 'Joss' },
  { file: '09-familia-L03-conflicto.mp3', from: 325, frames: 96, voice: 'Joss' },
  { file: '09-familia-L04-tamar.mp3', from: 433, frames: 62, voice: 'Joss' },
  { file: '09-familia-L05-rahab.mp3', from: 503, frames: 110, voice: 'Joss' },
  { file: '09-familia-L06-rut.mp3', from: 622, frames: 81, voice: 'Joss' },
  { file: '09-familia-L07-sin-nombre.mp3', from: 715, frames: 56, voice: 'Joss' },
  { file: '09-familia-L08-cita-urias.mp3', from: 781, frames: 41, voice: 'Joss' },
  { file: '09-familia-L09-david.mp3', from: 835, frames: 73, voice: 'Joss' },
  { file: '09-familia-L10-escondido.mp3', from: 926, frames: 62, voice: 'Joss' },
  { file: '09-familia-L11-termina.mp3', from: 996, frames: 87, voice: 'Joss' },
  { file: '09-familia-L12-cita-jose.mp3', from: 1093, frames: 78, voice: 'Joss' },
  { file: '09-familia-L13-remate.mp3', from: 1195, frames: 133, voice: 'Joss' },
];

/** Escenas con voz y frase remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 1360;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'bridge'
  | 'conflict'
  | 'tamar'
  | 'rahab'
  | 'ruth'
  | 'unnamed'
  | 'david'
  | 'written'
  | 'family'
  | 'closing'
  | 'sting';

export type StoryBeat = { id: StoryBeatId; from: number; to: number; narration: string; reference: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 140, narration: 'Todos sonríen en la foto de Navidad. Pero siempre hay alguien a quien recortamos.', reference: '' },
  { id: 'bridge', from: 140, to: 325, narration: 'Mateo hizo lo contrario. Abrió su Evangelio con la familia de Jesús… y no recortó a nadie.', reference: 'Mateo 1:1' },
  { id: 'conflict', from: 325, to: 433, narration: 'En una lista de padres e hijos, aparecen cuatro mujeres.', reference: 'Mateo 1:2-6' },
  { id: 'tamar', from: 433, to: 503, narration: 'Tamar, a quien su suegro le falló.', reference: 'Mateo 1:3; Génesis 38' },
  { id: 'rahab', from: 503, to: 622, narration: 'Rahab, una extranjera de Jericó a la que todos señalaban.', reference: 'Mateo 1:5; Josué 2 y 6:25' },
  { id: 'ruth', from: 622, to: 711, narration: 'Rut, una moabita, viuda y sin nada.', reference: 'Mateo 1:5; Rut 1–4' },
  { id: 'unnamed', from: 711, to: 829, narration: 'Y una que Mateo ni siquiera nombra: «la que fue mujer de Urías».', reference: 'Mateo 1:6' },
  { id: 'david', from: 829, to: 920, narration: 'El recuerdo del peor error del rey David.', reference: '2 Samuel 11–12' },
  { id: 'written', from: 920, to: 1093, narration: 'Historias que cualquiera habría escondido. Pero Mateo las escribió… y la lista termina así:', reference: 'Mateo 1:1-16' },
  { id: 'family', from: 1093, to: 1187, narration: '«José, marido de María, de la cual nació Jesús».', reference: 'Mateo 1:16' },
  { id: 'closing', from: 1187, to: SCENE_FRAMES, narration: 'Jesús no nació en una familia perfecta; nació para familias como la tuya.', reference: '' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, narration: '', reference: '' },
];

export type Caption = { from: number; to: number; text: string };

/**
 * Subtítulos de la narración, partidos en la palabra medida; cada uno dura hasta el corte de su clip o el siguiente.
 * «A quien su suegro le falló», «a la que todos señalaban» y «el peor error del rey David» son paráfrasis
 * y atenuaciones (Gn 38; Jos 2:1; 2 S 11–12): van como narración, no como cita.
 */
export const captions: Caption[] = [
  { from: 0, to: 64, text: 'Todos sonríen en la foto de Navidad.' },
  { from: 64, to: 134, text: 'Pero siempre hay alguien a quien recortamos.' },
  { from: 144, to: 196, text: 'Mateo hizo lo contrario.' },
  { from: 196, to: 278, text: 'Abrió su Evangelio con la familia de Jesús…' },
  { from: 278, to: 315, text: 'y no recortó a nadie.' },
  { from: 325, to: 370, text: 'En una lista de padres e hijos,' },
  { from: 370, to: 421, text: 'aparecen cuatro mujeres.' },
  { from: 433, to: 495, text: 'Tamar, a quien su suegro le falló.' },
  { from: 503, to: 569, text: 'Rahab, una extranjera de Jericó' },
  { from: 569, to: 613, text: 'a la que todos señalaban.' },
  { from: 622, to: 703, text: 'Rut, una moabita, viuda y sin nada.' },
  { from: 715, to: 771, text: 'Y una que Mateo ni siquiera nombra:' },
  { from: 835, to: 908, text: 'El recuerdo del peor error del rey David.' },
  { from: 926, to: 988, text: 'Historias que cualquiera habría escondido.' },
  { from: 996, to: 1042, text: 'Pero Mateo las escribió…' },
  { from: 1042, to: 1083, text: 'y la lista termina así:' },
];

/** Citas textuales RVR1960; se distinguen visualmente de la narración. Las dos son fragmentos, como en el guion. */
export type Quote = { from: number; to: number; text: string; reference: string };

export const quotes: Quote[] = [
  { from: 781, to: 826, text: 'la que fue mujer de Urías', reference: 'Mt 1:6' },
  { from: 1093, to: 1180, text: 'José, marido de María, de la cual nació Jesús', reference: 'Mt 1:16' },
];

/** Textos en pantalla sin voz (guion v1, «Texto en pantalla»). */
export const onScreen = {
  /** Visible desde el primer cuadro (desvío registrado en el plan: la hoja decía 4–90). */
  title: { from: 0, to: 90, text: '¿A quién recortaste?' },
  labels: [{ from: 150, to: 240, text: 'Mateo 1' }],
  /** Nombres en el color de acento, al nombrarse (tramo 4). En P6a se escriben con tinta sobre sus medallones (overlays). */
  names: [
    { from: 437, to: 500, text: 'Tamar' },
    { from: 507, to: 618, text: 'Rahab' },
    { from: 626, to: 706, text: 'Rut' },
  ],
  /** Frase remate: aplicación, no cita; dicha por el narrador (L13) y escrita en dos tiempos, sin subtítulo aparte. */
  closing: {
    from: 1197,
    to: SCENE_FRAMES,
    lines: [
      { from: 1197, text: 'Jesús no nació en una familia perfecta;' },
      { from: 1271, text: 'nació para familias como la tuya.' },
    ],
  },
};
