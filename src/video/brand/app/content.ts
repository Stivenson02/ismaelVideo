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
