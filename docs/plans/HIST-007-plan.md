# Plan de producción — HIST-007

**Historia:** Testimonio — Esteban: Dejé de señalar
**Documento fuente:** `docs/testimonios/esteban-dejar-de-senalar.md`. Brief "Preparación para plan — HIST-007 (animatic)" (2026-11-23).
**Estado:** `plan-approved` (2026-11-23), por la persona: «apruebo el plan, ejecútalo con la música». Incluye el ajuste de música y efectos (ver «Ajuste aprobado: música y efectos»). **Ajustes del review-01 ejecutados (2026-11-24): `review-02`** (ver «Ejecución de los ajustes del review-01»). **`review-02` aprobado por la persona (2026-11-24)** y pasado a video final (ver «Aprobación y video final»).
**Objetivo:** `animatic` de revisión de la **versión larga (YouTube)**, con piezas por capas y sprites aprobadas para animatic y los 24 audios de Fish como voz de referencia. No es video final ni publicable.
**Formato:** 1080 × 1920, 30 fps, H.264. **10 534 cuadros (5:51,1)** = 10 504 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v2 aprobado en una composición Remotion nueva, `EstebanDejeDeSenalar`. Es el **primer testimonio** que se produce y el más largo hasta ahora. Usa la técnica estándar de HIST-004:

- fondos multiplano con parallax;
- sprites cortados a 12 fps y anclados a la voz medida;
- efectos de luz en Remotion.

Además, trae una novedad: el **inserto de la app de Ismael**, animado en vivo con los componentes de `src/video/brand/app/`.

El animatic sirve para revisar el ritmo de casi seis minutos, la armonía del tono, la dignidad de la hija, la sincronía entre voz y gesto, la lectura en móvil, el inserto de la app y el bucle visual del despacho. La fuente de los tiempos es la hoja de animación (`docs/testimonios/esteban-dejar-de-senalar-preproduccion.md` §6); este plan la convierte en tareas.

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Enfoque B con el giro de A y guion v1 `script-approved` (2026-11-22), leído y aprobado por Esteban y su familia; ajuste v2 del cierre (2026-11-23).
  - Las 48 imágenes y las pantallas de la app (APP-1 y APP-2, `final`), aprobadas el 2026-11-23.
  - Piezas de preproducción aprobadas para el animatic (2026-11-23), con las observaciones de la preproducción §3–§4.
  - Hoja de animación y voz medida (24 `*.words.json`, con el E20 nuevo).
  - Símbolo oficial y sting corto (`IsmaelSting`), ya en uso desde HIST-004.
- **Reglas:**
  - `AGENTS.md` y `docs/FLUJO-DE-TRABAJO.md`.
  - `docs/DIRECCION-VISUAL.md`: zonas seguras de ~250 px arriba, ~670 px abajo y ~120 px a la derecha, y la línea de testimonios.
  - `docs/testimonios/README.md`: la app solo en el presente del narrador.
  - `docs/technical/ANIMACION-POR-CAPAS.md` §6.
- **No se hace en este animatic:**
  - música ni efectos (no hay pistas con licencia; ver "Audio");
  - bocas animadas (Esteban narra en off);
  - ampliar las hojas ×2;
  - portada;
  - cambios al guion, a la voz o a las piezas;
  - los Ecos;
  - publicación.

  No se cambia nada visible de HIST-001, HIST-002 ni HIST-004: los cambios de `src/video/stage/` son opcionales y aditivos.

## Estado de assets y límites que el plan respeta

- **Fondos por capas** (`*.layers.json`): los cinco miden **1440 × 2560**, con dos capas.

  | Fondo | Ruta | Capas y profundidad `p` |
  |---|---|---|
  | F1 iglesia pequeña | `backgrounds/hist-007-iglesia-pequena/` | l0 0,3 · l1 1,0 |
  | F2 despacho | `backgrounds/hist-007-despacho/` | l0 0,4 · l1 1,0 |
  | F3 sala del pastor | `backgrounds/hist-007-sala-pastor/` | l0 0,4 · l1 1,0 |
  | F4 sala de la hija | `backgrounds/hist-007-sala-hija/` | l0 0,4 · l1 1,0 |
  | F5 patio de hoy | `backgrounds/hist-007-patio-hoy/` | l0 0,4 · l1 1,0 (poco parallax) |

  - El zoom de cobertura es exactamente 0,75, así que **con `zr` 1,0 no hay holgura para paneos**. Como en HIST-004, `zr` es el zoom relativo a la cobertura. Cada plano con paneo o parallax lateral arranca en `zr` ≥ 1,08, que da unos ±65 px de lienzo. La hoja escribe `z 1,00` para el encuadre base; aquí se lee como `zr` 1,00 y, si el plano pide paneo, se sube al mínimo necesario.
  - Las profundidades salen de la preproducción, porque el manifiesto trae `depth: null`.
- **Sprites** (`*.set.json`):
  - Cuadros de 512 × 768 en todas las hojas, salvo `esteban-s3` y `hija-joven-s1`, que miden 418 × 627.
  - El ancla es el centro inferior de la figura. En `esteban-s1` y `esteban-s6` toca el borde inferior del lienzo: el medio cuerpo se corta allí, y el ancla se pone 40–90 px por debajo del borde del cuadro.
  - Un medio cuerpo de ~1150–1250 px en pantalla equivale a `k` ≈ 1,6 en las hojas de 512 (figura de ~740 px de alto) y ≈ 2,0 en las de 418 (~605 px).
  - Para que Esteban tenga el mismo tamaño en todos sus sets, `k` se calcula con la altura del `bbox` de cada uno. Lo mismo para la hija joven entre `s1` y `s2`.
- **Props:**
  - `alfombra.png` y `biblia.png` miden 1024 × 1536, con alfa.
  - `boda.png` es opaca, de 941 × 1672, y se usa como fondo a pantalla completa.
  - `cong` y `piano` son sets de 512 × 768.
- **Límites aceptados por la persona** (preproducción §3):
  - Las hojas se ven blandas: se amplían de 1,6 a 2 veces.
  - PAREJA-S1 tiene un salto de redibujo en `bajan` y `aprietan`. Se cambia con un fundido de 3–4 cuadros o en un reencuadre.
  - EP-S3 lleva un fundido de 3 cuadros entre `humedece` y `baja`.
  - En FAM-S1 casi no se usa el `parpadeo`.
  - CONG cambia de grupo con fundidos de 6 cuadros.
  - El nieto cambia de pelo entre NN y FAM.
  - F5 tiene poco parallax.
