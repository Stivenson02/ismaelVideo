# HIST-017 · Guion de voz

**Fuente:** guion v1 `script-approved` (2026-12-01) de [`vuelvo-a-caer.md`](vuelvo-a-caer.md). El texto es el aprobado, **sin cambiar una palabra**; solo está dividido en audios y en tomas de grabación. **Checklist:** [`vuelvo-a-caer-recursos.md`](vuelvo-a-caer-recursos.md).

- **Total:** 974 palabras habladas y 4959 caracteres, en **62 audios**. El más largo tiene 238 caracteres, muy por debajo del límite de Fish (~500). A 165 palabras por minuto (el ritmo de la voz propia de la persona) son unos 5:54 de voz; con pausas, planos sin voz y cierre, el video queda **cerca de 7 min**.
- **Voz:** la graba la persona con su propia voz en el estudio local (`/grabar/HIST-017`), como el Cap 1 y desde el 2026-11-30. Fish queda solo como respaldo: los textos de abajo sirven para cualquiera de los dos.
- **Un audio por frase o tramo:** si uno sale mal, se repite solo ese. La persona graba **14 tomas** (sección «Prueba de grabación con tu voz») y `ismv_prep.py montar` las corta en los audios L01–L62.
- **Una sola voz narradora**, que le habla a quien mira en segunda persona. Las citas bíblicas van en audios propios (salvo «Sígueme» en L55), **con la misma voz**; solo cambia la interpretación, más lenta. Pedro, la criada y Jesús no tienen voz propia: lo que dicen va como cita dicha por el narrador.
- **Jesús no aparece como figura** (decisión del 2026-12-01): cuando «habla», se muestra la luz, el fuego o el pan; la cita la dice el narrador.
- **«Dios oye» al final va solo en pantalla**, como firma escrita: el guion aprobado no lo dice en voz.
- **La palabra «gallo»** (L24) la sigue un efecto de sonido, no la voz.

## La voz de la serie

La voz de Dios oye es **fija para toda la serie** (`README.md` §4): la voz propia de la persona, grabada con el mismo micrófono, la misma distancia y el mismo cuarto que en el Cap 1 (`17-vuelvo-a-caer-…` usa los mismos ajustes que `13-nadie-me-ve-…`). Si hay que cambiar algo, se avisa antes.

## Cómo se usa este documento

1. **Tomas 1–14** (más abajo): son el guion de doblaje. La persona las graba en `/grabar/HIST-017`, una toma por archivo, `17-vuelvo-a-caer-toma-01.wav` … `-toma-14.wav`, en `public/assets/audio/narration/prueba-voz/`.
2. **Audios L01–L62** (la tabla): son la lista de cortes. Con las tomas aprobadas, `ismv_prep.py montar` las corta con los nombres de la tabla y mide los silencios. Cada plano se sincroniza con su frase.
3. **Citas:** antes de grabar, confirmar contra RVR1960 las citas del guion (ver la lista en [`vuelvo-a-caer.md`](vuelvo-a-caer.md)). Si una palabra cambia, se cambia en el documento del episodio y se avisa; aquí no se toca el texto.
4. **Palabras a vigilar:** *Jonás* (JO-nás), *galileo* (ga-li-LE-o), *sumo sacerdote*, *Simón*. En el texto no hay nombres difíciles de pronunciar.

## Audios

