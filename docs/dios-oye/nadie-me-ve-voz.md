# HIST-013 · Guion de voz para Fish Audio

**Fuente:** guion v1 `script-approved` (2026-11-27) de [`nadie-me-ve.md`](nadie-me-ve.md). El texto es el aprobado, sin cambiar una palabra; solo está dividido en audios. **Herramienta:** [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/). **Checklist:** [`nadie-me-ve-recursos.md`](nadie-me-ve-recursos.md).

- **Total:** 737 palabras habladas y 3.686 caracteres, en **50 audios**. El más largo tiene 167 caracteres, muy por debajo del límite de Fish (~500). A 140 palabras por minuto son unos 5 min 15 s de voz; con pausas, planos sin voz y cierre, el video queda cerca de 6 min.
- **Un audio por frase o tramo:** si uno sale mal, se repite solo ese, y cada plano se sincroniza con su frase.
- **Una sola voz narradora**, que le habla a quien mira en segunda persona. Las citas bíblicas van en audios propios, **con la misma voz**; solo cambia la interpretación, más lenta. Agar, el ángel y Abraham no tienen voz propia.
- **Dos audios se reutilizan:** L22 («Tú eres Dios que ve») vuelve a sonar después de L42, y L33 («Y oyó Dios la voz del muchacho») después de L43. Por eso no hay audios nuevos para esas dos citas en «Lo que dice el texto».
- **«Dios oye» al final va solo en pantalla**, como firma escrita: el guion aprobado no lo dice en voz.

## La voz de la serie (se elige con este capítulo)

La voz de Dios oye es **fija para toda la serie y distinta de la de los Ecos** (`README.md` §4). Antes de generar los 50 audios:

1. Prueba **2 o 3 voces** de Fish con **L01, L02 y L03** (el gancho). Busca una voz adulta, cálida, cercana y sin tono de locutor de radio: tiene que sonar a alguien que se sienta a tu lado, no a un anuncio.
2. Guarda las pruebas como `13-nadie-me-ve-prueba-<voz>.mp3` en `public/assets/audio/narration/` y dime cuál eliges (o mándamelas y las comparo).
3. Con la voz elegida, genera los 50 audios con **los mismos ajustes** (modelo, velocidad, estilo), en una misma sesión si puedes.

## Cómo generarlos

1. **Pega en Fish solo el texto del bloque**, sin el número ni las notas.
2. **Escucha antes de descargar:**
   - **Agar:** dos sílabas, *A-GAR*, con fuerza en la última.
   - **Sarai** (L08–L11, L17) tiene que oírse distinto de **Sara** (L25): es la misma mujer, con el nombre que Dios le dio después (Gn 17:15). Si Fish lo pronuncia como «Sara», prueba otra toma.
   - **Abram** (L08–L11) y **Abraham** (L25–L26) son distintos a propósito: así los llama el texto en cada capítulo.
   - **Shur:** una sílaba, como *shur*.
   - **Beerseba:** *Be-er-SE-ba*, con fuerza en la *se*.
   - **Jehová:** con fuerza en la *a* final.
   - Las pausas en «…» (L01, L05, L23). Si Fish no las hace, prueba con una coma solo en Fish y avísame.
   - Si una toma falla, genera otra; no cambies el texto.
3. **Descarga** cada audio con el nombre exacto de la tabla en `public/assets/audio/narration/` (MP3 o WAV). No hace falta recortar silencios: los mido en la preproducción.
4. **Anota la voz** en el registro del final.

## Audios

