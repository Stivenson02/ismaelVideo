// HIST-013 · Dios oye Cap 1 — «Siento que nadie me ve» · 30 fps · 1920 × 1080 (16:9).
// Guion v1 aprobado en docs/dios-oye/nadie-me-ve.md; texto de cada audio en nadie-me-ve-voz.md.
// Voz de la persona usuaria (2026-11-30), medida con `tools/ismv_prep.py voz`; tiempos de la hoja con los respiros D1
// (docs/plans/HIST-013-plan.md). Solo texto, tiempo y referencia: lo visual vive en shots.ts y la mezcla en sound.ts.
// Archivo generado desde la hoja del plan y los .words.json; los subtítulos son el texto del guion de voz, no la transcripción.

/** `frames`: duración del audio (cada uno trae 0,1 s de aire al empezar y 0,15 s al terminar). Una sola voz. */
export type Clip = { file: string; from: number; frames: number; line: string };

export const clips: Clip[] = [
  { file: '13-nadie-me-ve-L01-gancho-grupo.mp3', from: 110, frames: 279, line: 'L01' },
  { file: '13-nadie-me-ve-L02-gancho-primera-vez.mp3', from: 401, frames: 46, line: 'L02' },
  { file: '13-nadie-me-ve-L03-gancho-nadie-te-ve.mp3', from: 462, frames: 140, line: 'L03' },
  { file: '13-nadie-me-ve-L04-dolor-no-contar.mp3', from: 687, frames: 201, line: 'L04' },
  { file: '13-nadie-me-ve-L05-dolor-lista.mp3', from: 888, frames: 342, line: 'L05' },
  { file: '13-nadie-me-ve-L06-dolor-dios-tampoco.mp3', from: 1245, frames: 211, line: 'L06' },
  { file: '13-nadie-me-ve-L07-puente-agar.mp3', from: 1456, frames: 230, line: 'L07' },
  { file: '13-nadie-me-ve-L08-agar-sierva.mp3', from: 1716, frames: 172, line: 'L08' },
  { file: '13-nadie-me-ve-L09-agar-dada.mp3', from: 1900, frames: 201, line: 'L09' },
  { file: '13-nadie-me-ve-L10-agar-tension.mp3', from: 2116, frames: 255, line: 'L10' },
  { file: '13-nadie-me-ve-L11-agar-sin-nombre.mp3', from: 2386, frames: 324, line: 'L11' },
  { file: '13-nadie-me-ve-L12-agar-huye.mp3', from: 2740, frames: 133, line: 'L12' },
  { file: '13-nadie-me-ve-L13-angel-halla.mp3', from: 2888, frames: 245, line: 'L13' },
  { file: '13-nadie-me-ve-L14-cita-gn16-8.mp3', from: 3151, frames: 156, line: 'L14' },
  { file: '13-nadie-me-ve-L15-primera-pregunta.mp3', from: 3331, frames: 265, line: 'L15' },
  { file: '13-nadie-me-ve-L16-dijo-la-verdad.mp3', from: 3608, frames: 49, line: 'L16' },
  { file: '13-nadie-me-ve-L17-cita-gn16-8b.mp3', from: 3669, frames: 86, line: 'L17' },
  { file: '13-nadie-me-ve-L18-anuncio.mp3', from: 3785, frames: 115, line: 'L18' },
  { file: '13-nadie-me-ve-L19-cita-gn16-11.mp3', from: 3912, frames: 148, line: 'L19' },
  { file: '13-nadie-me-ve-L20-ismael-significa.mp3', from: 4072, frames: 105, line: 'L20' },
  { file: '13-nadie-me-ve-L21-nombre-a-dios.mp3', from: 4201, frames: 140, line: 'L21' },
  { file: '13-nadie-me-ve-L22-cita-gn16-13.mp3', from: 4353, frames: 58, line: 'L22' },
  { file: '13-nadie-me-ve-L23-la-veia.mp3', from: 4423, frames: 228, line: 'L23' },
  { file: '13-nadie-me-ve-L24-pasaron-anos.mp3', from: 4771, frames: 151, line: 'L24' },
  { file: '13-nadie-me-ve-L25-sara-pide.mp3', from: 4934, frames: 352, line: 'L25' },
  { file: '13-nadie-me-ve-L26-despedida.mp3', from: 5301, frames: 241, line: 'L26' },
  { file: '13-nadie-me-ve-L27-otra-vez-desierto.mp3', from: 5578, frames: 259, line: 'L27' },
  { file: '13-nadie-me-ve-L28-sin-agua.mp3', from: 5849, frames: 85, line: 'L28' },
  { file: '13-nadie-me-ve-L29-arbusto.mp3', from: 5949, frames: 263, line: 'L29' },
  { file: '13-nadie-me-ve-L30-lloro.mp3', from: 6242, frames: 37, line: 'L30' },
  { file: '13-nadie-me-ve-L31-has-llorado.mp3', from: 6324, frames: 124, line: 'L31' },
  { file: '13-nadie-me-ve-L32-pero-el-texto.mp3', from: 6493, frames: 53, line: 'L32' },
  { file: '13-nadie-me-ve-L33-cita-gn21-17.mp3', from: 6558, frames: 136, line: 'L33' },
  { file: '13-nadie-me-ve-L34-dios-oye-cumple.mp3', from: 6706, frames: 249, line: 'L34' },
  { file: '13-nadie-me-ve-L35-desde-el-cielo.mp3', from: 6979, frames: 197, line: 'L35' },
  { file: '13-nadie-me-ve-L36-cita-gn21-17b.mp3', from: 7188, frames: 83, line: 'L36' },
  { file: '13-nadie-me-ve-L37-abrio-los-ojos.mp3', from: 7301, frames: 128, line: 'L37' },
  { file: '13-nadie-me-ve-L38-ya-estaba.mp3', from: 7441, frames: 179, line: 'L38' },
  { file: '13-nadie-me-ve-L39-le-dio-de-beber.mp3', from: 7680, frames: 200, line: 'L39' },
  { file: '13-nadie-me-ve-L40-cita-gn21-20.mp3', from: 7892, frames: 91, line: 'L40' },
  { file: '13-nadie-me-ve-L41-mira-lo-que-paso.mp3', from: 8133, frames: 75, line: 'L41' },
  { file: '13-nadie-me-ve-L42-primero-la-vio.mp3', from: 8220, frames: 80, line: 'L42' },
  { file: '13-nadie-me-ve-L22-cita-gn16-13.mp3', from: 8312, frames: 58, line: 'L22' },
  { file: '13-nadie-me-ve-L43-segundo-oyo.mp3', from: 8382, frames: 64, line: 'L43' },
  { file: '13-nadie-me-ve-L33-cita-gn21-17.mp3', from: 8458, frames: 136, line: 'L33' },
  { file: '13-nadie-me-ve-L44-por-su-nombre.mp3', from: 8606, frames: 76, line: 'L44' },
  { file: '13-nadie-me-ve-L45-no-se-arreglo.mp3', from: 8706, frames: 311, line: 'L45' },
  { file: '13-nadie-me-ve-L46-no-estuvo-sola.mp3', from: 9029, frames: 56, line: 'L46' },
  { file: '13-nadie-me-ve-L47-quiza-hoy.mp3', from: 9121, frames: 171, line: 'L47' },
  { file: '13-nadie-me-ve-L48-sabe-tu-nombre.mp3', from: 9304, frames: 230, line: 'L48' },
  { file: '13-nadie-me-ve-L49-para-estos-dias.mp3', from: 9609, frames: 350, line: 'L49' },
  { file: '13-nadie-me-ve-L50-remate.mp3', from: 10019, frames: 144, line: 'L50' },
];