- **Audio:**
  - 24 MP3 de Fish («voz de locutor K») como voz de referencia. El permiso de las voces públicas de Fish lo dio por resuelto la persona (2026-11-20); falta anotar el ID de la voz y el plan.
  - El sting corto (`ismael-outro-sting-short.wav`) ya existe.
  - **Sin música ni efectos:** no hay pistas registradas en `docs/youtube/MUSICA.md`. Las entradas de la cama de piano y de S09, S10, S13 y S14 quedan anotadas en `shots.ts` como comentarios, para sumarlas cuando haya licencia.
  - La composición lleva la etiqueta "ANIMATIC DE REVISIÓN · SIN MÚSICA".

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra. Los cuadros se copian como constantes TypeScript, como en HIST-004. La voz está completa, así que se descarta leer los `*.words.json` al renderizar.

| Clip | Archivo `07-esteban-…` | Entra | Última palabra | Duración de la Sequence |
|---|---|---:|---:|---:|
| E01 | `E01-gancho.mp3` | 6 | 137 | 137 |
| E02 | `E02-antes-iglesia.mp3` | 163 | 597 | 440 |
| E03 | `E03-antes-familia.mp3` | 615 | 1016 | 407 |
| E04 | `E04-condenaba.mp3` | 1037 | 1510 | 479 |
| E05 | `E05-dano.mp3` | 1526 | 1692 | 172 |
| E06 | `E06-hija.mp3` | 1734 | 2381 | 653 |
| E07 | `E07-ciego.mp3` | 2402 | 2803 | 407 |
| E08 | `E08-rostro-apagado.mp3` | 2824 | 3309 | 491 |
| E09 | `E09-llanto.mp3` | 3330 | 3866 | 542 |
| E10 | `E10-apoyo.mp3` | 3884 | 4059 | 181 |
| E11 | `E11-tape.mp3` | 4083 | 4547 | 470 |
| E12 | `E12-consejerias.mp3` | 4563 | 4862 | 305 |
| E13 | `E13-joven.mp3` | 4886 | 5427 | 547 |
| E14 | `E14-no-paso.mp3` | 5448 | 6011 | 569 |
| E15 | `E15-nieto.mp3` | 6032 | 6310 | 284 |
| E16 | `E16-casa.mp3` | 6331 | 6773 | 448 |
| E17 | `E17-perdon.mp3` | 6797 | 7244 | 453 |
| E18 | `E18-decision.mp3` | 7265 | 7882 | 623 |
| E19 | `E19-ojos.mp3` | 7908 | 8443 | 541 |
| E20 | `E20-hoy.mp3` (el nuevo) | 8479 | 8945 | 472 |
| E21 | `E21-consulto.mp3` | 8969 | 9666 | 703 |
| E22 | `E22-mananas.mp3` | 9687 | 10197 | 516 |
| E23 | `E23-camino.mp3` | 10221 | 10335 | 120 |
| E24 | `E24-remate.mp3` | 10371 | 10468 | 103 |

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara, la luz y los textos de cada plano están en la hoja (§6 de la preproducción) y se copian tal cual a `shots.ts`. Los planos de la hoja se parten en **sub-planos** (una `Sequence` cada uno) donde hay insertos o cambios de encuadre.

