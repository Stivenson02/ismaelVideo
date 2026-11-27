// HIST-006 · Testimonio — Lucía: Dios no me soltó · 30 fps · 1080 × 1920 · versión larga (YouTube).
// Guion v1 aprobado en docs/hilos/lucia-dios-no-me-solto.md; texto de cada audio en -voz.md.
// Tiempos medidos con `tools/ismv_prep.py voz` (public/assets/audio/narration/06-lucia-*.words.json) y hoja de
// animación en docs/hilos/lucia-dios-no-me-solto-preproduccion.md §6. Solo texto, tiempo y referencia:
// las decisiones visuales viven en shots.ts y la mezcla en sound.ts.

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz: la de Lucía (voz recreada en Fish). */
export type Clip = { file: string; from: number; frames: number };

export const clips: Clip[] = [
  { file: '06-lucia-L01-gancho.mp3', from: 6, frames: 115 },
  { file: '06-lucia-L02-antes.mp3', from: 143, frames: 311 },
  { file: '06-lucia-L03-ciudad.mp3', from: 468, frames: 322 },
  { file: '06-lucia-L04-vacios.mp3', from: 804, frames: 262 },
  { file: '06-lucia-L05-tia.mp3', from: 1080, frames: 227 },
  { file: '06-lucia-L06-novio.mp3', from: 1323, frames: 245 },
  { file: '06-lucia-L07-lejania.mp3', from: 1582, frames: 371 },
  { file: '06-lucia-L08-hambre.mp3', from: 1971, frames: 207 },
  { file: '06-lucia-L09-carrito.mp3', from: 2196, frames: 212 },
  { file: '06-lucia-L10-otra-iglesia.mp3', from: 2422, frames: 474 },
  { file: '06-lucia-L11-gozo.mp3', from: 2910, frames: 165 },
  { file: '06-lucia-L12-cuarto.mp3', from: 3091, frames: 139 },
  { file: '06-lucia-L13-encuentro.mp3', from: 3252, frames: 478 },
  { file: '06-lucia-L14-puerta.mp3', from: 3742, frames: 308 },
  { file: '06-lucia-L15-despues.mp3', from: 4080, frames: 427 },
  { file: '06-lucia-L16-hogar.mp3', from: 4521, frames: 115 },
  { file: '06-lucia-L17-mensaje.mp3', from: 4656, frames: 266 },
  { file: '06-lucia-L18-remate.mp3', from: 4967, frames: 131 },
];

/** Escenas con voz y remate (el remate se sostiene hasta 5127); el sting integrado va después, sin pasar por negro. */
export const SCENE_FRAMES = 5128;
export const STING_FRAMES = 30;
/**
 * Pantalla final de Los Hilos de Dios (12 s, 2026-11-27). Sin ella el video dura 2:52 y YouTube lo carga como Short
 * (vertical de hasta 3:00): la larga debe pasar de 3:00. Con ella dura 3:04 (5518 cuadros).
 */
export const END_FRAMES = 360;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES + END_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'before-village'
  | 'city'
  | 'emptiness'
  | 'aunt'
  | 'boyfriend'
  | 'distance'
  | 'hunger'
  | 'cart'
  | 'booklet'
  | 'joy'
  | 'room'
  | 'encounter'
  | 'door'
  | 'after'
  | 'home'
  | 'message'
  | 'closing'
  | 'sting'
  | 'end-screen';