/** Escenas con voz y remate; el sting va encima del final de R1 y después la pantalla final (D2). */
export const SCENE_FRAMES = 10183;
export const STING_FRAMES = 30;
/** Pantalla final de Dios oye (15 s, D2 del plan): firma, «Cap 2 — próximamente» y espacio para las tarjetas de YouTube. */
export const END_FRAMES = 450;
export const TOTAL_FRAMES = SCENE_FRAMES + STING_FRAMES + END_FRAMES;

/** Planos de la hoja (cuadros globales): de qué cuadro a qué cuadro hay voz en cada uno. */
export const planos = {
  H1: [110, 447],
  H2: [462, 602],
  H3: [687, 1034],
  H4: [1034, 1230],
  H5: [1245, 1556],
  B1: [1556, 1686],
  B2: [1716, 2101],
  B3: [2116, 2371],
  B4: [2386, 2710],
  B5: [2740, 2873],
  B6: [2888, 3133],
  B7: [3151, 3307],
  B8: [3331, 3755],
  B9: [3785, 4177],
  B10: [4201, 4651],
  C1: [4771, 5286],
  C2: [5301, 5542],
  C3: [5578, 5934],
  C4: [5949, 6212],
  C5: [6242, 6279],
  C6: [6324, 6448],
  C7: [6493, 6955],
  C8: [6979, 7271],
  C9: [7301, 7620],
  C10: [7680, 7983],
  T1: [8133, 8682],
  T2: [8706, 9085],
  T3: [9121, 9534],
  A1: [9609, 9959],
  R1: [10019, 10163],
} as const;

