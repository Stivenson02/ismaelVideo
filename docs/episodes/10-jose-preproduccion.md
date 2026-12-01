# HIST-010 · Preproducción

**Historia:** [`10-jose.md`](10-jose.md) · **Checklist:** [`10-jose-recursos.md`](10-jose-recursos.md) · **Prompts:** [`10-jose-prompts.md`](10-jose-prompts.md) · **Voz:** [`10-jose-voz.md`](10-jose-voz.md) · **Sonido:** [`sonido-ecos-009-010-011.md`](sonido-ecos-009-010-011.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-11-27):** las 18 imágenes de prioridad A están procesadas y los 11 audios ya tenían sus tiempos (no se volvió a correr `voz`). La hoja de animación está armada (§7): el Reel dura **47,2 s (1416 cuadros)**, con la frase remate y el sting. Las piezas quedaron en `review` hasta que la persona aprobó §4 (2026-11-28): ahora están en `animatic`. No hay nada en `final`. Gate `ready-for-plan` para el animatic y plan en borrador: [`../plans/HIST-010-plan.md`](../plans/HIST-010-plan.md).

---

## 1. Inventario

Bandeja `art-inbox/hist-010/` cruzada con la tabla de entrega de [`10-jose-prompts.md`](10-jose-prompts.md). La persona aprobó el lote A el 2026-11-26 (log en `art-inbox/hist-010/_artes-log.md`).

| Recibido | Detalle |
|---|---|
| Escenarios | FM y F2 (solo `full.png`); F1 completo (`full`, `l0`, `l1`, `l2`) |
| Bases | JOSE, MARIA, JMN (las tres **compartidas** con HIST-009, 014, 015 y 016), JOSED, PUEBLO |
| Props | FIG (`PROPS/figuras.png`, cuatro figuras), CAJA |
| Hojas de sprites | JOSE-S1, JOSE-S2, JOSED-S3, MANO-S1, MANO-S3 |
| **Falta (prioridad B, no se pidió aún)** | JM, capas `l0`/`l1` de FM y F2, MARIA-S1, PUEBLO-S1, ANGEL, JM-S1, JMN-S1, MANO-S2 |
| **Falta (prioridad C)** | COVER (portada guía) |

**Sobran (variantes):**
- `F1/l0-v2.png`: segundo intento de la calle. **Se usa `l0.png`** (decisión en §4): su calle queda abierta y despejada en el centro, con sitio para el grupo del pueblo en P4a, y la puerta y la escalera a la izquierda enmarcan; en `l0-v2` una casa grande ocupa el tercio izquierdo. Las dos conservan el olivo y los arbustos que no se pidieron, así que la variante no arregla eso.
- `F1/l2-v2.png`: **se usa en lugar de `l2.png`**. En `l2.png` quedan virutas sueltas sobre el croma, debajo del banco, que con el parallax flotarían sobre el suelo del taller; `l2-v2` sale limpia (ver §2).
- `PROPS/mano-s1-v2/-v3.png` y `mano-s3-v2/-v3.png`: reintentos con el mismo fallo de altura. Se usan las primeras, como dice la tabla; el fallo se corrige en la animación (§3).

`audit`: todas las piezas de personaje, props, hojas y las capas `l1`/`l2` de F1 tienen croma verde liso recortable. Los `full.png` y `F1/l0` son opacos (los `full` salen como «fondo neutro», pero se procesan como escena opaca, sin recorte).

**Tamaños:** FM y F2 llegaron a **941 × 1672** (9:16) y F1 a **1086 × 1448** (3:4). La proporción coincide, pero todos quedan por debajo del mínimo del checklist (§4): se amplían ×1,53 (FM, F2) y ×1,49 (F1) hasta el lienzo final.

## 2. Registro de procesamiento

