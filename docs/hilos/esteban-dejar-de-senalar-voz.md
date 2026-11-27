# HIST-007 · Guion de voz (versión larga)

**Fuente:** guion v2 de la versión larga (2026-11-23): el v1 aprobado por la persona usuaria y leído y aprobado por Esteban y su familia, con el ajuste del cierre. El texto es ese, sin cambios; solo está dividido en audios. **Herramienta:** [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/), o grabación propia.

- **Una sola voz (decisión del 2026-11-22):** es la voz de Esteban contando su historia. Lo que dijeron otros va con palabras reportadas por la misma voz, y las frases entre « » las dice también ella.
- **La elige y la graba la persona usuaria, a mano (2026-11-23):** una voz **grave** de hombre mayor, cálida, serena y pausada, de acento latino neutro. Puede ser una voz de Fish (en pantalla y en el copy: «voz recreada») o la voz de la propia persona usuaria (en pantalla: algo como «voz de otra persona»). En ningún caso imita a Esteban.
- **Total:** 913 palabras en **24 audios** (uno por párrafo del guion, el más largo de 335 caracteres, por debajo del límite de ~500 de Fish) → **~5:51** de voz.
- **Ajuste del 2026-11-23:** E03 ya no dice edades: «con los años… me casé» y «tiempo después nació mi hija». Solo queda «a los veintiún años» en E02.
- **Los Ecos no necesitan audios aparte:** se arman después, con fragmentos exactos de estos mismos audios, cuando la larga esté producida y aprobada (los tiempos por palabra salen de `*.words.json`).

## Cómo generarlos

**Con Fish:**
1. **Una sola voz y los mismos ajustes** (modelo, velocidad, estilo) en los 24 audios, en una misma sesión si puedes, para que el tono no cambie.
2. **Pega en Fish solo el texto del bloque**, sin el número ni las notas.
3. **Escucha antes de descargar:** ninguna palabra cambiada, pausas donde hay «…» y los números dichos en letras («veintiún»). Si una toma falla, genera otra; no cambies el texto.
4. **Descarga** cada audio con el nombre exacto de la tabla en `public/assets/audio/narration/` (MP3 o WAV). No hace falta recortar silencios: los mido yo.
5. **Anota la voz** en el registro del final.

**Con tu voz:** sigue las instrucciones de grabación de [`../testimonios/README.md`](../testimonios/README.md) §2 (cuarto callado, celular a un palmo, una nota por audio con el nombre de la tabla). También sirve una sola grabación leyendo todo con una pausa entre audios; después se corta con `python tools/ismv_prep.py montar`.

## Audios

