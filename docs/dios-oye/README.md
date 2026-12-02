# Dios oye

Programa de YouTube de Ismael, **aprobado por la persona usuaria el 2026-11-27**. Cada 15 días, un video de 6 a 9 minutos parte de **un dolor que la gente vive** («siento que Dios se cansó de mí») y responde con **una o dos historias bíblicas**, contadas con los artes 2D de Ismael. Cierra con un **plan de lectura en la app**, para que el estudio siga hasta el próximo episodio.

**Por qué se llama así:** **Ismael significa «Dios oye»**: «llamarás su nombre Ismael, porque Jehová ha oído tu aflicción» (Génesis 16:11, RVR1960). En el programa, alguien cuenta lo que le duele y la Biblia muestra que Dios oye. El nombre explica la marca sin anunciarla.

## Origen

La persona usuaria lo pidió el 2026-11-26, después de revisar dos canales de la competencia:

> serie de estudio como si un dia a la semana hicieramos un video de estudio? si algo asi?

> haria de este uno cada 15 dias, porque ya es bastante para hacer, Hilos de Dios, ecos y este programa ponle un buen nombre asi entonces una semana un hilo una semana este y ecos si pues cada que tenga eso es para isntagram

| | **Crecer en la Fe** (`@CrecerenlaFe`) | **Estoy con Jesús** (`@EstoyconJesús`) |
|---|---|---|
| Números (2026-11-26) | 48 k suscriptores, 2.4 K videos | 36 k suscriptores, **10 videos** en unos 2 meses |
| Vistas | De 2 a 3 K al día; de 8 a 25 K los repasos | De 35 k a 551 k por video |
| Qué hacen | Siguen la lección adventista de Escuela Sabática: un video al día y un repaso de 40 min cada semana | Un diálogo hecho con IA: un caballero sin rostro (el espectador) le cuenta un dolor a Jesús, y Jesús responde con relatos bíblicos |
| Por qué funciona | La gente ya busca esa lección cada semana; crean hábito y sacan mucho volumen | El título es el dolor del espectador en primera persona («Jesús, otra vez volví a caer en el mismo pecado»); cada video acierta una herida |
| Qué tomamos | El estudio de verdad: referencias, capítulos y un plan de lectura | Partir del dolor y no del pasaje; pocos videos, pero bien apuntados |
| Qué no tomamos | Depender de un temario doctrinal ajeno ni del volumen diario | Poner palabras nuevas en boca de Jesús; el caballero (ya lo copian otros canales) |

Señal del canal propio: el Short que más vistas tuvo es el de Agar, que parte de un dolor («¿Sientes que nadie ve lo que vives?», 1.080 vistas, contra 629 y 211 de los otros dos; YouTube Studio, 2026-11-26).

## Decisiones (2026-11-26 y 2026-11-27)

| Tema | Decisión |
|---|---|
| Nombre | **Dios oye** |
| Ritmo | **Cada 15 días, en martes**, alternando con Los Hilos de Dios (calendario general en [`../FLUJO-DE-TRABAJO.md`](../FLUJO-DE-TRABAJO.md)) |
| Pantalla | **Horizontal 16:9** (§5). El piloto lo confirma |
| Voz | Una sola, la del narrador, en segunda persona (§4) |
| Duración | De 6 a 9 min |
| Código | `HIST-###`, para usar el flujo y las skills de siempre |
| Calendario | Los 12 episodios de §8, desde el 8 de diciembre de 2026 (Cap 2 el 5 de enero de 2027) |
| Producción | Los domingos, en tanda, con videos de adelanto en local y programados |
| Protagonistas | **Dos personajes fijos del presente, Iris y Franco**, que viven su propio mundo y se turnan por capítulo (2026-11-27). Fichas, prompts e inventario en [`PERSONAJES.md`](PERSONAJES.md); el porqué de los nombres en [`NOMBRES.md`](NOMBRES.md) |
| Portadas | Plantilla fija para YouTube y para la app (2026-11-27), en [`PORTADAS.md`](PORTADAS.md) |