| # | Archivo | Tramo | Plano | Caracteres | Interpretación |
|---|---|---|---|---|---|
| L01 | `17-vuelvo-a-caer-L01-madrugada.mp3` | Gancho | H1 | 99 | Bajo y cercano, como quien está solo en un cuarto a esa hora. «Perdón, volví a…» se queda en el aire; el «…» es una pausa real. «Lo borras», seco. |
| L02 | `17-vuelvo-a-caer-L02-prometido.mp3` | Gancho | H1 | 50 | Tres frases cortas, cada vez más bajas. «Y otra vez pasó», casi para sí. |
| L03 | `17-vuelvo-a-caer-L03-paciencia.mp3` | Gancho | H2 | 106 | Clara y lenta: es el título del episodio. Peso en «a Dios ya se le acabó la paciencia». |
| L04 | `17-vuelvo-a-caer-L04-intentado.mp3` | El dolor | H3 | 94 | Acompaña, no juzga. Los tres verbos con el mismo ritmo; «hasta aquí», como lo dijo él. |
| L05 | `17-vuelvo-a-caer-L05-verguenza.mp3` | El dolor | H3 | 53 | Breve y honesta. «pesa un poco más», despacio. |
| L06 | `17-vuelvo-a-caer-L06-camino.mp3` | El dolor | H3 | 207 | La lista como una rueda: cuatro pasos con el mismo ritmo, y «de pronto» cae. La segunda frase, cansada. |
| L07 | `17-vuelvo-a-caer-L07-pedir-perdon.mp3` | El dolor | H4 | 154 | Íntima; casi en voz baja, como algo que da vergüenza decir. «y que ya lo pasaste», lento. |
| L08 | `17-vuelvo-a-caer-L08-bien.mp3` | El dolor | H4 | 51 | Con una media sonrisa triste. «bien» rápido y plano, como lo dice quien no quiere hablar. |
| L09 | `17-vuelvo-a-caer-L09-puente-pedro.mp3` | Puente | H5 | 134 | Cambia el tono: empieza a contar. Pausa real en «noche…», y «Se llamaba Pedro» como quien abre una puerta. |
| L10 | `17-vuelvo-a-caer-L10-pescador.mp3` | Historia 1 | P1 | 62 | Narrativa, sobria y cálida. |
| L11 | `17-vuelvo-a-caer-L11-cena-promesa.mp3` | Historia 1 | P1 | 174 | Hechos, sin adornos. «Pedro no lo creyó posible» con un poco de ternura; «hasta lo que fuera», firme, como lo diría Pedro. |
| L12 | `17-vuelvo-a-caer-L12-pero-antes.mp3` | Historia 1 | P2 | 55 | «Pero» abre una luz. Queda abierta en los dos puntos. |
| L13 | `17-vuelvo-a-caer-L13-cita-lc22-32.mp3` | Cita Lc 22:32 | P2 | 43 | Cita textual: la más importante del capítulo. Lenta, cálida y firme; peso en «he rogado por ti». El «…» inicial es un respiro, no se lee. |
| L14 | `17-vuelvo-a-caer-L14-orden.mp3` | Historia 1 | P2 | 71 | Observación; invita a mirar de cerca. Peso en «Antes de la caída». |
| L15 | `17-vuelvo-a-caer-L15-arresto.mp3` | Historia 1 | P3 | 104 | Narrativa, sin dramatizar. «de lejos», más bajo. |
| L16 | `17-vuelvo-a-caer-L16-fuego-patio.mp3` | Historia 1 | P3 | 114 | Describe una escena: lenta, con frío. «de brasas» con peso: el fuego se vuelve a mencionar. |
| L17 | `17-vuelvo-a-caer-L17-criada.mp3` | Historia 1 | P4 | 149 | «fíjate» invita; «una criada» con asombro tranquilo, sin burla. |
| L18 | `17-vuelvo-a-caer-L18-primera-negacion.mp3` | Historia 1 | P4 | 73 | Seca, sin juicio. Peso en «prometido» y en «no lo conocía». |
| L19 | `17-vuelvo-a-caer-L19-caida-pequena.mp3` | Historia 1 | P4 | 127 | La frase más humana del capítulo: comprensiva, sin excusar. Pausa breve después de «Se dice rápido». |
| L20 | `17-vuelvo-a-caer-L20-otro-reconoce.mp3` | Historia 1 | P5 | 56 | Corta y seca. «otra vez», más baja. |
| L21 | `17-vuelvo-a-caer-L21-insistio.mp3` | Historia 1 | P5 | 37 | Queda abierta en los dos puntos. |
| L22 | `17-vuelvo-a-caer-L22-cita-galileo.mp3` | Cita Lc 22:59 | P5 | 63 | Cita textual: la voz de alguien que insiste; sencilla, sin actuarla como personaje. |
| L23 | `17-vuelvo-a-caer-L23-no-sabia.mp3` | Historia 1 | P5 | 42 | Breve y cansada. |
| L24 | `17-vuelvo-a-caer-L24-gallo.mp3` | Historia 1 | P5 | 46 | Un silencio antes. Lenta; el gallo se oye después, en el sonido. |
| L25 | `17-vuelvo-a-caer-L25-una-linea.mp3` | Historia 1 | P6 | 59 | Baja la voz. Queda abierta en los dos puntos. |
| L26 | `17-vuelvo-a-caer-L26-cita-lc22-61.mp3` | Cita Lc 22:61 | P6 | 42 | Cita textual: muy lenta, con pausa después de «Señor». Es el momento más tenso del capítulo. |
| L27 | `17-vuelvo-a-caer-L27-no-dice.mp3` | Historia 1 | P6 | 65 | Tres frases con el mismo ritmo, cada vez más bajas. «lo miró», casi un susurro. |
| L28 | `17-vuelvo-a-caer-L28-se-acordo.mp3` | Historia 1 | P6 | 18 | Con silencio antes y después. |
| L29 | `17-vuelvo-a-caer-L29-cita-lc22-62.mp3` | Cita Lc 22:62 | P6 | 45 | Cita textual: sencilla y contenida, sin dramatizar. Silencio largo después. |
| L30 | `17-vuelvo-a-caer-L30-pasaron-dias.mp3` | Historia 2 | O1 | 125 | Cambia la luz. «Pasaron los días», despacio. La segunda frase es una observación honesta sobre el silencio del texto. |
| L31 | `17-vuelvo-a-caer-L31-volvio-lago.mp3` | Historia 2 | O1 | 129 | Narrativa cansada. «y no pescaron nada», seca. |
| L32 | `17-vuelvo-a-caer-L32-amanecer.mp3` | Historia 2 | O2 | 145 | Sube la energía, con sorpresa. «de tantos peces», con una sonrisa. |
| L33 | `17-vuelvo-a-caer-L33-dijo-senor.mp3` | Historia 2 | O3 | 36 | Queda abierta en los dos puntos. |
| L34 | `17-vuelvo-a-caer-L34-cita-es-el-senor.mp3` | Cita Jn 21:7 | O3 | 14 | Cita textual: la voz de alguien que acaba de reconocerlo. Breve y clara. |
| L35 | `17-vuelvo-a-caer-L35-se-echo.mp3` | Historia 2 | O3 | 40 | Rápida, con ímpetu. |
| L36 | `17-vuelvo-a-caer-L36-se-tiro.mp3` | Historia 2 | O4 | 41 | Con calidez: lo que Pedro hace dice mucho. «Se tiró», firme. |
| L37 | `17-vuelvo-a-caer-L37-los-demas.mp3` | Historia 2 | O4 | 88 | Ligera, casi divertida. |
| L38 | `17-vuelvo-a-caer-L38-brasas.mp3` | Historia 2 | O5 | 96 | Despacio, enumerando. Pausa antes de «Otro fuego de brasas», con peso: es el eco del patio. |
| L39 | `17-vuelvo-a-caer-L39-desayuno-listo.mp3` | Historia 2 | O5 | 144 | Tierna. «ellos también tuvieran parte», sencilla. |
| L40 | `17-vuelvo-a-caer-L40-y-les-dijo.mp3` | Historia 2 | O6 | 11 | Queda abierta en los dos puntos. |
| L41 | `17-vuelvo-a-caer-L41-cita-venid.mp3` | Cita Jn 21:12 | O6 | 15 | Cita textual: la invitación más sencilla del texto. Cálida, sin solemnidad. |
| L42 | `17-vuelvo-a-caer-L42-sin-reclamo.mp3` | Historia 2 | O6 | 31 | Dos frases cortas, con una pausa entre ellas. Es el corazón emocional del capítulo. |
| L43 | `17-vuelvo-a-caer-L43-pregunta-intro.mp3` | Historia 2 | O7 | 63 | Queda abierta en los dos puntos. |
| L44 | `17-vuelvo-a-caer-L44-cita-pregunta.mp3` | Cita Jn 21:16 | O7 | 33 | Cita textual: suave y directa; sin reproche. Una pregunta de verdad. |
| L45 | `17-vuelvo-a-caer-L45-tres-veces.mp3` | Historia 2 | O7 | 22 | Sola, con silencio antes y después. |
| L46 | `17-vuelvo-a-caer-L46-se-entristecio.mp3` | Historia 2 | O7 | 46 | «se entristeció», con ternura. Queda abierta en los dos puntos. |
| L47 | `17-vuelvo-a-caer-L47-cita-jn21-17.mp3` | Cita Jn 21:17 | O8 | 47 | Cita textual: la respuesta de Pedro. Sencilla, humilde, sin actuarla como personaje. |
| L48 | `17-vuelvo-a-caer-L48-devolvia.mp3` | Historia 2 | O8 | 55 | Queda abierta en los dos puntos. |
| L49 | `17-vuelvo-a-caer-L49-cita-ovejas.mp3` | Cita Jn 21:17 | O8 | 23 | Cita textual: firme y cálida. |
| L50 | `17-vuelvo-a-caer-L50-dos-palabras.mp3` | Historia 2 | O8 | 32 | Pausa breve antes. Queda abierta en los dos puntos. |
| L51 | `17-vuelvo-a-caer-L51-cita-sigueme.mp3` | Cita Jn 21:19 | O8 | 10 | Cita textual: una palabra, lenta y cálida. |
| L52 | `17-vuelvo-a-caer-L52-dos-fuegos.mp3` | Lo que dice el texto | T1 | 154 | Tono de estudio, cercano. Las dos frases con el mismo ritmo, para que se oiga el espejo. |
| L53 | `17-vuelvo-a-caer-L53-misma-palabra.mp3` | Lo que dice el texto | T1 | 117 | Observación honesta: sin exagerar. «una frente a otra», despacio. |
| L54 | `17-vuelvo-a-caer-L54-no-se-borro.mp3` | Lo que dice el texto | T1 | 52 | Sobria; sin consuelo fácil. Tres frases cortas. |
| L55 | `17-vuelvo-a-caer-L55-ultima-palabra.mp3` | Lo que dice el texto | T1 | 80 | «Pero» abre; «no fue la caída», con peso. «Sígueme» lento y cálido. Se graba con la cita incluida: en el montaje, la cita «Sígueme» de la pantalla (Jn 21:19) acompaña a esta frase. |
| L56 | `17-vuelvo-a-caer-L56-cuenta.mp3` | Lo que dice el texto | T2 | 194 | Vuelve al presente, a quien mira: cercana. «El texto no cuenta las veces», con una pausa después. |
| L57 | `17-vuelvo-a-caer-L57-no-permiso.mp3` | Lo que dice el texto | T2 | 101 | Firme y amable. La segunda frase, más cálida. |
| L58 | `17-vuelvo-a-caer-L58-apacentar.mp3` | Lo que dice el texto | T3 | 85 | Con una sonrisa en la voz. «a caminar», ligero. |
| L59 | `17-vuelvo-a-caer-L59-verguenza-lugar.mp3` | Lo que dice el texto | T4 | 150 | Cálida y despacio. Peso en «el lugar donde Jesús te vuelve a preguntar». |
| L60 | `17-vuelvo-a-caer-L60-no-te-pide.mp3` | Lo que dice el texto | T4 | 92 | Íntima; casi en voz baja, como a alguien sentado al lado. |
| L61 | `17-vuelvo-a-caer-L61-para-estos-dias.mp3` | Para estos días | A1 | 238 | Invitación sencilla, sin tono de anuncio. «quédate ahí un momento», más lento. |
| L62 | `17-vuelvo-a-caer-L62-remate.mp3` | Frase remate | R1 | 57 | Íntima y pausada, después de un silencio. Es reflexión, no cita. |