| Tramo | Sub-plano | Cuadros | Voz | Fondo y recursos | Cámara / transición |
|---|---|---|---|---|---|
| **Gancho** | p01 | 0–158 | E01 | F2 de día; `esteban-s1` con la Biblia (sostiene → señala en 58 → firme en 103) y `pareja-s1` en primer término (bajan en 75 con fundido de 3 cuadros, aprietan en 109) | Push-in `zr` 1,00 → 1,08. Corte al pasado |
| **Puente** | p02 | 159–610 | E02 | F1 de día; `esteban-joven-s1` ante la puerta; `cong-cuatro` entra con fundido en 497; rayo cálido (`shaft`) desde 548 | Push-in a la puerta 1,00 → 1,10 y parallax de +40 px (360–520). Fundido cruzado de 10 cuadros |
| Antes | p03 | 611–1032 | E03 | F1 de mañana; `esposa-s1` entra en 694; `cong` nueve → quince → veinticinco (776, 880, 979; fundido de 6); luz cálida en «nació mi hija» (799–815) | Parallax lateral −60 → +60 a `zr` 1,08. Corte |
| Condenaba | p04 | 1033–1729 | E04 + E05 | F2 más frío; `esteban-s1` y `pareja-s1`; desde 1526, más cerrado sobre Esteban; **sin app** | Push-in y reencuadre a la pareja en 1147; silencio de 1698 a 1729. Corte seco |
| La hija | p05a | 1730–1886 | E06 | F3 de tarde; `hija-joven-s2` al piano | Push-in 1,00 → 1,08 |
| | p05b | 1887–1966 | E06 | Inserto de `piano` (reposan → grave → agudo → acorde) sobre F3 desenfocado | Fijo. Corte |
| | p05c | 1967–2397 | E06 | F3; `hija-joven-s1` (luz); la luz baja en «cometí un error» (2051–2069) | `zr` 1,05; acercamiento a la hija 1,05 → 1,12 (2315–2381). Corte seco |
| Ciego | p06a | 2398–2496 | E07 | `boda.png` a pantalla completa | Ken Burns 1,00 → 1,06. Corte |
| | p06b | 2497–2819 | E07 | F3; `esteban-s2` (contento, asiente, mira) | En 2598, desaturación de todo el plano en 20 cuadros y acercamiento al rostro 1,00 → 1,12. Corte |
| **Giro** | p07 | 2820–3325 | E08 | F3; `hija-joven-s1` luz → pequeña → seria → apagada. Desaturación de la figura, de 0 a −60 % (2909–3080). Sombra en la pared desde 3127, **sin figura** | Push-in 1,00 → 1,10, más cerrado desde 3188. Corte |
| **Clímax 1** | p08a | 3326–3600 | E09 | F3 frío; `esposa-s1` y `hija-joven-s1` lloran; `esteban-s3` entra en 3356 | Plano conjunto |
| | p08b | 3601–3721 | E09 | Primer plano de `esteban-s3` (humedece 3634, baja 3679 con fundido de 3) | Fijo, con deriva leve |
| | p08c | 3722–3883 | E09 | Primer plano de la hija; desde ~3790, los dos (él a su lado, `cierra` en 3813) | La luz pasa de fría a cálida (3722–3846) |
| | p08d | 3884–4078 | E10 | Los tres juntos, con luz cálida; `esposa-s1` consuela | Push-in 1,00 → 1,06. Corte |
| **Re-gancho** | p09a | 4079–4383 | E11 | F2; `esteban-s4` (pensativo, culpa en «esto está mal», suspira); **sin app** | Plano medio |
| | p09b | 4384–4452 | E11 | Inserto de `alfombra`, cerrado | Empujón leve |
| | p09c | 4453–4562 | E11 | F2; `esteban-s4` | Corte seco |
| | p09d | 4563–4881 | E12 | F2; `esteban-s1` y `pareja-s1` como en el gancho, más cerrados | Cortes secos. Corte |
| Segunda vez | p10 | 4882–5443 | E13 | F3; `esteban-s4`; el joven **no se dibuja**; el pensamiento va en cursiva (5273–5430) | Push-in 1,00 → 1,12 y reencuadre de +40 px en 5071. Corte |
| | p11a | 5444–5791 | E14 | F3; `esteban-s5` (tenso, aparta, cruza) | Plano medio |
| | p11b | 5792–5870 | E14 | `boda.png` desaturada | Se aleja 1,06 → 1,00 |
| | p11c | 5871–6027 | E14 | F3; `esteban-s5` tenso; «y no fui a su boda» en un plano más abierto y quieto (5979) | Corte |
| | p12 | 6028–6326 | E15 | F3; `esteban-s6` (sonríe, lejos, apaga) | Micro push-in 1,00 → 1,05. Corte |
| La casa | p13a | 6327–6572 | E16 | F4 de noche, desenfocado; `nieto-nino-s1` (tímido, sonríe, triste) | Medio cuerpo cerrado |
| | p13b | 6573–7260 | E16 + E17 | F4 de noche, frío; `hija-adulta-s1` (cansada, llora, vergüenza, rota); `esteban-s3` angustia en contraplano desde 7098 | Entrada por la puerta 1,00 → 1,10 (6573–6690) y plano/contraplano; silencio de 6779 a 6796. Corte |
| | p14 | 7261–7903 | E18 | F4; `esteban-s3` y `hija-adulta-s1`; la lámpara cálida se enciende en 7780 | Plano medio de los dos; primer plano de Esteban (7435–7650). Corte |
| **Enseñanza** | p15 | 7904–8474 | E19 | F3; `esteban-s7` (baja, levanta, abre en «me abrió los ojos», serena); luz por la ventana (`shaft` y gradación cálida, 7991–8050); **sin app** | Micro push-ins de +0,03 en 8077, 8284 y 8371. Fundido de 15 cuadros a luz dorada |
| Hoy | p16 | 8475–8964 | E20 | F5 dorado; `familia-hoy-s1`, `hija-adulta-s2` y `esteban-s8` (ora en 8901, con anticipación) | Push-in 1,00 → 1,08; reencuadre suave al esposo (8611–8690); paneo a Esteban (8875–8895). Corte |
| Cómo aconseja | p17a | 8965–9225 | E21 | F2 de mañana (gradación cálida); `esteban-s8` (serena, asiente en «consulto a Dios») | Push-in lento |
| | p17b | 9226–9288 | E21 | Inserto de `biblia` abierta en el escritorio | Fijo |
| | p17c | 9289–9682 | E21 | F2 de mañana; `esteban-s8` | Push-in hasta 1,10. Corte suave |
| **App** | p18a | 9683–9970 | E22 | F2 de mañana; `esteban-s9` (lee, sonríe, ajusta). **Inserto de la app de 9730 a 9919** (ver tarea 5) | «Pum» al celular en 9730 y regreso en 9919 |
| **Bucle** | p18b | 9971–10216 | E22 | F2 de mañana; `pareja-s2` (calma, asiente, respira) y `esteban-s8` asiente: escucha | Mismo encuadre que p01. Corte |
| Camino | p19 | 10217–10366 | E23 | F2 de mañana; `esteban-s8` serena; la Biblia en el escritorio | Push-in 1,00 → 1,05; silencio de 10341 a 10370 |
| **Remate** | p20 | 10367–10503 | E24 | F2 de mañana; `esteban-s8` serena, parpadeo en 10428 | Fija, con deriva leve |
| **Sting** | — | 10504–10533 | — | Símbolo claro y sting corto sobre el último cuadro de p20, sin negro | Fin |

**Nadie mueve la boca:** Esteban narra en off y ningún personaje habla en cuadro. **Los esposos anteriores de la hija no se dibujan:** el maltrato se cuenta con el rostro de ella, la desaturación y la sombra en la pared.

## Textos en pantalla (para `story.ts`)

El texto sale del guion de voz (`docs/testimonios/esteban-dejar-de-senalar-voz.md`), nunca de la transcripción.

- **Subtítulos:** una frase por bloque, o media si es larga, entrando en la primera palabra de cada frase según su `.words.json`. Cada bloque dura hasta el siguiente, con un máximo de 200 cuadros, y se apaga en los silencios.
  - Se generan con un script local de un solo uso, que no se agrega al repositorio: alinea las frases del guion con las palabras medidas y el resultado se copia como constantes.
  - Los pensamientos entre « » («esto está mal» en E11 y «cuando entre en la familia, lo convertiré…» en E13) van **en cursiva**.
- **Textos sin voz:**
  - Título **«Dejé de señalar»** de 0 a 90, visible desde el cuadro 0, en la franja alta, por debajo de los 250 px.
  - **«Testimonio real · nombre cambiado · voz recreada»**, pequeño, de 12 a 150 y de 10428 a 10503.
  - **«Pantallas de la app de Ismael»**, pequeño, de 9738 a 9918.
  - **La frase remate escrita**, «Ser comprensivo es algo que Dios formó en mí.», de 10371 a 10503, en la franja alta, como la enseñanza de HIST-004. Mientras está en pantalla no hay subtítulo, para que no se repita.