| # | Archivo | Tramo | Plano | Caracteres | Interpretación |
|---|---|---|---|---|---|
| L01 | `13-nadie-me-ve-L01-gancho-grupo.mp3` | Gancho | H1 | 120 | Cercana y baja, como quien mira su propio celular de noche. Sin dramatizar; el «…» es una pausa real. |
| L02 | `13-nadie-me-ve-L02-gancho-primera-vez.mp3` | Gancho | H1 | 23 | Más baja todavía, casi para sí. |
| L03 | `13-nadie-me-ve-L03-gancho-nadie-te-ve.mp3` | Gancho | H2 | 63 | Clara y lenta: es el título del episodio. Peso en «nadie te ve». |
| L04 | `13-nadie-me-ve-L04-dolor-no-contar.mp3` | El dolor | H3 | 90 | Acompaña, no juzga. «el cansancio de no contar», despacio. |
| L05 | `13-nadie-me-ve-L05-dolor-lista.mp3` | El dolor | H3–H4 | 167 | Tres imágenes con el mismo ritmo y una pausa breve entre cada una. Pausa real en «…». |
| L06 | `13-nadie-me-ve-L06-dolor-dios-tampoco.mp3` | El dolor | H5 | 71 | Íntima; «quizá Dios tampoco» casi en voz baja. |
| L07 | `13-nadie-me-ve-L07-puente-agar.mp3` | Puente | H5–B1 | 106 | Cambia el tono: empieza a contar. Pausa antes de «Aunque». |
| L08 | `13-nadie-me-ve-L08-agar-sierva.mp3` | Historia 1 | B2 | 69 | Narrativa, sobria. |
| L09 | `13-nadie-me-ve-L09-agar-dada.mp3` | Historia 1 | B2 | 99 | Seca, sin adornos: los hechos tal cual. |
| L10 | `13-nadie-me-ve-L10-agar-tension.mp3` | Historia 1 | B3 | 106 | Sube la tensión, sin tomar partido. |
| L11 | `13-nadie-me-ve-L11-agar-sin-nombre.mp3` | Historia 1 | B4 | 148 | «Fíjate en algo» invita a mirar. «mi sierva» y «tu sierva», separadas y frías. Peso en «no una persona». |
| L12 | `13-nadie-me-ve-L12-agar-huye.mp3` | Historia 1 | B5 | 47 | Breve y cansada. |
| L13 | `13-nadie-me-ve-L13-angel-halla.mp3` | Historia 1 | B6 | 133 | «Pero» abre la luz. Queda abierta en los dos puntos. |
| L14 | `13-nadie-me-ve-L14-cita-gn16-8.mp3` | Cita Gn 16:8 | B7 | 60 | Cita textual: más lenta y cálida. Pausa breve después de «Agar», como un llamado. |
| L15 | `13-nadie-me-ve-L15-primera-pregunta.mp3` | Historia 1 | B8 | 126 | Asombro tranquilo; «a ella» con peso. |
| L16 | `13-nadie-me-ve-L16-dijo-la-verdad.mp3` | Historia 1 | B8 | 22 | Breve; queda abierta en los dos puntos. |
| L17 | `13-nadie-me-ve-L17-cita-gn16-8b.mp3` | Cita Gn 16:8 | B8 | 37 | Cita textual: sencilla y cansada, sin actuarla como personaje. |
| L18 | `13-nadie-me-ve-L18-anuncio.mp3` | Historia 1 | B9 | 57 | Se entibia; queda abierta en los dos puntos. |
| L19 | `13-nadie-me-ve-L19-cita-gn16-11.mp3` | Cita Gn 16:11 | B9 | 64 | Cita textual: la más importante del programa. Lenta, cálida y firme; peso en «Ismael» y en «ha oído». |
| L20 | `13-nadie-me-ve-L20-ismael-significa.mp3` | Historia 1 | B9 | 28 | Pausa antes de «Dios oye», dicho con sencillez: es el nombre del programa. |
| L21 | `13-nadie-me-ve-L21-nombre-a-dios.mp3` | Historia 1 | B10 | 77 | Asombro; queda abierta en los dos puntos. |
| L22 | `13-nadie-me-ve-L22-cita-gn16-13.mp3` | Cita Gn 16:13 | B10 | 22 | Cita textual: lenta, con asombro contenido. Se reutiliza después de L42. |
| L23 | `13-nadie-me-ve-L23-la-veia.mp3` | Historia 1 | B10 | 104 | Cierra la primera historia. Pausa real en «…»; «él la veía» casi en voz baja. |
| L24 | `13-nadie-me-ve-L24-pasaron-anos.mp3` | Historia 2 | C1 | 46 | Transición; «Pasaron los años», despacio. |
| L25 | `13-nadie-me-ve-L25-sara-pide.mp3` | Historia 2 | C1 | 158 | Narrativa, sin juzgar a Sara. |
| L26 | `13-nadie-me-ve-L26-despedida.mp3` | Historia 2 | C2 | 108 | «le dolió mucho» con peso; el resto, sobrio, de madrugada. |
| L27 | `13-nadie-me-ve-L27-otra-vez-desierto.mp3` | Historia 2 | C3 | 90 | Abre el segundo desierto. Peso en «la habían echado». |
| L28 | `13-nadie-me-ve-L28-sin-agua.mp3` | Historia 2 | C3 | 45 | Seca y cansada. |
| L29 | `13-nadie-me-ve-L29-arbusto.mp3` | Historia 2 | C4 | 134 | Lenta y contenida. Nada gráfico: «No quería ver lo que iba a pasar» en voz baja. |
| L30 | `13-nadie-me-ve-L30-lloro.mp3` | Historia 2 | C5 | 8 | Dos palabras solas, con silencio antes y después. |
| L31 | `13-nadie-me-ve-L31-has-llorado.mp3` | Historia 2 | C6 | 63 | Le habla a quien mira, muy cerca, sin dramatizar. |
| L32 | `13-nadie-me-ve-L32-pero-el-texto.mp3` | Historia 2 | C7 | 19 | «Pero» con luz; queda abierta en los dos puntos. |
| L33 | `13-nadie-me-ve-L33-cita-gn21-17.mp3` | Cita Gn 21:17 | C7 | 33 | Cita textual: lenta, con peso en «oyó». Se reutiliza después de L43. |
| L34 | `13-nadie-me-ve-L34-dios-oye-cumple.mp3` | Historia 2 | C7 | 104 | Revelación serena; pausa antes de «Dios oye». |
| L35 | `13-nadie-me-ve-L35-desde-el-cielo.mp3` | Historia 2 | C8 | 72 | Se entibia; «Otra vez, por su nombre» con peso. Queda abierta en los dos puntos. |
| L36 | `13-nadie-me-ve-L36-cita-gn21-17b.mp3` | Cita Gn 21:17 | C8 | 30 | Cita textual: tierna y firme, con una pausa breve entre las dos frases. |
| L37 | `13-nadie-me-ve-L37-abrio-los-ojos.mp3` | Historia 2 | C9 | 58 | Despacio, como quien ve algo por primera vez. |
| L38 | `13-nadie-me-ve-L38-ya-estaba.mp3` | Historia 2 | C9 | 77 | Observación; «Ya estaba ahí» con peso. |
| L39 | `13-nadie-me-ve-L39-le-dio-de-beber.mp3` | Historia 2 | C10 | 91 | Alivio; queda abierta en los dos puntos. |
| L40 | `13-nadie-me-ve-L40-cita-gn21-20.mp3` | Cita Gn 21:20 | C10 | 32 | Cita textual: sencilla y cálida. |
| L41 | `13-nadie-me-ve-L41-mira-lo-que-paso.mp3` | Lo que dice el texto | T1 | 40 | Tono de estudio, cercano. |
| L42 | `13-nadie-me-ve-L42-primero-la-vio.mp3` | Lo que dice el texto | T1 | 27 | Queda abierta en los dos puntos; después suena L22, reutilizado. |
| L43 | `13-nadie-me-ve-L43-segundo-oyo.mp3` | Lo que dice el texto | T1 | 24 | Queda abierta en los dos puntos; después suena L33, reutilizado. |
| L44 | `13-nadie-me-ve-L44-por-su-nombre.mp3` | Lo que dice el texto | T1 | 40 | Peso en «por su nombre». |
| L45 | `13-nadie-me-ve-L45-no-se-arreglo.mp3` | Lo que dice el texto | T2 | 134 | Honesta, sin consuelo fácil; las frases cortas con el mismo ritmo. |
| L46 | `13-nadie-me-ve-L46-no-estuvo-sola.mp3` | Lo que dice el texto | T2 | 26 | Con una pausa antes; despacio. |
| L47 | `13-nadie-me-ve-L47-quiza-hoy.mp3` | Lo que dice el texto | T3 | 74 | Vuelve al presente, a quien mira. |
| L48 | `13-nadie-me-ve-L48-sabe-tu-nombre.mp3` | Lo que dice el texto | T3 | 96 | Cálida y firme; «Y sabe cómo te llamas», casi sonriendo. |
| L49 | `13-nadie-me-ve-L49-para-estos-dias.mp3` | Para estos días | A1 | 154 | Invitación sencilla, sin tono de anuncio. |
| L50 | `13-nadie-me-ve-L50-remate.mp3` | Frase remate | R1 | 64 | Íntima y pausada, después de un silencio. Es reflexión, no cita. |