## Registro de la voz

| Dato | Valor |
|---|---|
| Voz | **La voz de la persona usuaria, grabada por ella** (decisión del 2026-11-30, voz fija de la serie). *(Por llenar al grabar: fecha, micrófono y distancia.)* |
| Grabación | *(Por llenar)*: estudio local `/grabar/HIST-017`; tomas aprobadas en `public/assets/audio/narration/prueba-voz/` |
| Corte y proceso | *(Por llenar)*: tomas cortadas en L01–L62 con `ismv_prep.py montar`; filtro de graves, una sola ganancia, compresión suave y limitador |
| Derechos | Voz propia: sin riesgo de licencia |
| Diferencias con el guion | *(Por llenar al oír la grabación)* |

---

## Prueba de grabación con tu voz

Es el mismo texto aprobado, sin cambiar una palabra, agrupado en **14 tomas** como un guion de doblaje: qué se ve en pantalla, cómo decirlo y el texto. Los números entre corchetes (`[L01]`) son solo para ubicarse; no se leen.

**Antes de grabar:**
- Un lugar callado y con cosas blandas alrededor (cortinas, ropa, una cama): el eco se nota más que el ruido.
- El micrófono o el celular a un palmo de la boca, un poco de lado, siempre a la misma distancia que en el Cap 1.
- Lee despacio, a unas 140 a 165 palabras por minuto. Las pausas son parte de la actuación.
- **Una toma por archivo.** Si te equivocas, haz una pausa, respira y repite desde el comienzo de esa frase: después se corta con `ismv_prep.py montar`.
- Graba unos segundos de silencio al principio de cada toma (sirven para limpiar el ruido).
- Nombre del archivo: `17-vuelvo-a-caer-toma-01.wav` (o `.m4a`, `.mp3`) en `public/assets/audio/narration/prueba-voz/`.
- **Para empezar bastan las tomas 1, 7 y 10:** el gancho, la mirada y las tres preguntas. Si te gustan, se graba el resto.

