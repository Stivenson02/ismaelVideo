# HIST-009 · Preproducción

**Historia:** [`09-la-familia-de-jesus.md`](09-la-familia-de-jesus.md) · **Checklist:** [`09-la-familia-de-jesus-recursos.md`](09-la-familia-de-jesus-recursos.md) · **Prompts:** [`09-la-familia-de-jesus-prompts.md`](09-la-familia-de-jesus-prompts.md) · **Voz:** [`09-la-familia-de-jesus-voz.md`](09-la-familia-de-jesus-voz.md) · **Sonido:** [`sonido-ecos-009-010-011.md`](sonido-ecos-009-010-011.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-11-27):** las 24 imágenes A y B están procesadas (la C, COVER, no se generó) y los 13 audios ya estaban medidos. La hoja de animación está armada (§7): el Reel dura **46,3 s (1390 cuadros)**, con la frase remate y el sting. No hace falta apretar pausas. Las piezas quedan en `review`: falta que la persona vea las hojas de QA y los videos de §3 y decida lo de §4. No hay nada en `final`.

**Actualización (2026-11-28):** la persona aprobó las piezas con las decisiones por defecto de §4; quedan en `animatic`. Gate `ready-for-plan` para el animatic y plan en [`../plans/HIST-009-plan.md`](../plans/HIST-009-plan.md).

---

## 1. Inventario

Bandeja `art-inbox/hist-009/` cruzada con la tabla de entrega de [`09-la-familia-de-jesus-prompts.md`](09-la-familia-de-jesus-prompts.md). La persona aprobó los lotes A y B el 2026-11-27 («Apruebo todo»; log en `art-inbox/hist-009/_artes-log.md`, hoja `_review/artes-contacto.png`).

| Recibido | Detalle |
|---|---|
| Escenarios de una capa | FN, ARBOL, FNAC (`full.png`) |
| Escenarios con capas | FJ, FC, FA (`full.png`, `l0.png`, `l1.png`) |
| Bases | MANOS, RAHAB, RUT, DAVID, JM |
| Hojas de sprites | MANOS-S1, RAHAB-S1, RUT-S1, JM-S1 |
| Tamar | `TAMAR/base.png` (copia de `art-inbox/hist-004/TAMAR/base.png`) y `TAMAR/blink.png` |
| Props | FOTO (`FOTO/foto.png`), ROLLO (`PROPS/rollo.png`) |
| **Falta (prioridad C)** | COVER (portada guía); no se pidió en este lote |

**Sobra:** nada. `_voz-descartada/09-familia-L13-remate-toma-a.mp3` es la toma de L13 que no se eligió; no se usa.

`audit`: todas las piezas de personaje, el ROLLO y las capas `l1` tienen croma liso recortable (FC/l1 en magenta). Los fondos `full` y `l0` son opacos. En FC/l1 el audit dice «100 % del sujeto tiene el color del fondo»: es una falsa alarma del detector con el magenta; la hoja de QA muestra la cebada bien recortada.

**Tamaños:** FN, FJ, FA y FNAC llegaron a **941 × 1672** (9:16); FC a **1086 × 1448** (3:4); ARBOL a **992 × 1586** (proporción 0,625, más ancha que el 9:16 pedido). Todos se amplían hasta el lienzo del checklist: ×1,30 (FN, FA, FNAC), ×1,39 (FC), ×1,45 (FJ) y ×1,71 (ARBOL, que además pierde ~85 px de lienzo por lado al recortarse al centro; no toca ningún medallón).

## 2. Registro de procesamiento