| # | Archivo | Plano | Caracteres | Interpretación |
|---|---|---|---|---|
| E01 | `07-esteban-E01-gancho.mp3` | P1 | 76 | Íntima y sobria. Pausa en «…». «Sin consultar a Dios» cae bajo y firme, sin reproche. |
| E02 | `07-esteban-E02-antes-iglesia.mp3` | P2 | 198 | Cálida y sencilla, con un orgullo humilde. «El Señor fue armando el camino» agradecido. |
| E03 | `07-esteban-E03-antes-familia.mp3` | P3 | 185 | Narrativa y afable. «Con los años» y «tiempo después» sin prisa, para que se sienta el paso del tiempo. «Mi hija» con ternura. |
| E04 | `07-esteban-E04-condenaba.mp3` | P4 | 240 | Más firme y seca, como quien se recuerda. «Solo señalaba y juzgaba» con pesar, sin dureza hacia nadie. |
| E05 | `07-esteban-E05-dano.mp3` | P4 | 92 | Lenta y humilde. Silencio breve al final. |
| E06 | `07-esteban-E06-hija.mp3` | P5 | 309 | Cálida en «mi hija». «Encontró el amor» suave. «Cometí un error» bajo y honesto. «Su soltería» con pesar leve. |
| E07 | `07-esteban-E07-ciego.mp3` | P6 | 190 | Satisfecha al principio. Pausa y baja la energía en «Pero yo estaba ciego». |
| E08 | `07-esteban-E08-rostro-apagado.mp3` | P7 | 214 | Más lenta y quieta. «Apagada» suave. «La maltrataba» sobrio, sin dramatizar. «Lo escondió siempre» con pena. |
| E09 | `07-esteban-E09-llanto.mp3` | P8 | 238 | Se va quebrando, sin dramatizar. «Y la comprendí. No la condené.» lento y con alivio. Lo último, casi un susurro. |
| E10 | `07-esteban-E10-apoyo.mp3` | P8 | 87 | Breve y serena. «Por primera vez» con peso. |
| E11 | `07-esteban-E11-tape.mp3` | P9 | 204 | Interior, tensa y honesta. «Esto está mal» como un pensamiento. «Lo tapé debajo de la alfombra» bajo y con vergüenza. |
| E12 | `07-esteban-E12-consejerias.mp3` | P9 | 157 | Seca y cansada. «Que lucharan» sin dureza. |
| E13 | `07-esteban-E13-joven.mp3` | P10 | 250 | Natural, casi neutral. «No quise involucrarme» con cautela. El pensamiento entre « » esperanzado. |
| E14 | `07-esteban-E14-no-paso.mp3` | P11 | 259 | «No pasó» seco. Los hechos, sobrios. «Y no fui a su boda» bajo y con pesar. |
| E15 | `07-esteban-E15-nieto.mp3` | P12 | 118 | Una alegría pequeña y después una sombra: «tristeza» más baja. |
| E16 | `07-esteban-E16-casa.mp3` | P13 | 219 | Narrativa. «Una escena triste» quedo. «Con los ojos rojos de tanto llorar» suave. |
| E17 | `07-esteban-E17-perdon.mp3` | P13 | 195 | Más lenta. «Otra vez me pidió perdón» con ternura. «Aquí, al menos, tenía comida» casi quebrado. |
| E18 | `07-esteban-E18-decision.mp3` | P14 | 283 | Se ablanda. «No la condené: la comprendí» con calma. «El corazón se me partía» quebrado y suave. «Quizás no fui…» humilde. |
| E19 | `07-esteban-E19-ojos.mp3` | P15 | 251 | Asombro suave. «Dios me abrió los ojos» cálido y claro. Las tres frases «A dejar…» como una letanía, lentas. |
| E20 | `07-esteban-E20-hoy.mp3` | P16 | 212 | Cálida y agradecida. «Pasó mucho tiempo» con pausa. «Una princesa hermosa» con sonrisa. «Yo oro por ese matrimonio» íntimo. |
| E21 | `07-esteban-E21-consulto.mp3` | P17 | 335 | Serena y firme, en presente. «Consulto a Dios» claro. «Así como comprendí a mi hija en sus dos divorcios» con ternura. |
| E22 | `07-esteban-E22-mananas.mp3` | P18 | 226 | Más ligera, con una sonrisa en «Es curioso». «Dios ya habló» con asombro sencillo. «Más allá de lo que mis ojos pueden ver» lento. |
| E23 | `07-esteban-E23-camino.mp3` | P19 | 61 | Humilde y firme, como una promesa sencilla. Silencio después. |
| E24 | `07-esteban-E24-remate.mp3` | P20 | 45 | Frase de cierre: lenta, cálida y serena. Pausa breve antes. |

## Texto para copiar

**E01 · `07-esteban-E01-gancho.mp3`**

```text
Yo aconsejaba a parejas con la Biblia en la mano… pero sin consultar a Dios.
```

**E02 · `07-esteban-E02-antes-iglesia.mp3`**

```text
Soy pastor de una iglesia pequeña. La empecé muy joven, a los veintiún años, más o menos. Desde niño supe que tenía el llamado, y empecé solo, con muy pocas personas. El Señor fue armando el camino.
```

**E03 · `07-esteban-E03-antes-familia.mp3`**

```text
Con los años, dentro de esa congregación conocí a mi esposa y me casé. Tiempo después nació mi hija. Mi iglesia ya estaba bien puesta, y así como crecía mi hija, crecía mi congregación.
```

**E04 · `07-esteban-E04-condenaba.mp3`**