**Cómo leer las marcas:**
- *(pausa)*: una pausa corta, de medio segundo o un segundo.
- «…» dentro de una frase: una pausa que se siente, sin cortar la idea.
- Las comillas «» marcan una cita de la Biblia (RVR1960): un poco más lenta y con cuidado, pero con tu misma voz. No es la voz de otro personaje.

### Toma 1 · El gancho

**Tiempo en el video:** 0:02–0:23

**En pantalla:** Es de madrugada en el cuarto de Franco. Está sentado en la cama, de espaldas, y solo lo ilumina el celular: escribe «Perdón, volví a…» y lo borra, hasta que no queda nada. Todavía no hay música.

**Cómo decirlo:** Bajo y cercano, como si le hablaras a alguien que está solo en un cuarto a esa hora. No es un locutor ni un anuncio. La última frase, más lenta: es el título del episodio.

> [L01] Es de madrugada. Tienes el celular en la mano y un mensaje a medias: «Perdón, volví a…». Lo borras.
>
> [L02] Lo habías prometido. Esta vez sí. Y otra vez pasó.
>
> [L03] Y ahora lo que más te pesa no es lo que hiciste. Es pensar que a Dios ya se le acabó la paciencia contigo.

### Toma 2 · El dolor

**Tiempo en el video:** 0:25–1:06