Todo con `python tools/ismv_prep.py` y los comandos exactos de la tabla de entrega. Hojas de QA en `art-inbox/hist-009/<ID>/_qa/`; videos de revisión en `art-inbox/hist-009/_previews/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| FN | `layers FN … --size 1224x2176 --depths 0.5` | `backgrounds/hist-009-sala-navidad/` | Capa única: `…-full-reference.png` como placa |
| ARBOL | `layers ARBOL … --size 1530x2720 --depths 1` | `backgrounds/hist-009-arbol/` | Placa `…-full-reference.png`. Aviso de proporción: se recorta al centro |
| FJ | `layers FJ … --size 1368x2432 --depths 0.3,1` (prueba repetida con `--zoom 1.1 --pan 160`) | `backgrounds/hist-009-jerico/` | `l0` opaco, `l1` 64 % de cobertura (registro 0,993). Apiladas vs referencia 0,022 |
| FC | `layers FC … --size 1512x2016 --depths 0.3,1` | `backgrounds/hist-009-campo-cebada/` | `l0` opaco, `l1` 53 % (0,992). Apiladas vs referencia 0,038 |
| FA | `layers FA … --size 1224x2176 --depths 0.3,1` (prueba repetida con `--zoom 1.1 --pan 160`) | `backgrounds/hist-009-azotea/` | `l0` opaco, `l1` 49 % (0,995). Apiladas vs referencia 0,018 |
| FNAC | `layers FNAC … --size 1224x2176 --depths 1` | `backgrounds/hist-009-belen-noche/` | Capa única: placa `…-full-reference.png` |
| FOTO | copia | `props/hist-009/foto-familiar.png` | 1254 × 1254, opaca |
| ROLLO | `key PROPS/rollo.png` | `props/hist-009/rollo.png` | 1672 × 941 con alfa |
| MANOS | `key MANOS/base.png` | `characters/hist-009/manos/base.png` | 1024 × 1536 con alfa; la pantalla queda transparente |
| RAHAB | `key RAHAB/base.png` | `characters/hist-009/rahab/base.png` | 1024 × 1536 con alfa |
| RUT | `key RUT/base.png` | `characters/hist-009/rut/base.png` | 1024 × 1536 con alfa |
| DAVID | `key DAVID/base.png` | `characters/hist-009/david/base.png` | 1024 × 1536 con alfa (pose sostenida) |
| JM | `key JM/base.png` | `characters/hist-009/jose-maria/base.png` | 1024 × 1536 con alfa (solo diseño; en pantalla va la hoja) |
| TAMAR-BLINK | `set TAMAR …/tamar-portrait` | `characters/tamar/tamar-portrait/` | Base 1024 × 1536 + parche `blink` (0,9 %, registro < 0,1 px). Primera pasada: el parche traía una astilla en el borde del manto; se limitó a los ojos con `art-inbox/hist-009/TAMAR/config.json` (`regions`) y se volvió a correr |
| MANOS-S1 | `sprites … --grid 2x2 --names reposo,toca-esquina,arrastra,pulgar-arriba` | `characters/hist-009/manos/s1/` | 4 cuadros de 512 × 768; cambios 11–16 %, registro < 4 px |
| RAHAB-S1 | `sprites … --names lejos,lejos-blink,camara,camara-blink` | `characters/hist-009/rahab/s1/` | 4 cuadros de 512 × 768; parpadeos 1 %, giro a cámara 18 %; registro < 1 px |
| RUT-S1 | `sprites … --names espigas,sube,camara,camara-blink` | `characters/hist-009/rut/s1/` | 4 cuadros de 512 × 768; 19 %, 19 %, 1 %; registro < 0,3 px |
| JM-S1 | `sprites … --names miran-nino,parpadeo,se-miran,sonrien` | `characters/hist-009/jose-maria/s1/` | 4 cuadros de 512 × 768; 3 %, 20 %, 11 %; `se-miran` y `sonrien` suben ~5 px (registrado) |
| VOZ | ya medida (`.words.json` de los 13 audios); no se volvió a correr `voz` | `audio/narration/09-familia-L01…L13` | Ver §6 |

Ningún cuadro cambia más del 30 % ni falla el registro. Cada set deja su `*.set.json` y cada fondo su `*.layers.json`. No se sobrescribió nada aprobado: todas las carpetas de destino eran nuevas.

## 3. QA: qué revisar antes de aprobar

**Hojas de QA:** `art-inbox/hist-009/MANOS/_qa/s1-qa.png`, `RAHAB/_qa/s1-qa.png`, `RUT/_qa/s1-qa.png`, `JM/_qa/s1-qa.png`, `TAMAR/_qa/tamar-portrait-qa.png` y `<fondo>/_qa/hist-009-*-qa.png` (FJ, FC y FA muestran `l0`, `l1`, apiladas y referencia).

**Pruebas de parallax:** `art-inbox/hist-009/FJ/_qa/hist-009-jerico-parallax.mp4`, `FC/_qa/hist-009-campo-cebada-parallax.mp4`, `FA/_qa/hist-009-azotea-parallax.mp4`.

**Videos de cada gesto** (12 fps, con respiración), en `art-inbox/hist-009/_previews/`:
`manos-s1-recorta.mp4`, `manos-s1-deshace.mp4`, `rahab-s1-mira.mp4`, `rut-s1-levanta.mp4`, `jm-s1-se-miran.mp4`, `tamar-parpadeo.mp4`, `david-respira.mp4`.

### Avisos generales

- **Resolución de las hojas (todas).** Los cuadros miden 512 × 768, por debajo de ~1100 px de alto. Un retrato de medio cuerpo en el Reel ocupa ~1300–1600 px, así que se amplían ×2–3 y se verán blandos. **Sirve para el animatic.** Para el video final: ampliar ×2 cada hoja con un ampliador de IA y volver a correr el mismo comando. Las bases (1024 × 1536) y la de Tamar (`tamar-portrait`) sí aguantan.
- **Resolución de los fondos.** Ampliados ×1,30–1,45; ARBOL ×1,71. En los acercamientos a un medallón (z ~1,6–2,0 sobre el árbol completo) el arte llega a ~×2–2,4 sobre el original: blando pero aceptable bajo el brillo y el iris.
- **Prueba de parallax.** La herramienta solo prueba un paneo en X con el lienzo ajustado a la pantalla, así que con el paneo por defecto (300 px) FJ y FA muestran franjas magenta en los bordes: es el borde del lienzo, no un hueco del arte. Con `--zoom 1.1 --pan 160` ya no aparecen. FC (paneo previsto de 300 px) sale **sin huecos**. Ningún fondo tiene huecos de cobertura entre `l0` y `l1`.
- **Contraluz cálido** (Rahab, Rut, José y María, Tamar, David): es un borde de luz de atardecer o de lámpara, no un halo; no hay aros ni símbolos sobre las cabezas. Ya se aceptó con los artes.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **FJ** Jericó | `l1` conserva el suelo, las piedras y las matas del primer término junto con la muralla (aviso del log). En la prueba se mueve con la muralla y tapa el suelo de `l0`; no deja huecos ni se ve doble | **Aceptar.** El suelo está junto al pie del muro, así que moverlo con p 1,0 es coherente. El plano usa un tilt vertical, no un paneo largo |
| **FA** azotea | `l0` y `l1` conservan un trozo de muro y alero a la izquierda (aviso del log). Con paneo en X el muro de `l0` asoma detrás del de `l1` (se ve doble, ~30 px) | **Aceptar sin paneo en X:** P5b usa solo tilt vertical y push-in desde z 1,06; en vertical los dos muros ocupan toda la altura y no se duplican. Si al plano se le quiere dar paneo lateral, usar la placa `hist-009-azotea-full-reference.png` en vez de las capas |
| **FC** campo | Capas limpias; el borde de las espigas de `l1` casa con la referencia | Aprobar |
| **ARBOL** | 15 medallones vacíos (7 filas de 2 + el de la copa), sin letras. Centros medidos (abajo) | Aprobar |
| **FN** sala | Centro despejado y oscuro, árbol a la derecha | Aprobar |
| **FNAC** Belén | Lámpara a la izquierda, pesebre a la derecha; centro iluminado y despejado | Aprobar |
| **FOTO** | El primo está a la derecha, pero **el espacio libre entre él y el niño de suéter gris es estrecho**: el niño termina en x ≈ 1000 y el codo del primo empieza en x ≈ 976 (de 1254) | **Línea de recorte en x = 980.** Puede quedar un filo de la chaqueta del primo o perderse un filo del hombro del niño; en el teléfono la foto mide ~480 px de ancho, así que son ~6 px. El plan lo revisa en el cuadro |
| **MANOS-S1** | El celular se mueve 2–5 px entre cuadros (borde superior de la pantalla en y 108–113 de la celda). En `pulgar-arriba` el pulgar queda sobre la esquina inferior derecha, no apartado | **Aceptar:** el desplazamiento queda dentro del grosor del marco. La FOTO va debajo, ajustada al hueco de `s1-reposo` (x 135, y 113, 241 × 452 en la celda). La foto cuadrada ocupa el ancho de la pantalla, con bandas oscuras arriba y abajo, como en una galería |
| **RAHAB-S1** | `lejos` → `camara` gira solo la cabeza; el cordón y el cuerpo quietos. Gesto digno y firme | Aprobar |
| **RUT-S1** | `espigas` → `sube` → `camara` fluye; sonrisa leve | Aprobar |
| **JM-S1** | `miran-nino` → `se-miran` bien. En `sonrien` José sonríe con la boca entreabierta (se ven los dientes), y el prompt pedía boca cerrada | **Aceptar:** es una sonrisa fija, no una boca que habla; sale en el último segundo de P6b |
| **TAMAR** | `tamar-portrait` (B) da el parpadeo a resolución completa | **Usarla ya en el animatic** en lugar de los cuadros chicos de `tamar-house` |
| **DAVID** | De espaldas, cabizbajo, corona fina, sin cara; contraluz rojizo pedido | Aprobar |
| **ROLLO** | Rodillo horizontal sin letras | Aprobar |

**Medallones del árbol** (centro y radio exterior del aro, en px del lienzo de 1530 × 2720; medidos a ojo sobre una cuadrícula, ±15 px):

| Fila (de arriba abajo) | Izquierda | Derecha |
|---|---|---|
| Copa | (752, 330), r 255 | — |
| 1 | (240, 564), r 140 | (1282, 564), r 140 |
| 2 | (436, 834), r 136 | (1096, 834), r 136 |
| 3 | (216, 1098), r 140 | (1310, 1098), r 140 |
| 4 | (398, 1366), r 140 | (1120, 1366), r 140 |
| 5 | (200, 1634), r 140 | (1316, 1634), r 140 |
| 6 | (400, 1904), r 140 | (1120, 1904), r 140 |
| 7 | (210, 2182), r 140 | (1308, 2182), r 140 |

**Asignación propuesta** (columnas interiores, para que el acercamiento no se corte): **Tamar** fila 6 izquierda · **Rahab** fila 4 derecha · **Rut** fila 4 izquierda · **la mujer de Urías** fila 2 derecha (vacío) · **José y María** la copa. De abajo arriba, como las generaciones.

## 4. Decisiones para la persona

**Aprobado por la persona (2026-11-28, «Apruebo, rehacer avaro»):** las piezas pasan de `review` a `animatic` con las decisiones por defecto de esta sección.

Propuestas por defecto (lo que se hace si la persona no dice otra cosa):

1. **FJ/l1 con suelo:** se acepta tal cual (§3).
2. **FA con muro a la izquierda:** se usan las capas solo con tilt vertical y push-in desde z 1,06; sin paneo lateral. Alternativa: la placa `full-reference`.
3. **Contraluz cálido:** se acepta; no es halo.
4. **Tamar:** se usa `tamar-portrait` (base + parpadeo a 1024 × 1536) ya en el animatic, sobre F2 (`tamar-father-house`).
5. **Medallones:** asignación de §3; el de la mujer de Urías queda **vacío**: en P5a se apaga y en P6a se enciende su aro dorado, pero el interior sigue sin cara ni nombre.
6. **FOTO:** línea de recorte en x = 980 de 1254.
7. **JM `sonrien`:** se acepta la sonrisa con la boca entreabierta.
8. **Música:** **M15** «autumn memory» (cálida y nostálgica, sin declaración de IA). Alternativa: **M06** «Melodic Piano», hecha con IA (se declara en el copy). M15 también sonó en Zaqueo; si se quiere otra cama para no repetir, M06.
9. **Paso de P6b a P7:** disolvencia luminosa (destello cálido de 10 cuadros), no una disolvencia cruzada, para que no se superpongan las caras de José y María con las de la foto.
10. **Duración:** 46,3 s con sting, por debajo de ~50 s. **No se aplican los recortes** de [`09-la-familia-de-jesus-voz.md`](09-la-familia-de-jesus-voz.md) ni se aprietan pausas.
11. **Video final:** las hojas ampliadas ×2 quedan pendientes; el objetivo ahora es el animatic.

## 5. Cambios en la herramienta

Ninguno. Solo se añadió `art-inbox/hist-009/TAMAR/config.json` con `regions` para limitar el parpadeo a los ojos.

## 6. Voz medida

Los 13 audios (Fish, voz **Joss**, 2026-11-27) ya tenían su `.words.json` (13 de 13); no se volvió a correr `voz`. **Las 13 transcripciones dicen la frase de su línea.** «RAAB», «Ruth», «Urias», «mateo» y la coma por punto en L01 y L02 son errores de la transcripción, no del audio; el texto de pantalla sale del guion aprobado.

| Audio | Duración | Habla | Pausa interna | Plano |
|---|---|---|---|---|
| L01 gancho | 4,65 s | 0–4,26 s | 0,30 s tras «Navidad» | G1 |
| L02 puente | 5,77 s | 0–5,50 s | 0,68 s tras «contrario»; el «…» tras «Jesús» (~0,7 s, la transcripción lo pega a «y») | P2 |
| L03 conflicto | 3,40 s | 0–3,00 s | — | P3 |
| L04 Tamar | 2,06 s | 0–1,86 s | 0,20 s tras «Tamar» | P4a |
| L05 Rahab | 3,74 s | 0–3,48 s | 0,30 s tras «Rahab» | P4b |
| L06 Rut | 2,77 s | 0–2,50 s | 0,20 s tras «Rut»; 0,32 s tras «moabita» | P4c |
| L07 sin nombre | 1,93 s | 0–1,68 s | — | P5a |
| L08 cita Mt 1:6 | 1,54 s | 0–1,18 s | — | P5a |
| L09 David | 2,56 s | 0–2,22 s | — | P5b |
| L10 escondido | 2,01 s | 0–1,86 s | — | P6a |
| L11 termina | 2,98 s | 0–2,70 s | 0,34 s tras «escribió» | P6a |
| L12 cita Mt 1:16 | 2,80 s | 0–2,40 s | 0,28 s tras «José»; 0,38 s tras «María» | P6b |
| L13 remate | 4,47 s | 0–4,24 s | 0,44 s en el punto y coma | P7 |

**36,9 s de habla** (40,7 s con las colas de silencio). Con las pausas entre audios la voz termina en el cuadro 1322 (44,1 s) y el Reel dura **46,3 s (1390 cuadros)**, dentro de lo previsto y por debajo de ~50 s. Pendiente del registro de Fish: modelo, ajustes y plan.

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian a 12 fps en doses (cada 2–3 cuadros de composición como mínimo), con respiración entre cambios.
- Cámara: `z` es el zoom sobre la placa ajustada a la pantalla (z 1,00 = el lienzo entero cubre los 1080 × 1920); `x`/`y` el desplazamiento en px del lienzo. En FJ, FC y FA las dos capas se mueven con su `p` (0,3 y 1,0).
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Subtítulos sin tapar caras, arriba o abajo según el plano.
- **Citas:** «la que fue mujer de Urías» (Mt 1:6) y «José, marido de María, de la cual nació Jesús» (Mt 1:16) van entre «», con estilo de cita y su referencia, distintas de los subtítulos de la narración. Las dos son fragmentos y se muestran así.
- **Nombres** (Tamar · Rahab · Rut) en el color de acento, al nombrarse.

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra.

| Audio | Entra | Última palabra | Corta en |
|---|---|---|---|
| L01 | 0 | 128 | 134 |
| L02 | 144 | 309 | 315 |
| L03 | 325 | 415 | 421 |
| L04 | 433 | 489 | 495 |
| L05 | 503 | 607 | 613 |
| L06 | 622 | 697 | 703 |
| L07 | 715 | 765 | 771 |
| L08 | 781 | 816 | 822 |
| L09 | 835 | 902 | 908 |
| L10 | 926 | 982 | 988 |
| L11 | 996 | 1077 | 1083 |
| L12 | 1093 | 1165 | 1171 |
| L13 | 1195 | 1322 | 1328 |

### Planos

**G1 · gancho · 0–139** · L01
- **Fondo y piezas:** FN (`hist-009-sala-navidad-full-reference.png`) con desenfoque en Remotion; `manos/s1` centrado, el celular a ~la mitad de la altura; FOTO dentro del hueco de la pantalla, debajo del sprite.
- **Sprite:** `reposo` 0 · `toca-esquina` 66 («pero») · `arrastra` 104 («recortamos»), hasta 139.
- **Interfaz (Remotion):** esquinas de recorte blancas aparecen en 29 («foto»); el marco se cierra 104–124 hacia x = 980 de la foto y deja fuera al primo; la parte recortada se oscurece y desaparece en 124.
- **Cámara:** push-in `z` 1,00 → 1,12 (0–130).
- **Texto:** título **¿A quién recortaste?** 4–90, arriba (y ~300–460), sin tapar la foto.
- **Sonido:** `s13-toque.wav` en 66; `s13-toque-teclado-celular.mp3` corto en 104 (arrastre); `s12-golpe-corto-suave-44138.mp3` en 124 (el recorte se confirma). Sin música.
- **Salida:** **match cut** en 140: el marco blanco del recorte → el borde del pergamino, mismo rectángulo y escala.

**P2 · puente · 140–324** · L02
- **Fondo y prop:** ARBOL a `z` 1,00 (árbol completo). `props/hist-009/rollo.png` baja de arriba abajo 140–196 con una máscara de revelado que descubre el pergamino.
- **Cámara:** fija; push-in leve `z` 1,00 → 1,04 (196–324).
- **Luz (Remotion):** los medallones se encienden uno a uno, de abajo arriba, 205–275 (uno cada ~5 cuadros, la copa al final); en 278 («no recortó a nadie») todos laten juntos una vez.
- **Texto:** **Mateo 1** 150–240, arriba.
- **Sonido:** `s21-pergamino-crujir-57668.mp3` 140–196 (desenrollado). **Música:** M15 entra en 176 (después de «lo contrario»), baja.
- **Salida:** movimiento continuo hacia P3.

**P3 · conflicto · 325–432** · L03
- **Fondo:** ARBOL.
- **Cámara:** push-in `z` 1,04 → 1,25 y tilt de arriba abajo, centro `y` 900 → 1550 (325–395): el recorrido rápido por la lista. En 395 queda quieta con los cuatro medallones en cuadro.
- **Luz:** en 395 («cuatro») se encienden con el color de acento, uno cada 5 cuadros: Tamar 395, Rahab 400, Rut 405, mujer de Urías 410.
- **Sonido:** cuatro toques de `s22-campanita-mano-45292.mp3` (o `s22-cascabeles-navidad-451852.mp3`, recortado) en 395, 400, 405 y 410.
- **Salida:** push-in rápido al medallón de Tamar (400, 1904) 416–425 e **iris** 425–433: el interior del medallón se abre al retrato.

**P4a · Tamar · 433–502** · L04
- **Fondo y personaje:** F2 (`tamar-father-house`, l0 p 0,5 · l1 p 1,0) calentado con gradación; `tamar-portrait-base` de medio cuerpo.
- **Sprite:** base 433 · `blink` (parche) 470–472 · base hasta 502.
- **Cámara:** push-in lento `z` 1,00 → 1,08.
- **Texto:** **Tamar** 437–500, abajo (y ~1150–1250), sobre el manto.
- **Sonido:** `s18-sincopa-suave-47274.mp3`, un toque corto en 433 (acento por nombre).
- **Salida:** corte rítmico en 503.

**P4b · Rahab · 503–621** · L05
- **Fondo y personaje:** FJ con capas; `rahab/s1` delante del muro, centrada abajo.
- **Sprite:** `lejos` 503 · `lejos-blink` 530–532 · `lejos` · `camara` 579 («todos») · `camara-blink` 604–606 · `camara` hasta 621.
- **Cámara:** tilt de la ventana de la casa sobre la muralla hasta Rahab, ~400 px en Y (503–545), con parallax entre capas; luego push-in muy leve.
- **Texto:** **Rahab** 507–618, abajo.
- **Sonido:** toque S18 en 503.
- **Salida:** corte rítmico en 622.

**P4c · Rut · 622–710** · L06
- **Fondo y personaje:** FC con capas; `rut/s1` en el centro.
- **Sprite:** `espigas` 622 · `sube` 646 · `camara` 656 · `camara-blink` 690–692 · `camara` hasta 710.
- **Cámara:** paneo lateral `x` 0 → +200 (622–710), con parallax.
- **Texto:** **Rut** 626–706, abajo.
- **Sonido:** toque S18 en 622.
- **Salida:** corte de vuelta al árbol en 711.

**P5a · el nombre que falta · 711–828** · L07, L08
- **Fondo:** ARBOL, encuadre sobre el medallón de la mujer de Urías (1096, 834) a `z` 1,6, con Tamar, Rahab y Rut fuera de cuadro.
- **Luz:** el medallón, encendido de P3, se apaga 729–765 («Mateo ni siquiera nombra») hasta quedar vacío y en sombra.
- **Cámara:** push-in muy lento `z` 1,60 → 1,70.
- **Texto:** cita **«la que fue mujer de Urías»** · Mt 1:6 en 781, debajo del medallón (y ~1100–1250), hasta 826.
- **Música:** M15 baja casi a cero desde 765.
- **Salida:** corte en 829.

**P5b · David · 829–919** · L09
- **Fondo y personaje:** FA con capas; `david/base` de espaldas junto al parapeto, pose sostenida con respiración.
- **Cámara:** tilt hacia abajo ~150 px (829–880) y push-in muy lento `z` 1,06 → 1,12. Sin paneo en X (§3).
- **Luz:** la gradación del atardecer se apaga 870–905; viñeta que se cierra en 894 («David»).
- **Sonido:** sin música; un viento muy bajo opcional (`s06-viento-ambiente-159611.mp3`).
- **Salida:** silencio breve (908–920) y corte en 920.

**P6a · las escribió · 920–1092** · L10, L11
- **Fondo:** ARBOL a `z` 1,25, centro `y` 1400.
- **Luz:** en 920 una ola de luz enciende todos los medallones de abajo arriba (920–940); el aro de la mujer de Urías también se enciende, con el interior vacío.
- **Texto:** en 1015 («escribió») los nombres **Tamar**, **Rahab** y **Rut** se escriben con trazo de tinta sobre sus medallones (1015–1031); el de Urías queda sin nombre.
- **Cámara:** tilt hacia la copa, centro `y` 1400 → 600 (1042–1072); push-in a la copa (752, 330) e **iris** 1077–1093.
- **Música:** M15 vuelve en 926 y sube.
- **Sonido:** `s21-paginas-libro-640957.mp3`, un roce corto en 1015.
- **Salida:** iris de la copa a P6b.

**P6b · la familia de Jesús · 1093–1186** · L12
- **Fondo y personajes:** FNAC (`hist-009-belen-noche-full-reference.png`); `jose-maria/s1` con las caras en el tercio medio (y ~650–1000).
- **Sprite:** `miran-nino` 1093 · `parpadeo` 1116–1118 · `miran-nino` · `se-miran` 1140 («de la cual») · `sonrien` 1158 («Jesús»), hasta 1186.
- **Cámara:** push-in lento `z` 1,00 → 1,06; la luz cálida crece en Remotion 1093–1160.
- **Texto:** cita **«José, marido de María, de la cual nació Jesús»** · Mt 1:16, 1093–1180, arriba (y ~280–520), sobre las cabezas.
- **Música:** M15 en su punto más alto en 1158.
- **Salida:** **disolvencia luminosa** 1177–1186 (10 cuadros): destello cálido a la escena del celular, sin caras superpuestas.

**P7 · remate y bucle · 1187–1389** · L13
- **Fondo y piezas:** FN, `manos/s1` y la FOTO recortada (sin el primo).
- **Sprite:** `pulgar-arriba` 1187 · `toca-esquina` 1252 (pausa tras «perfecta») · `reposo` 1271 («nació para familias»), hasta 1389.
- **Interfaz:** deshacer 1271–1287: el marco se abre de nuevo hasta x = 1254 y el primo vuelve a la foto; brillo cálido leve sobre la foto completa en 1287 («familias»).
- **Cámara:** pull-out leve `z` 1,12 → 1,04 (1187–1340).
- **Texto:** frase remate escrita, sin subtítulo aparte, arriba (y ~280–600): «Jesús no nació en una familia perfecta;» 1197 · «nació para familias como la tuya.» se añade en 1271; se mantiene hasta 1359.
- **Sonido:** `s13-toque.wav` en 1252; `s13-toque-teclado-celular.mp3` corto en 1271 (deshacer). M15 resuelve hacia 1328.
- **Cierre · 1360–1389:** sting de ~1 s (`public/assets/audio/sfx/ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre el plano, sin fundido a negro. El bucle vuelve a G1: la foto está completa y la mano en `reposo`, igual que al empezar.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, una luz, un texto o un movimiento de cámara. Los huecos mayores son de ~1,6 s (P4b 545–579 y P7 1311–1360, este último a propósito, para leer la frase remate antes del sting).

