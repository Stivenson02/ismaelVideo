// HIST-007 · Testimonio — Esteban: Dejé de señalar · 30 fps · 1080 × 1920 · versión larga (YouTube).
// Guion v2 aprobado en docs/testimonios/esteban-dejar-de-senalar.md; texto de cada audio en -voz.md.
// Tiempos medidos con `tools/ismv_prep.py voz` (public/assets/audio/narration/07-esteban-*.words.json) y hoja de
// animación en docs/testimonios/esteban-dejar-de-senalar-preproduccion.md §6. Solo texto, tiempo y referencia:
// las decisiones visuales viven en shots.ts y la mezcla en sound.ts.

/** `frames`: el audio se corta 6 cuadros después de su última palabra. Una sola voz: la de Esteban (voz recreada en Fish). */
export type Clip = { file: string; from: number; frames: number };

export const clips: Clip[] = [
  { file: '07-esteban-E01-gancho.mp3', from: 6, frames: 137 },
  { file: '07-esteban-E02-antes-iglesia.mp3', from: 163, frames: 440 },
  { file: '07-esteban-E03-antes-familia.mp3', from: 615, frames: 407 },
  { file: '07-esteban-E04-condenaba.mp3', from: 1037, frames: 479 },
  { file: '07-esteban-E05-dano.mp3', from: 1526, frames: 172 },
  { file: '07-esteban-E06-hija.mp3', from: 1734, frames: 653 },
  { file: '07-esteban-E07-ciego.mp3', from: 2402, frames: 407 },
  { file: '07-esteban-E08-rostro-apagado.mp3', from: 2824, frames: 491 },
  { file: '07-esteban-E09-llanto.mp3', from: 3330, frames: 542 },
  { file: '07-esteban-E10-apoyo.mp3', from: 3884, frames: 181 },
  { file: '07-esteban-E11-tape.mp3', from: 4083, frames: 470 },
  { file: '07-esteban-E12-consejerias.mp3', from: 4563, frames: 305 },
  { file: '07-esteban-E13-joven.mp3', from: 4886, frames: 547 },
  { file: '07-esteban-E14-no-paso.mp3', from: 5448, frames: 569 },
  { file: '07-esteban-E15-nieto.mp3', from: 6032, frames: 284 },
  { file: '07-esteban-E16-casa.mp3', from: 6331, frames: 448 },
  { file: '07-esteban-E17-perdon.mp3', from: 6797, frames: 453 },
  { file: '07-esteban-E18-decision.mp3', from: 7265, frames: 623 },
  { file: '07-esteban-E19-ojos.mp3', from: 7908, frames: 541 },
  { file: '07-esteban-E20-hoy.mp3', from: 8479, frames: 472 },
  { file: '07-esteban-E21-consulto.mp3', from: 8969, frames: 703 },
  { file: '07-esteban-E22-mananas.mp3', from: 9687, frames: 516 },
  { file: '07-esteban-E23-camino.mp3', from: 10221, frames: 120 },
  { file: '07-esteban-E24-remate.mp3', from: 10371, frames: 103 },
];

/** Escenas con voz y remate; el sting integrado va encima de los últimos 30 cuadros. */
export const SCENE_FRAMES = 10504;
export const STING_FRAMES = 30;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES;

export type StoryBeatId =
  | 'hook'
  | 'before-church'
  | 'before-family'
  | 'condemned'
  | 'daughter'
  | 'blind'
  | 'faded'
  | 'tears'
  | 'covered'
  | 'counsel'
  | 'young-man'
  | 'no-wedding'
  | 'grandson'
  | 'house'
  | 'understood'
  | 'eyes-opened'
  | 'today'
  | 'consult'
  | 'mornings'
  | 'path'
  | 'closing'
  | 'sting';

/** `audio`: los audios del guion de voz (E01–E24) que suenan en el tramo. */
export type StoryBeat = { id: StoryBeatId; from: number; to: number; audio: string[]; narration: string };

