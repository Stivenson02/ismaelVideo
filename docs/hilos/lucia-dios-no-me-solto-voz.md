# HIST-006 · Guion de voz para Fish Audio (versión larga)

**Fuente:** guion v1 de la versión larga, `script-approved` por la persona usuaria (2026-11-22), con el ajuste de «una iglesia muy grande». El texto es el aprobado, sin cambios; solo está dividido en audios. **Herramienta:** [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/).

- **Voz recreada:** una voz sintética de mujer adulta, cálida y sobria, que **no imita a la persona real**. El video lo declara en pantalla y en el copy. Una sola voz para todo el video; las frases entre « » las dice la misma voz.
- **Total:** 508 palabras en **18 audios** (uno por tramo, el más largo de 273 caracteres, por debajo del límite de ~500 de Fish) → **~3 min 15 s** de voz.
- **Los Ecos no necesitan audios aparte:** se cortan de estos mismos audios cuando el video largo esté hecho (los tiempos por palabra salen de `*.words.json`). Ver el corte propuesto al final.

## Cómo generarlos

1. **Una sola voz y los mismos ajustes** (modelo, velocidad, estilo) en los 18 audios, en una misma sesión si puedes, para que el tono no cambie.
2. **Pega en Fish solo el texto del bloque**, sin el número ni las notas.
3. **Escucha antes de descargar:** ninguna palabra cambiada, pausas donde hay «…», y los números dichos en letras («diecisiete»). Si una toma falla, genera otra; no cambies el texto.
4. **Descarga** cada audio con el nombre exacto de la tabla en `public/assets/audio/narration/` (MP3 o WAV). No hace falta recortar silencios: los mido yo.
5. **Anota la voz** en el registro del final.

## Audios

| # | Archivo | Plano | Caracteres | Interpretación |
|---|---|---|---|---|
| L01 | `06-lucia-L01-gancho.mp3` | P1 | 61 | Cercana e íntima. Pausa en «…». «Dios no estaba» cae seco y bajo. |
| L02 | `06-lucia-L02-antes.mp3` | P2 | 188 | Cálida y sencilla, con cariño por sus papás. «Dejaron de interesarme» ligero, sin dramatizar. |
| L03 | `06-lucia-L03-ciudad.mp3` | P3 | 183 | Narrativa. «Sola» pequeño y vulnerable. La condición de la tía, en tono neutral. |
| L04 | `06-lucia-L04-vacios.mp3` | P4 | 139 | Más rápida, con filo en «rebelde». «Blanco… negro» con una media sonrisa. |
| L05 | `06-lucia-L05-tia.mp3` | P5 | 129 | La misma voz marca la diferencia: la tía con tono de consejo; ella, juvenil y desafiante. |
| L06 | `06-lucia-L06-novio.mp3` | P6 | 134 | Natural, sin juicio. «Nada más» breve. |
| L07 | `06-lucia-L07-lejania.mp3` | P6 | 213 | Baja la energía. «Dejé de sentir la presencia de Dios» lento. «Y yo ya no lo sentía» casi un susurro. |
| L08 | `06-lucia-L08-hambre.mp3` | P7 | 107 | Sube con ansia en «hambre». Cada «a otra» más cansada. «Dios no estaba» seco. |
| L09 | `06-lucia-L09-carrito.mp3` | P8 | 132 | Tranquila, como un recuerdo cotidiano. |
| L10 | `06-lucia-L10-otra-iglesia.mp3` | P8 | 273 | Más íntima. «Algo en mi tristeza» suave. «Toma el libro que te den» como un pensamiento rápido. |
| L11 | `06-lucia-L11-gozo.mp3` | P8 | 84 | Un destello de luz en «gozo» y vuelta a la pesadez en «seguía ahí». |
| L12 | `06-lucia-L12-cuarto.mp3` | P8 | 72 | Lenta. Pausa antes de «la leí». |
| L13 | `06-lucia-L13-encuentro.mp3` | P9 | 228 | Se va quebrando. «Me puse a llorar» frágil. La oración, entrecortada y sincera, sin gritar. |
| L14 | `06-lucia-L14-puerta.mp3` | P9 | 156 | Asombro suave. Silencio antes de «una puerta se abrió». «Obediente… obediente» casi un hilo de voz. |
| L15 | `06-lucia-L15-despues.mp3` | P10 | 224 | Cálida y agradecida. «Diecisiete años» con peso. «Mi esposo» tierno. |
| L16 | `06-lucia-L16-hogar.mp3` | P10 | 60 | Breve, serena, sonriente. |
| L17 | `06-lucia-L17-mensaje.mp3` | P11 | 153 | Más seria y humilde. «Ablandar mi corazón» despacio. |
| L18 | `06-lucia-L18-remate.mp3` | P11 | 67 | Frase de cierre: lenta, firme y cálida. Pausa breve antes. |