**En pantalla:** La maleta abierta, las botas de trabajo, el celular boca abajo, la ventana al patio con el farol naranja. Franco abre el chat con su mamá, escribe un mensaje largo y lo borra: queda solo «Todo bien».

**Cómo decirlo:** Acompañas, no juzgas. «hasta aquí» y «de pronto» caen con claridad. La frase «Ya no sabes ni cómo pedir perdón» casi en voz baja, como algo que da vergüenza decir. «bien», plano y rápido.

> [L04] No es que no lo hayas intentado. Lo intentaste. Oraste, te propusiste, te dijiste: hasta aquí.
>
> [L05] Y volviste. Y cada vez la vergüenza pesa un poco más.
>
> [L06] Siempre es el mismo camino: la culpa, el propósito nuevo, unos días buenos, y de pronto estás otra vez en el mismo sitio. Y ya te sabes el discurso de memoria, porque te lo has dicho a ti mismo muchas veces.
>
> [L07] Ya no sabes ni cómo pedir perdón otra vez por lo mismo. Te da pena hasta acercarte. Piensas que la paciencia de Dios tiene un límite, y que ya lo pasaste.
>
> [L08] Y a quien te pregunta cómo estás, le dices: «bien».

### Toma 3 · El puente

**Tiempo en el video:** 1:07–1:15