/** Subtítulos: el texto del guion de voz, una frase (o media) por bloque, desde su primera palabra. Las citas no van aquí: van en tarjeta. */
export type Caption = { from: number; to: number; text: string };
export const captions: Caption[] = [
  { from: 110, to: 174, text: 'Son las once de la noche.' }, // L01
  { from: 186, to: 260, text: 'El grupo tiene cuarenta mensajes nuevos.' }, // L01
  { from: 265, to: 325, text: 'Tú escribiste algo hace dos horas…' }, // L01
  { from: 327, to: 383, text: 'y nadie respondió.' }, // L01
  { from: 401, to: 440, text: 'Y no es la primera vez.' }, // L02
  { from: 462, to: 597, text: 'Puedes estar rodeado de gente y aun así sentir que nadie te ve.' }, // L03
  { from: 687, to: 733, text: 'No es un drama.' }, // L04
  { from: 744, to: 788, text: 'No es que te falte algo grave.' }, // L04
  { from: 791, to: 830, text: 'Es otra cosa:' }, // L04
  { from: 832, to: 884, text: 'es el cansancio de no contar.' }, // L04
  { from: 888, to: 1032, text: 'De hablar, y que la conversación siga como si no hubieras dicho nada.' }, // L05
  { from: 1034, to: 1114, text: 'De salir en la foto, pero en la orilla.' }, // L05
  { from: 1116, to: 1172, text: 'De que te pregunten cómo estás…' }, // L05
  { from: 1174, to: 1221, text: 'sin esperar la respuesta.' }, // L05
  { from: 1245, to: 1325, text: 'Y con el tiempo, una idea se queda:' }, // L06
  { from: 1340, to: 1446, text: 'si nadie me ve, quizá Dios tampoco.' }, // L06
  { from: 1456, to: 1554, text: 'Hace miles de años, una mujer vivió algo así.' }, // L07
  { from: 1556, to: 1594, text: 'Se llamaba Agar.' }, // L07
  { from: 1596, to: 1681, text: 'Aunque casi nadie la llamaba por su nombre.' }, // L07
  { from: 1716, to: 1793, text: 'Agar era una sierva egipcia.' }, // L08
  { from: 1801, to: 1875, text: 'Extranjera, en la casa de Abram y Sarai.' }, // L08
  { from: 1925, to: 2023, text: 'Sarai no podía tener hijos, así que le dio a Abram su sierva,' }, // L09
  { from: 2025, to: 2095, text: 'para tener un hijo por medio de ella.' }, // L09
  { from: 2116, to: 2162, text: 'Agar quedó embarazada.' }, // L10
  { from: 2164, to: 2230, text: 'Y la casa se llenó de tensión:' }, // L10
  { from: 2241, to: 2351, text: 'Agar miró con desprecio a Sarai, y Sarai la afligió.' }, // L10
  { from: 2386, to: 2422, text: 'Fíjate en algo.' }, // L11
  { from: 2429, to: 2541, text: 'Cuando Sarai y Abram hablan de ella, nunca dicen su nombre.' }, // L11
  { from: 2545, to: 2591, text: 'Dicen «mi sierva».' }, // L11
  { from: 2595, to: 2628, text: '«Tu sierva».' }, // L11
  { from: 2630, to: 2704, text: 'Como si fuera una tarea, no una persona.' }, // L11
  { from: 2740, to: 2801, text: 'Así que Agar huyó.' }, // L12
  { from: 2812, to: 2867, text: 'Embarazada, por el desierto.' }, // L12
  { from: 2888, to: 2999, text: 'Pero junto a una fuente de agua, en el camino de Shur,' }, // L13
  { from: 3001, to: 3045, text: 'el ángel de Jehová la halló.' }, // L13
  { from: 3047, to: 3128, text: 'Y lo primero que hizo fue llamarla por su nombre:' }, // L13
  { from: 3331, to: 3464, text: 'Es la primera vez en toda la historia que alguien le pregunta algo a ella.' }, // L15
  { from: 3483, to: 3591, text: 'Alguien quería saber de dónde venía, y a dónde iba.' }, // L15
  { from: 3608, to: 3650, text: 'Y ella dijo la verdad:' }, // L16
  { from: 3785, to: 3894, text: 'Entonces el ángel le anunció un hijo, y le dio su nombre:' }, // L18
  { from: 4113, to: 4145, text: 'Ismael significa «Dios oye».' }, // L20
  { from: 4212, to: 4293, text: 'Y Agar hizo algo que nadie más hace en toda la Biblia:' }, // L21
  { from: 4295, to: 4335, text: 'le puso nombre a Dios.' }, // L21
  { from: 4423, to: 4510, text: 'La mujer a la que nadie llamaba por su nombre…' }, // L23
  { from: 4516, to: 4547, text: 'le dio un nombre a Dios.' }, // L23
  { from: 4549, to: 4646, text: 'Porque descubrió que él la veía.' }, // L23
  { from: 4794, to: 4868, text: 'Agar volvió, y nació Ismael.' }, // L24
  { from: 4877, to: 4915, text: 'Pasaron los años.' }, // L24
  { from: 4934, to: 5015, text: 'Sara también tuvo un hijo: Isaac.' }, // L25
  { from: 5031, to: 5082, text: 'Y el día de la fiesta del niño,' }, // L25
  { from: 5095, to: 5167, text: 'Sara vio a Ismael burlándose de él,' }, // L25
  { from: 5169, to: 5281, text: 'y le pidió a Abraham que echara a la sierva y a su hijo.' }, // L25
  { from: 5317, to: 5339, text: 'A Abraham le dolió mucho.' }, // L26
  { from: 5341, to: 5396, text: 'Pero se levantó muy de mañana,' }, // L26
  { from: 5398, to: 5536, text: 'le dio a Agar pan y un odre de agua, y la despidió.' }, // L26
  { from: 5578, to: 5627, text: 'Otra vez el desierto.' }, // L27
  { from: 5629, to: 5765, text: 'Esta vez, el de Beerseba. Y esta vez Agar no huía:' }, // L27
  { from: 5788, to: 5832, text: 'la habían echado.' }, // L27
  { from: 5849, to: 5928, text: 'Anduvo sin rumbo, hasta que se acabó el agua.' }, // L28
  { from: 5949, to: 6024, text: 'Entonces dejó al muchacho debajo de un arbusto,' }, // L29
  { from: 6026, to: 6155, text: 'y se sentó lejos, a la distancia de un tiro de arco.' }, // L29
  { from: 6158, to: 6207, text: 'No quería ver lo que iba a pasar.' }, // L29
  { from: 6242, to: 6272, text: 'Y lloró.' }, // L30
  { from: 6324, to: 6442, text: 'Si alguna vez has llorado donde nadie te ve, conoces ese lugar.' }, // L31
  { from: 6493, to: 6548, text: 'Pero el texto dice:' }, // L32
  { from: 6712, to: 6850, text: 'El nombre que el ángel le había dado al niño años antes se cumplía ahí,' }, // L34
  { from: 6863, to: 6949, text: 'en medio del desierto: Dios oye.' }, // L34
  { from: 6979, to: 7079, text: 'Y el ángel de Dios llamó a Agar desde el cielo.' }, // L35
  { from: 7100, to: 7171, text: 'Otra vez, por su nombre:' }, // L35
  { from: 7301, to: 7423, text: 'Entonces Dios le abrió los ojos, y vio una fuente de agua.' }, // L37
  { from: 7441, to: 7464, text: 'Fíjate:' }, // L38
  { from: 7466, to: 7521, text: 'la fuente no apareció de la nada.' }, // L38
  { from: 7523, to: 7565, text: 'Ya estaba ahí.' }, // L38
  { from: 7568, to: 7615, text: 'Ella no podía verla.' }, // L38
  { from: 7703, to: 7776, text: 'Agar llenó el odre y le dio de beber al muchacho.' }, // L39
  { from: 7778, to: 7873, text: 'Y el relato sigue con una frase sencilla:' }, // L39
  { from: 8147, to: 8206, text: 'Mira lo que pasó en estos dos capítulos.' }, // L41
  { from: 8220, to: 8280, text: 'En el primero, Dios la vio:' }, // L42
  { from: 8382, to: 8430, text: 'En el segundo, Dios oyó:' }, // L43
  { from: 8606, to: 8675, text: 'Y las dos veces, la llamó por su nombre.' }, // L44
  { from: 8706, to: 8829, text: 'A Agar no se le arregló todo de un día para otro.' }, // L45
  { from: 8837, to: 8884, text: 'Siguió siendo extranjera.' }, // L45
  { from: 8893, to: 8935, text: 'La echaron de la casa.' }, // L45
  { from: 8950, to: 9011, text: 'El desierto siguió siendo desierto.' }, // L45
  { from: 9029, to: 9076, text: 'Pero no estuvo sola en él.' }, // L46
  { from: 9144, to: 9221, text: 'Quizá hoy nadie te respondió en el grupo.' }, // L47
  { from: 9227, to: 9283, text: 'Quizá en tu casa nadie pregunta.' }, // L47
  { from: 9304, to: 9463, text: 'Pero el Dios de Agar no mira tareas ni orillas de la foto. Mira personas.' }, // L48
  { from: 9465, to: 9529, text: 'Y sabe cómo te llamas.' }, // L48
  { from: 9609, to: 9693, text: 'Para estos días, te dejo una lectura:' }, // L49
  { from: 9706, to: 9852, text: 'Génesis 16 y Génesis 21, en la app de Ismael. Léelos despacio.' }, // L49
  { from: 9854, to: 9954, text: 'Y cuando llegues a la fuente, quédate un momento ahí.' }, // L49
];