- **Colocación:**
  - Los subtítulos van por encima del tercio inferior: su línea base no baja de y ≈ 1250.
  - Nada entra en las franjas de 250 px arriba ni de 120 px a la derecha.

## Tareas, en orden

### 1. `AUDIO`: comprobación de la voz
- Confirmar que los 24 `*.words.json` coinciden con el guion de voz, salvo los errores ya conocidos de la transcripción automática («aparejas», «conocía mi esposa», «secasen», «pidiendo me»).
- Confirmar que E20 es el nuevo (15,99 s; dice «con un hombre que se llama como un rey de la Biblia»).
- Si un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/testimonios/esteban-dejar-de-senalar/story.ts`. Los testimonios tienen su propia carpeta y no se mezclan con los episodios bíblicos.
- Contenido:
  - `clips`, con archivo, inicio y duración según la tabla de medición;
  - `SCENE_FRAMES` = 10504, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 10534;
  - los beats `hook`, `before-church`, `before-family`, `condemned`, `daughter`, `blind`, `faded`, `tears`, `covered`, `counsel`, `young-man`, `no-wedding`, `grandson`, `house`, `understood`, `eyes-opened`, `today`, `consult`, `mornings`, `path`, `closing` y `sting`, con su narración literal y su audio;
  - `captions`, con la marca de cursiva para los pensamientos;
  - `onScreen`: título, aviso, letrero de la app y frase remate.
- Solo texto, tiempos y referencias; ninguna decisión visual.

### 3. `CODE`: ajustes aditivos del escenario (`src/video/stage/layered.tsx`)
Todos son campos opcionales. Sin ellos, HIST-002 y HIST-004 se dibujan igual que hoy.
- **`FigureLayer.dissolve`** (cuadros): en cada corte, el cuadro anterior se desvanece encima del nuevo durante ese número de cuadros. Se usa en PAREJA-S1 (3–4), en el paso de EP-S3 de `humedece` a `baja` (3) y en CONG (6).
- **`FigureLayer.grade`** y **`LayeredShot.grade`** (`Keys`, 0–1): desaturación con `filter: saturate(1 − g)`, por figura o para todo el plano. La de la figura se usa para la hija en p07 (hasta 0,6). La del plano, para «ciego» en p06b y la boda en p11b.
- **`Light.radius`** acepta también `Keys`, para la sombra que crece en la pared (p07): una luz oscura con `blend: 'normal'`, sin figura.

### 4. `CODE`: planos (`shots.ts`)
- Crear `src/video/testimonios/esteban-dejar-de-senalar/shots.ts` con los sub-planos de la tabla, según la hoja de §6.
  - Los sets se declaran como `SpriteSet` copiando el lienzo, el ancla y los nombres de cada `*.set.json`, con `spriteArts`.
  - Las figuras van en `space: 'world'` cuando la cámara se mueve sobre ellas (push-in y paneo). Así se mueven con el plano p = 1,0, como Tamar en la casa de HIST-004.
  - Los parpadeos son cortes de 2–3 cuadros cada 3–5 s en los planos sostenidos (FAM-S1 casi nunca).
  - **Ningún tramo pasa más de 3 s sin un evento visual.** Hay que llenar con un parpadeo o un reencuadre la primera mitad de p02 (159–265) y el comienzo de p08a.
  - Transiciones con `crossfadeIn`, como en HIST-002: 10 cuadros en p03 y 15 en p16 (fundido a luz dorada).
  - Las entradas de música y efectos quedan como comentarios: piano solo en 0, el piano se calla en 3127, vuelve en 8021, S09 en 165 y 6573, S10 en p16, S13 en 9730 y S14 en 9738.
- **La Biblia** de p17 y p19 es un `PropLayer` sobre el escritorio de F2, recortado al contenido de `biblia.png`.

### 5. `CODE`: inserto de la app (`src/video/brand/app/AppInsert.tsx`)
- Crear un componente reutilizable, que también servirá para HIST-006. Recibe pasaje, guía, hora, fecha y los cuadros de entrada, cambio y salida.
  - **Pantalla:** `PhoneFrame` con un `AppScreen` que apila `ReadingScreen` (Santiago 1:5-8, RV1960, v. 5 resaltado) y `GuideScreen` (`GUIA_SANTIAGO_1_5`), como en la app, donde la guía está debajo de la lectura.
  - **«Pum» (9730–9738):** la cámara de p18a da un empujón rápido al celular de `esteban-s9`. El celular crece desde su posición en la mano hasta el centro, con una curva de salida con rebote, y el despacho se desenfoca y oscurece detrás (`bg.blur` y `bg.dim` de p18a).
  - **Lectura (9738–9868):** el pasaje se lee y el v. 5 queda resaltado y entero por encima de y ≈ 1100.
  - **Guía (9868–9918):** desplazamiento continuo con `scrollY` de la lectura a la guía, en «Dios ya habló». Queda a la vista el contexto o «Qué dice el pasaje».
  - **Regreso (9919):** el celular se encoge de vuelta a la mano y el desenfoque desaparece.
- **Tamaño:** la pantalla mide ~760 px de ancho (escala ~1,95) y el celular arranca en y ≈ 260. Su parte baja puede pasar por debajo de la banda del subtítulo; lo que importa es que lo esencial quede arriba.
- **Letrero** «Pantallas de la app de Ismael» durante todo el inserto.
- **Sin cambios** en `IsmaelApp.tsx`, `content.ts` ni `Stills.tsx`. Si hace falta un ajuste, se hace solo con las props existentes.

### 6. `CODE`: composición y registro
- Crear `src/video/testimonios/esteban-dejar-de-senalar/Composition.tsx`, con la estructura de `JudaTamar` y la superposición de `AbrahamAbimelech`:
  - las `Sequence` visuales, con `crossfadeIn` cuando lo indique el plano, y 24 `Audio` recortados con `durationInFrames`;
  - el inserto de la app sobre p18a;
  - la capa de textos: subtítulos (con cursiva), título, aviso, letrero de la app y frase remate, dentro de las zonas seguras;
  - la etiqueta "ANIMATIC DE REVISIÓN · SIN MÚSICA" con la prop `review` (como en `JudaTamar`);
  - el sting en 10504–10533.
- Modificar `src/video/Root.tsx`: agregar `Folder name="Testimonios"` con `Composition id="EstebanDejeDeSenalar"` (10 534 cuadros, 30 fps, 1080 × 1920, `defaultProps={{ review: true }}`).
- Modificar `package.json`: agregar el script `render:esteban`, con salida en `public/videos/ismael-007-esteban-dejar-de-senalar-review-01.mp4`. El nombre empieza por `ismael-007-` para que el panel lo encuentre.
- Sin dependencias nuevas.

### 7. `CODE` (panel, opcional): enlaces y estado en el panel local
Antes de tocarlo, leer la guía aplicable de `node_modules/next/dist/docs/`.
- `src/app/documento/[tipo]/[code]/page.tsx` solo conoce los documentos de HIST-001 y HIST-002. Agregar HIST-004 y HIST-007, para que "Abrir plan completo" funcione. El documento de HIST-007 es `docs/testimonios/esteban-dejar-de-senalar.md`.
- En `src/lib/stories.ts`, `statusLabel` busca «aprobado» antes que `plan-draft` o `ready-for-plan`. Por eso hoy HIST-007 sale como "Aprobado". Revisar los estados técnicos primero.

### 8. `RENDER`
- Renderizar con el script nuevo, en segundo plano, porque son casi seis minutos. Confirmar que el MP4 existe y dura 10 534 cuadros.
- No arrancar Studio, Next ni `npm run dev`. No hacer commits ni publicar.

### 9. `REVIEW`
- Revisar los fotogramas 0, 58, 103, 160, 265, 497, 600, 611, 880, 1147, 1526, 1700, 1890, 1968, 2398, 2600, 2909, 3080, 3200, 3356, 3634, 3700, 3813, 3900, 4384, 4563, 5071, 5300, 5792, 5979, 6331, 6573, 7098, 7500, 7780, 8021, 8460, 8611, 8901, 9226, 9730, 9745, 9800, 9880, 9925, 9971, 10288, 10371, 10450, 10510 y 10533.
- En cada uno se revisa: bordes y huecos del parallax, saltos de sprite, corte de cadera, legibilidad de los textos y zonas seguras.
- Comprobar de oído la sincronía de los cortes con «Biblia», «la comprendí», «alfombra», «me abrió los ojos», «oro» y «leo en mis mañanas».
- Dejar como siguiente paso `ismv-revision HIST-007`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/testimonios/esteban-dejar-de-senalar/story.ts`, `shots.ts`, `Composition.tsx` |
| Crear | `src/video/brand/app/AppInsert.tsx` |
| Modificar | `src/video/stage/layered.tsx` (`dissolve`, `grade` y `Light.radius` con claves; todo opcional), `src/video/Root.tsx`, `package.json` |
| Modificar (opcional, panel) | `src/app/documento/[tipo]/[code]/page.tsx`, `src/lib/stories.ts` |
| Crear (render) | `public/videos/ismael-007-esteban-dejar-de-senalar-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md` y la ficha del testimonio |
| Ya hecho al planear | Previa visual: HIST-007 en `src/app/historias/[code]/storyboards.ts` |
| Sin cambios | HIST-001, HIST-002 y HIST-004 en `src/video/`, `camera.ts`, `sprites.ts`, `IsmaelSting.tsx`, `IsmaelApp.tsx`, `content.ts`, `Stills.tsx`, los MP3 y los artes |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 10 534 cuadros.
- Los 24 audios entran en sus cuadros y se usa el E20 nuevo; el descartado no aparece en ninguna parte.
- Ningún plano muestra bordes ni huecos del fondo, ni siquiera en paneos y zooms con parallax.
- Los subtítulos son iguales, palabra por palabra, al guion de voz, y los pensamientos van en cursiva.
- Los cortes de sprite caen en sus palabras con ±2 cuadros: «Biblia» (58), «la comprendí» (3679), «Lo tapé debajo de la alfombra» (4384), «me abrió los ojos» (8021), «oro» (8901) y «leo en mis mañanas» (9730).
- Gancho:
  - el primer fotograma se entiende sin sonido: el título y Esteban con la Biblia frente a la pareja;
  - el aviso «Testimonio real · nombre cambiado · voz recreada» se ve al inicio y al final.