Pendientes que se resuelven con el piloto: la voz de Fish (probar 2 o 3 voces con el gancho del Cap 1), la aprobación de los dos protagonistas ([`PERSONAJES.md`](PERSONAJES.md)) y la hora de publicación (cuando Studio muestre las horas del público).

## 1. Nombre de cada episodio

- **En YouTube:** `<El dolor, en primera persona> | Dios oye - Cap <N>`. Por ejemplo: `Siento que nadie me ve | Dios oye - Cap 1`. El dolor va primero porque es lo que la gente busca.
- **En `docs/episodes/INDEX.md`:** `Dios oye · Cap <N> — <el dolor>: <historia>`.
- **Documento:** `docs/dios-oye/<slug>.md`, con sus `-recursos`, `-prompts`, `-voz`, `-preproduccion` y `-ecos`.
- **Descripción:** los capítulos del video, todas las referencias bíblicas, el plan de lectura y el enlace a la app.

## 2. Estructura de un episodio (guía de unos 7 min)

| Tramo | Tiempo | Qué pasa |
|---|---|---|
| Gancho | 0:00–0:25 | El dolor dicho a quien mira: «Le prometiste a Dios que era la última vez. Y volviste a caer». Sin presentación ni logo |
| El dolor | 0:25–1:15 | Se le pone nombre a lo que se siente, sin juzgar. Aquí se gana la retención |
| Historia 1 | 1:15–3:45 | El relato bíblico que responde, con su escena y la cita marcada |
| Historia 2 (opcional) | 3:45–5:30 | Un segundo relato que completa la respuesta, o un salmo o pasaje corto |
| Lo que dice el texto | 5:30–6:15 | Dos o tres versículos en pantalla, con su referencia. Es el momento de «estudio» |
| Para estos días | 6:15–6:45 | La app: el plan de lectura con los pasajes del episodio (§6) |
| Frase remate y cierre | 6:45–7:10 | Una frase, dicha y en pantalla; «Dios oye», como firma del programa; y el sting de marca de Ismael |

Los tiempos son una guía; la duración la fija el texto. **Ritmo medido de la persona, que narra con su voz (HIST-013, 2026-11-30): unas 165 palabras por minuto**, no 140. Para 6–9 min el guion necesita **unas 1000–1400 palabras habladas** (Cap 1 tenía 756 y quedó en 5:29). La persona pidió contar y explicar un poco más en los próximos (2026-11-30): más contexto del pasaje, más detalle de la escena y del presente, sin añadir hechos al texto bíblico ni rellenar. Lo que se repite en todos los episodios es el gancho, «Para estos días» y el cierre.

## 3. Reglas del contenido

- **Fidelidad:** cita textual marcada (RVR1960), paráfrasis declarada y dramatización como narración, igual que en los Ecos. Ninguna respuesta se presenta como «lo que Dios te dice hoy».
- **Jesús solo dice lo que dice la Biblia.** No se inventan diálogos de Jesús ni de Dios.
- **Sin juicio:** el gancho nombra el dolor sin señalar; el tono es de acompañar.
- **Temas delicados:** no da consejo médico ni psicológico ni promete sanidad. En temas de agotamiento o desesperanza, la descripción incluye una línea de ayuda y una invitación a buscar a alguien de confianza. Si un tema toca autolesiones, se decide aparte con la persona usuaria.
- **Lo moderno no es testimonio.** Los dos protagonistas del presente son ficción que representa a quien mira, no la historia de una persona real. No se dice «Testimonio real» ni «Inspirado en historias reales».
- **Música:** registrada con su licencia en `docs/youtube/MUSICA.md` antes de usarse.

## 4. La voz

**Una sola voz narradora** (`AGENTS.md`), que le habla a quien mira en segunda persona («Tú también le prometiste…») y cuenta las historias. Cuando habla Jesús u otro personaje, el narrador dice sus palabras como **cita bíblica**, marcada y con la referencia. No se hace el diálogo con dos voces de Estoy con Jesús.