**En pantalla:** El farol naranja se vuelve el fuego de un patio. Pedro, pequeño, entre la gente.

**Cómo decirlo:** Cambias de tono: empiezas a contar una historia. Pausa real en «noche…» y «Se llamaba Pedro» como quien abre una puerta.

> [L09] Hace dos mil años, un hombre sintió algo parecido. Había prometido seguir a Jesús hasta el final. Y esa misma noche… Se llamaba Pedro.

### Toma 4 · La cena y el ruego

**Tiempo en el video:** 1:16–1:49

**En pantalla:** Una sala con la mesa de la cena, el pan y las lámparas de aceite. Pedro, firme, promete; una luz cálida cae sobre el lugar vacío de la mesa. No se ve a Jesús.

**Cómo decirlo:** Narrativo y sobrio. «Pero» abre una luz. La cita «yo he rogado por ti, que tu fe no falte» es la más importante del capítulo: lenta, cálida y firme. Tu misma voz, no la de otro personaje.

> [L10] Pedro era pescador, y uno de los amigos más cercanos de Jesús.
>
> [L11] Esa noche, durante la cena, Jesús le dijo que lo iba a negar tres veces. Pedro no lo creyó posible: dijo que estaba dispuesto a ir con él hasta la cárcel, hasta lo que fuera.
>
> [L12] Pero antes de que Pedro cayera, Jesús le dijo algo más:
>
> [L13] «…yo he rogado por ti, que tu fe no falte».
>
> [L14] Fíjate en el orden. Antes de la caída, ya había alguien rogando por él.

### Toma 5 · El patio y el fuego

**Tiempo en el video:** 1:49–2:32

**En pantalla:** La casa del sumo sacerdote de noche: el patio, el fuego de brasas, Pedro sentado entre la gente. La criada lo mira a la luz de las brasas y lo señala.

**Cómo decirlo:** Descripción lenta, con frío. «de brasas» con peso. «Se dice rápido…» es la frase más humana del capítulo: comprensiva, sin excusar.

> [L15] Horas después, arrestaron a Jesús y lo llevaron a la casa del sumo sacerdote. Pedro lo siguió, de lejos.
>
> [L16] En el patio habían encendido un fuego de brasas, porque hacía frío. Pedro se sentó entre la gente, junto al fuego.
>
> [L17] Y fíjate quién lo reconoció. No fue un soldado ni un juez. Fue una criada, que lo miró a la luz de las brasas y dijo que él también andaba con Jesús.
>
> [L18] Pedro, el que había prometido ir hasta la cárcel, dijo que no lo conocía.
>
> [L19] Se dice rápido. Pero entre una promesa grande y una caída pequeña a veces no hay más que un patio, un fuego y un poco de miedo.

### Toma 6 · Las negaciones y el gallo

**Tiempo en el video:** 2:32–2:49

**En pantalla:** El patio: otro lo reconoce; Pedro lo niega; una hora después, alguien insiste. Pedro se queda helado y, fuera de cuadro, canta un gallo.

**Cómo decirlo:** Seco y rápido, cada vez más cansado. La cita «Verdaderamente también este estaba con él…» es de alguien que insiste: sencilla. Un silencio antes de «cantó el gallo».