- La app:
  - aparece **solo en p18a**, en el presente de Esteban;
  - primero la lectura (Santiago 1:5-8, RV1960, con el v. 5 resaltado y legible) y después la guía;
  - el letrero se ve durante todo el inserto;
  - no aparece en p04, p09 ni p15, ni con la hija o la familia.
- Tono:
  - los esposos anteriores no se dibujan y la sombra de p07 no tiene figura;
  - no hay escenas de violencia;
  - la hija nunca aparece como espectáculo.
- Ningún tramo pasa más de 3 s sin un evento visual.
- Esteban tiene la misma escala en todos sus sets dentro de un mismo encuadre tipo.
- p18b repite el encuadre de p01 (el bucle visual: antes señalaba, ahora escucha).
- El sting no pasa por negro.
- Nada de texto en las franjas de 250 px arriba, 670 px abajo (subtítulos por encima de y ≈ 1250) y 120 px a la derecha.
- La etiqueta de animatic se ve. Sin música ni efectos.
- El MP4 existe en la ruta indicada. HIST-004 se ve igual que antes, porque los campos nuevos son opcionales.

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de casi seis minutos sin música (la música llega después);
- la armonía: él se juzga a sí mismo, sin villanos, y la hija con dignidad;
- que los gestos se lean sin saltos que distraigan (PAREJA-S1, EP-S3, CONG);
- el inserto de la app: que se lea, que no se sienta como publicidad y que quede claro que son pantallas del equipo;
- la legibilidad de subtítulos y textos.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-007?vista=storyboard`) permite anotar ajustes por escena antes de ejecutar. Conviene que Esteban y su familia vean el animatic antes del video final, porque el cierre v2 es nuevo para ellos.

## Riesgos, supuestos y puntos de parada

- **Duración y render:** 10 534 cuadros tardan bastante en renderizar y el MP4 pesará unos cientos de MB (`public/videos/` no se versiona). Se renderiza en segundo plano. Si falla por memoria, se baja la concurrencia; no se parte el video.
- **Monotonía:** casi seis minutos con cinco fondos. El ritmo depende de los reencuadres, los insertos y los cambios de luz de la hoja. Si un tramo se siente largo en la revisión, se resuelve con encuadre, sin recortar la voz ni el guion.
- **Holgura de los fondos:** con `zr` 1,0 no hay margen para paneos. Si un recorrido de la hoja no cabe, se acorta ese paneo o se sube el zoom; no se agrega arte.
- **Tres personajes en p08:** en 1080 px de ancho, el plano conjunto obliga a bajar `k` (~1,1–1,2). Si las caras quedan pequeñas, se apoya en los primeros planos de p08b y p08c.
- **Resolución:** las figuras se ven blandas. Si una cara se rompe en un primer plano, se baja ese acercamiento un 10–15 %; no se interpola.
- **Inserto de la app:** es la primera vez que se anima en video. Si el v. 5 no se lee a tamaño de móvil, se agranda el celular o se ajusta el `scrollY`; no se cambia el contenido de la app.
- **Sting de 30 cuadros:** la hoja reservaba 36 para el sting, pero `IsmaelSting` dura 30. El remate se sostiene 6 cuadros más (hasta 10503) y el total no cambia.
- **El nieto entre dos casas (p13a):** la hoja pone F4 para todo P13. Para que «lo trajo a la casa» no se lea como si fuera la casa de la hija, F4 va desenfocado mientras el nieto está en cuadro.
- **Derechos:** la música con licencia, la constancia escrita de la autorización y el ID y el plan de la voz siguen bloqueando el video final. Aquí no se resuelven.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte o voz, mostrar la app fuera de p18a o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-11-23): «apruebo el plan, ejecútalo con la música». Siguiente paso: `ismv-ejecute HIST-007`.

## Ajuste aprobado: música y efectos (2026-11-23)

El plan dejaba el animatic sin música porque no había pistas con licencia. Antes de aprobarlo, la persona eligió y registró la música y los efectos en `docs/youtube/MUSICA.md` §6 y §8, y pidió ejecutarlo con ellos. Esto reemplaza lo dicho en «Audio» y en los criterios sobre «sin música».

- **Pistas** (fuera de git, en `public/assets/audio/music/`):
  - **M07**, el hilo: «Echo of Sadness», de Bensound. Licencia gratis con atribución. **Solo cortes, fundidos y volumen**: nada de filtros ni cambios de velocidad.
  - **M06**, la esperanza: «Melodic Piano», de Pixabay, hecha con IA.
  - **M10**, la tristeza: «Instrumental 17», de Pixabay, hecha con IA.
- **Efectos** (en `public/assets/audio/sfx/terceros/`): S09 puerta, S10 pájaros, S13 toque y S14 entrada a la app. De S09 y S13 se sacan recortes derivados: el crujido sin el golpe, y un solo toque normalizado.
- **Hoja de música** (versión mínima; no se usan M15 ni M05):
  - **M07, desde 0:00** en P1–P4. Baja en el silencio de 1698–1729.
  - **M07, otra vez desde 0:00** en P5–P7: es el piano de la hija. Se calla en 3127.
  - **Silencio** de 3127 a 3326.
  - **M10, desde 0:00**, de P8 a P14. Muy baja en P9–P12. Baja en el silencio de 6779–6796 y sale antes de «ahí» (7991).
  - **M06, desde su segundo 12,4**, en «me abrió los ojos» (8021). Su respiración del segundo 27 cae en el fundido a luz dorada (~8475), y sale al terminar P16.
  - **M07, desde 0:00**, en P17–P20. Se calla en el silencio previo al remate (10341–10370), vuelve con la frase remate y sale debajo del sting.
  - **Efectos:** S09 en 165 y 6573, S10 en P16, S13 en 9730 y S14 en 9738.
- **Mezcla:** la música queda por debajo de la voz (se baja mientras suena un audio de narración), con fundidos de entrada y salida. Ningún tramo la deja por encima de la voz.
- **Etiqueta:** «ANIMATIC DE REVISIÓN». Ya no dice «SIN MÚSICA».
- **Créditos para la descripción** (los prepara `$ismv-cerrar`): el texto de Bensound con su código (`art-inbox/youtube/musica-licencias/M07.txt`) y la declaración de IA de M06 y M10.

## Registro de ejecución — 2026-11-23

**Resultado:** `public/videos/ismael-007-esteban-dejar-de-senalar-review-01.mp4` (1080 × 1920, 30 fps, 10 534 cuadros, 5:51,1), renderizado con `npm run render:esteban`. Es un animatic de revisión; no es el video final.

### Tareas hechas

1. **`AUDIO`:**
   - Los 24 `*.words.json` coinciden con el guion de voz. La alineación de los subtítulos lo confirma frase por frase, y E20 es el nuevo.
   - Recortes derivados, fuera de git: `sfx/terceros/s09-puerta-crujido.wav` (el crujido de la bisagra, 1,35 s, sin el golpe) y `sfx/terceros/s13-toque.wav` (un solo toque, normalizado).
2. **`HISTORY`:** `src/video/testimonios/esteban-dejar-de-senalar/story.ts`, con:
   - los 24 audios y sus cortes;
   - 22 beats con su narración literal;
   - 115 subtítulos alineados a la primera palabra de cada frase, con cursiva en los pensamientos;
   - los textos en pantalla: título, aviso, letrero de la app y frase remate.
3. **`CODE`, escenario:** `src/video/stage/layered.tsx` suma tres campos opcionales: `FigureLayer.dissolve`, `grade` (por figura y por plano) y `Light.radius` con claves. Sin ellos se dibuja igual que antes.
4. **`CODE`, planos:** `shots.ts`, con 47 sub-planos sin huecos ni solapes (de 0 a 10534) escritos en cuadros globales, como la hoja; `localize` los pasa a relativos. Las figuras van en pantalla, de medio cuerpo, con el ancla bajo el borde. CONG va en el lienzo.
5. **`CODE`, app:** `src/video/brand/app/AppInsert.tsx`, reutilizable: el «pum» desde el celular de la mano, la lectura con el v. 5 resaltado, el desplazamiento a la guía y el regreso.
6. **`CODE`, composición:**
   - `Composition.tsx`, con la etiqueta «ANIMATIC DE REVISIÓN», los textos y los subtítulos (en caja oscura sobre la app) y el sting.
   - `sound.ts`, con la hoja de música del ajuste aprobado: la música baja a 0,45 mientras suena la voz, con rampas.
   - `Root.tsx` registra `EstebanDejeDeSenalar` en la carpeta «Testimonios»; `package.json` suma `render:esteban`.
   - Sin dependencias nuevas.
7. **`CODE`, panel:**
   - `src/app/documento/[tipo]/[code]/page.tsx` ahora conoce los documentos de HIST-004 y HIST-007, así que «Abrir plan completo» ya funciona.
   - `src/lib/stories.ts` revisa los estados técnicos antes que «aprobado».
   - La previa del storyboard pasa a «REVIEW-01».
8. **`RENDER`:** hecho en segundo plano.
   - El MP4 pesa 235 MB: H.264 de 1080 × 1920 a 30 fps, con AAC estéreo, y dura 5:51,15.
   - Niveles medidos en el MP4:
     - con voz, de −17,7 a −19,9 dB en todos los tramos revisados;
     - la música sola en una pausa de P9–P12, −35,5 dB;
     - los silencios de 1700–1729, 3316–3326 y 10345–10368, entre −47 dB y silencio total;
     - la respiración de M06 en el fundido dorado, −47 dB;
     - el sting, −14,5 dB;
     - el pico, −1,0 dBFS.
   - No se arrancó Studio ni Next, y no hay commits.
9. **`REVIEW`:**
   - Antes del render completo se revisaron 57 fotogramas, desde el gancho hasta el sting, y después de los ajustes los cuadros 3290, 8560, 8700, 8890, 9790 y 9890.
   - `tsc --noEmit` pasa sin errores.

### Desvíos respecto de la hoja y el plan

- **Composición:** los sprites son de medio cuerpo y de frente, y la pareja es un solo sprite. Los dos personajes de cada escena van lado a lado; en el despacho, la pareja va en primer término, abajo a la izquierda. Los planos con varios personajes de la hoja se resolvieron con cortes (plano y contraplano) en lugar de un solo plano de tres.
- **P8:** el llanto se partió en sub-planos:
  - Esteban llega (3356);
  - su esposa y su hija (3416);
  - la angustia de él;
  - primer plano de él («la comprendí»);
  - primer plano de ella;
  - los dos;
  - los tres.

  Los cuadros de los gestos son los de la hoja.
- **P11:** de 5871 a 5978, Esteban sigue con los brazos cruzados (`cruza`) en «Yo no estaba de acuerdo». La hoja ponía `tenso` en 5872, a un cuadro de un corte.
- **P13:** el nieto va con F4 desenfocado (lo dice el plan).
- **P16:** la hija queda a la izquierda y la familia, entera, a la derecha. El paneo a Esteban mueve a todos hacia la izquierda.
- **P19:** la Biblia va pequeña, a la derecha del escritorio.
- **Sting:** dura 30 cuadros (10504–10533) y el remate se sostiene hasta 10503, como prevé el plan.
- **P7, la sombra en la pared:** es una mancha oscura que crece arriba a la derecha. A tamaño de móvil se nota poco; si hace falta, se refuerza en la revisión.

### Pendientes y riesgos

- No se escuchó el video completo con sonido: los niveles están medidos, pero el balance entre voz y música se juzga al oído en la revisión.
- El sting queda unos 3 dB por encima de la voz, como en HIST-004.
- Las figuras se ven blandas (×1,6–2); para el video final hay que ampliar las hojas ×2.
- No se re-renderizaron HIST-002 ni HIST-004; el cambio de `layered.tsx` es aditivo y opcional.

**Siguiente paso:** la persona ve el MP4 y luego `ismv-revision HIST-007`. No se marca `approved`.

## Ajustes pedidos en review-01 (2026-11-24)

La persona vio `review-01` («quedó excelente, una maravilla») y pidió ajustes. El detalle está en [`recursos`](../testimonios/esteban-dejar-de-senalar-recursos.md), en «Ajustes del review-01».

- **Hechos en el código:**
  - **Destello entre subtítulos:** `Composition.tsx` calcula una presencia suave del texto (rampas de 12 cuadros) y el degradado ya no se apaga entre frases.
  - **Subtítulos sin tapar caras:** van arriba (y 300) por defecto; las excepciones están en `captionAt`, en `shots.ts`.
  - **Música:** M06 sigue de 8021 a 10534 y reemplaza al M07 de P17–P20 (`sound.ts`).
- **Pendiente de arte** (Fase 7 de los prompts, 12 imágenes): la esposa joven y el paso del tiempo en P3, y Esteban narrando a cámara con la boca sincronizada (tramos N1–N5).
  - Al llegar, pasan por `ismv-preproduccion` y este plan suma sus sub-planos: P3 en cuatro tiempos y los tramos N1–N5 con un `FigureLayer` de bocas (visemas por texto y `*.words.json`).
  - La sincronía de bocas es una excepción a «Modo narrador» pedida por la persona para HIST-007.
- **Render:** el próximo es `review-02`, con todo junto.

## Ejecución de los ajustes del review-01 → `review-02` (2026-11-24)

La persona generó con su agente las 12 imágenes de la Fase 7 y las aprobó el 2026-11-24 («ya los miré, aprobados»). Pidió correr todo hasta el render. Se procesaron (ver [`preproduccion`](../testimonios/esteban-dejar-de-senalar-preproduccion.md) §8) y se montaron así:

**P3 en cuatro tiempos que se funden** (`shots.ts`, `p03a`–`p03d`, fundidos de 10–14 cuadros, cámara continua):

| Sub-plano | Cuadros | Qué se ve |
|---|---|---|
| `p03a-familia` | 611–693 | Esteban joven a la derecha, con las cuatro primeras personas a la izquierda, como en P2 |
| `p03b-recien-casados` | 694–775 | PJ-S1: juntos → se miran (730) → abrazo (754), en «conocí a mi esposa y me casé» |
| `p03c-embarazo` | 776–879 | PJ-S2: ella embarazada → se miran (812) → la mano de él sobre el vientre (846); luz cálida en «nació mi hija» |
| `p03d-mayores` | 880–1032 | PM-S1: juntos → ella apoya la cabeza en su hombro (925) → se miran (985); la congregación crece detrás (quince, veinticinco) |

La pareja va a la derecha (x 730, alto 1050): la hoja de los recién casados toca el borde derecho de su celda y así ese corte queda fuera de cuadro. La congregación pasa a la izquierda, donde ya estaba en P2. La esposa madura sigue entrando en el llanto (P8): PM-S1 ya la presenta mayor antes.

**Esteban a cámara con la boca sincronizada** (tramos N1–N5, unos 54 s):

| Tramo | Plano | Cuadros | Qué dice |
|---|---|---|---|
| N1 | `p09a-tape` | 4079–4383 | «Pero mi corazón seguía en desacuerdo… lo dejé pasar» |
| N2 | `p09c-esconderlo` | 4453–4562 | «Quise esconderlo, y seguí condenando a los demás» |
| N3 | `p10a-joven` | 4882–5271 | «Dos años más tarde… Y pensé:»; el pensamiento (5272–5443, `p10b-pensamiento`) sigue dramatizado con EP-S4 |
| N4 | `p17a-consulto` y `p17c-entender` | 8965–9225 y 9289–9682 | «Hoy, antes de dar cualquier consejo…»; la Biblia sigue de inserto entre los dos |
| N5 | `p20-remate` | 10367–10533 | La frase remate a cámara; desde 10472, la sonrisa serena (fundido de 10 cuadros) |

- **Encuadre:** plano medio corto, de frente, con el ancla bajo el borde (y 2200; 2240 en N5) y 1630–1700 px de alto. La cabeza queda bajo y ≈ 520 y el subtítulo va arriba (y 300). En N5 la figura baja un poco para dejar sitio a la frase y al aviso.
- **Fondo:** el despacho de la mañana, con 4 px de desenfoque, el tinte de la mañana y la luz de la ventana. Marca «hoy, en entrevista» frente a la dramatización. N1 y N2 caen en P9, que antes iba sin tinte de mañana.
- **Capas:** cuerpo (`base`), sonrisa serena (solo N5), boca y parpadeo. Las cuatro comparten ancla, escala y respiración, así que los parches caen exactos. El parpadeo cae cada 3–5 s, de forma determinista por tramo.
- **Sincronía:** nuevo comando `ismv_prep.py boca` (ver [`ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) §5). Lee los `*.words.json` de E11, E13, E21 y E24 y escribe `src/video/testimonios/esteban-dejar-de-senalar/bocas.json`.
  - Cada letra va a una boca: «a» abierta; «e», «i» e «y» final, estirada; «o» y «u», redonda; «f», labio en los dientes; «m», «b», «p» y «v», cerrada; las demás, entreabierta.
  - La duración de la palabra se reparte entre sus letras, acotada cuando Whisper la estira sobre la pausa.
  - La boca se adelanta 1 cuadro a la voz. Entre palabras seguidas queda entreabierta, y en las pausas, cerrada.
  - Salen unos 7–8 cambios por segundo.
