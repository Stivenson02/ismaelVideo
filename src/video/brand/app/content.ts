/**
 * Contenido de las pantallas recreadas de la app de Ismael.
 *
 * - Los versículos son Reina-Valera 1960 (RV1960), tomados de bolls.life (la misma fuente que usa la app) el 2026-11-23.
 * - Las guías son **contenido de ejemplo escrito por el equipo**: en la app real las genera la IA. Son ilustrativas,
 *   sobrias y fieles al pasaje; el video las marca como «Pantallas de la app de Ismael».
 */

export type Verse = { v: number; t: string };

export type Passage = {
  /** Referencia como la muestra la app en la tarjeta del pasaje. */
  ref: string;
  /** Código de la versión, como en el selector de la app. */
  version: 'RV1960';
  verses: Verse[];
  /** Versículos resaltados (el fondo dorado suave que la app usa al leer en voz alta). */
  highlight: number[];
};

export type Guide = {
  contexto: string;
  puntos: { titulo: string; texto: string }[];
  paraLaVida: string;
  conclusion: string;
  oracion: string;
  preguntas: string[];
};

/** HIST-007 (Esteban): «leo en mis mañanas». Pasaje aprobado por la persona usuaria el 2026-11-23. */
export const SANTIAGO_1_5_8: Passage = {
  ref: 'Santiago 1:5-8',
  version: 'RV1960',
  highlight: [5],
  verses: [
    { v: 5, t: 'Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.' },
    { v: 6, t: 'Pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y echada de una parte a otra.' },
    { v: 7, t: 'No piense, pues, quien tal haga, que recibirá cosa alguna del Señor.' },
    { v: 8, t: 'El hombre de doble ánimo es inconstante en todos sus caminos.' },
  ],
};

/** HIST-007: guía de ejemplo para Santiago 1:5-8 (en la app la genera la IA). */
export const GUIA_SANTIAGO_1_5: Guide = {
  contexto:
    'Santiago escribe a creyentes dispersos que pasan por pruebas. Justo antes les recuerda que la prueba de la fe produce paciencia; ahora les dice qué hacer cuando no saben cómo seguir.',
  puntos: [
    { titulo: 'Pedir sabiduría', texto: 'Cuando nos falta sabiduría, la invitación es pedírsela a Dios, no quedarnos solo con nuestro propio criterio.' },
    { titulo: 'Dios da sin reproche', texto: 'El pasaje muestra a un Dios que da a todos abundantemente y sin echarnos en cara lo que nos falta.' },
    { titulo: 'Pedir con fe', texto: 'Santiago anima a pedir con confianza, sin ir y venir como la onda del mar.' },
  ],
  paraLaVida: 'Antes de dar un consejo o tomar una decisión, puedo detenerme, pedirle sabiduría a Dios y escuchar antes de hablar.',
  conclusion: 'La sabiduría que necesito para guiar a otros no nace de mí: Dios la da cuando se la pido.',
  oracion: 'Señor, cuando me falte sabiduría, enséñame a pedírtela primero. Dame un corazón que escuche antes de hablar. Amén.',
  preguntas: ['¿En qué decisión de esta semana necesito pedirle sabiduría a Dios?', '¿Escucho a las personas antes de aconsejarlas?'],
};

/** HIST-006 (Lucía): «ablandar mi corazón». Pasaje propuesto en su documento de recursos. */
export const EZEQUIEL_36_25_27: Passage = {
  ref: 'Ezequiel 36:25-27',
  version: 'RV1960',
  highlight: [26],
  verses: [
    { v: 25, t: 'Esparciré sobre vosotros agua limpia, y seréis limpiados de todas vuestras inmundicias; y de todos vuestros ídolos os limpiaré.' },
    { v: 26, t: 'Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros; y quitaré de vuestra carne el corazón de piedra, y os daré un corazón de carne.' },
    { v: 27, t: 'Y pondré dentro de vosotros mi Espíritu, y haré que andéis en mis estatutos, y guardéis mis preceptos, y los pongáis por obra.' },
  ],
};

/** HIST-013 (Dios oye): capítulo de Génesis 16 con los versículos 11 y 13 resaltados. */
export const GENESIS_16: Passage = {
  ref: 'Génesis 16',
  version: 'RV1960',
  highlight: [11, 13],
  verses: [
    { v: 1, t: 'Sarai mujer de Abram no le daba hijos; y ella tenía una sierva egipcia, que se llamaba Agar.' },
    { v: 2, t: 'Dijo entonces Sarai a Abram: Ya ves que Jehová me ha hecho estéril; te ruego, pues, que te llegues a mi sierva; quizá tendré hijos de ella. Y atendió Abram al ruego de Sarai.' },
    { v: 3, t: 'Y Sarai mujer de Abram tomó a Agar su sierva egipcia, al cabo de diez años que había habitado Abram en la tierra de Canaán, y la dio por mujer a Abram su marido.' },
    { v: 4, t: 'Y él se llegó a Agar, la cual concibió; y cuando vio que había concebido, miraba con desprecio a su señora.' },
    { v: 5, t: 'Entonces Sarai dijo a Abram: Mi afrenta sea sobre ti; yo te di mi sierva por mujer, y viéndose encinta, me mira con desprecio; juzgue Jehová entre tú y yo.' },
    { v: 6, t: 'Y respondió Abram a Sarai: He aquí, tu sierva está en tu mano; haz con ella lo que bien te parezca. Y como Sarai la afligía, ella huyó de su presencia.' },
    { v: 7, t: 'Y la halló el ángel de Jehová junto a una fuente de agua en el desierto, junto a la fuente que está en el camino de Shur.' },
    { v: 8, t: 'Y le dijo: Agar, sierva de Sarai, ¿de dónde vienes tú, y a dónde vas? Y ella respondió: Huyo de delante de Sarai mi señora.' },
    { v: 9, t: 'Y le dijo el ángel de Jehová: Vuélvete a tu señora, y ponte sumisa bajo su mano.' },
    { v: 10, t: 'Le dijo también el ángel de Jehová: Multiplicaré tanto tu descendencia, que no podrá ser contada a causa de la multitud.' },
    { v: 11, t: 'Además le dijo el ángel de Jehová: He aquí que has concebido, y darás a luz un hijo, y llamarás su nombre Ismael, porque Jehová ha oído tu aflicción.' },
    { v: 12, t: 'Y él será hombre fiero; su mano será contra todos, y la mano de todos contra él, y delante de todos sus hermanos habitará.' },
    { v: 13, t: 'Entonces llamó el nombre de Jehová que con ella hablaba: Tú eres Dios que ve; porque dijo: ¿No he visto también aquí al que me ve?' },
    { v: 14, t: 'Por lo cual llamó al pozo: Pozo del Viviente-que-me-ve. He aquí está entre Cades y Bered.' },
    { v: 15, t: 'Y Agar dio a luz un hijo a Abram, y llamó Abram el nombre del hijo que le dio Agar, Ismael.' },
    { v: 16, t: 'Era Abram de edad de ochenta y seis años, cuando Agar dio a luz a Ismael.' },
  ],
};
