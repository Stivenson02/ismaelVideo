# HIST-014 · Preproducción

> **Opciones por defecto de §4 y piezas para el animatic aprobadas por la persona el 2026-12-01 («Apruebo, ejecútalo»).**

**Historia:** [`14-maria.md`](14-maria.md) · **Checklist:** [`14-maria-recursos.md`](14-maria-recursos.md) · **Prompts:** [`14-maria-prompts.md`](14-maria-prompts.md) · **Voz:** [`14-maria-voz.md`](14-maria-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Ambiente:** [`../technical/EFECTOS-DE-AMBIENTE.md`](../technical/EFECTOS-DE-AMBIENTE.md)

**Estado (2026-12-01):** los 17 artes del lote (10 A, 6 B, 1 C) están procesados desde el 2026-11-27 y los 11 audios de Fish (Joss, 2026-12-01) ya tienen su `.words.json`. La hoja de animación está armada (§7): el Reel dura **45,0 s (1350 cuadros)**, con la frase remate y el sting. Se usan también las piezas B ya procesadas (MARIA-S2, MANO-S2 y LUZ), porque sirven. Las piezas siguen en **`review`** hasta que la persona apruebe las opciones por defecto de §4; con esa aprobación pasan a `animatic`. No hay nada en `final`. Gate `ready-for-plan` para el animatic (condicionado a §4) y plan en borrador: [`../plans/HIST-014-plan.md`](../plans/HIST-014-plan.md).

---

## 1. Inventario

Bandeja `art-inbox/hist-014/` cruzada con la tabla de entrega de [`14-maria-prompts.md`](14-maria-prompts.md). La persona aprobó el lote crudo el 2026-11-27 (log en `art-inbox/hist-014/_artes-log.md`).

| Recibido | Detalle |
|---|---|
| Escenarios | FH (solo `full.png`); FC completo (`full`, `l0`, `l1`, `l2`) |
| Bases | GAB (base y espalda, GABE), MARIAC (primer plano). **Reutilizadas de HIST-010:** MARIA (`characters/maria/base.png`, compartida) y la calle `nazaret-taller-jose-l0.png` |
| Hojas de sprites | GAB-S1, MARIA-S1, MARIAC-S1, MARIAC-S2, MANO-S1 (A); MARIA-S2, MANO-S2 (B) |
| Luz | LUZ (B): resplandor sobre negro, para mezcla `screen` |
| Portada | COVER (C), solo guía |

**Sobran (variantes):** `PROPS/mano-s2-v2.png`, segundo intento de MANO-S2. **Se usa `mano-s2.png`**: la v2 mete en las celdas un cuaderno, una taza y una guirnalda que chocarían con el escritorio FH.

`audit`: bases, hojas y las capas `l1`/`l2` de FC tienen croma verde liso recortable. `FH/full`, `FC/full` y `FC/l0` son opacos. LUZ va sobre negro (no se recorta).

**Tamaños:** FH llegó a **941 × 1672** (9:16) y FC a **1086 × 1448** (3:4); se ampliaron ×1,53 (FH, a 1440 × 2560) y ×1,55 (FC, a 1680 × 2240). Todas las celdas de sprites miden **512 × 768**.

## 2. Registro de procesamiento

Hecho el 2026-11-27 con `python tools/ismv_prep.py` y los comandos de la tabla de entrega. Hojas de QA y videos de cada gesto (12 fps) en `art-inbox/hist-014/<ID>/_qa/`.

| ID | Salida en `public/assets/` | Resultado |
|---|---|---|
| GAB, GABE | `characters/gabriel/base.png`, `espalda.png` | 1024 × 1536 con alfa. Sin alas ni halo; luz de borde pintada |
| GAB-S1 | `characters/gabriel/s1/` | 4 cuadros: `quieto`, `abre` (10 %), `extiende` (23 %), `extiende-blink` (11 %). Registro bien en todos. Mira a la derecha |
| MARIAC | `characters/maria/primer-plano/base.png` | 1024 × 1536; busto cortado en recto abajo (y = 1437) y por los lados |
| MARIAC-S1 | `characters/maria/primer-plano/s1/` | `piensa`, `pregunta` (22 %), `pregunta-blink` (8 %), `escucha` (10 %). Mira a la izquierda |
| MARIAC-S2 | `characters/maria/primer-plano/s2/` | `inclina`, `levanta` (**46 %**, registro con cc 0,83), `sonrie` (2 %), `sonrie-blink` (6 %) |
| MARIA-S1 | `characters/maria/hist-014/s1/` | `pano`, `mira` (21 %), `inquieta` (**43 %**), `inquieta-blink` (**34 %**). Medio cuerpo, mira a la izquierda |
| MARIA-S2 | `characters/maria/hist-014/s2/` | `mira`, `pecho` (**33 %**), `paz` (**49 %** frente a `pecho`, pero **19 %** frente a `mira`), `paz-blink` (7 %) |
| MANO-S1 | `props/hist-014/mano-s1/` | `escribe`, `detiene` (15 %), `duda` (23 %), `suelta` (27 %); registro fallido en `duda` y `suelta` |
| MANO-S2 | `props/hist-014/mano-s2/` | `toma`, `escribe` (31 %), `levanta` (25 %), `reposa` (33 %); registro fallido en los tres |
| LUZ | `characters/gabriel/luz-hist-014.png` | 1024 × 1536 RGB sobre negro (copiada, sin recorte) |
| FH | `backgrounds/hist-014-escritorio-noche/` | Placa `…-full-reference.png` de 1440 × 2560; sin capas |
| FC | `backgrounds/nazaret-casa-maria/` | `l0`, `l1`, `l2` + referencia en 1680 × 2240. Pila vs referencia **0,028**. `l0` no registró contra `full` (se usó sin mover). El `layers.json` quedó con `depth: null`: las profundidades se fijan en el plan (0,4 · 1 · 1,3) |
| COVER | `concepts/episodes/maria/instagram-cover-guide.png` | Guía de 992 × 1586, tal cual |

Cada set dejó su `*.set.json` y cada fondo su `*.layers.json`. Reutilizados sin procesar: la base de María y la calle de HIST-010, el sting y el símbolo de Ismael.

## 3. QA: qué revisar antes de aprobar

**Hojas de QA:** `art-inbox/hist-014/GAB/_qa/s1-qa.png`, `MARIA/_qa/s1-qa.png` y `s2-qa.png`, `MARIAC/_qa/s1-qa.png` y `s2-qa.png`, `PROPS/_qa/mano-s1-qa.png` y `mano-s2-qa.png`, `FC/_qa/nazaret-casa-maria-qa.png`, `FH/_qa/hist-014-escritorio-noche-qa.png`. Videos de cada gesto: `*/_qa/*-review.mp4`. Prueba de parallax de la casa: `FC/_qa/nazaret-casa-maria-parallax.mp4`.

### Avisos generales

- **Resolución de las hojas (todas):** celdas de 512 × 768. Un medio cuerpo o un primer plano en el Reel pide ~2,0 px de pantalla por px de celda: se verán blandos. **Sirve para el animatic.** Para el video final: ampliar ×2 cada hoja y volver a correr el mismo comando.
- **FH, fuente pequeña (941 × 1672):** ampliada ×1,53; con el push-in hasta `z` 1,20 queda a ×1,38 sobre el original. Blanda pero aceptable en el animatic. La prueba de parallax de FH sale «en magenta» (0,28) porque no hay capas que apilar, no por un hueco del arte.
- **FC, `l0` sin registro:** `l0` es el patio y el cielo pintados de nuevo (no una edición de `full`), así que no puede registrarse; solo se ve por el vano de la puerta. `l1` registró (cc 0,97) y `l2` también (cc 0,996). La pila coincide con la referencia (0,028) y **medí la prueba de parallax: 0 % de magenta en sus 90 cuadros**; no hay huecos ni descuadres en el vano.
- **FC, cobertura de cámara** (lienzo 1680 × 2240, cobertura 0,857): a `z` 1,00 el centro va de x 630 a 1050 y no hay holgura vertical; en general x ∈ [630/z, 1680 − 630/z] e y ∈ [1120/z, 2240 − 1120/z]. **El taburete `l2` (p 1,3)** toca los bordes izquierdo e inferior de su lienzo: su borde se ve si la cámara mira a la izquierda de x ≈ 680 a `z` 1,00 o más abajo del centro. Por eso los planos cercanos a la puerta (P4b, P6a) van **sin `l2`** (no sale en ese encuadre) y los primeros planos usan la placa completa desenfocada.
- **FH, cobertura** (1440 × 2560, cobertura 0,75): a `z` 1,00 no hay holgura; x ∈ [720/z, 1440 − 720/z], y ∈ [1280/z, 2560 − 1280/z] (a `z` 1,12: x 643–797, y 1143–1417).
- **Calle de HIST-010** (1620 × 2160, cobertura 0,889): ±202 px en x a `z` 1,00 y sin holgura vertical; x ∈ [607,5/z, 1620 − 607,5/z].

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **MANO-S1** escribe y duda | Registro fallido en `duda` y `suelta`, pero es el gesto pedido: la mano se mueve. Medido en la celda: la punta del lápiz está en (171, 421) en `escribe`, (152, 430) en `detiene`, (171, 429) en `duda`; en `suelta` el lápiz queda suelto con la punta en (100, 288). El puño de la manga toca los bordes inferior y derecho de la celda en los cuatro cuadros (corte recto) | **Aceptar los cuatro como cortes** a 12 fps, sin corrección. Ancla en la punta del lápiz de `escribe` (171, 421) y la mano **girada ≈ −25°** alrededor de esa punta, para que el corte recto del puño quede fuera del cuadro por la derecha (lección de la manga cortada de HIST-010) |
| **MANO-S2** vuelve y escribe «Sí» | Registro fallido en los tres cuadros (31 %, 25 %, 33 %): `toma` (lápiz en la página, la mano llega), `escribe`, `levanta`, `reposa` (lápiz otra vez en la página). La punta del lápiz suelto está en (87, 287) en `toma` y (87, 288) en `reposa`: **a 13 px de donde lo deja MANO-S1 en `suelta`** (100, 288) | **Usar MANO-S2** (`mano-s2.png`, no la v2): está procesada y el lápiz suelto coincide con el de M1, así que el bucle se lee. Mismo giro que MANO-S1 y los cuatro cuadros como cortes. Alternativa del recursos: MANO-S1 `escribe`/`detiene` |
| **MARIA-S1** el paño y la inquietud | `mira` → `inquieta` (43 %): las manos suben el paño al pecho; es el gesto pedido. `inquieta-blink` (34 %) redibuja otra vez las manos y desplaza la figura (dx 4, dy −2): un parpadeo de 2 cuadros se vería como un tirón | **Limitar a `pano` → `mira` → `inquieta`** y no usar `inquieta-blink`. El salto de `inquieta` se acepta como corte, en «inquietó» |
| **MARIA-S2** el ángel se fue | Los saltos vienen de `pecho` (manos al pecho): 33 % al entrar y 49 % al salir. **`mira` → `paz` cambia solo 19 %** (las manos vuelven a la cintura). El cinturón ocre **no es un error de continuidad**: la base de María de HIST-010 ya lo lleva (y en MARIA-S1 lo tapan el paño y las manos) | **Limitar a `mira` → `paz` → `paz-blink`**, sin `pecho`. Aceptar el cinturón. Alternativa: `mira` → `pecho` → `paz` con los dos cortes grandes |
| **MARIAC-S2** el sí | `inclina` → `levanta` (46 %, registro cc 0,83): la cabeza se levanta y abre los ojos. Es el gesto más grande del video. `sonrie` y su parpadeo son casi iguales a `levanta` | **Aceptar el salto como corte en «He aquí»**, con un acento de cámara en el mismo cuadro. No se intercalan cuadros (saldría doble imagen) ni se funde. Alternativa: un dip de 3 cuadros (`dips`) o regenerar la hoja |
| **MARIAC-S1** la pregunta | Cambios pequeños (8–22 %); limpia | Aprobar. Sirve también para la reacción de P6b (`escucha`) |
| **MARIAC** base | Busto cortado en recto abajo y por los lados, con la cara alta en la celda pero el corte a solo ~460 px bajo la barbilla: para que el corte no se vea, la cara cae en y ≈ 1050–1450 de pantalla (bajo el centro, cerca de la franja de la interfaz). Mira a la derecha | **No usarla en P2:** P2 abre con MARIAC-S1 `piensa` («pensativa», misma escala que P5 y P7, cara en el centro). La base queda de reserva |
| **GAB-S1** «no temas» | Limpia (10–23 %). Cuerpo entero, mira a la derecha | Aprobar |
| **GABE** de espaldas | Camina hacia la derecha y hacia el fondo; sin ciclo de caminata | Aprobar. En P3a se desliza con un `bob` leve y se achica al alejarse |
| **LUZ** | Resplandor vertical cálido sobre negro, sin figura | **Usarla** (B ya procesada): detrás de Gabriel, en `screen`, dibujada con el `underlay` del plano. Sin halo sobre la cabeza |
| **FC** casa | Puerta abierta a la izquierda (vano en x 177–560, y 355–1493 del lienzo), ventana y haz pintado a la derecha, repisa, canasta con paños (x 1381–1680, y 1157–1512), taburete y vasijas abajo a la izquierda | **Aprobar con capas** (parallax en los planos amplios) y la placa completa desenfocada en los primeros planos |
| **FH** escritorio | Cuaderno abierto en blanco (página izquierda x 130–700, y 906–1700 del lienzo), Biblia cerrada, taza, luces de Navidad por los bordes izquierdo y superior; abajo a la derecha, madera en sombra azul | Aprobar como placa con push-in |
| **Calle** (HIST-010) | Atardecer; olivo y arbustos no pedidos (ya aceptados en HIST-010); dos puertas con escalón | Aprobar, como placa |

## 4. Decisiones para la persona

**Pendiente de aprobación de la persona.** Las piezas siguen en `review`. Mis opciones por defecto (las de la hoja de §7); cada una se cambia sin rehacer arte:

1. **FC en capas:** `l0` (patio y cielo, p 0,4), `l1` (p 1) y `l2` (taburete, p 1,3) en los planos amplios (P3b, P4a, P6c, P8). El fallo de registro de `l0` se acepta: solo se ve por la puerta y la pila coincide (0,028, parallax sin huecos). En P4b y P6a (cerca de la puerta) sin `l2`; en los primeros planos, la placa `full` desenfocada. Alternativa: placa `full` en todo (sin parallax).
2. **MANO-S1:** los cuatro cuadros como cortes, sin corrección; ancla en la punta del lápiz y mano girada ≈ −25° para que el puño cortado quede fuera del cuadro.
3. **MANO-S2 en el bucle (M9):** se usa la hoja B procesada (`mano-s2.png`, no la v2); el lápiz suelto coincide con el de M1 (13 px). Alternativa: MANO-S1 `escribe`/`detiene`, como decía el recursos.
4. **MARIA-S1:** solo `pano` → `mira` → `inquieta`; sin `inquieta-blink` (34 %, tirón de las manos).
5. **MARIA-S2 en P8:** solo `mira` → `paz` → `paz-blink` (19 %), sin `pecho`; el cinturón ocre se acepta (la base ya lo tiene). Alternativa: con `pecho` (dos saltos grandes).
6. **MARIAC-S2:** el salto de `levanta` (46 %) es un corte en «He aquí», con acento de cámara. Alternativa: dip de 3 cuadros o regenerar.
7. **P2 con MARIAC-S1 `piensa`** en lugar de la base MARIAC (la base deja la cara demasiado baja para esconder su corte).
8. **LUZ (B) detrás de Gabriel**, en `screen`, en P4a–P6c, y se retira en P8. Gabriel va delante de la pared (no entre `l0` y `l1`) para que la luz quede detrás de él.
9. **P6b, reacción de María (nuevo corte):** en «vendría sobre ella» se corta a María (MARIAC-S1 `escucha`) y la luz cálida crece sobre ella; así P6 no son 6 s seguidos de Gabriel. Alternativa: P6a sostenido en Gabriel hasta la cita, con push-in.
10. **El paño:** María lo tiene en P3b–P6c (MARIA-S1) y ya no en P8 (MARIA-S2); el cambio queda escondido por el primer plano de P7 (lo dejó en la canasta, que está a cuadro). Alternativa: base de María (también sin paño) desde P6c.
11. **L06 «¿Cómo será esto?» (0,76 s de voz):** se le da aire en el montaje (14 cuadros antes, 23 después) y la cita queda 1,7 s en pantalla, palabra por palabra. Si al oírla se siente apurada, se regenera solo L06 en Fish.
12. **Duración: 45,0 s (1350 cuadros)** con sting, sin recortes de texto.
13. **Sonido:** M18 solo en el escritorio (M1 y M9, lejano) y M15 en el relato (no se usa M06, que es IA). «Lápiz sobre papel»: no existe y se omite. «Brillo»: no existe; sustituto por defecto **S18** (síncopa suave, muy baja) cuando entra la luz; alternativa S22 campanita (puede sonar a cascabel navideño). El lápiz que cae: S12 «tic» suave.

## 5. Cambios en la herramienta

Ninguno.

## 6. Voz medida

Los 11 audios (Fish, voz **Joss**, 2026-12-01) se midieron con `python tools/ismv_prep.py voz public/assets/audio/narration/14-maria-L*.mp3`. **11 de 11** presentes y cada transcripción dice su frase. Lo que la transcripción automática cambia («y» con la pausa del «…», «temiera,» por «temiera:», «dijo.» por «dijo:», «Señor.» por «Señor;») no está en el audio; el texto de pantalla sale del guion aprobado.

| Audio | Duración | Habla | Pausas internas | Plano |
|---|---|---|---|---|
| L01 gancho | 5,30 s | 0–5,12 s | ~0,6 s en el «…» tras «pregunta»; 0,48 s tras «culpa,» | M1 |
| L02 puente | 1,31 s | 0–1,10 s | — | P2 |
| L03 conflicto | 5,49 s | 0–5,08 s | 0,34 s tras «Nazaret,»; 0,48 s tras «José» | P3a–P3b |
| L04 noticia | 5,88 s | 0–5,40 s | 0,48 s tras «inquietó»; 0,40 s tras «temiera» | P4a–P4b |
| L05 pregunta | 2,48 s | 0–2,24 s | 0,32 s tras «cómo,» | P5 |
| L06 cita Lc 1:34 | 1,10 s | 0–0,76 s | — (**rápida**: se le da aire en el montaje) | P5 |
| L07 respuesta | 5,59 s | 0–5,26 s | 0,42 s tras «regañó»; 0,46 s tras «ella,» | P6a–P6b |
| L08 cita Lc 1:37 | 1,78 s | 0–1,38 s | — | P6c |
| L09 entonces | 1,36 s | 0–1,00 s | — | P7 |
| L10 cita Lc 1:38 | 4,15 s | 0–3,78 s | 0,64 s en el punto y coma | P7 |
| L11 remate | 3,63 s | 0–3,44 s | ~0,5 s en el «…» tras «cómo» | M9 |

**38,1 s de archivo** (≈ 34,6 s de habla). Con las pausas entre audios la voz termina en el cuadro 1298 (43,3 s) y el Reel dura **45,0 s (1350 cuadros)**. Pendiente del registro de Fish: modelo, ajustes y plan (ver [`14-maria-voz.md`](14-maria-voz.md)); no bloquea el animatic.

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en cuadros pares (12 fps en doses), con respiración entre cambios.
- Cámara: `z` es el zoom relativo a la cobertura del fondo; `x`/`y` el centro de cámara en px del lienzo.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. **Subtítulos sin tapar caras:** se indica en cada plano la banda.
- **Citas:** Lc 1:34, Lc 1:37 (fragmentos) y Lc 1:38 (hasta «palabra») van entre «», con estilo de cita, su referencia y entrada palabra por palabra (`KineticText`). Mientras se ve la cita no hay subtítulo aparte.
- **Letra manuscrita** (la pregunta del cuaderno y el «Sí.»): texto de Remotion sobre la página, en coordenadas del lienzo de FH, que se descubre siguiendo la punta del lápiz.
- **Ambiente:** cada plano mueve cámara, figura y ambiente (`EFECTOS-DE-AMBIENTE.md`); la columna «Ambiente» de cada plano dice cuál. `FilmGrain` una vez sobre todo el video.
- Rutas cortas: `gab/` = `characters/gabriel/`, `maria/` = `characters/maria/`, `mariac/` = `characters/maria/primer-plano/`, `mano/` = `props/hist-014/`, `sfx/` = `audio/sfx/terceros/`.

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra (sin pasar del final del archivo).

| Audio | Entra | Última palabra | Corta en |
|---|---|---|---|
| L01 | 0 | 154 | 159 |
| L02 | 176 | 209 | 215 |
| L03 | 226 | 379 | 385 |
| L04 | 404 | 566 | 572 |
| L05 | 584 | 652 | 658 |
| L06 | 672 | 695 | 701 |
| L07 | 724 | 882 | 888 |
| L08 | 900 | 942 | 948 |
| L09 | 961 | 991 | 997 |
| L10 | 1007 | 1121 | 1127 |
| L11 | 1190 | 1294 | 1298 |

Palabras de referencia (cuadro global): «escribes» 7, «pregunta» 31, «culpa» 85, «dudar» 140 · «María» 176 · «Nazaret» 232, «Gabriel» 285, «una» 305, «José» 348, «María» 371 · «inquietó» 417, «El ángel» 445, «dijo» 462, «no temiera» 473, «hijo» 519, «Jesús» 556 · «cómo» 615, «y preguntó» 634 · «¿Cómo» 672, «esto?» 685 · «regañó» 748, «explicó» 780, «Espíritu Santo» 802, «vendría» 824, «sobre ella» 840 · «Nada» 900, «Dios» 936 · «María» 972 · «He aquí» 1007, «sierva» 1024, «Hágase» 1065, «palabra» 1111 · «cómo» 1224, «aún así» 1256, «decirle» 1269, «sí» 1288.

Pausas buscadas entre audios: la disolvencia por luz del escritorio a la casa (159–176), la llegada de la luz a la puerta (385–404), el **aire de la pregunta** (658–672 y 701–724) y el **silencio en que el ángel se va** (1127–1190, con la disolvencia al escritorio).

### Planos

**M1 · gancho · 0–169** · L01
- **Fondo:** FH (`hist-014-escritorio-noche-full-reference.png`).
- **Sprite mano (`mano/mano-s1`):** `escribe` 0 (la punta del lápiz sigue la letra) · `detiene` 48 (en el «…» tras «pregunta») · `duda` 86 («culpa») · `suelta` 140 («dudar»): el lápiz cae sobre la página.
- **Letra manuscrita:** «Dios, ¿cómo va / a salir esto?» en dos renglones de la página izquierda (lienzo x ≈ 180–640, y ≈ 1330 y 1420), descubierta 4–46 al paso de la punta.
- **Cámara:** `z` 1,00 (720, 1280) hasta 20; push-in a `z` 1,12 hacia la página (650, 1250) 20–160.
- **Ambiente:** luces de Navidad con `flicker` suave (`lights` sobre las bombillas del borde izquierdo y superior); `dust` muy leve en el cono cálido; `handheld` 2.
- **Textos:** título «¿Se vale preguntarle a Dios?» 0–90, arriba. Subtítulos de L01 en la banda media (y ≈ 560; sobre la Biblia y la taza, por encima del cuaderno).
- **Sonido:** M18 lejano, como desde otra habitación, 0–170. S12 «tic» muy bajo en 140 (el lápiz cae). Lápiz sobre papel: no hay efecto.
- **Salida:** **disolvencia por luz** 150–176: el brillo de las luces crece en `screen` y P2 entra con `crossfadeIn` 10 (160–169) desde esa luz cálida.

**P2 · puente · 170–223** · L02
- **Fondo y personaje:** FC `full` desenfocado (`bg.blur` 8). `mariac/s1/s1-piensa.png` en primer plano, a la derecha del centro (k ≈ 2,1 px de pantalla por px de celda; el ancla abajo, fuera del cuadro). Respiración.
- **Cámara:** `z` 1,15 → 1,20, centro (1080, 1000) → (1100, 1000).
- **Ambiente:** `dust` en el haz de la ventana (a la derecha, detrás de ella, `behind`).
- **Textos:** «Lucas 1» 182–222, arriba. Subtítulo arriba (la cara ocupa y ≈ 700–1140).
- **Sonido:** M15 entra muy baja en 162.
- **Salida:** corte en 224.

**P3a · Gabriel va a Nazaret · 224–304** · L03 («En Nazaret, Dios envió al ángel Gabriel»)
- **Fondo y personaje:** la calle (`backgrounds/nazaret-taller-jose/nazaret-taller-jose-l0.png`) como placa. `gab/espalda.png` camina hacia la puerta de la derecha: ancla de pies (900, 1900) a k 0,62 → (1180, 1640) a k 0,48 (se aleja), con `bob` de paso.
- **Cámara:** paneo `z` 1,00 → 1,05, centro (760, 1080) → (960, 1060).
- **Ambiente:** `petals` (hojas, 10–12) que cruzan con el viento; `dust` contra el sol (arriba a la derecha).
- **Textos:** subtítulo arriba (sobre el cielo; Gabriel queda en el centro).
- **Sonido:** S06 `s06-viento-ambiente-159611.mp3` bajo desde 224.
- **Salida:** corte en 305 («una»), por la puerta.

**P3b · María en su casa · 305–389** · L03 («a una virgen comprometida con José: María.»)
- **Fondo y personaje:** FC en capas. `maria/hist-014/s1/s1-pano.png`, medio cuerpo a la derecha (ancla ≈ (1180, 2260) del lienzo, k ≈ 2,2), mirada baja al paño. Respiración.
- **Cámara:** `z` 1,10 → 1,16, centro (1000, 1180) → (1020, 1200); acento leve en «María» (371).
- **Ambiente:** `dust` en el haz pintado de la ventana; `handheld` 2.
- **Textos:** subtítulo abajo (la barbilla queda en y ≤ 1080).
- **Sonido:** S06 más bajo (el viento, ya desde fuera). M15 sostenida.
- **Salida:** corte en 390.

**P4a · llega la luz · 390–444** · L04 («Ella se inquietó.»)
- **Fondo y personajes:** FC en capas, plano amplio. `gab/s1/s1-quieto.png` de cuerpo entero en el vano (pies ≈ (370, 1560), k ≈ 1,37), delante de la pared. **LUZ** detrás de él (centro ≈ (370, 950), k ≈ 0,85, `screen`) sube 390–410. María en primer término a la derecha (igual que en P3b): `pano` 390 · `mira` 400 (a la puerta) · `inquieta` 418 («inquietó»).
- **Cámara:** `z` 1,00 → 1,04, centro (740, 1120) → (760, 1100).
- **Ambiente:** `dust` en la luz de la puerta; la luz de la puerta también se ve en el suelo (`lights` cálida baja).
- **Textos:** subtítulo abajo, de una línea.
- **Sonido:** S18 `s18-sincopa-suave-47274.mp3` muy bajo en 390 (sustituto del «brillo»). M15 sube un poco. S06 se apaga 390–400.
- **Salida:** **corte por mirada** en 445 («El ángel»): María mira a la izquierda → Gabriel mira a la derecha.

**P4b · «no temas» · 445–579** · L04 («El ángel le dijo que no temiera: tendría un hijo, y lo llamaría Jesús.»)
- **Fondo y personaje:** FC con `l0` y `l1` (sin `l2`). `gab/s1`: `quieto` 445 · `abre` 460 («dijo») · `extiende` 474 («no temiera») · `extiende-blink` 520–522 · `extiende`. LUZ detrás, con un latido en «Jesús» (556).
- **Cámara:** `z` 1,50 → 1,62, centro (440, 900) → (440, 880).
- **Ambiente:** `dust` lento en la luz; sin cámara en mano (momento de lo santo).
- **Textos:** subtítulo abajo (la cara de Gabriel en y ≈ 500–650).
- **Sonido:** M15 cálida.
- **Salida:** corte en 580.

**P5 · la pregunta · 580–721** · L05 + L06 (cita Lc 1:34)
- **Fondo y personaje:** FC `full` desenfocado. `mariac/s1`: `piensa` 580 · `pregunta` 634 («y preguntó») · `pregunta-blink` 648–650 · `pregunta` · `escucha` 708.
- **Cámara:** push-in muy lento `z` 1,15 → 1,22.
- **Ambiente:** `dust` casi invisible.
- **Textos:** subtítulo «Pero ella no entendía cómo, y preguntó:» 584–660, arriba. **Cita** «¿Cómo será esto?» · **Lc 1:34**, 672–721, arriba, palabra por palabra (672, 679, 685). Es fragmento y se muestra así.
- **Sonido:** **M15 casi a cero** 650–722 (el silencio de la pregunta).
- **Salida:** corte en 722.

**P6a · el ángel no la regañó · 722–823** · L07 («El ángel no la regañó: le explicó que el Espíritu Santo»)
- **Fondo y personaje:** como P4b. `gab/s1/s1-extiende.png` sostenido · `extiende-blink` 764–766. LUZ crece despacio desde «explicó» (780) hasta el corte.
- **Cámara:** `z` 1,62 → 1,70.
- **Ambiente:** `dust` en la luz; `sparkle` escaso y lento **detrás** (`behind`), en la luz del vano, lejos de la cabeza (nada que se lea como halo).
- **Textos:** subtítulo abajo.
- **Sonido:** M15 vuelve cálida en 724.
- **Salida:** corte en 824 («vendría»).

**P6b · sobre ella · 824–897** · L07 («vendría sobre ella, y dijo:»)
- **Fondo y personaje:** FC `full` desenfocado. `mariac/s1/s1-escucha.png` · parpadeo (`pregunta-blink`) 862–864 · `escucha`.
- **Cámara:** push-in mínimo `z` 1,18 → 1,22.
- **Ambiente:** una luz cálida (`lights`, radio animado) crece sobre María desde «sobre ella» (840); `dust` lento.
- **Textos:** subtítulo arriba.
- **Salida:** corte en 898.

**P6c · nada hay imposible · 898–956** · L08 (cita Lc 1:37)
- **Fondo y personajes:** FC en capas, plano amplio como P4a: Gabriel (`extiende`) en el vano con LUZ; María (`maria/hist-014/s1/s1-mira.png`) en primer término a la derecha, con el paño.
- **Cámara:** pull-out `z` 1,08 → 1,00, centro (760, 1120).
- **Ambiente:** `dust`; LUZ en su punto más alto.
- **Textos:** **Cita** «nada hay imposible para Dios» · **Lc 1:37**, 900–956, **arriba** (dos renglones a 52 px; la cabeza de Gabriel empieza en y ≈ 460), palabra por palabra.
- **Salida:** corte en 957.

**P7 · el sí · 957–1131** · L09 + L10 (cita Lc 1:38)
- **Fondo y personaje:** FC `full` desenfocado. `mariac/s2`: `inclina` 957 · `levanta` **1006** («He aquí») · `sonrie` 1064 («Hágase») · `sonrie-blink` 1100–1102 · `sonrie`.
- **Cámara:** fija `z` 1,18; acento de push-in 1,18 → 1,20 en 1006–1016 (absorbe el salto); push-in mínimo en la sonrisa.
- **Ambiente:** luz cálida en la cara (la de P6b, sostenida); `dust` casi invisible; sin cámara en mano.
- **Textos:** subtítulo «Entonces María dijo:» 961–1000, arriba. **Cita** «He aquí la sierva del Señor; hágase conmigo conforme a tu palabra» · **Lc 1:38**, 1007–1131, arriba, palabra por palabra.
- **Sonido:** **M15 abre en 1007** («He aquí»).
- **Salida:** corte al plano amplio en 1132.

**P8 · el ángel se fue · 1132–1181** · silencio
- **Fondo y personaje:** FC en capas, plano amplio. **La puerta vacía.** LUZ se retira 1132–1165 (de 0,9 a 0). `maria/hist-014/s2`: `mira` 1132 (a la puerta) · `paz` 1156 · `paz-blink` 1170–1172.
- **Cámara:** push-in lento `z` 1,00 → 1,05 hacia María, centro (760, 1120) → (820, 1100).
- **Ambiente:** el `dust` de la puerta se apaga con la luz; queda el haz de la ventana.
- **Textos:** ninguno.
- **Sonido:** M15 baja a un respiro; S06 viento muy bajo por la puerta abierta.
- **Salida:** **disolvencia por luz inversa** 1170–1190: la última luz de la casa se vuelve el brillo del escritorio; M9 entra con `crossfadeIn` 10 (1172–1181).

**M9 · remate y bucle · 1182–1349** · L11
- **Fondo:** FH. En la página, la pregunta de M1 ya escrita y el lápiz suelto.
- **Sprite mano (`mano/mano-s2`):** `toma` entra deslizándose desde abajo a la derecha 1186–1204 · `escribe` 1256 («aún así») · «Sí.» escrito 1270–1292 debajo de la pregunta (lienzo y ≈ 1510), con «decirle que sí» · `levanta` 1296 · `reposa` 1310: el lápiz vuelve a la página.
- **Cámara:** pull-out `z` 1,20 → 1,04 desde la página (1182–1349).
- **Ambiente:** las mismas luces con `flicker`; `handheld` 2.
- **Texto:** frase remate «Puedes preguntarle a Dios cómo… y aun así decirle que sí.» 1190–1349, palabra por palabra con L11, en la banda superior (sin subtítulo aparte).
- **Sonido:** M18 vuelve lejano en 1182, cruzándose con la cola de M15, que resuelve 1190–1300. S12 «tic» en 1310 (el lápiz).
- **Cierre · 1320–1349:** sting de ~1 s (`audio/sfx/ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre M9, sin fundido a negro. El bucle vuelve a M1: la página en blanco y la mano que empieza a escribir.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, un texto, un cambio de luz o un movimiento de cámara. Los huecos más largos: P4b 474–520 (1,5 s, con push-in y la luz), P7 1016–1064 (1,6 s, la cita entra palabra por palabra) y M9 1204–1256 (1,7 s, la frase remate palabra por palabra).

## 8. Pendientes y riesgos

- **Aprobación de §4:** todo en `review`. La persona ve las hojas de QA y los videos de §3 y decide lo de §4; con eso las piezas pasan a `animatic`.
- **Bases y piezas compartidas:** `characters/maria/` (base de HIST-010, aquí no se usa en pantalla) y la calle de HIST-010 no se tocan. `characters/maria/primer-plano/` queda como pieza reutilizable para HIST-015 y HIST-016.
- **L06 rápida (0,76 s):** se le da aire en el montaje; si al oírla suena apurada, se regenera solo L06.
- **Manga cortada:** las dos hojas MANO terminan en el borde de la celda; el giro de −25° la saca del cuadro, pero se comprueba en el render.
- **Video final:** ampliar ×2 las siete hojas y los dos fondos y procesar de nuevo.
- **Efectos que faltan:** lápiz sobre papel (se omite) y brillo (S18 como sustituto). Los efectos se clasificaron por título y no se escucharon (`docs/youtube/MUSICA.md` §10–§11).
- **Voz:** completar en [`14-maria-voz.md`](14-maria-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Portada (C):** solo la guía. Se compone en Remotion al cerrar (`ismv-cerrar`).