Todo con `python tools/ismv_prep.py` y los comandos exactos de la tabla de entrega, salvo F1 (ver la fila). Hojas de QA en `art-inbox/hist-010/<ID>/_qa/`; videos de revisión en `art-inbox/hist-010/_previews/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| JOSE | `key JOSE/base.png` | `characters/jose/base.png` | 1024 × 1536 con alfa. **Compartida:** no se tocó el arte, solo se recortó |
| MARIA | `key MARIA/base.png` | `characters/maria/base.png` | 1024 × 1536 con alfa. Compartida |
| JMN | `key JMN/base.png` | `characters/jose-maria-nino/base.png` | 1254 × 1254 con alfa. Compartida |
| JOSED | `key JOSED/base.png` | `characters/jose/dormido/base.png` | 1254 × 1254 con alfa (solo diseño; en pantalla va `s3-dormido`) |
| PUEBLO | `key PUEBLO/base.png` | `characters/hist-010/pueblo/base.png` | 1254 × 1254 con alfa |
| FM | `layers FM … --size 1440x2560 --depths 0.5,1` | `backgrounds/hist-010-sala-navidad/` | Sin capas: placa fija `hist-010-sala-navidad-full-reference.png` |
| F1 | `layers … --size 1620x2160 --depths 0.4,1,1.3`, sobre una copia temporal de la carpeta con `l2-v2.png` en el lugar de `l2.png` (los crudos no se tocaron) | `backgrounds/nazaret-taller-jose/` | Tres capas + referencia. Apiladas vs referencia **0,032** (casi idénticas). Avisos: `l0` y `l1` «no se pudo registrar contra full; se usó sin mover» (ver §3). Prueba de parallax **sin magenta**. El `layers.json` anota la fuente de `l2` |
| F2 | `layers F2 … --size 1440x2560 --depths 0.3,1` | `backgrounds/nazaret-casa-jose/` | Sin capas: placa fija `nazaret-casa-jose-full-reference.png` |
| FIG | `sheet PROPS/figuras.png … --names nino,maria,pastor,jose` | `props/hist-010/figuras/` | 4 celdas de 439 × 740, alineadas abajo al centro |
| CAJA | `key PROPS/caja.png` | `props/hist-010/caja.png` | 1254 × 1254 con alfa |
| JOSE-S1 | `sprites … --grid 2x2 --names trabaja,detiene,dolido,dolido-blink` | `characters/jose/s1/` | 4 cuadros de 512 × 768. `detiene` 28 %; `dolido` 59 % y registro fallido; `dolido-blink` 2 % |
| JOSE-S2 | `sprites … --grid 2x2 --names frente,barba,decide,decide-blink` | `characters/jose/s2/` | 4 cuadros de 512 × 768. `barba` 63 % y registro fallido; `decide` 66 %; `decide-blink` 15 % |
| JOSED-S3 | `sprites … --grid 2x2 --names dormido,abre,incorpora,sentado` | `characters/jose/dormido/s3/` | 4 cuadros de 627 × 627. `abre` 5 %; `incorpora` 34 % y `sentado` 41 %, registro fallido |
| MANO-S1 | `sprites … --grid 2x2 --names sostiene,baja,suelta,sale` | `props/hist-010/mano-s1/` | 4 cuadros de 512 × 768. `baja` 45 %, `suelta` 44 %, `sale` 18 %; registro fallido en los tres (esperado: la mano se mueve) |
| MANO-S3 | `sprites … --grid 2x2 --names sostiene,baja,suelta,sale` | `props/hist-010/mano-s3/` | 4 cuadros de 512 × 768. `baja` 43 %, `suelta` 41 %, `sale` 24 %; registro fallido en los tres |

Cada set deja su `*.set.json` y cada fondo su `*.layers.json`. Reutilizados sin procesar: la lámpara `props/hist-004/oil-lamp/` (base y llama aparte), el sting y el símbolo de Ismael.

## 3. QA: qué revisar antes de aprobar

**Hojas de QA:** `art-inbox/hist-010/JOSE/_qa/s1-qa.png`, `s2-qa.png`, `JOSED/_qa/s3-qa.png`, `PROPS/_qa/mano-s1-qa.png`, `mano-s3-qa.png` y `F1/_qa/nazaret-taller-jose-qa.png` (más `FM/_qa/…` y `F2/_qa/…`).

**Videos de cada gesto** (12 fps), en `art-inbox/hist-010/_previews/`:
`jose-s1-noticia.mp4`, `jose-s2-decide.mp4`, `josed-s3-despierta.mp4` (con respiración); `mano-s1-pone-maria.mp4` y `mano-s3-pone-jose.mp4` (tal como salen) y **`mano-s1-pone-maria-corregido.mp4`** y **`mano-s3-pone-jose-corregido.mp4`** (con el desplazamiento propuesto abajo). Prueba de parallax del taller: `art-inbox/hist-010/F1/_qa/nazaret-taller-jose-parallax.mp4`.

### Avisos generales

- **Resolución de las hojas (todas).** Los cuadros miden 512 × 768 (2:3) y 627 × 627 (JOSED): todos por debajo de ~1100 px de alto. Un medio cuerpo en el Reel ocupa ~1100–1300 px, así que se amplían ×1,7–2,5 y se verán blandos. **Sirve para el animatic.** Para el video final: ampliar ×2 cada hoja con un ampliador de IA y volver a correr el mismo comando.
- **Resolución de los fondos.** Ampliados ×1,49–1,53. El push-in de M1 hasta ×1,3 deja la sala a ~×2 sobre el original: blanda pero aceptable en el animatic. Para el final: ampliar ×2 o pedir las capas B a mayor resolución.
- **Prueba de parallax de FM y F2.** Sin capas `l0`/`l1`, sus pruebas salen **todas en magenta**: no es un hueco del arte, es que no hay capas que apilar (la «diferencia» 0,14–0,19 se mide contra una pila vacía). En el animatic son placas fijas con push-in.
- **F1, avisos de registro.** `l0` es una calle pintada de nuevo (no una edición del taller), así que no puede registrarse contra `full`: es normal y no se nota, porque solo se ve por el vano de la puerta. `l1` tampoco registró, pero conserva el lienzo: la pila coincide con la referencia (0,032) y en el parallax no hay huecos ni descuadres. Aprobar.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **MANO-S1** pone a María | **La figura cambia de altura entre celdas** (aviso del log). Medido sobre los cuadros (celda de 512 × 768): la base de la figura está en y = 551 en `sostiene`, **646 en `baja`**, 638 en `suelta` y `sale`. Es decir, en `baja` la figura queda 8 px **por debajo** de la línea de apoyo y en `suelta` rebota hacia arriba. El ancho de la base es el mismo en los cuatro (238 px) y el centro también (x ≈ 236): **no cambia la escala ni el lado**, solo la altura | **Desplazar por cuadro en Y** (coordenadas de celda; ×escala en pantalla): `sostiene` 0 · `baja` **−14 px** (queda 6 px sobre la línea, «a punto de tocar») · `suelta` 0 · `sale` 0. La línea de apoyo queda en y = 638. Sin arte nuevo. Ver `mano-s1-pone-maria-corregido.mp4` |
| **MANO-S3** pone a José | Lo mismo: base en y = 595 (`sostiene`), **673 (`baja`)**, 657 (`suelta`, `sale`). Ancho de base 189–195 px y centro x ≈ 253 en los cuatro | `sostiene` 0 · `baja` **−22 px** · `suelta` 0 · `sale` 0. Línea de apoyo en y = 657. Ver `mano-s3-pone-jose-corregido.mp4` |
| **MANO** (las dos) · salto de `sostiene` a `baja` | La figura baja ~90 px de celda en un solo cambio | En Remotion, `sostiene` baja deslizándose en Y durante 6 cuadros antes del cambio a `baja`, así el gesto se lee continuo |
| **MANO** (las dos) · `sale` | `sale` conserva un **fantasma de la mano** con alfa baja (< 50 %) en las ~150 filas de arriba: las puntas de los dedos se recortaron a medias | Enmascarar `sale` por encima de la cabeza de la figura (de y = 0 a y ≈ figura − 20) y sacar la mano con un deslizamiento hacia arriba de 12 cuadros. Tras eso, la figura que queda es `sale` enmascarado (no se cambia por FIG, que es otro dibujo) |
| **MANO frente a FIG** · escala | Para que las figuras de la mesa tengan una escala coherente: base de María 334 px en FIG y 238 en MANO-S1; base de José 301 en FIG y 194 en MANO-S3 | Con FIG a escala *k*: MANO-S1 a ×1,40 *k* y MANO-S3 a ×1,55 *k*. El plan lo afina |
| **JOSE-S1** la noticia | `trabaja` → `detiene` fino (28 %). `dolido` (59 %) baja el cepillo y cambia la cara; el registro falló, pero la caja de la figura apenas se mueve (y 25 → 24, x 9–490 → 10–494). Parpadeo limpio | Aprobar. En P3b los cambios caen con palabras de la voz |
| **JOSE-S2** decide de noche | Cada cuadro redibuja el gesto (mano de la frente a la barba y luego abajo, 63–66 %), con la misma escala y la misma caja. En `decide` mira a la derecha (hacia la lámpara) | Aprobar. Los cambios son gestos grandes, a 2,2 s entre sí; no se generan intermedios (saldría doble imagen) |
| **JOSED-S3** despierta | La estera y las sandalias quedan fijas en los cuatro cuadros. `incorpora` (34 %) y `sentado` (41 %) son el gesto pedido: el cuerpo se levanta | Aprobar. **Aviso de composición:** F2 ya tiene una estera pintada a la izquierda; colocar el sprite encima para taparla, o encuadrar más cerrado (ver §8) |
| **JOSE** base | Medio cuerpo, tres cuartos hacia la derecha, labios cerrados | Aprobar (compartida) |
| **MARIA** base | Medio cuerpo, mirada a la izquierda, recatada | Aprobar (compartida) |
| **JMN** base | María a la izquierda con la mano en el brazo de José; José sostiene al niño y lo mira | Aprobar (compartida) |
| **PUEBLO** | Cinco vecinos con cara, mano en la boca, miradas de reojo a la derecha; sin violencia | Aprobar. En P4a, el grupo a la izquierda del cuadro para que miren hacia el centro |
| **FIG** | Niño en su pesebrito, María arrodillada, pastor, José. Bases alineadas abajo | Aprobar. En el animatic se usan `nino` y `pastor`; María y José salen de las hojas MANO |
| **CAJA** | Caja abierta, papel de seda; **José de pie**, igual a la figura de FIG. Sirve para el match cut | Aprobar |
| **FM** sala | Mesa de madera con el establo vacío a la izquierda, espacio libre a la derecha; ventana con luces y árbol al fondo | Aprobar |
| **F1** taller | Banco de lado a lado, puerta abierta a la derecha, herramientas; parallax limpio. La calle `l0` tiene un olivo y arbustos verdes no pedidos (capa opaca: no afecta al recorte) | Aprobar con `l0` y `l2-v2` |
| **F2** casa | Estera a la izquierda, mesa baja al centro, ventana con estrellas, puerta a la derecha | Aprobar |

## 4. Decisiones para la persona

**Aprobado por la persona (2026-11-28, «Apruebo, rehacer avaro»):** las piezas pasan de `review` a `animatic` con las decisiones por defecto de esta sección.

Mis opciones por defecto (lo que está en la hoja de §7); cada una se cambia sin rehacer arte:

1. **F1 calle:** `l0.png` (no `l0-v2`), por la calle despejada al centro para el grupo de P4a.
2. **F1 banco:** `l2-v2.png` (no `l2`), porque no deja virutas flotando. Ya está procesado así.
3. **MANO-S1 y MANO-S3:** se corrige la altura **desplazando `baja` en Y** (−14 y −22 px de celda), se desliza `sostiene` antes del cambio y se enmascara el fantasma de `sale`. Alternativa: regenerar las hojas (ya fallaron tres intentos cada una).
4. **Bucle final sin MANO-S2:** en el animatic, M2 abre en la caja con José y la cámara barre a la izquierda hacia el pesebre, dejando la caja fuera de cuadro, antes de que la mano entre con José. Así no se ve la caja llena después de sacarlo.
5. **El ángel:** solo luz animada en Remotion (sin la silueta de HIST-001), hasta que llegue ANGEL (B).
6. **Duración:** **47,2 s** con sting, sin recortes de texto. Si se quiere bajar, propongo apretar pausas (no texto): la entrada de L11 (−12 cuadros), el fundido de la lámpara (−8), el barrido de luz (−6) y la pausa de L01 a L02 (−4) → **46,2 s**. No se aplican los recortes de texto aprobados («Y sin él…», «delante de todo el pueblo»).
7. **Música:** M18 solo en la sala de hoy (M1 y M2) y M15 en todo el relato; no se mezclan en el mismo plano.

## 5. Cambios en la herramienta

Ninguno.

## 6. Voz medida

Los 11 audios (Fish, voz **Joss**, 2026-11-27) ya tenían su `.words.json`, medidos con `python tools/ismv_prep.py voz public/assets/audio/narration/10-jose-L*.mp3` (L07 se midió otra vez al regenerarla, 18:41). No se volvió a correr. **11 de 11** presentes y cada transcripción dice su frase. Los errores de la transcripción automática («recibirá María» por «recibir a María», «dice.» por «dice:», «y» con la pausa del «…») no están en el audio; el texto de pantalla sale del guion aprobado.

| Audio | Duración | Habla | Pausas internas | Plano |
|---|---|---|---|---|
| L01 gancho | 6,01 s | 0–5,78 s | 0,3 s tras «pesebre,»; ~0,6 s en el «…» tras «pastores» | M1 |
| L02 puente | 2,80 s | 0–2,56 s | 0,48 s tras «José.» | P2 |
| L03 conflicto | 5,41 s | 0–5,20 s | ~0,4 s tras «él»; 0,28 s tras «juntos,» | P3a–P3b |
| L04 podía | 4,21 s | 0–3,86 s | 0,48 s tras «pueblo» | P4a–P4b |
| L05 cita Mt 1:19 | 5,41 s | 0–5,14 s | en las comas (0,12–0,42 s) | P4b |
| L06 sueño | 2,80 s | 0–2,62 s | 0,48 s tras «Entonces,» | P5 |
| L07 cita Mt 1:20 | 2,85 s | 0–2,52 s | 0,44 s tras «temas» y 0,52 s tras «María» | P5 |
| L08 despertó | 2,98 s | 0–2,74 s | — | P6a |
| L09 ni una palabra | 2,38 s | 0–2,18 s | — | P6b |
| L10 Jesús | 3,37 s | 0–2,78 s | ~0,4 s en el «…» tras «obedeció» | P6c |
| L11 remate | 3,79 s | 0–3,56 s | 0,24 s en el punto y coma | M2 |

**38,9 s de habla** (42,0 s con las colas de silencio). Con las pausas entre audios la voz termina en el cuadro 1373 (45,8 s) y el Reel dura **47,2 s (1416 cuadros)**. Pendiente del registro de Fish: modelo, ajustes y plan (ver [`10-jose-voz.md`](10-jose-voz.md)).

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en cuadros pares (12 fps en doses), con respiración entre cambios.
- Cámara: `z` es el zoom sobre la placa del fondo; `x`/`y` el desplazamiento en px del lienzo.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. **Subtítulos sin tapar caras:** se indica en cada plano si van arriba o abajo.
- **Citas:** Mt 1:19 (completa) y Mt 1:20 (fragmento) van entre «», con estilo de cita y la referencia, distinto de los subtítulos. Mientras se ve la cita no hay subtítulo aparte.
- Fondos: F1 en tres capas (`l0` 0,4 · `l1` 1 · `l2` 1,3); FM y F2 como placas `…-full-reference.png` (sin parallax en el animatic).
- Rutas cortas: `jose/` = `characters/jose/`, `props/` = `props/hist-010/`, `sfx/` = `audio/sfx/terceros/`.

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra.

| Audio | Entra | Última palabra | Corta en |
|---|---|---|---|
| L01 | 0 | 173 | 179 |
| L02 | 189 | 266 | 272 |
| L03 | 284 | 440 | 446 |
| L04 | 458 | 574 | 580 |
| L05 | 590 | 744 | 750 |
| L06 | 770 | 849 | 855 |
| L07 | 865 | 941 | 947 |
| L08 | 965 | 1047 | 1053 |
| L09 | 1063 | 1128 | 1134 |
| L10 | 1144 | 1227 | 1233 |
| L11 | 1260 | 1367 | 1373 |

Las pausas más largas entre audios son buscadas: el fundido de la lámpara (750–770), el barrido de luz (947–965) y la entrada de la frase remate (1233–1260), donde la mano pone a José.

### Planos

**M1 · gancho · 0–183** · L01
- **Fondo y props:** FM (`hist-010-sala-navidad-full-reference.png`). Sobre la mesa, delante del establo: `props/figuras/figuras-nino.png` y `figuras-pastor.png` ya puestos; la caja `props/caja.png` a la derecha, sobre la madera.
- **Sprite mano (`props/mano-s1`):** `sostiene` entra deslizándose desde arriba 26–40 («niño», 42) y baja deslizándose 6 cuadros · `baja` 50 (−14 px) · `suelta` 58 · `sale` 68, enmascarado arriba y con la mano saliendo hacia arriba 68–80. Desde 80 queda solo María.
- **Cámara:** fija sobre la mesa hasta 104; push-in `z` 1,00 → 1,30 hacia la caja (`x` +150, `y` +100) 104–178, con «y siempre hay uno» (122) hasta «caja» (164–173).
- **Textos:** título «El que siempre olvidamos» 0–90, arriba. Subtítulos de L01 en la banda superior-media (pared y ventana, sin caras), desde 90.
- **Sonido:** M18 `music/m18-villancico-that-christmas-176114.mp3` bajo, como desde otra habitación, 0–183. S12 `s12-golpe-corto-suave-44138.mp3` («tic» de madera) en 60, cuando la base de María toca la mesa. S20 `s20-hojas-crujir-89419.mp3`, un trozo muy bajo, en 150 (papel de seda de la caja), si suena a papel.
- **Salida:** **match cut** en 184: la cabeza de la figura de José en la caja → la cabeza de José en el taller, en el mismo punto de pantalla y a escala parecida. M18 se corta con el corte.

**P2 · puente · 184–283** · L02
- **Fondo y personaje:** F1 en capas; `jose/s1/s1-trabaja.png` detrás del banco `l2`, a la izquierda-centro (el banco tapa la cintura). Respiración.
- **Cámara:** push-in `z` 1,00 → 1,10 (184–283) con deriva `x` +40 para que se note el parallax; acento leve en 218 («Y sin él»).
- **Texto:** «Mateo 1» 195–265 (tras «José»), arriba. Subtítulos abajo (la cara de José queda en el tercio superior).
- **Sonido:** S23 `s23-golpes-madera-89420.mp3`, golpes de trabajo cortos y bajos en 186 y 236. **No** usar `s31` (cepillo de dientes) ni `s23-rasgunos`. M15 `music/m15-nostalgia-autumn-memory-165948.mp3` entra muy baja en 190.
- **Salida:** corte en 284 (el guion lo pide así).

**P3a · María en la puerta · 284–339** · L03 («María estaba comprometida con él.»)
- **Fondo y personaje:** F1; `maria/base.png` en el vano de la puerta, **entre `l0` y `l1`**, con la calle del atardecer detrás. Mira a la izquierda (hacia José). Respiración.
- **Cámara:** paneo `x` +300 hacia la puerta con `z` 1,00 → 1,20 (284–320); fija después.
- **Texto:** subtítulos abajo, fuera de la cara de María.
- **Sonido:** S09 `s09-puerta-crujido.wav` muy bajo en 286 (llega María). M15 sigue baja.
- **Salida:** **corte por mirada** en 340 («y antes»): María mira a la izquierda → José mira a la derecha.

**P3b · la noticia · 340–457** · L03 («Y antes de vivir juntos, esperaba un hijo que no era suyo.»)
- **Fondo y personaje:** F1, encuadre de José detrás del banco. `jose/s1`.
- **Sprite:** `trabaja` 340 · `detiene` 352 (levanta la cabeza hacia la puerta, con «antes», 349) · `dolido` 404 («hijo») · `dolido-blink` 424–426 · `dolido` hasta 457.
- **Cámara:** fija; push-in muy leve `z` 1,10 → 1,14 (404–457).
- **Texto:** subtítulos abajo.
- **Sonido:** S23 un golpe en 344 (el último trabajo) y silencio de taller desde 352. **La música baja a un tono grave en 429** («suyo»).
- **Salida:** corte en 458; el murmullo entra antes (J-cut).

**P4a · el pueblo · 458–537** · L04 («José podía avergonzarla delante de todo el pueblo,»)
- **Fondo y personajes:** `backgrounds/nazaret-taller-jose/nazaret-taller-jose-l0.png` **sola** (la calle), con gradación de noche (azul, menos saturada); `characters/hist-010/pueblo/base.png` a la izquierda, recortado abajo, mirando de reojo a la derecha. Respiración.
- **Cámara:** paneo lateral `x` −100 → +100 (458–537); micro-empujón en 521 («pueblo»).
- **Texto:** subtítulos arriba (las caras del grupo ocupan el centro y la mitad baja).
- **Sonido:** S08 `s08-multitud-preocupada-90368.mp3` entra en 450 (J-cut), sube en 475 («avergonzarla») y **se apaga en el corte** (530–537). M15 casi a cero.
- **Salida:** corte en 538; el murmullo se apaga y queda el silencio de la lámpara.

**P4b · la decisión · 538–769** · L04 («Pero la Biblia dice:») + L05 (cita Mt 1:19)
- **Fondo, personaje y prop:** F2 (noche), con el acento cálido sobre la mesa. `jose/s2` de pie junto a la mesa, a la izquierda-centro; la lámpara `props/hist-004/oil-lamp/` sobre la mesa, a la derecha de José, con la llama `oil-lamp-flame.png` parpadeando.
- **Sprite:** `frente` 538 · `barba` 606 («marido») · `decide` 672 («infamarla»): levanta la mirada hacia la lámpara · `decide-blink` 700–702 · `decide` hasta 769.
- **Cámara:** push-in lento `z` 1,00 → 1,12 (538–750), con un acento leve en 723 («secretamente»).
- **Textos:** subtítulo «Pero la Biblia dice:» 544–580, abajo. **Cita** «José su marido, como era justo, y no quería infamarla, quiso dejarla secretamente» · **Mt 1:19**, 590–748, abajo (la cara de José arriba).
- **Sonido:** silencio de noche con M15 baja y contenida. Chisporroteo de lámpara: **pendiente** (no hay efecto).
- **Salida:** **fundido motivado por la lámpara** 750–769: la llama baja, el cuarto se oscurece y P5 aparece desde la penumbra. Cubre el cambio de base (de pie → acostado).

**P5 · el sueño · 770–964** · L06 + L07 (cita Mt 1:20)
- **Fondo y personaje:** F2 con gradación de noche profunda. `jose/dormido/s3/s3-dormido.png` sobre la estera de la izquierda, **tapando la estera pintada de F2** (o encuadre cerrado que la deje fuera). Respiración lenta.
- **Luz (Remotion, sin arte):** una luz cálida blanca y dorada entra por la ventana en 797 («sueños»); en 828 («ángel») se condensa en una presencia luminosa difusa, sin forma humana, sin alas ni halo, cerca de la ventana; late suave en 908 («María»). Placeholder del ángel B: no se usa la silueta de HIST-001.
- **Cámara:** push-in lento `z` 1,00 → 1,15 (770–947); tilt corto hacia la ventana 828–860 y vuelta a José 880–900.
- **Textos:** subtítulo «Entonces, en sueños, un ángel le habló:» 770–855, arriba. **Cita** «no temas recibir a María tu mujer» · **Mt 1:20**, 865–945, arriba (José está en la mitad baja). Es fragmento y se muestra así.
- **Sonido:** S29 `s29-respiracion-dormido-98931.mp3` bajo 770–900. M15 casi en silencio; un acorde suave en 828. Brillo del ángel: **pendiente** (no hay efecto).
- **Salida:** **barrido de luz** 947–964: la luz llena el cuadro y, al bajar, es ya la luz de la mañana. La luz no lava la cara de José.

**P6a · despierta · 965–1062** · L08
- **Fondo y personaje:** F2 con gradación de mañana. `jose/dormido/s3` en la misma posición que en P5.
- **Sprite:** `dormido` 965 · `abre` 970 (con «despertó», 973) · `incorpora` 992 («e hizo») · `sentado` 1016 («ángel»), hasta 1062.
- **Cámara:** fija; leve subida `y` −40 con `sentado` (1016–1030).
- **Texto:** subtítulos arriba.
- **Sonido:** S29 se corta en 965. M15 vuelve suave en 992.
- **Salida:** corte en 1063.

**P6b · la recibe · 1063–1143** · L09
- **Fondo y personajes:** F2 de día. **Animatic sin JM (B):** `jose/base.png` a la izquierda, mirando a la derecha, y `maria/base.png` a la derecha, mirando a la izquierda, enfrentados (sin la mano en el hombro, que llega con JM). Respiración desfasada.
- **Cámara:** pull-out leve `z` 1,08 → 1,00 (1063–1143); acento en 1104 («palabra»).
- **Texto:** subtítulos abajo, por debajo de las caras.
- **Sonido:** S09 `s09-puerta-cerrandose.mp3` muy bajo en 1066 (María ya está dentro). M15.
- **Salida:** corte en 1144.

**P6c · le puso por nombre Jesús · 1144–1247** · L10
- **Fondo y personajes:** F2 con luz cálida; `characters/jose-maria-nino/base.png` al centro. Respiración.
- **Cámara:** push-in leve `z` 1,00 → 1,08 hacia el niño (1144–1237).
- **Texto:** subtítulos abajo.
- **Música:** **M15 abre en 1218** («Jesús»): sube y crece.
- **Salida:** **disolvencia corta** 1238–1247 (10 cuadros) al pesebre de mesa, con el niño de JMN sobre la figura del niño (`figuras-nino`), sin caras dobles.

**M2 · remate y bucle · 1248–1415** · L11
- **Fondo y props:** FM. Sobre la mesa, `figuras-nino`, `figuras-pastor` y María (`mano-s1-sale` enmascarado, como quedó en M1); la caja con José a la derecha.
- **Acción (animatic sin MANO-S2):** 1248–1265 se ve la caja con José (sostenida). 1266–1282 la cámara barre a la izquierda hacia el establo y la caja sale de cuadro.
- **Sprite mano (`props/mano-s3`):** `sostiene` entra deslizándose desde arriba 1270–1284 y baja 6 cuadros · `baja` 1290 (−22 px) · `suelta` 1302 («exponer», 1303) · `sale` 1320, enmascarado, con la mano saliendo hacia arriba 1320–1332. José queda junto a María.
- **Cámara:** pull-out leve `z` 1,15 → 1,05 (1290–1385), con la mesa y las cuatro figuras juntas.
- **Texto:** frase remate «Ser justo no siempre es exponer; a veces, es proteger.» 1260–1385, en la banda superior (sin subtítulo aparte).
- **Sonido:** M18 vuelve bajo en 1248 (la sala de hoy), cruzándose con la cola de M15, que resuelve en 1260–1373. S12 «tic» en 1302, cuando la base de José toca la mesa.
- **Cierre · 1386–1415:** sting de ~1 s (`audio/sfx/ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre el plano, sin fundido a negro. El bucle vuelve a M1: allí José vuelve a estar en la caja.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, un texto, un cambio de luz o un movimiento de cámara. Los huecos más largos: P4b 606–672 (2,2 s, con el push-in continuo), P5 865–947 (latido de luz en 908), P6c 1164–1218 (1,8 s) y M2 1332–1386 (1,8 s), bajo la frase remate.