```text
Durante mucho tiempo prediqué y condené el divorcio. Cuando llegaban parejas a pedirme consejo, yo no le consultaba al Señor. Estaba firme en mis creencias. Me llenaba de Biblia en los lugares donde eso es pecado, y solo señalaba y juzgaba.
```

**E05 · `07-esteban-E05-dano.mp3`**

```text
No sé a cuántas personas les hice daño, dando mi punto de vista humano sin consultar a Dios.
```

**E06 · `07-esteban-E06-hija.mp3`**

```text
Mi hija creció en la fe, en el hogar de la iglesia. Canta muy bien, y toca el piano de una manera hermosa. Muy joven, encontró el amor. Y yo cometí un error: querer que los hijos de la congregación se enamoren y se casen muy jóvenes, solo porque creemos que está bien. Siento que no la dejé vivir su soltería.
```

**E07 · `07-esteban-E07-ciego.mp3`**

```text
Se casó con un joven de una iglesia amiga. Yo lo vi muy bien, y estábamos muy contentos. Pero yo estaba ciego: no veía lo que quería mi hija, sino lo que quería yo, como pastor y como líder.
```

**E08 · `07-esteban-E08-rostro-apagado.mp3`**

```text
A los tres años de casada, mi hija tenía la cara apagada. Y yo no me daba cuenta: día a día, su rostro se iba apagando. Su esposo la maltrataba, y ella lo escondió siempre, por miedo a que yo condenara el divorcio.
```

**E09 · `07-esteban-E09-llanto.mp3`**

```text
Hasta que un día llegué de la iglesia y encontré a mi esposa, y a mi hija, rota en llanto, pidiéndome que la entendiera. Yo no podía dejar de mirar su rostro. Y la comprendí. No la condené. Y vi en sus ojos el error que yo había cometido.
```

**E10 · `07-esteban-E10-apoyo.mp3`**

```text
La apoyé en su divorcio. Por primera vez, vi de cerca eso que yo tanto había condenado.
```

**E11 · `07-esteban-E11-tape.mp3`**

```text
Pero mi corazón seguía en desacuerdo. Algo en mí me decía: «esto está mal». Y por el bien físico de mi hija, lo dejé pasar. Lo tapé debajo de la alfombra. Quise esconderlo, y seguí condenando a los demás.
```

**E12 · `07-esteban-E12-consejerias.mp3`**

```text
En las consejerías ya no pensaba en mi hija ni en lo que ella había vivido. Seguí juzgando, y exigiéndoles a las parejas que no se divorciaran: que lucharan.
```

**E13 · `07-esteban-E13-joven.mp3`**

```text
Dos años más tarde, mi hija conoció a un joven de la universidad que no creía en Dios. Yo lo vi bien. No quise involucrarme: cuando lo hice, mi hija sufrió. Y pensé: «cuando entre en la familia, lo convertiré; o mi hija lo llevará al camino de Dios».
```

**E14 · `07-esteban-E14-no-paso.mp3`**

```text
No pasó. Yo pensaba que mi hija se alejaba de Dios. Llevó una vida de fiestas. Ella tenía claro que, si algún día tenía hijos, los tendría casada. Y al poco tiempo se casó otra vez. Yo no estaba de acuerdo con esa relación ni con esa vida, y no fui a su boda.
```

**E15 · `07-esteban-E15-nieto.mp3`**

```text
Después quedó embarazada, y me hice abuelo. Sentí alegría, y también tristeza, porque yo veía ese mundo lejos de Dios.
```

**E16 · `07-esteban-E16-casa.mp3`**

```text
El niño creció. Un día, mi hija lo trajo a la casa para que lo cuidáramos un tiempo. A la semana lo llevé de vuelta, y al entrar vi una escena triste: la casa desorganizada, y mi hija con los ojos rojos de tanto llorar.
```

**E17 · `07-esteban-E17-perdon.mp3`**

```text
Otra vez me pidió perdón, y me contó: su esposo se iba y pasaba días sin que lo vieran. A veces daba dinero; a veces, no. Por eso dejaba al niño con nosotros: porque aquí, al menos, tenía comida.
```

**E18 · `07-esteban-E18-decision.mp3`**