### Sonido resumido

| Uso | Archivo |
|---|---|
| Música | `music/m15-nostalgia-autumn-memory-165948.mp3` (alternativa `music/m06-esperanza-melodic-piano.mp3`, IA) |
| Toques del celular (G1, P7) | `sfx/terceros/s13-toque.wav`, `sfx/terceros/s13-toque-teclado-celular.mp3` |
| Recorte confirmado (G1) | `sfx/terceros/s12-golpe-corto-suave-44138.mp3` |
| Pergamino (P2, P6a) | `sfx/terceros/s21-pergamino-crujir-57668.mp3`, `sfx/terceros/s21-paginas-libro-640957.mp3` |
| Cuatro medallones (P3) | `sfx/terceros/s22-campanita-mano-45292.mp3` (o `s22-cascabeles-navidad-451852.mp3`) |
| Acento por nombre (P4a–c) | `sfx/terceros/s18-sincopa-suave-47274.mp3` |
| Viento opcional (P5b) | `sfx/terceros/s06-viento-ambiente-159611.mp3` |
| Sting | `sfx/ismael-outro-sting-short.wav` |

No se usa `s22-campanas-iglesia-72261.mp3` (demasiado grande para cuatro notas) ni ninguno de los archivos marcados «no son lo que se buscaba» en `docs/youtube/MUSICA.md` §11.

## 8. Pendientes y riesgos

- **Aprobación de artes procesados:** todo en `review`. La persona ve las hojas de QA y los videos de §3 y decide lo de §4.
- **Video final:** ampliar ×2 las cuatro hojas (MANOS, RAHAB, RUT, JM) y procesar de nuevo.
- **Medallones:** las medidas de §3 son a ojo (±15 px); el plan las afina sobre la placa.
- **FOTO:** la línea de recorte en x = 980 es justa; revisar el cuadro 124 en el animatic.
- **Voz:** completar en [`09-la-familia-de-jesus-voz.md`](09-la-familia-de-jesus-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Efectos:** se clasificaron por título y no se escucharon (`docs/youtube/MUSICA.md` §11). Si la campanita o el pergamino no convencen, el plano funciona sin ellos.
- **Portada (C):** no existe. Se compone en Remotion con ARBOL o se pide COVER más adelante.