## 8. Pendientes y riesgos

- **Aprobación de artes procesados:** todo en `review`. La persona ve las hojas de QA y los videos de §3 y decide lo de §4.
- **Bases compartidas:** `characters/jose/`, `characters/maria/` y `characters/jose-maria-nino/` las usan también HIST-009, 014, 015 y 016. Se recortaron sin cambiar el arte; si alguna se rechaza, se regenera aquí y se avisa a los otros episodios.
- **Video final:** ampliar ×2 las cinco hojas y los tres fondos y procesar de nuevo; pedir las 11 imágenes B (JM y su hoja, capas de FM y F2, MARIA-S1, PUEBLO-S1, ANGEL, JMN-S1 y MANO-S2).
- **Estera doble en P5–P6a:** el sprite trae su estera y F2 tiene otra pintada. Colocar el sprite encima de la de F2 o encuadrar cerrado; si se notan las dos, tapar con una sombra en Remotion.
- **María de MANO-S1 frente a FIG:** son dos dibujos de la misma figura; por eso en la mesa María sale siempre de `mano-s1-sale` y nunca de `figuras-maria`.
- **Efectos que faltan (opcionales):** chisporroteo de lámpara (P4b) y brillo del ángel (P5). No existe un cepillo de carpintero: se usan los golpes de `s23-golpes-madera`. Los efectos se clasificaron por título y no se escucharon (`docs/youtube/MUSICA.md` §10–§11).
- **Voz:** completar en [`10-jose-voz.md`](10-jose-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Portada (C):** no existe. Se compone en Remotion o se pide COVER más adelante.