## Texto para copiar

**L01 · `06-lucia-L01-gancho.mp3`**

```text
Fui de iglesia en iglesia, buscando a Dios… y Dios no estaba.
```

**L02 · `06-lucia-L02-antes.mp3`**

```text
Yo nací en un hogar religioso, en un pueblo. Mis papás eran muy devotos y siempre me llevaban a la iglesia. Pero cuando llegué a la adolescencia, esas cosas de Dios dejaron de interesarme.
```

**L03 · `06-lucia-L03-ciudad.mp3`**

```text
Me fui a estudiar a una ciudad inmensa, sola. No conocía a nadie, solo a una prima y a una tía muy devota. Para quedarme en su casa había una condición: ir a misa los fines de semana.
```

**L04 · `06-lucia-L04-vacios.mp3`**

```text
Empecé a ir, a ser devota… pero por dentro sentía muchos vacíos. Y esos vacíos me volvieron rebelde. Si me decían blanco, yo escogía negro.
```

**L05 · `06-lucia-L05-tia.mp3`**

```text
Mi tía me decía: «Ahora el novio lo buscas en la iglesia». Y yo le contestaba: «Obvio que no. El novio lo busco donde yo quiera».
```

**L06 · `06-lucia-L06-novio.mp3`**

```text
Y terminé de novia con un compañero de la universidad. Él no conocía a Dios. Los dos salíamos de fiesta, a bares y a rumbas… nada más.
```

**L07 · `06-lucia-L07-lejania.mp3`**

```text
En mi vida emocional hice lo que me dio la gana, y durante unos dos años dejé de sentir la presencia de Dios. Cuando uno crece en un hogar cristiano, aprende a sentir a Dios con los sentidos. Y yo ya no lo sentía.
```

**L08 · `06-lucia-L08-hambre.mp3`**

```text
Hasta que empecé a sentir hambre de volver a Dios. Fui a una iglesia, y a otra, y a otra… y Dios no estaba.
```

**L09 · `06-lucia-L09-carrito.mp3`**

```text
En la cuadra de la casa de mi tía siempre había un carrito con cartillas. Yo pasaba por ahí todos los días y nunca le puse atención.
```

**L10 · `06-lucia-L10-otra-iglesia.mp3`**

```text
Pero un día salí hacia otra iglesia, una iglesia muy grande, con el corazón esperanzado, y algo en mi tristeza me hizo mirar ese carrito de otra manera. Pensé: «toma el libro que te den». Pasé, y el señor me entregó una cartilla. La guardé en mi bolso sin mirarla, y seguí.
```

**L11 · `06-lucia-L11-gozo.mp3`**

```text
En la iglesia sentí un gozo; algo se alegró en mí. Pero el vacío de Dios seguía ahí.
```

**L12 · `06-lucia-L12-cuarto.mp3`**

```text
Ya en mi cuarto vi el bolso: la cartilla se asomaba. La saqué, y la leí.
```

**L13 · `06-lucia-L13-encuentro.mp3`**

```text
Y cada palabra me recordaba ese tiempo lejos de Dios. Me puse a llorar. Me arrodillé y, entre lágrimas, le dije: «He hecho locuras. Pero si tú vuelves, de aquí en adelante seré obediente. Lo que tú me quieras decir, yo lo haré».
```

**L14 · `06-lucia-L14-puerta.mp3`**