/** `audio`: los audios del guion de voz (L01–L18) que suenan en el tramo. */
export type StoryBeat = { id: StoryBeatId; from: number; to: number; audio: string[]; narration: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 143, audio: ['L01'], narration: 'Fui de iglesia en iglesia, buscando a Dios… y Dios no estaba.' },
  { id: 'before-village', from: 143, to: 468, audio: ['L02'], narration: 'Yo nací en un hogar religioso, en un pueblo. Mis papás eran muy devotos y siempre me llevaban a la iglesia. Pero cuando llegué a la adolescencia, esas cosas de Dios dejaron de interesarme.' },
  { id: 'city', from: 468, to: 804, audio: ['L03'], narration: 'Me fui a estudiar a una ciudad inmensa, sola. No conocía a nadie, solo a una prima y a una tía muy devota. Para quedarme en su casa había una condición: ir a misa los fines de semana.' },
  { id: 'emptiness', from: 804, to: 1080, audio: ['L04'], narration: 'Empecé a ir, a ser devota… pero por dentro sentía muchos vacíos. Y esos vacíos me volvieron rebelde. Si me decían blanco, yo escogía negro.' },
  { id: 'aunt', from: 1080, to: 1323, audio: ['L05'], narration: 'Mi tía me decía: «Ahora el novio lo buscas en la iglesia». Y yo le contestaba: «Obvio que no. El novio lo busco donde yo quiera».' },
  { id: 'boyfriend', from: 1323, to: 1582, audio: ['L06'], narration: 'Y terminé de novia con un compañero de la universidad. Él no conocía a Dios. Los dos salíamos de fiesta, a bares y a rumbas… nada más.' },
  { id: 'distance', from: 1582, to: 1971, audio: ['L07'], narration: 'En mi vida emocional hice lo que me dio la gana, y durante unos dos años dejé de sentir la presencia de Dios. Cuando uno crece en un hogar cristiano, aprende a sentir a Dios con los sentidos. Y yo ya no lo sentía.' },
  { id: 'hunger', from: 1971, to: 2196, audio: ['L08'], narration: 'Hasta que empecé a sentir hambre de volver a Dios. Fui a una iglesia, y a otra, y a otra… y Dios no estaba.' },
  { id: 'cart', from: 2196, to: 2422, audio: ['L09'], narration: 'En la cuadra de la casa de mi tía siempre había un carrito con cartillas. Yo pasaba por ahí todos los días y nunca le puse atención.' },
  { id: 'booklet', from: 2422, to: 2910, audio: ['L10'], narration: 'Pero un día salí hacia otra iglesia, una iglesia muy grande, con el corazón esperanzado, y algo en mi tristeza me hizo mirar ese carrito de otra manera. Pensé: «toma el libro que te den». Pasé, y el señor me entregó una cartilla. La guardé en mi bolso sin mirarla, y seguí.' },
  { id: 'joy', from: 2910, to: 3091, audio: ['L11'], narration: 'En la iglesia sentí un gozo; algo se alegró en mí. Pero el vacío de Dios seguía ahí.' },
  { id: 'room', from: 3091, to: 3252, audio: ['L12'], narration: 'Ya en mi cuarto vi el bolso: la cartilla se asomaba. La saqué, y la leí.' },
  { id: 'encounter', from: 3252, to: 3742, audio: ['L13'], narration: 'Y cada palabra me recordaba ese tiempo lejos de Dios. Me puse a llorar. Me arrodillé y, entre lágrimas, le dije: «He hecho locuras. Pero si tú vuelves, de aquí en adelante seré obediente. Lo que tú me quieras decir, yo lo haré».' },
  { id: 'door', from: 3742, to: 4080, audio: ['L14'], narration: 'Sentí que Dios se paró a mi lado, y que una puerta se abrió. Sentí tanto calor que no podía parar de llorar. Solo le repetía: «Señor, obediente… obediente».' },
  { id: 'after', from: 4080, to: 4521, audio: ['L15'], narration: 'De eso hace diecisiete años. Desde ese día, Dios ha restaurado todas las locuras que hice, y transformó mi hogar. Un año después, mi esposo, el mismo de la universidad, también conoció a Dios. Y un año más tarde nos casamos.' },
  { id: 'home', from: 4521, to: 4656, audio: ['L16'], narration: 'Hoy miro atrás y puedo decir que tengo un hogar maravilloso.' },
  { id: 'message', from: 4656, to: 4967, audio: ['L17'], narration: 'Pero le pedí a Dios que siguiera conmigo, y entendí algo: tengo que ablandar mi corazón. Porque si mi corazón se endurece, cierro la puerta que Él abrió.' },
  { id: 'closing', from: 4967, to: SCENE_FRAMES, audio: ['L18'], narration: 'Dios, al que escoge, no lo suelta hasta que termina lo que comenzó.' },
  { id: 'sting', from: SCENE_FRAMES, to: SCENE_FRAMES + STING_FRAMES, audio: [], narration: '' },
  { id: 'end-screen', from: SCENE_FRAMES + STING_FRAMES, to: TOTAL_FRAMES, audio: [], narration: '' },
];