export const beats: StoryBeat[] = [
  { id: 'hook', from: 0, to: 159, audio: ['E01'], narration: 'Yo aconsejaba a parejas con la Biblia en la mano… pero sin consultar a Dios.' },
  { id: 'before-church', from: 159, to: 611, audio: ['E02'], narration: 'Soy pastor de una iglesia pequeña. La empecé muy joven, a los veintiún años, más o menos. Desde niño supe que tenía el llamado, y empecé solo, con muy pocas personas. El Señor fue armando el camino.' },
  { id: 'before-family', from: 611, to: 1033, audio: ['E03'], narration: 'Con los años, dentro de esa congregación conocí a mi esposa y me casé. Tiempo después nació mi hija. Mi iglesia ya estaba bien puesta, y así como crecía mi hija, crecía mi congregación.' },
  { id: 'condemned', from: 1033, to: 1730, audio: ['E04', 'E05'], narration: 'Durante mucho tiempo prediqué y condené el divorcio. Cuando llegaban parejas a pedirme consejo, yo no le consultaba al Señor. Estaba firme en mis creencias. Me llenaba de Biblia en los lugares donde eso es pecado, y solo señalaba y juzgaba. No sé a cuántas personas les hice daño, dando mi punto de vista humano sin consultar a Dios.' },
  { id: 'daughter', from: 1730, to: 2398, audio: ['E06'], narration: 'Mi hija creció en la fe, en el hogar de la iglesia. Canta muy bien, y toca el piano de una manera hermosa. Muy joven, encontró el amor. Y yo cometí un error: querer que los hijos de la congregación se enamoren y se casen muy jóvenes, solo porque creemos que está bien. Siento que no la dejé vivir su soltería.' },
  { id: 'blind', from: 2398, to: 2820, audio: ['E07'], narration: 'Se casó con un joven de una iglesia amiga. Yo lo vi muy bien, y estábamos muy contentos. Pero yo estaba ciego: no veía lo que quería mi hija, sino lo que quería yo, como pastor y como líder.' },
  { id: 'faded', from: 2820, to: 3326, audio: ['E08'], narration: 'A los tres años de casada, mi hija tenía la cara apagada. Y yo no me daba cuenta: día a día, su rostro se iba apagando. Su esposo la maltrataba, y ella lo escondió siempre, por miedo a que yo condenara el divorcio.' },
  { id: 'tears', from: 3326, to: 4079, audio: ['E09', 'E10'], narration: 'Hasta que un día llegué de la iglesia y encontré a mi esposa, y a mi hija, rota en llanto, pidiéndome que la entendiera. Yo no podía dejar de mirar su rostro. Y la comprendí. No la condené. Y vi en sus ojos el error que yo había cometido. La apoyé en su divorcio. Por primera vez, vi de cerca eso que yo tanto había condenado.' },
  { id: 'covered', from: 4079, to: 4563, audio: ['E11'], narration: 'Pero mi corazón seguía en desacuerdo. Algo en mí me decía: «esto está mal». Y por el bien físico de mi hija, lo dejé pasar. Lo tapé debajo de la alfombra. Quise esconderlo, y seguí condenando a los demás.' },
  { id: 'counsel', from: 4563, to: 4882, audio: ['E12'], narration: 'En las consejerías ya no pensaba en mi hija ni en lo que ella había vivido. Seguí juzgando, y exigiéndoles a las parejas que no se divorciaran: que lucharan.' },
  { id: 'young-man', from: 4882, to: 5444, audio: ['E13'], narration: 'Dos años más tarde, mi hija conoció a un joven de la universidad que no creía en Dios. Yo lo vi bien. No quise involucrarme: cuando lo hice, mi hija sufrió. Y pensé: «cuando entre en la familia, lo convertiré; o mi hija lo llevará al camino de Dios».' },
  { id: 'no-wedding', from: 5444, to: 6028, audio: ['E14'], narration: 'No pasó. Yo pensaba que mi hija se alejaba de Dios. Llevó una vida de fiestas. Ella tenía claro que, si algún día tenía hijos, los tendría casada. Y al poco tiempo se casó otra vez. Yo no estaba de acuerdo con esa relación ni con esa vida, y no fui a su boda.' },
  { id: 'grandson', from: 6028, to: 6327, audio: ['E15'], narration: 'Después quedó embarazada, y me hice abuelo. Sentí alegría, y también tristeza, porque yo veía ese mundo lejos de Dios.' },
  { id: 'house', from: 6327, to: 7261, audio: ['E16', 'E17'], narration: 'El niño creció. Un día, mi hija lo trajo a la casa para que lo cuidáramos un tiempo. A la semana lo llevé de vuelta, y al entrar vi una escena triste: la casa desorganizada, y mi hija con los ojos rojos de tanto llorar. Otra vez me pidió perdón, y me contó: su esposo se iba y pasaba días sin que lo vieran. A veces daba dinero; a veces, no. Por eso dejaba al niño con nosotros: porque aquí, al menos, tenía comida.' },
  { id: 'understood', from: 7261, to: 7904, audio: ['E18'], narration: 'Ella quería divorciarse otra vez. No la condené: la comprendí. A mi cabeza volvieron todas las cosas que yo atendía y condenaba, y el corazón se me partía de ver a una mujer tan vulnerable. Quizás no fui el líder que pensaba ser. La apoyé, y los dos aprendimos a darle tiempo a Dios.' },
  { id: 'eyes-opened', from: 7904, to: 8475, audio: ['E19'], narration: 'Mi hija se divorció por segunda vez. Y ahí, Dios me abrió los ojos. A dejar de juzgar, porque solo soy un humano que no ve a las personas, que no entiende su dolor. A dejar de ver las cosas como yo las veo. Y a aconsejar como Dios me diga que lo haga.' },
  { id: 'today', from: 8475, to: 8965, audio: ['E20'], narration: 'Pasó mucho tiempo. Hoy mi hija está casada otra vez, con un hombre que se llama como un rey de la Biblia. Mi nieto ya es un adolescente, y tengo una nieta pequeña, una princesa hermosa. Yo oro por ese matrimonio.' },
  { id: 'consult', from: 8965, to: 9683, audio: ['E21'], narration: 'Hoy, antes de dar cualquier consejo, antes de juzgar o de pensar lo que yo pienso en mi carne, consulto a Dios. Cada día me armo con sus enseñanzas, y le pido que sea Él quien hable y quien guíe por mí. Que, si es su voluntad, yo pueda entender a las personas y lo que están viviendo, así como comprendí a mi hija en sus dos divorcios.' },
  { id: 'mornings', from: 9683, to: 10217, audio: ['E22'], narration: 'Es curioso: leo en mis mañanas, y cuando ese mismo día me llega una consejería, Dios ya habló, y ya sé cómo guiar. Y cuando son programadas, leo el caso, investigo, y leo tratando de ver más allá de lo que mis ojos pueden ver.' },
  { id: 'path', from: 10217, to: 10367, audio: ['E23'], narration: 'Yo solo seguiré el camino de Dios, y su consejo en la Biblia.' },
  { id: 'closing', from: 10367, to: SCENE_FRAMES, audio: ['E24'], narration: 'Ser comprensivo es algo que Dios formó en mí.' },
  { id: 'sting', from: SCENE_FRAMES, to: TOTAL_FRAMES, audio: [], narration: '' },
];