/** Citas bíblicas (RVR1960, confirmadas el 2026-11-30): en pantalla con su referencia mientras suenan. */
export type Cita = { from: number; to: number; text: string; ref: string };
export const citas: Cita[] = [
  { from: 3151, to: 3327, text: '«Agar, sierva de Sarai, ¿de dónde vienes tú, y a dónde vas?»', ref: 'Génesis 16:8' }, // L14
  { from: 3669, to: 3775, text: '«Huyo de delante de Sarai mi señora».', ref: 'Génesis 16:8' }, // L17
  { from: 3912, to: 4080, text: '«Llamarás su nombre Ismael, porque Jehová ha oído tu aflicción».', ref: 'Génesis 16:11' }, // L19
  { from: 4353, to: 4431, text: '«Tú eres Dios que ve».', ref: 'Génesis 16:13' }, // L22
  { from: 6558, to: 6714, text: '«Y oyó Dios la voz del muchacho».', ref: 'Génesis 21:17' }, // L33
  { from: 7188, to: 7291, text: '«¿Qué tienes, Agar? No temas».', ref: 'Génesis 21:17' }, // L36
  { from: 7892, to: 8003, text: '«Y Dios estaba con el muchacho».', ref: 'Génesis 21:20' }, // L40
  { from: 8312, to: 8390, text: '«Tú eres Dios que ve».', ref: 'Génesis 16:13' }, // L22
  { from: 8458, to: 8614, text: '«Y oyó Dios la voz del muchacho».', ref: 'Génesis 21:17' }, // L33
];