> [L20] Poco después, otro lo reconoció. Pedro lo negó otra vez.
>
> [L21] Una hora más tarde, alguien insistió:
>
> [L22] «Verdaderamente también este estaba con él, porque es galileo».
>
> [L23] Y Pedro dijo que no sabía de qué hablaban.
>
> [L24] Todavía estaba hablando cuando cantó el gallo.

### Toma 7 · La mirada

**Tiempo en el video:** 2:49–3:09

**En pantalla:** Primer plano de Pedro, quieto, mirando hacia una luz cálida entre los arcos. No se ve a Jesús. Baja la cabeza, se lleva la mano a la boca y se aleja, llorando.

**Cómo decirlo:** Baja la voz. Es el momento más tenso. «miró a Pedro» muy lento. «No dice una sola palabra» con calma. «lloró amargamente» sencillo y contenido; silencio largo después.

> [L25] Y entonces pasó algo que el texto cuenta en una sola línea:
>
> [L26] «Entonces, vuelto el Señor, miró a Pedro».
>
> [L27] No dice con qué cara. No dice una sola palabra. Dice que lo miró.
>
> [L28] Y Pedro se acordó.
>
> [L29] «Y Pedro, saliendo fuera, lloró amargamente».

### Toma 8 · El lago

**Tiempo en el video:** 3:11–3:48

**En pantalla:** El lago de Galilea antes del amanecer. Pedro en la barca con la red vacía; al amanecer, la red llena; oye «Es el Señor» y se echa al agua.

**Cómo decirlo:** Cambia la luz: cansancio y luego sorpresa. «Pasaron los días» despacio. «Es el Señor», breve y clara. «se echó al agua», con ímpetu.

> [L30] Pasaron los días. Jesús había resucitado, pero el texto no dice que Pedro hubiera vuelto a hablar de lo que pasó en el patio.
>
> [L31] Y Pedro hizo lo que sabía hacer: volvió al lago. Se fue a pescar con otros discípulos. Pasaron toda la noche, y no pescaron nada.
>
> [L32] Al amanecer, un hombre en la orilla les gritó que echaran la red al lado derecho de la barca. La echaron, y ya no podían sacarla de tantos peces.
>
> [L33] Entonces uno de los discípulos dijo:
>
> [L34] «Es el Señor».
>
> [L35] Y Pedro, apenas lo oyó, se echó al agua.

### Toma 9 · La orilla

**Tiempo en el video:** 3:49–4:20

**En pantalla:** Pedro sale del agua. En la orilla, un fuego de brasas con un pez y pan, la luz del amanecer detrás. No hay nadie junto al fuego: solo la luz.

**Cómo decirlo:** Con calidez, casi divertido al principio. Pausa antes de «Otro fuego de brasas». «Venid, comed» cálido y sencillo. «No hubo reclamo. Hubo desayuno.» es el corazón del capítulo: dos frases con una pausa entre ellas.

> [L36] Fíjate: no se quedó en la barca. Se tiró.
>
> [L37] Los demás vinieron con la barca, arrastrando la red llena de peces. Pedro llegó nadando.
>
> [L38] Al llegar a la orilla, vieron unas brasas puestas, y un pez encima, y pan. Otro fuego de brasas.
>
> [L39] Jesús ya tenía el desayuno listo. Y aun así les pidió que trajeran de los peces que acababan de pescar. Quería que ellos también tuvieran parte.
>
> [L40] Y les dijo:
>
> [L41] «Venid, comed».
>
> [L42] No hubo reclamo. Hubo desayuno.

### Toma 10 · Las tres preguntas

**Tiempo en el video:** 4:22–4:49

**En pantalla:** Pedro sentado junto al fuego: baja la vista, mira hacia la luz, se entristece, responde con firmeza y se serena. La luz del amanecer crece.

**Cómo decirlo:** Suave y directa; la pregunta es de verdad, sin reproche. «Se la hizo tres veces» sola, con silencio antes y después. Las citas con tu misma voz, sencillas. «Sígueme», una palabra lenta.