## Texto para copiar

**L01 · `13-nadie-me-ve-L01-gancho-grupo.mp3`**

```text
Son las once de la noche. El grupo tiene cuarenta mensajes nuevos. Tú escribiste algo hace dos horas… y nadie respondió.
```

**L02 · `13-nadie-me-ve-L02-gancho-primera-vez.mp3`**

```text
Y no es la primera vez.
```

**L03 · `13-nadie-me-ve-L03-gancho-nadie-te-ve.mp3`**

```text
Puedes estar rodeado de gente y aun así sentir que nadie te ve.
```

**L04 · `13-nadie-me-ve-L04-dolor-no-contar.mp3`**

```text
No es un drama. No es que te falte algo grave. Es otra cosa: es el cansancio de no contar.
```

**L05 · `13-nadie-me-ve-L05-dolor-lista.mp3`**

```text
De hablar, y que la conversación siga como si no hubieras dicho nada. De salir en la foto, pero en la orilla. De que te pregunten cómo estás… sin esperar la respuesta.
```

**L06 · `13-nadie-me-ve-L06-dolor-dios-tampoco.mp3`**

```text
Y con el tiempo, una idea se queda: si nadie me ve, quizá Dios tampoco.
```

**L07 · `13-nadie-me-ve-L07-puente-agar.mp3`**