/** Subtítulos: texto del guion de voz (no de la transcripción), una frase o media por bloque, desde su primera palabra. */
export type Caption = { from: number; to: number; text: string; italic?: boolean };

/** Los pensamientos entre « » van en cursiva. El remate (E24) no lleva subtítulo: va escrito en pantalla. */
export const captions: Caption[] = [
  { from: 6, to: 92, text: 'Yo aconsejaba a parejas con la Biblia en la mano…' },
  { from: 94, to: 147, text: 'pero sin consultar a Dios.' },
  { from: 163, to: 243, text: 'Soy pastor de una iglesia pequeña.' },
  { from: 245, to: 368, text: 'La empecé muy joven, a los veintiún años, más o menos.' },
  { from: 370, to: 424, text: 'Desde niño supe que tenía el llamado,' },
  { from: 426, to: 546, text: 'y empecé solo, con muy pocas personas.' },
  { from: 548, to: 607, text: 'El Señor fue armando el camino.' },
  { from: 615, to: 774, text: 'Con los años, dentro de esa congregación conocí a mi esposa y me casé.' },
  { from: 776, to: 846, text: 'Tiempo después nació mi hija.' },
  { from: 848, to: 918, text: 'Mi iglesia ya estaba bien puesta,' },
  { from: 920, to: 1026, text: 'y así como crecía mi hija, crecía mi congregación.' },
  { from: 1037, to: 1145, text: 'Durante mucho tiempo prediqué y condené el divorcio.' },
  { from: 1147, to: 1226, text: 'Cuando llegaban parejas a pedirme consejo,' },
  { from: 1228, to: 1289, text: 'yo no le consultaba al Señor.' },
  { from: 1291, to: 1357, text: 'Estaba firme en mis creencias.' },
  { from: 1359, to: 1461, text: 'Me llenaba de Biblia en los lugares donde eso es pecado,' },
  { from: 1463, to: 1520, text: 'y solo señalaba y juzgaba.' },
  { from: 1526, to: 1605, text: 'No sé a cuántas personas les hice daño,' },
  { from: 1607, to: 1702, text: 'dando mi punto de vista humano sin consultar a Dios.' },
  { from: 1734, to: 1844, text: 'Mi hija creció en la fe, en el hogar de la iglesia.' },
  { from: 1846, to: 1966, text: 'Canta muy bien, y toca el piano de una manera hermosa.' },
  { from: 1968, to: 2042, text: 'Muy joven, encontró el amor.' },
  { from: 2044, to: 2099, text: 'Y yo cometí un error:' },
  { from: 2101, to: 2238, text: 'querer que los hijos de la congregación se enamoren y se casen muy jóvenes,' },
  { from: 2240, to: 2313, text: 'solo porque creemos que está bien.' },
  { from: 2315, to: 2391, text: 'Siento que no la dejé vivir su soltería.' },
  { from: 2402, to: 2495, text: 'Se casó con un joven de una iglesia amiga.' },
  { from: 2497, to: 2596, text: 'Yo lo vi muy bien, y estábamos muy contentos.' },
  { from: 2598, to: 2650, text: 'Pero yo estaba ciego:' },
  { from: 2652, to: 2710, text: 'no veía lo que quería mi hija,' },
  { from: 2712, to: 2813, text: 'sino lo que quería yo, como pastor y como líder.' },
  { from: 2824, to: 2935, text: 'A los tres años de casada, mi hija tenía la cara apagada.' },
  { from: 2937, to: 3013, text: 'Y yo no me daba cuenta:' },
  { from: 3015, to: 3125, text: 'día a día, su rostro se iba apagando.' },
  { from: 3127, to: 3226, text: 'Su esposo la maltrataba, y ella lo escondió siempre,' },
  { from: 3228, to: 3319, text: 'por miedo a que yo condenara el divorcio.' },
  { from: 3330, to: 3435, text: 'Hasta que un día llegué de la iglesia y encontré a mi esposa,' },
  { from: 3437, to: 3599, text: 'y a mi hija, rota en llanto, pidiéndome que la entendiera.' },
  { from: 3601, to: 3660, text: 'Yo no podía dejar de mirar su rostro.' },
  { from: 3662, to: 3720, text: 'Y la comprendí.' },
  { from: 3722, to: 3749, text: 'No la condené.' },
  { from: 3751, to: 3876, text: 'Y vi en sus ojos el error que yo había cometido.' },
  { from: 3884, to: 3940, text: 'La apoyé en su divorcio.' },
  { from: 3942, to: 4069, text: 'Por primera vez, vi de cerca eso que yo tanto había condenado.' },
  { from: 4083, to: 4168, text: 'Pero mi corazón seguía en desacuerdo.' },
  { from: 4170, to: 4217, text: 'Algo en mí me decía:' },
  { from: 4219, to: 4266, text: '«esto está mal».', italic: true },
  { from: 4268, to: 4382, text: 'Y por el bien físico de mi hija, lo dejé pasar.' },
  { from: 4384, to: 4451, text: 'Lo tapé debajo de la alfombra.' },
  { from: 4453, to: 4557, text: 'Quise esconderlo, y seguí condenando a los demás.' },
  { from: 4563, to: 4701, text: 'En las consejerías ya no pensaba en mi hija ni en lo que ella había vivido.' },
  { from: 4703, to: 4840, text: 'Seguí juzgando, y exigiéndoles a las parejas que no se divorciaran:' },
  { from: 4842, to: 4872, text: 'que lucharan.' },
  { from: 4886, to: 4931, text: 'Dos años más tarde,' },
  { from: 4933, to: 5069, text: 'mi hija conoció a un joven de la universidad que no creía en Dios.' },
  { from: 5071, to: 5108, text: 'Yo lo vi bien.' },
  { from: 5110, to: 5163, text: 'No quise involucrarme:' },
  { from: 5165, to: 5239, text: 'cuando lo hice, mi hija sufrió.' },
  { from: 5241, to: 5271, text: 'Y pensé:' },
  { from: 5273, to: 5437, text: '«cuando entre en la familia, lo convertiré; o mi hija lo llevará al camino de Dios».', italic: true },
  { from: 5448, to: 5489, text: 'No pasó.' },
  { from: 5491, to: 5574, text: 'Yo pensaba que mi hija se alejaba de Dios.' },
  { from: 5576, to: 5638, text: 'Llevó una vida de fiestas.' },
  { from: 5640, to: 5679, text: 'Ella tenía claro que,' },
  { from: 5681, to: 5790, text: 'si algún día tenía hijos, los tendría casada.' },
  { from: 5792, to: 5870, text: 'Y al poco tiempo se casó otra vez.' },
  { from: 5872, to: 5977, text: 'Yo no estaba de acuerdo con esa relación ni con esa vida,' },
  { from: 5979, to: 6021, text: 'y no fui a su boda.' },
  { from: 6032, to: 6145, text: 'Después quedó embarazada, y me hice abuelo.' },
  { from: 6147, to: 6224, text: 'Sentí alegría, y también tristeza,' },
  { from: 6226, to: 6320, text: 'porque yo veía ese mundo lejos de Dios.' },
  { from: 6331, to: 6378, text: 'El niño creció.' },
  { from: 6380, to: 6511, text: 'Un día, mi hija lo trajo a la casa para que lo cuidáramos un tiempo.' },
  { from: 6513, to: 6553, text: 'A la semana lo llevé de vuelta,' },
  { from: 6555, to: 6643, text: 'y al entrar vi una escena triste:' },
  { from: 6645, to: 6679, text: 'la casa desorganizada,' },
  { from: 6681, to: 6783, text: 'y mi hija con los ojos rojos de tanto llorar.' },
  { from: 6797, to: 6889, text: 'Otra vez me pidió perdón, y me contó:' },
  { from: 6891, to: 7001, text: 'su esposo se iba y pasaba días sin que lo vieran.' },
  { from: 7003, to: 7045, text: 'A veces daba dinero;' },
  { from: 7047, to: 7096, text: 'a veces, no.' },
  { from: 7098, to: 7169, text: 'Por eso dejaba al niño con nosotros:' },
  { from: 7171, to: 7254, text: 'porque aquí, al menos, tenía comida.' },
  { from: 7265, to: 7342, text: 'Ella quería divorciarse otra vez.' },
  { from: 7344, to: 7383, text: 'No la condené:' },
  { from: 7385, to: 7433, text: 'la comprendí.' },
  { from: 7435, to: 7560, text: 'A mi cabeza volvieron todas las cosas que yo atendía y condenaba,' },
  { from: 7562, to: 7690, text: 'y el corazón se me partía de ver a una mujer tan vulnerable.' },
  { from: 7692, to: 7778, text: 'Quizás no fui el líder que pensaba ser.' },
  { from: 7780, to: 7892, text: 'La apoyé, y los dos aprendimos a darle tiempo a Dios.' },
  { from: 7908, to: 7982, text: 'Mi hija se divorció por segunda vez.' },
  { from: 7984, to: 8075, text: 'Y ahí, Dios me abrió los ojos.' },
  { from: 8077, to: 8213, text: 'A dejar de juzgar, porque solo soy un humano que no ve a las personas,' },
  { from: 8215, to: 8282, text: 'que no entiende su dolor.' },
  { from: 8284, to: 8369, text: 'A dejar de ver las cosas como yo las veo.' },
  { from: 8371, to: 8453, text: 'Y a aconsejar como Dios me diga que lo haga.' },
  { from: 8479, to: 8537, text: 'Pasó mucho tiempo.' },
  { from: 8539, to: 8609, text: 'Hoy mi hija está casada otra vez,' },
  { from: 8611, to: 8704, text: 'con un hombre que se llama como un rey de la Biblia.' },
  { from: 8706, to: 8751, text: 'Mi nieto ya es un adolescente,' },
  { from: 8753, to: 8895, text: 'y tengo una nieta pequeña, una princesa hermosa.' },
  { from: 8897, to: 8955, text: 'Yo oro por ese matrimonio.' },
  { from: 8969, to: 9058, text: 'Hoy, antes de dar cualquier consejo,' },
  { from: 9060, to: 9167, text: 'antes de juzgar o de pensar lo que yo pienso en mi carne,' },
  { from: 9169, to: 9224, text: 'consulto a Dios.' },
  { from: 9226, to: 9290, text: 'Cada día me armo con sus enseñanzas,' },
  { from: 9292, to: 9419, text: 'y le pido que sea Él quien hable y quien guíe por mí.' },
  { from: 9421, to: 9584, text: 'Que, si es su voluntad, yo pueda entender a las personas y lo que están viviendo,' },
  { from: 9586, to: 9676, text: 'así como comprendí a mi hija en sus dos divorcios.' },
  { from: 9687, to: 9728, text: 'Es curioso:' },
  { from: 9730, to: 9866, text: 'leo en mis mañanas, y cuando ese mismo día me llega una consejería,' },
  { from: 9868, to: 9969, text: 'Dios ya habló, y ya sé cómo guiar.' },
  { from: 9971, to: 10084, text: 'Y cuando son programadas, leo el caso, investigo,' },
  { from: 10086, to: 10207, text: 'y leo tratando de ver más allá de lo que mis ojos pueden ver.' },
  { from: 10221, to: 10345, text: 'Yo solo seguiré el camino de Dios, y su consejo en la Biblia.' },
];

/** Textos en pantalla sin voz (guion v2, «Textos en pantalla»). */
export const onScreen = {
  /** Visible desde el primer cuadro: el inicio se entiende sin sonido. */
  title: { from: 0, to: 90, text: 'Dejé de señalar' },
  /** Aviso del testimonio, al inicio y al final. */
  notice: { text: 'Testimonio real · nombre cambiado · voz recreada', spans: [[12, 150], [10428, SCENE_FRAMES]] as Array<[number, number]> },
  /** Durante el inserto de la app (P18): las pantallas son del equipo, no parte del testimonio. */
  appLabel: { from: 9738, to: 9919, text: 'Pantallas de la app de Ismael' },
  /** Frase remate, dicha (E24) y escrita; no es cita bíblica ni CTA. */
  closing: { from: 10371, to: SCENE_FRAMES, text: 'Ser comprensivo es algo que Dios formó en mí.' },
};