- **`layered.tsx`:** un id de `cuts` sin arte no dibuja nada (para apagar un parche). Es un cambio aditivo: no altera HIST-001, HIST-002 ni HIST-004.

**Render:** `public/videos/ismael-007-esteban-dejar-de-senalar-review-02.mp4` (`npm run render:esteban`), con la misma duración (10 534 cuadros, 5:51,1). Lleva además los arreglos de código del review-01: subtítulos sin destello y sin tapar caras, y M06 hasta el final.

### Pendientes y riesgos (review-02)

- **La sincronía se juzga al verla:** si la boca se ve adelantada o atrasada, se ajusta `--adelanto` y se vuelve a correr `boca` sin tocar el arte.
- **Boca «f» (EPH-F):** el agente necesitó tres intentos y la mejor deja ver los dientes de arriba, sin el labio sobre ellos. Aparece pocas veces (unas 4 en total).
- **Expresión de la base:** EPH sonríe apenas, también en las frases tristes de N1–N3. Si choca, se pide una base más seria para esos tramos.
- **La boca «a» es grande:** solo sale en las vocales que duran 2 cuadros o más.
- Las hojas de 512 × 768 (también PJ y PM) siguen blandas: para el video final, ampliarlas ×2. EPH ya viene a 1024 × 1536.