La voz de Fish es fija para toda la serie y distinta de la de los Ecos. Se registran el ID de la voz, el plan, la fecha y los derechos.

## 5. Formato horizontal

Lienzo de **1920 × 1080**, 30 fps, MP4 H.264. Es el único programa horizontal; Ecos, Hilos, Testimonios y Ana siguen en 9:16.

**Por qué:** en un video vertical, YouTube cambia la miniatura por un cuadro 4:5 que elige del video en el inicio, explorar y suscripciones (comprobado el 2026-11-24, `docs/youtube/FORMATO.md`). En horizontal, la miniatura propia se ve en todas partes. Además, el video llena el televisor y el computador, entra en los recomendados junto a otros videos largos y es el formato de la competencia.

**Cómo se hace sin duplicar trabajo:**
- **Sin Eco vertical** (decisión de la persona, 2026-12-01): de Dios oye no se saca Eco; el capítulo se anuncia en Instagram con el carrusel. Los fondos se siguen pidiendo anchos y con la acción en el centro, por el recorrido de cámara en 16:9.
- **La app:** como su pantalla es vertical, aparece en un celular a un lado del cuadro, y el pasaje en texto grande al otro lado.
- **Subtítulos** abajo y centrados, sin tapar caras.
- **Portadas con plantilla fija** ([`PORTADAS.md`](PORTADAS.md)): miniatura de YouTube de 1280 × 720 y portada de la app de 1920 × 1080 con zona segura 3:4. El arte es del protagonista o del relato bíblico; la estructura (el dolor entre comillas a la derecha, la onda de sonido, el haz de luz) no cambia, para que no se confunda con Hilos ni con Ecos.