```text
Ella quería divorciarse otra vez. No la condené: la comprendí. A mi cabeza volvieron todas las cosas que yo atendía y condenaba, y el corazón se me partía de ver a una mujer tan vulnerable. Quizás no fui el líder que pensaba ser. La apoyé, y los dos aprendimos a darle tiempo a Dios.
```

**E19 · `07-esteban-E19-ojos.mp3`**

```text
Mi hija se divorció por segunda vez. Y ahí, Dios me abrió los ojos. A dejar de juzgar, porque solo soy un humano que no ve a las personas, que no entiende su dolor. A dejar de ver las cosas como yo las veo. Y a aconsejar como Dios me diga que lo haga.
```

**E20 · `07-esteban-E20-hoy.mp3`**

```text
Pasó mucho tiempo. Hoy mi hija está casada otra vez, con un hombre que se llama como un rey de la Biblia. Mi nieto ya es un adolescente, y tengo una nieta pequeña, una princesa hermosa. Yo oro por ese matrimonio.
```

**E21 · `07-esteban-E21-consulto.mp3`**

```text
Hoy, antes de dar cualquier consejo, antes de juzgar o de pensar lo que yo pienso en mi carne, consulto a Dios. Cada día me armo con sus enseñanzas, y le pido que sea Él quien hable y quien guíe por mí. Que, si es su voluntad, yo pueda entender a las personas y lo que están viviendo, así como comprendí a mi hija en sus dos divorcios.
```

**E22 · `07-esteban-E22-mananas.mp3`**

```text
Es curioso: leo en mis mañanas, y cuando ese mismo día me llega una consejería, Dios ya habló, y ya sé cómo guiar. Y cuando son programadas, leo el caso, investigo, y leo tratando de ver más allá de lo que mis ojos pueden ver.
```

**E23 · `07-esteban-E23-camino.mp3`**

```text
Yo solo seguiré el camino de Dios, y su consejo en la Biblia.
```

**E24 · `07-esteban-E24-remate.mp3`**

```text
Ser comprensivo es algo que Dios formó en mí.
```

## Lo que no se graba

Son textos en pantalla, no voz: el título «Dejé de señalar», «Testimonio real · nombre cambiado · voz recreada» (o «voz de otra persona»), «Pantallas de la app de Ismael» y la frase remate escrita.

## Registro de la voz (lo completas tú)

| Dato | Valor |
|---|---|
| Voz (Fish: nombre y enlace o ID · o «voz propia de …») | Fish: «voz de locutor K» (nombre tomado de los archivos descargados; falta el enlace o ID) |
| Modelo / ajustes | Por anotar |
| Fecha de generación o grabación | 2026-11-23: E01–E07 a las 16:35–16:41, E08–E24 a las 17:10–17:21, E12 a las 17:30 y el nuevo E20 a las 20:48 (ver abajo) |
| Plan / cuenta de Fish (gratis o pago) | Por anotar |
| ¿Permite uso comercial? | La persona usuaria da por resuelto el permiso de las voces públicas de Fish que usa (decisión del 2026-11-20); anota aquí el riesgo si lo hay |
| Declaración en pantalla y en el copy | «voz recreada» y «Narración con voz generada por IA» (Fish), o «voz de otra persona» (voz propia) |

## Después (preproducción)

Con los 24 archivos en `public/assets/audio/narration/`:

```bash
python tools/ismv_prep.py voz public/assets/audio/narration/07-esteban-E*.mp3
```

Eso deja un `.words.json` junto a cada audio con el inicio y fin de cada palabra. Con esos tiempos armo la hoja de animación. El texto de los subtítulos sale de este guion, no de la transcripción automática.

**Hecho el 2026-11-23:** los 24 audios llegaron y se midieron (5:51,1 de video). Detalle en [`preproduccion`](esteban-dejar-de-senalar-preproduccion.md) §5.

**E20 se rehízo el mismo día.** El primer audio decía el nombre real del esposo, que la historia protege, en lugar de «con un hombre que se llama como un rey de la Biblia». Ese audio y su transcripción quedan en `art-inbox/hist-007/_voz-descartada/` (fuera de git) y no se usan. El nuevo dice el texto exacto del bloque E20.