```text
Hace miles de años, una mujer vivió algo así. Se llamaba Agar. Aunque casi nadie la llamaba por su nombre.
```

**L08 · `13-nadie-me-ve-L08-agar-sierva.mp3`**

```text
Agar era una sierva egipcia. Extranjera, en la casa de Abram y Sarai.
```

**L09 · `13-nadie-me-ve-L09-agar-dada.mp3`**

```text
Sarai no podía tener hijos, así que le dio a Abram su sierva, para tener un hijo por medio de ella.
```

**L10 · `13-nadie-me-ve-L10-agar-tension.mp3`**

```text
Agar quedó embarazada. Y la casa se llenó de tensión: Agar miró con desprecio a Sarai, y Sarai la afligió.
```

**L11 · `13-nadie-me-ve-L11-agar-sin-nombre.mp3`**

```text
Fíjate en algo. Cuando Sarai y Abram hablan de ella, nunca dicen su nombre. Dicen «mi sierva». «Tu sierva». Como si fuera una tarea, no una persona.
```

**L12 · `13-nadie-me-ve-L12-agar-huye.mp3`**

```text
Así que Agar huyó. Embarazada, por el desierto.
```

**L13 · `13-nadie-me-ve-L13-angel-halla.mp3`**

```text
Pero junto a una fuente de agua, en el camino de Shur, el ángel de Jehová la halló. Y lo primero que hizo fue llamarla por su nombre:
```

**L14 · `13-nadie-me-ve-L14-cita-gn16-8.mp3`**

```text
«Agar, sierva de Sarai, ¿de dónde vienes tú, y a dónde vas?»
```

**L15 · `13-nadie-me-ve-L15-primera-pregunta.mp3`**

```text
Es la primera vez en toda la historia que alguien le pregunta algo a ella. Alguien quería saber de dónde venía, y a dónde iba.
```

**L16 · `13-nadie-me-ve-L16-dijo-la-verdad.mp3`**

```text
Y ella dijo la verdad:
```

**L17 · `13-nadie-me-ve-L17-cita-gn16-8b.mp3`**

```text
«Huyo de delante de Sarai mi señora».
```

**L18 · `13-nadie-me-ve-L18-anuncio.mp3`**

```text
Entonces el ángel le anunció un hijo, y le dio su nombre:
```

**L19 · `13-nadie-me-ve-L19-cita-gn16-11.mp3`**

```text
«Llamarás su nombre Ismael, porque Jehová ha oído tu aflicción».
```

**L20 · `13-nadie-me-ve-L20-ismael-significa.mp3`**

```text
Ismael significa «Dios oye».
```

**L21 · `13-nadie-me-ve-L21-nombre-a-dios.mp3`**

```text
Y Agar hizo algo que nadie más hace en toda la Biblia: le puso nombre a Dios.
```

**L22 · `13-nadie-me-ve-L22-cita-gn16-13.mp3`**

```text
«Tú eres Dios que ve».
```

**L23 · `13-nadie-me-ve-L23-la-veia.mp3`**

```text
La mujer a la que nadie llamaba por su nombre… le dio un nombre a Dios. Porque descubrió que él la veía.
```

**L24 · `13-nadie-me-ve-L24-pasaron-anos.mp3`**

```text
Agar volvió, y nació Ismael. Pasaron los años.
```

**L25 · `13-nadie-me-ve-L25-sara-pide.mp3`**

```text
Sara también tuvo un hijo: Isaac. Y el día de la fiesta del niño, Sara vio a Ismael burlándose de él, y le pidió a Abraham que echara a la sierva y a su hijo.
```

**L26 · `13-nadie-me-ve-L26-despedida.mp3`**

```text
A Abraham le dolió mucho. Pero se levantó muy de mañana, le dio a Agar pan y un odre de agua, y la despidió.
```

**L27 · `13-nadie-me-ve-L27-otra-vez-desierto.mp3`**