> [L43] Cuando terminaron de comer, Jesús le hizo a Pedro una pregunta:
>
> [L44] «Simón, hijo de Jonás, ¿me amas?»
>
> [L45] Se la hizo tres veces.
>
> [L46] La tercera, Pedro se entristeció. Y respondió:
>
> [L47] «Señor, tú lo sabes todo; tú sabes que te amo».
>
> [L48] Y cada vez, Jesús le devolvía lo que le había confiado:
>
> [L49] «Apacienta mis ovejas».
>
> [L50] Y al final le dijo dos palabras:
>
> [L51] «Sígueme».

### Toma 11 · Los dos fuegos

**Tiempo en el video:** 4:50–5:20

**En pantalla:** Los dos fuegos, uno frente al otro, en dos mitades del cuadro: el del patio y el de la orilla. Aparecen los versículos, uno a uno.

**Cómo decirlo:** Tono de estudio, cercano. Las dos primeras frases con el mismo ritmo, para que se oiga el espejo. «Fue: «Sígueme»», lento y cálido.

> [L52] Mira los dos fuegos. Junto a las primeras brasas, Pedro dijo tres veces que no lo conocía. Junto a las segundas, Jesús le preguntó tres veces si lo amaba.
>
> [L53] El texto usa la misma palabra para las dos fogatas. No dice que fuera a propósito. Pero ahí están, una frente a otra.
>
> [L54] A Pedro no se le borró lo que hizo. Lloró. Lo vivió.
>
> [L55] Pero la última palabra de Jesús en esa historia no fue la caída. Fue: «Sígueme».

### Toma 12 · Para ti

**Tiempo en el video:** 5:21–6:08

**En pantalla:** Vuelve el cuarto de Franco, de noche, con un poco de luz en la ventana. Franco, de espaldas, con el celular en las manos.

**Cómo decirlo:** Vuelves al presente, a quien mira: cercano, íntimo. «El texto no cuenta las veces», con una pausa. «No es un permiso…» firme y amable. «No te pide que lo expliques todo esta noche», casi en voz baja.

> [L56] Quizá hoy llevas la cuenta de cuántas veces has vuelto a lo mismo. El texto no cuenta las veces. Cuenta que antes de caer ya había quien rogara por Pedro, y que después fue Jesús quien lo buscó.
>
> [L57] Eso no es un permiso para seguir cayendo. Es una razón para levantarte, no para quedarte en el suelo.
>
> [L58] Pedro tuvo que ir a apacentar. No solo lo perdonaron: lo volvieron a poner a caminar.
>
> [L59] Y quizá eso también sea para ti. Que lo que te da vergüenza no sea el final de tu llamado, sino el lugar donde Jesús te vuelve a preguntar si lo amas.
>
> [L60] No te pide que lo expliques todo esta noche. Te pregunta si lo amas, y te invita a seguirlo.

### Toma 13 · Para estos días

**Tiempo en el video:** 6:09–6:26

**En pantalla:** Franco abre la app de Ismael en Juan 21: el celular a un lado del cuadro y el pasaje en texto grande al otro.

**Cómo decirlo:** Invitación sencilla, sin tono de anuncio. «quédate ahí un momento», más lento.

> [L61] Para estos días, te dejo una lectura: Lucas 22 y Juan 21, en la app de Ismael. Léelos sin prisa. Si esta semana solo puedes leer un versículo, que sea el de la pregunta junto al fuego. Y cuando llegues a la orilla, quédate ahí un momento.

### Toma 14 · La frase remate

**Tiempo en el video:** 6:28–6:32

**En pantalla:** Un silencio. El celular queda quieto en sus manos; la luz del cuarto se entibia. La frase en pantalla; después, «Dios oye»; después, el sting.

**Cómo decirlo:** Íntima y pausada, después de un silencio largo. Es reflexión, no cita.

> [L62] Dios no se cansó de ti: sigue esperándote junto al fuego.