**Siguiente paso:** la persona ve `review-02` y luego `$ismv-revision HIST-007`. No se marca `approved`.

## Aprobación y video final (2026-11-24)

- **Aprobación:** la persona usuaria vio `review-02` y lo aprobó: «ya vi, perfecto quedó». Pidió pasarlo a producción final, cerrar y preparar la publicación en YouTube. Registro en [`esteban-dejar-de-senalar-review-02.md`](../testimonios/esteban-dejar-de-senalar-review-02.md).
- **Video final:** la composición `EstebanDejeDeSenalarPublicacion` es la misma `EstebanDejeDeSenalar` con `review: false`, sin la etiqueta «ANIMATIC DE REVISIÓN» y sin otro cambio. Se renderiza con `npm run render:esteban-publicacion` a `public/videos/ismael-007-esteban-dejar-de-senalar-publicacion.mp4`.
- **No se ampliaron las hojas ×2.** Igual que en HIST-004, la persona aprobó el video tal como se ve. Las observaciones de «Pendientes y riesgos (review-02)» quedan como mejoras opcionales.
- **Miniatura de YouTube:** `EstebanDejeDeSenalarMiniatura` (1920 × 1080, `src/video/testimonios/esteban-dejar-de-senalar/Cover.tsx`), con `npm run render:esteban-miniatura` a `public/assets/social/hist-007/youtube-miniatura.png`. Es una propuesta: Esteban del gancho señalando hacia el título, «TESTIMONIO REAL» y el símbolo oficial.
- **Cierre:** [`HIST-007-copy-youtube.md`](../deliveries/HIST-007-copy-youtube.md). Listo para publicar: Esteban dio su autorización por escrito en WhatsApp (2026-11-24).
- **Eco:** base en [`esteban-dejar-de-senalar-ecos.md`](../testimonios/esteban-dejar-de-senalar-ecos.md), pendiente de aprobación.