/** Textos en pantalla sin voz (guion v1, «En pantalla»). */
export const onScreen = {
  /** H2: el título del episodio, con su antetítulo. */
  title: { from: 456, to: 681, text: 'Siento que nadie me ve', kicker: 'DIOS OYE · CAP 1' },
  /** B4: las palabras frías, alrededor de Agar. */
  cold: [{ from: 2558, text: '«mi sierva»' }, { from: 2595, text: '«tu sierva»' }], coldTo: 2722,
  /** B9: después de «Ismael significa Dios oye». */
  ismael: { from: 4113, to: 4192, text: 'Ismael = «Dios oye»' },
  /** T1: las referencias, una a una («Lo que dice el texto»). */
  refs: { to: 8692, items: [{ from: 8312, text: 'Génesis 16:13' }, { from: 8458, text: 'Génesis 21:17' }, { from: 8606, text: 'Génesis 21:19' }] },
  /** A1: la lectura en la app. */
  reading: { from: 9579, to: 9979, kicker: 'Para estos días', text: 'Génesis 16 · Génesis 21' },
  /** R1: la frase remate, dicha (L50) y escrita; después la firma. No es cita bíblica ni CTA. */
  closing: { from: 10019, to: 10183, text: 'Aunque nadie responda tu mensaje, hay Alguien que ya te escuchó.' },
  signature: { from: 10167, to: 10183, text: 'Dios oye' },
};