**Short o video normal (regla de YouTube, lección de HIST-006 del 2026-11-27).** YouTube clasifica como Short todo video **vertical o cuadrado de hasta 3:00** ([ayuda](https://support.google.com/youtube/answer/15424877)). El capítulo 2 de Los Hilos de Dios, vertical y de 2:52, se cargó como Short y hubo que alargarlo y volver a subirlo; con 3:03,94 la persona usuaria lo subió y quedó como video normal. Un Short ya subido no se puede convertir. Para Dios oye:
- **El episodio es 16:9 y dura de 6 a 9 min.** La regla solo cubre videos verticales o cuadrados, así que el formato y la duración lo protegen. **Nunca se exporta vertical ni cuadrado.**
- **Al cerrar cada episodio**, `$ismv-cerrar` mide el MP4 y lo anota en la entrega: tamaño del lienzo, duración y cómo lo tratará YouTube (video normal).
- **Al subir:** quien publica confirma en YouTube Studio que el episodio quedó como video normal y el Eco como Short. Si alguno no, se avisa antes de volver a subir.

## 6. Arte

- **El presente: dos protagonistas fijos** (decisión de la persona usuaria, 2026-11-27), **Iris y Franco**. Son dos personas que viven su propio mundo y no se conocen. Los dolores les pasan a los dos, cada uno a su manera, y cada capítulo lo cuenta desde uno de ellos: se turnan (Iris en los impares, Franco en los pares), sin repartir los temas por género. Se les ve de espaldas o en penumbra, nunca la cara de frente, para que cualquiera se identifique. Cada uno tiene su cuarto. **Su única fuente de diseño es [`PERSONAJES.md`](PERSONAJES.md)**: fichas fijas, plantillas de prompts, quién protagoniza cada capítulo y el inventario de lo que ya existe de cada uno. Todo prompt nuevo de ellos copia de ahí la ficha y adjunta su base aprobada.
- **Las historias bíblicas:** con el método de capas y sprites de los Ecos (`docs/DIRECCION-VISUAL.md`). Cuando el relato ya se contó en un Ecos, **se reutilizan sus artes**, ensanchando el fondo si hace falta.

## 7. La app de Ismael

- Aparece **solo en el presente**, nunca dentro de la escena bíblica (es la misma regla de `docs/youtube/FORMATO.md` §8.1).
- Momento fijo: «Para estos días». El narrador invita a leer los pasajes del episodio hasta el próximo, y se muestran las pantallas de la app recreadas (`src/video/brand/app/`).
- **Pantalla de Planes.** La réplica de la app solo tiene hoy las pantallas de **lectura** y de **guía**. Para mostrar un plan, primero hay que confirmar que la función Planes existe en la rama `dev` de `../ismael` (solo lectura) y construir su pantalla copiando ese diseño. Si no existe, se muestra la lectura del pasaje y la lista de lecturas va en la descripción.
- Cuenta de demostración, texto en RVR1960 y nada de «la app te dice lo que Dios quiere para ti».

## 8. Calendario de la primera temporada

Cada 15 días, en **martes**. El piloto (Cap 1) sale el **8 de diciembre de 2026**; los martes 15, 22 y 29 de diciembre no hay largo de Dios oye (el 15 es de Hilos si hay historia; el 22 y el 29 son pausa de Navidad y Año Nuevo). El Cap 2 sale el **5 de enero de 2027** y de ahí sigue cada 15 días (decisión de la persona, 2026-12-01). Los Hilos van en los martes de en medio (12 y 26 de enero, 9 y 23 de febrero, 9 y 23 de marzo, 6 y 20 de abril, 4 y 18 de mayo). Son 12 episodios, hasta el 25 de mayo de 2027.

El protagonista del presente de cada capítulo está en [`PERSONAJES.md`](PERSONAJES.md).

| Cap | Fecha | El dolor (título) | Respuesta bíblica | Por qué en este orden | Reutiliza |
|---|---|---|---|---|---|
| 1 | 8 dic 2026 | Siento que nadie me ve | Agar en el desierto: «Tú eres Dios que ve» y «Jehová ha oído tu aflicción» (Gn 16; 21:8–21) | Es la historia del nombre: presenta el programa. La soledad pega en las fiestas (8 de diciembre es festivo en Colombia). Es el tema del Short que más vistas tuvo | Artes de HIST-001 (origen de Ismael) |
| 2 | 5 ene 2027 | Vuelvo a caer en lo mismo | Pedro: negación y restauración (Lc 22:54–62; Jn 21:15–19) | El tema con más demanda en la competencia: se pone pronto para crecer | — |
| 3 | 19 ene | Tengo miedo del futuro | Abraham sale sin saber a dónde (Gn 12:1–4; Heb 11:8); Mt 6:25–34 | Comienzo de año: llegan los planes y los miedos | Artes de Abraham de HIST-002, si sirven |
| 4 | 2 feb | No merezco que Dios me busque | Zaqueo (Lc 19:1–10) | Tema de fondo del año: se pone antes de la Cuaresma | Artes de HIST-008 (Zaqueo, Ecos de diciembre) |
| 5 | 16 feb | Me siento la segunda opción | Lea (Gn 29:16–35) | Dos días después de San Valentín (14 de febrero): para quien se sintió fuera | Artes de HIST-003 (Jacob y Labán) |
| 6 | 2 mar | Estoy agotado y quiero rendirme | Elías bajo el enebro (1 R 19:1–18) | Antes de la Semana Santa, un respiro. Es también el capítulo de la medición (§ abajo) | — (línea de ayuda en la descripción) |
| 7 | 16 mar | No puedo perdonar a quien me hirió | José y sus hermanos (Gn 45; 50:15–21); «Padre, perdónalos» (Lc 23:34) | La semana antes de la Semana Santa (22 al 28 de marzo): el perdón de la cruz | — |
| 8 | 30 mar | Mi pasado me persigue | La mujer sorprendida en adulterio (Jn 8:1–11) | Martes después de Pascua (28 de marzo): la vida nueva | — (mencionar con sobriedad que el pasaje falta en manuscritos antiguos) |
| 9 | 13 abr | No sé para qué estoy aquí | Gedeón (Jue 6:11–16) | | — |
| 10 | 27 abr | Estoy enfermo y tengo miedo | La mujer que tocó el manto (Mc 5:25–34) | | — (sin promesas de sanidad) |
| 11 | 11 may | Le pido a Dios y no responde | Ana en Silo (1 S 1) | Dos días después del Día de la Madre (9 de mayo en Colombia): para quien esperó un hijo. Se dice siempre «Ana, la madre de Samuel», para no confundirla con la abuela Ana | — |
| 12 | 25 may | Estoy enojado con Dios | Habacuc (Hab 1:1–4; 3:17–19) | Cierra la primera temporada con la pregunta más dura (línea de ayuda en la descripción) | — |

- **Producción:** cada episodio queda programado, como mínimo, el domingo anterior a su martes. El piloto (Cap 1) sale el 8 de diciembre; el Cap 2, el 5 de enero.
- **Choque con Hilos:** Rosa Parte 1 sale «a finales de marzo» con campaña pagada. Debe caer en un martes de Hilos: el 23 de marzo (martes de Semana Santa), no el 16 ni el 30, que son de Dios oye.
- **Códigos:** cada episodio recibe su `HIST-###` cuando entra al flujo con `$ismv-historia`, no antes.
- **Medición:** después del Cap 6 (2 de marzo) se revisan retención, vistas, clics en la miniatura y suscriptores, y se decide si sigue igual, cambia o para.

## 9. Diferencias con los otros programas

| | Ecos | Los Hilos de Dios | Testimonios | Ana | **Dios oye** |
|---|---|---|---|---|---|
| Parte de | Un pasaje | Una vida real con cruces | Lo que alguien contó | Una historia en familia | **Un dolor de quien mira** |
| Voz | Narrador | El protagonista | Quien da el testimonio | Ana | **Narrador en segunda persona** |
| Duración | 30–45 s | Largo | Largo | 6–9 min | 6–9 min |
| Pantalla | 9:16 | 9:16 | 9:16 | 9:16 | **16:9** |
| Ritmo | Uno cada viernes | Cada 15 días, en martes | Sin calendario fijo | En construcción | Cada 15 días, en martes |
| Cómo lo trata YouTube | **Short** (vertical y corto) | Video normal: debe durar **más de 3:00** (3:03 o más) | Video normal: debe durar **más de 3:00** | Video normal (6–9 min) | **Video normal**: es 16:9 y dura 6–9 min |

## 10. Flujo

**Redes (aprobado el 2026-12-01):** cada capítulo se anuncia en Instagram con un **carrusel de 8 láminas** con el estilo «la onda que se completa». La última invita a seguir la cuenta y a descargar la app, con Iris o Franco en una pose nueva cada vez. La portada de la app con arte vertical propio sigue en propuesta. Formato en [`../redes/CARRUSELES.md`](../redes/CARRUSELES.md); ejemplo del Cap 1 en [`nadie-me-ve-redes.md`](nadie-me-ve-redes.md). `$ismv-cerrar` lo entrega en `docs/dios-oye/<slug>-redes.md`.

El mismo de todos los videos (`docs/FLUJO-DE-TRABAJO.md`): `$ismv-historia` → `$ismv-guion` → `$ismv-recursos` → `$ismv-artes` → `$ismv-preproduccion` → `$ismv-preparar` → `$ismv-plan` → `$ismv-ejecute` → `$ismv-revision` → `$ismv-cerrar`. `ismv-historia`, `ismv-guion` e `ismv-recursos` tienen una sección «Dios oye» con lo que cambia; las demás etapas funcionan igual, con el lienzo de 1920 × 1080. Las composiciones van en `src/video/dios-oye/<slug>/` y los MP4 en `public/videos/ismael-###-<slug>-*.mp4`.