```text
Otra vez el desierto. Esta vez, el de Beerseba. Y esta vez Agar no huía: la habían echado.
```

**L28 · `13-nadie-me-ve-L28-sin-agua.mp3`**

```text
Anduvo sin rumbo, hasta que se acabó el agua.
```

**L29 · `13-nadie-me-ve-L29-arbusto.mp3`**

```text
Entonces dejó al muchacho debajo de un arbusto, y se sentó lejos, a la distancia de un tiro de arco. No quería ver lo que iba a pasar.
```

**L30 · `13-nadie-me-ve-L30-lloro.mp3`**

```text
Y lloró.
```

**L31 · `13-nadie-me-ve-L31-has-llorado.mp3`**

```text
Si alguna vez has llorado donde nadie te ve, conoces ese lugar.
```

**L32 · `13-nadie-me-ve-L32-pero-el-texto.mp3`**

```text
Pero el texto dice:
```

**L33 · `13-nadie-me-ve-L33-cita-gn21-17.mp3`**

```text
«Y oyó Dios la voz del muchacho».
```

**L34 · `13-nadie-me-ve-L34-dios-oye-cumple.mp3`**

```text
El nombre que el ángel le había dado al niño años antes se cumplía ahí, en medio del desierto: Dios oye.
```

**L35 · `13-nadie-me-ve-L35-desde-el-cielo.mp3`**

```text
Y el ángel de Dios llamó a Agar desde el cielo. Otra vez, por su nombre:
```

**L36 · `13-nadie-me-ve-L36-cita-gn21-17b.mp3`**

```text
«¿Qué tienes, Agar? No temas».
```

**L37 · `13-nadie-me-ve-L37-abrio-los-ojos.mp3`**

```text
Entonces Dios le abrió los ojos, y vio una fuente de agua.
```

**L38 · `13-nadie-me-ve-L38-ya-estaba.mp3`**

```text
Fíjate: la fuente no apareció de la nada. Ya estaba ahí. Ella no podía verla.
```

**L39 · `13-nadie-me-ve-L39-le-dio-de-beber.mp3`**

```text
Agar llenó el odre y le dio de beber al muchacho. Y el relato sigue con una frase sencilla:
```

**L40 · `13-nadie-me-ve-L40-cita-gn21-20.mp3`**

```text
«Y Dios estaba con el muchacho».
```

**L41 · `13-nadie-me-ve-L41-mira-lo-que-paso.mp3`**

```text
Mira lo que pasó en estos dos capítulos.
```

**L42 · `13-nadie-me-ve-L42-primero-la-vio.mp3`**

```text
En el primero, Dios la vio:
```

**L43 · `13-nadie-me-ve-L43-segundo-oyo.mp3`**

```text
En el segundo, Dios oyó:
```

**L44 · `13-nadie-me-ve-L44-por-su-nombre.mp3`**

```text
Y las dos veces, la llamó por su nombre.
```

**L45 · `13-nadie-me-ve-L45-no-se-arreglo.mp3`**

```text
A Agar no se le arregló todo de un día para otro. Siguió siendo extranjera. La echaron de la casa. El desierto siguió siendo desierto.
```

**L46 · `13-nadie-me-ve-L46-no-estuvo-sola.mp3`**

```text
Pero no estuvo sola en él.
```

**L47 · `13-nadie-me-ve-L47-quiza-hoy.mp3`**

```text
Quizá hoy nadie te respondió en el grupo. Quizá en tu casa nadie pregunta.
```

**L48 · `13-nadie-me-ve-L48-sabe-tu-nombre.mp3`**

```text
Pero el Dios de Agar no mira tareas ni orillas de la foto. Mira personas. Y sabe cómo te llamas.
```

**L49 · `13-nadie-me-ve-L49-para-estos-dias.mp3`**

```text
Para estos días, te dejo una lectura: Génesis 16 y Génesis 21, en la app de Ismael. Léelos despacio. Y cuando llegues a la fuente, quédate un momento ahí.
```

**L50 · `13-nadie-me-ve-L50-remate.mp3`**

```text
Aunque nadie responda tu mensaje, hay Alguien que ya te escuchó.
```

## Registro de la voz

| Dato | Valor |
|---|---|
| Voz de Fish (nombre e ID) | Por elegir con la prueba del gancho |
| Plan de Fish | |
| Fecha de generación | |
| Derechos | Voz pública de Fish: la persona usuaria da por resuelto el permiso (decisión del 2026-11-20). Riesgo anotado: no está confirmado con Fish |
| Audios repetidos | |