/** Subtítulos: texto del guion de voz (no de la transcripción), una frase o media por bloque, desde su primera palabra. */
export type Caption = { from: number; to: number; text: string; italic?: boolean };

/** Lo que dijeron ella o su tía, y su pensamiento, entre « », va en cursiva. El remate (L18) no lleva subtítulo: va escrito en pantalla. */
export const captions: Caption[] = [
  { from: 6, to: 77, text: 'Fui de iglesia en iglesia, buscando a Dios…' },
  { from: 79, to: 127, text: 'y Dios no estaba.' },
  { from: 143, to: 221, text: 'Yo nací en un hogar religioso, en un pueblo.' },
  { from: 223, to: 323, text: 'Mis papás eran muy devotos y siempre me llevaban a la iglesia.' },
  { from: 325, to: 377, text: 'Pero cuando llegué a la adolescencia,' },
  { from: 379, to: 460, text: 'esas cosas de Dios dejaron de interesarme.' },
  { from: 468, to: 551, text: 'Me fui a estudiar a una ciudad inmensa, sola.' },
  { from: 553, to: 663, text: 'No conocía a nadie, solo a una prima y a una tía muy devota.' },
  { from: 665, to: 737, text: 'Para quedarme en su casa había una condición:' },
  { from: 739, to: 796, text: 'ir a misa los fines de semana.' },
  { from: 804, to: 861, text: 'Empecé a ir, a ser devota…' },
  { from: 863, to: 926, text: 'pero por dentro sentía muchos vacíos.' },
  { from: 928, to: 992, text: 'Y esos vacíos me volvieron rebelde.' },
  { from: 994, to: 1032, text: 'Si me decían blanco,' },
  { from: 1034, to: 1072, text: 'yo escogía negro.' },
  { from: 1080, to: 1108, text: 'Mi tía me decía:' },
  { from: 1110, to: 1172, text: '«Ahora el novio lo buscas en la iglesia».', italic: true },
  { from: 1174, to: 1209, text: 'Y yo le contestaba:' },
  { from: 1211, to: 1313, text: '«Obvio que no. El novio lo busco donde yo quiera».', italic: true },
  { from: 1323, to: 1409, text: 'Y terminé de novia con un compañero de la universidad.' },
  { from: 1411, to: 1454, text: 'Él no conocía a Dios.' },
  { from: 1456, to: 1574, text: 'Los dos salíamos de fiesta, a bares y a rumbas… nada más.' },
  { from: 1582, to: 1651, text: 'En mi vida emocional hice lo que me dio la gana,' },
  { from: 1653, to: 1767, text: 'y durante unos dos años dejé de sentir la presencia de Dios.' },
  { from: 1769, to: 1832, text: 'Cuando uno crece en un hogar cristiano,' },
  { from: 1834, to: 1896, text: 'aprende a sentir a Dios con los sentidos.' },
  { from: 1898, to: 1959, text: 'Y yo ya no lo sentía.' },
  { from: 1971, to: 2057, text: 'Hasta que empecé a sentir hambre de volver a Dios.' },
  { from: 2059, to: 2088, text: 'Fui a una iglesia,' },
  { from: 2090, to: 2111, text: 'y a otra,' },
  { from: 2113, to: 2142, text: 'y a otra…' },
  { from: 2144, to: 2184, text: 'y Dios no estaba.' },
  { from: 2196, to: 2309, text: 'En la cuadra de la casa de mi tía siempre había un carrito con cartillas.' },
  { from: 2311, to: 2360, text: 'Yo pasaba por ahí todos los días' },
  { from: 2362, to: 2414, text: 'y nunca le puse atención.' },
  { from: 2422, to: 2526, text: 'Pero un día salí hacia otra iglesia, una iglesia muy grande,' },
  { from: 2528, to: 2577, text: 'con el corazón esperanzado,' },
  { from: 2579, to: 2679, text: 'y algo en mi tristeza me hizo mirar ese carrito de otra manera.' },
  { from: 2681, to: 2698, text: 'Pensé:' },
  { from: 2700, to: 2740, text: '«toma el libro que te den».', italic: true },
  { from: 2742, to: 2788, text: 'Pasé, y el señor me entregó' },
  { from: 2790, to: 2815, text: 'una cartilla.' },
  { from: 2817, to: 2868, text: 'La guardé en mi bolso sin mirarla,' },
  { from: 2870, to: 2902, text: 'y seguí.' },
  { from: 2910, to: 2964, text: 'En la iglesia sentí un gozo;' },
  { from: 2966, to: 3004, text: 'algo se alegró en mí.' },
  { from: 3006, to: 3081, text: 'Pero el vacío de Dios seguía ahí.' },
  { from: 3091, to: 3141, text: 'Ya en mi cuarto vi el bolso:' },
  { from: 3143, to: 3184, text: 'la cartilla se asomaba.' },
  { from: 3186, to: 3236, text: 'La saqué, y la leí.' },
  { from: 3252, to: 3357, text: 'Y cada palabra me recordaba ese tiempo lejos de Dios.' },
  { from: 3359, to: 3398, text: 'Me puse a llorar.' },
  { from: 3400, to: 3489, text: 'Me arrodillé y, entre lágrimas, le dije:' },
  { from: 3491, to: 3532, text: '«He hecho locuras.', italic: true },
  { from: 3534, to: 3578, text: 'Pero si tú vuelves,', italic: true },
  { from: 3580, to: 3651, text: 'de aquí en adelante seré obediente.', italic: true },
  { from: 3653, to: 3736, text: 'Lo que tú me quieras decir, yo lo haré».', italic: true },
  { from: 3742, to: 3792, text: 'Sentí que Dios se paró a mi lado,' },
  { from: 3794, to: 3844, text: 'y que una puerta se abrió.' },
  { from: 3846, to: 3936, text: 'Sentí tanto calor que no podía parar de llorar.' },
  { from: 3938, to: 3973, text: 'Solo le repetía:' },
  { from: 3975, to: 4056, text: '«Señor, obediente… obediente».', italic: true },
  { from: 4080, to: 4143, text: 'De eso hace diecisiete años.' },
  { from: 4145, to: 4249, text: 'Desde ese día, Dios ha restaurado todas las locuras que hice,' },
  { from: 4251, to: 4298, text: 'y transformó mi hogar.' },
  { from: 4300, to: 4403, text: 'Un año después, mi esposo, el mismo de la universidad,' },
  { from: 4405, to: 4437, text: 'también conoció a Dios.' },
  { from: 4439, to: 4513, text: 'Y un año más tarde nos casamos.' },
  { from: 4521, to: 4642, text: 'Hoy miro atrás y puedo decir que tengo un hogar maravilloso.' },
  { from: 4656, to: 4718, text: 'Pero le pedí a Dios que siguiera conmigo,' },
  { from: 4720, to: 4754, text: 'y entendí algo:' },
  { from: 4756, to: 4806, text: 'tengo que ablandar mi corazón.' },
  { from: 4808, to: 4865, text: 'Porque si mi corazón se endurece,' },
  { from: 4867, to: 4928, text: 'cierro la puerta que Él abrió.' },
];

/** Textos en pantalla sin voz (guion v1, «Textos en pantalla»). */
export const onScreen = {
  /** Visible desde el primer cuadro: el inicio se entiende sin sonido. */
  title: { from: 0, to: 90, text: 'Una puerta que se abrió' },
  /** Aviso de Los Hilos de Dios (desde 2026-11-27, versión final): «Inspirado en historias reales», al inicio y al final. */
  notice: { text: ['Inspirado en historias reales', 'nombre cambiado · voz recreada'].join('\n'), spans: [[12, 143], [5058, SCENE_FRAMES]] as Array<[number, number]> },
  /** Durante el inserto de la app (P11): las pantallas son del equipo, no parte del testimonio. */
  appLabel: { from: 4750, to: 4866, text: 'Pantallas de la app de Ismael' },
  /** Frase remate, dicha (L18) y escrita; no es cita bíblica ni CTA. */
  closing: { from: 4967, to: SCENE_FRAMES, text: 'Dios, al que escoge, no lo suelta hasta que termina lo que comenzó.' },
};