```text
Sentí que Dios se paró a mi lado, y que una puerta se abrió. Sentí tanto calor que no podía parar de llorar. Solo le repetía: «Señor, obediente… obediente».
```

**L15 · `06-lucia-L15-despues.mp3`**

```text
De eso hace diecisiete años. Desde ese día, Dios ha restaurado todas las locuras que hice, y transformó mi hogar. Un año después, mi esposo, el mismo de la universidad, también conoció a Dios. Y un año más tarde nos casamos.
```

**L16 · `06-lucia-L16-hogar.mp3`**

```text
Hoy miro atrás y puedo decir que tengo un hogar maravilloso.
```

**L17 · `06-lucia-L17-mensaje.mp3`**

```text
Pero le pedí a Dios que siguiera conmigo, y entendí algo: tengo que ablandar mi corazón. Porque si mi corazón se endurece, cierro la puerta que Él abrió.
```

**L18 · `06-lucia-L18-remate.mp3`**

```text
Dios, al que escoge, no lo suelta hasta que termina lo que comenzó.
```

## Lo que no se graba

Son textos en pantalla, no voz: el título «Una puerta que se abrió», «Testimonio real · nombre cambiado · voz recreada» y la frase remate escrita.

## Corte propuesto para los Ecos (se confirma con la larga hecha)

Se arma con fragmentos exactos de los audios de arriba, sin generar nada nuevo. Meta: 50 a 60 s; si pasa de 60 s se quita el fragmento 7.

| Orden | Audio | Fragmento |
|---|---|---|
| 1 | L01 | completo |
| 2 | L03 | «Me fui a estudiar a una ciudad inmensa, sola.» |
| 3 | L04 | «Y esos vacíos me volvieron rebelde. Si me decían blanco, yo escogía negro.» |
| 4 | L07 | «En mi vida emocional hice lo que me dio la gana, y durante unos dos años dejé de sentir la presencia de Dios.» |
| 5 | L08 | «Hasta que empecé a sentir hambre de volver a Dios.» |
| 6 | L12 | completo |
| 7 | L13 | «Y cada palabra me recordaba ese tiempo lejos de Dios.» y la oración completa («Me arrodillé y…») |
| 8 | L14 | «Sentí que Dios se paró a mi lado, y que una puerta se abrió.» |
| 9 | L16 | completo |
| 10 | L18 | completo (frase remate) |

El Eco lleva su propio cierre: la frase remate y el sting de ~1 s.

## Registro de la voz (lo completas tú)

| Dato | Valor |
|---|---|
| Voz de Fish (nombre y enlace o ID) | «Colombiana-IA» (nombre tal como aparece en los archivos descargados); enlace o ID por anotar |
| Modelo / ajustes | Por anotar (no consta en los archivos). Medición de tiempos: `ismv_prep.py voz`, modelo `small`, 30 fps |
| Fecha de generación | 2026-11-25, entre las 14:59 y las 15:24 (los 18 audios) |
| Plan / cuenta (gratis o pago) | Por registrar (la persona indicó el 2026-11-20 que subió de plan la cuenta; no confirmado con Fish) |
| ¿Permite uso comercial? | La persona usuaria da por resuelto el permiso de las voces públicas de Fish que usa (decisión del 2026-11-20); anota aquí el riesgo si lo hay |
| Declaración de IA | «Narración con voz generada por IA» en el copy y «voz recreada» en pantalla |

## Después (preproducción)

**Hecho (2026-11-25):** los 18 audios están en `public/assets/audio/narration/` con sus nombres y su `.words.json` (2 min 46,8 s de voz sin pausas). La validación contra este guion y los tiempos por audio están en `lucia-dios-no-me-solto-recursos.md`, «Voz recibida». El comando siguiente ya se ejecutó:

Con los 18 archivos en `public/assets/audio/narration/`:

```bash
python tools/ismv_prep.py voz public/assets/audio/narration/06-lucia-L*.mp3
```

Eso deja un `.words.json` junto a cada audio con el inicio y fin de cada palabra. Con esos tiempos armo la hoja de animación. El texto de los subtítulos sale de este guion, no de la transcripción automática.
