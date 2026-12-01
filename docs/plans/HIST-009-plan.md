# Plan de producción — HIST-009

**Historia:** La familia de Jesús no era de postal (Eco de diciembre; publicación prevista el viernes 18 de diciembre de 2026, 5 p. m.)
**Documento fuente:** `docs/episodes/09-la-familia-de-jesus.md`, con el brief «Preparación para plan» (gate del 2026-11-28).
**Estado:** `plan-approved` (2026-11-28, la persona: «Apruebo los tres planes, ejecútalos»).
**Objetivo:** `animatic` audiovisual de revisión, con las piezas aprobadas para animatic, la voz de Fish (Joss), música M15 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1390 cuadros (46,3 s)** = 1360 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `LaFamiliaDeJesus`, con el mismo formato de HIST-008 (Zaqueo):

- fondos con movimiento de cámara: placa fija en ARBOL, FN y FNAC; **capas con parallax** en FJ, FC, FA y F2 (a diferencia de Zaqueo, que fue todo en placa);
- hojas de sprites cortadas a 12 fps y ancladas a la voz medida;
- efectos propios de este Eco hechos en código: la interfaz de recorte de la foto, el pergamino que se desenrolla, la luz de los medallones, el iris que abre un medallón, los nombres escritos con tinta y la disolvencia luminosa;
- subtítulos, citas con su referencia y frase remate escrita;
- bucle con el gancho y sting de ~1 s sin negro.

El animatic sirve para revisar ritmo, lectura en móvil, el match cut del recorte al pergamino, la lectura del árbol (medallones, nombres y el medallón vacío), los tres retratos con su gesto, la disolvencia luminosa y el bucle. **La fuente de los tiempos es la hoja de animación** (`docs/episodes/09-la-familia-de-jesus-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros, salvo los desvíos de encuadre registrados en «Desvíos respecto de la hoja».

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Enfoque y guion v1 `script-approved` (2026-11-25), con las citas de Mt 1:6 y Mt 1:16 en RVR1960 (fragmentos).
  - Artes A y B (2026-11-27, «Apruebo todo»).
  - Piezas procesadas aprobadas para el animatic (2026-11-28, «Apruebo, rehacer avaro»), con las decisiones por defecto de la preproducción §4: FJ/l1 con suelo; FA solo con tilt vertical; contraluz cálido; Tamar `tamar-portrait` de HIST-004 sobre F2; asignación de medallones de §3; recorte de la foto en x = 980; sonrisa de JM aceptada; música M15; disolvencia luminosa de P6b a P7; 46,3 s sin recortes.
  - Voz medida (13 `*.words.json`) y hoja de animación por cuadro.
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; subtítulos sin tapar caras), `docs/technical/ANIMACION-POR-CAPAS.md` §6 y `docs/youtube/MUSICA.md` §10–§11.
- **No se hace en este animatic:**
  - ampliar ×2 las hojas MANOS, RAHAB, RUT y JM;
  - portada (C) y `Cover.tsx` (se hacen al cerrar, como en Zaqueo);
  - render de publicación (la composición `LaFamiliaDeJesusPublicacion` se registra, pero no se renderiza hasta que la persona apruebe la revisión);
  - copy de redes;
  - cambios al guion, a la voz o a las piezas;
  - publicación.

  No se modifica nada de otras historias. Tamar (`tamar-portrait`) y F2 (`tamar-father-house`) se reutilizan de HIST-004 sin tocarlos.

## Estado de assets y límites que el plan respeta

- **Fondos** (todos en `public/assets/backgrounds/`):

  | ID | Carpeta | Lienzo | Uso | Planos |
  |---|---|---|---|---|
  | FN | `hist-009-sala-navidad/` | 1224 × 2176 | Placa `…-full-reference.png`, con desenfoque | G1, P7 |
  | ARBOL | `hist-009-arbol/` | 1530 × 2720 | Placa | P2, P3, P5a, P6a |
  | F2 | `tamar-father-house/` (HIST-004) | 1400 × 2100 | Capas `l0` p 0,5 · `l1` p 1,0 | P4a |
  | FJ | `hist-009-jerico/` | 1368 × 2432 | Capas `l0` p 0,3 · `l1` p 1,0 | P4b |
  | FC | `hist-009-campo-cebada/` | 1512 × 2016 | Capas `l0` p 0,3 · `l1` p 1,0 | P4c |
  | FA | `hist-009-azotea/` | 1224 × 2176 | Capas `l0` p 0,3 · `l1` p 1,0 | P5b |
  | FNAC | `hist-009-belen-noche/` | 1224 × 2176 | Placa | P6b |

  - Placas con `bg.src`; capas con `bg.planes` (como `HOUSE` en `src/video/episodes/juda-tamar/shots.ts`). El zoom `z` de la hoja es **relativo a la cobertura**: en código, `zoom = z · coverZoom(lienzo, 1080 × 1920)`; `x`/`y` son el punto del lienzo que queda en el centro de la pantalla.
  - **Holgura medida (lección de HIST-008).** FN, ARBOL, FJ, FA y FNAC son exactamente 9:16: **a `z` 1,00 no hay holgura en ningún sentido**. La holgura a cada lado es (ancho/2)·(1 − 1/z) en X y (alto/2)·(1 − 1/z) en Y. FC (3:4) tiene ±189 px en X a `z` 1,00 y 0 en Y; F2 (2:3) tiene ±109 px en X. Consecuencias, ya resueltas en la tabla de planos:
    - P4b (FJ): un tilt de 400 px en Y pide `z` ≥ 1,20.
    - P4c (FC): el paneo de +200 pide `z` ≥ 1,02; se usa `z` 1,03.
    - P5b (FA): el tilt de 150 px cabe porque el push-in sube a la vez (1,06 → 1,12); justo.
    - ARBOL: los centros `y` 900 (P3) y `y` 600 (P6a) de la hoja no se pueden alcanzar sin mostrar el borde; ver «Desvíos respecto de la hoja».
  - `clampToCover` impide bordes en todos los casos; si un movimiento no cabe, se reduce, no se escala el arte.
  - Fondos ampliados ×1,30–1,71 desde el original: en los acercamientos a medallones (`z` 1,6–2,0 sobre ARBOL) se verán blandos. Límite aceptado para el animatic.
- **Sprites** (`*.set.json`; ancla = centro inferior de la figura, compartida por todos los cuadros del set):

  | Set | Carpeta en `public/assets/` | Cuadro | Ancla | Cuadros |
  |---|---|---|---|---|
  | MANOS-S1 | `characters/hist-009/manos/s1/` | 512 × 768 | (256, 768) | reposo, toca-esquina, arrastra, pulgar-arriba |
  | RAHAB-S1 | `characters/hist-009/rahab/s1/` | 512 × 768 | (260, 750) | lejos, lejos-blink, camara, camara-blink |
  | RUT-S1 | `characters/hist-009/rut/s1/` | 512 × 768 | (266, 736) | espigas, sube, camara, camara-blink |
  | JM-S1 | `characters/hist-009/jose-maria/s1/` | 512 × 768 | (256, 741) | miran-nino, parpadeo, se-miran, sonrien |
  | TAMAR | `characters/tamar/tamar-portrait/` | 1024 × 1536 | (517, 1529) | base + parche `blink` (lienzo completo, solo los ojos opacos) |

  - Un medio cuerpo de ~1300–1600 px en pantalla da `k` ≈ 2,0–2,2 en las hojas de 512: se verán blandos (límite aceptado). Tamar y DAVID (1024 × 1536) aguantan con `k` ≈ 1,1–1,3.
  - El parpadeo de Tamar es un parche: una segunda `FigureLayer` con el mismo ancla y `k`, con `cuts` que solo dibujan `blink` en 470–472 (id `''` el resto del tiempo).
  - JM `se-miran` y `sonrien` suben ~5 px (registrado en la preproducción): no se corrige; cae en cortes con cambio de mirada.
  - MANOS: el celular se mueve 2–5 px entre cuadros; aceptado (queda dentro del grosor del marco).
- **Bases sueltas:** `characters/hist-009/david/base.png` (1024 × 1536, pose sostenida con `breathe`). `manos/base.png`, `rahab/base.png`, `rut/base.png` y `jose-maria/base.png` son diseño y no salen en pantalla.
- **Props:** `props/hist-009/foto-familiar.png` (1254 × 1254, opaca) y `props/hist-009/rollo.png` (1672 × 941; el rodillo visible ocupa y 330–606).
- **Medallones del árbol** (preproducción §3, a ojo, ±15 px, en px del lienzo de ARBOL): Tamar fila 6 izq. (400, 1904) · Rahab fila 4 der. (1120, 1366) · Rut fila 4 izq. (398, 1366) · mujer de Urías fila 2 der. (1096, 834) · José y María la copa (752, 330), r 255. El resto, r ~140. La ejecución afina los centros sobre la placa antes de dibujar las luces.
- **Audio:**
  - 13 MP3 de Fish, voz Joss (2026-11-27). Permiso de voces públicas dado por resuelto por la persona; falta anotar modelo y plan en `09-la-familia-de-jesus-voz.md` (no bloquea).
  - Música M15 `audio/music/m15-nostalgia-autumn-memory-165948.mp3` (registrada; también sonó en Zaqueo, aceptado en §4). Alternativa registrada: M06 (hecha con IA; se declararía en el copy).
  - Efectos de `audio/sfx/terceros/` (Pixabay, registrados en `MUSICA.md` §10–§11, **sin escuchar**). Esa carpeta está fuera de git: el render solo funciona en esta máquina.
  - Sting `audio/sfx/ismael-outro-sting-short.wav`.
- La composición lleva la etiqueta «ANIMATIC DE REVISIÓN»; `LaFamiliaDeJesusPublicacion` es la misma sin etiqueta.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra.

| Clip | Archivo `09-familia-…` | Entra | Última palabra | Corta en | Plano |
|---|---|---:|---:|---:|---|
| L01 | `L01-gancho.mp3` | 0 | 128 | 134 | G1 |
| L02 | `L02-puente.mp3` | 144 | 309 | 315 | P2 |
| L03 | `L03-conflicto.mp3` | 325 | 415 | 421 | P3 |
| L04 | `L04-tamar.mp3` | 433 | 489 | 495 | P4a |
| L05 | `L05-rahab.mp3` | 503 | 607 | 613 | P4b |
| L06 | `L06-rut.mp3` | 622 | 697 | 703 | P4c |
| L07 | `L07-sin-nombre.mp3` | 715 | 765 | 771 | P5a |
| L08 | `L08-cita-urias.mp3` | 781 | 816 | 822 | P5a |
| L09 | `L09-david.mp3` | 835 | 902 | 908 | P5b |
| L10 | `L10-escondido.mp3` | 926 | 982 | 988 | P6a |
| L11 | `L11-termina.mp3` | 996 | 1077 | 1083 | P6a |
| L12 | `L12-cita-jose.mp3` | 1093 | 1165 | 1171 | P6b |
| L13 | `L13-remate.mp3` | 1195 | 1322 | 1328 | P7 |

Palabras de anclaje medidas (cuadro global): «foto» 29, «pero» 64, «recortamos» 106; «contrario» 166, «abrió» 196, «no recortó» 278; «cuatro» 395; «Tamar» 433; «Rahab» 503, «todos» 579; «Rut» 622; «nombra» 753; «David» 894; «escribió» 1015, «y la lista» 1042; «de la cual» 1140, «Jesús» 1158; «perfecta» 1238, «nació para» 1271, «familias» 1287.

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara y los sonidos de cada plano están en la hoja (§7 de la preproducción) y se copian a `shots.ts` y `sound.ts`, con los ajustes de encuadre de la columna «Cámara».

| # | Tramo | Cuadros | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** G1 | 0–139 | L01 | FN desenfocada; FOTO dentro del hueco de la pantalla y MANOS-S1 encima: `reposo` → `toca-esquina` 66 → `arrastra` 104. Interfaz de recorte: esquinas en 29, el marco se cierra 104–124 hacia x = 980 y la parte del primo se oscurece y desaparece en 124. Título «¿A quién recortaste?» | Push-in `z` 1,00 → 1,12 (0–130). **Match cut** en 140: el marco blanco del recorte → el borde del pergamino |
| 2 | **Puente** P2 | 140–324 | L02 | ARBOL completo; ROLLO baja 140–196 y descubre el árbol con una máscara. Medallones que se encienden de abajo arriba 205–275; latido de todos en 278 («no recortó»). «Mateo 1» 150–240 | Fija; push-in `z` 1,00 → 1,04 (196–324). Movimiento continuo a P3 |
| 3 | Conflicto P3 | 325–432 | L03 | ARBOL; en 395 («cuatro») se encienden con el color de acento Tamar 395, Rahab 400, Rut 405 y la mujer de Urías 410 | Push-in `z` 1,04 → 1,25 y tilt centro `y` 1360 → 1550 (325–395); quieta con los cuatro medallones en cuadro. Push-in rápido a Tamar: `z` 1,25 → 2,00, centro (400, 1904), 416–425. **Iris** 425–433 |
| 4 | Giro 1 P4a | 433–502 | L04 | F2 con capas, calentada; Tamar `tamar-portrait` de medio cuerpo; parpadeo 470–472. Nombre **Tamar** 437–500 | Push-in lento `z` 1,00 → 1,08. Corte rítmico |
| 5 | Giro 1 P4b | 503–621 | L05 | FJ con capas; RAHAB-S1 delante del muro, centrada abajo, en el lienzo (`space: 'world'`): `lejos` → `lejos-blink` 530–532 → `camara` 579 («todos») → `camara-blink` 604–606. Nombre **Rahab** 507–618 | Tilt de la ventana a Rahab, ~400 px en Y (503–545), con `z` 1,20 y parallax; push-in leve 1,20 → 1,24 hasta 621. Corte rítmico |
| 6 | Giro 1 P4c | 622–710 | L06 | FC con capas; RUT-S1 en el centro (`space: 'world'`): `espigas` → `sube` 646 → `camara` 656 → `camara-blink` 690–692. Nombre **Rut** 626–706 | Paneo `x` +0 → +200 desde el centro, con `z` 1,03 y parallax. Corte de vuelta al árbol |
| 7 | Giro 2 P5a | 711–828 | L07, L08 | ARBOL sobre el medallón de la mujer de Urías; su luz se apaga 729–765 («ni siquiera nombra») hasta quedar vacío y en sombra. Cita «la que fue mujer de Urías» · Mt 1:6, 781–826 | Push-in muy lento `z` 1,60 → 1,70, centro (1096, 834) (el clamp lo deja en ~(1052, 850)). M15 baja casi a cero desde 765. Corte |
| 8 | Giro 2 P5b | 829–919 | L09 | FA con capas; DAVID de espaldas junto al parapeto, sostenido con respiración (`space: 'world'`). El atardecer se apaga 870–905; viñeta que se cierra en 894 («David») | Tilt hacia abajo ~150 px (829–880) y push-in 1,06 → 1,12. Sin paneo en X. Sin música. Silencio breve 908–920 y corte |
| 9 | **Revelación** P6a | 920–1092 | L10, L11 | ARBOL; ola de luz que enciende todos los medallones de abajo arriba 920–940 (el aro de la mujer de Urías también, con el interior vacío). En 1015 («escribió») **Tamar**, **Rahab** y **Rut** se escriben con trazo de tinta sobre sus medallones (1015–1031); el de Urías queda sin nombre | Mismo encuadre que el final de P3 (`z` 1,25, centro `y` 1550) hasta 1041; tilt y push-in a la copa 1042–1077 (`z` 1,25 → 2,00, centro (752, 680)); **iris** 1077–1093 desde la copa |
| 10 | Revelación P6b | 1093–1186 | L12 | FNAC; JM-S1 con las caras en el tercio medio: `miran-nino` → `parpadeo` 1116–1118 → `se-miran` 1140 → `sonrien` 1158. Luz cálida que crece 1093–1160. Cita «José, marido de María, de la cual nació Jesús» · Mt 1:16, 1093–1180 | Push-in lento `z` 1,00 → 1,06. M15 en su punto alto en 1158. **Disolvencia luminosa** 1177–1186 |
| 11 | **Remate** P7 | 1187–1359 | L13 | FN; MANOS-S1 `pulgar-arriba` → `toca-esquina` 1252 → `reposo` 1271; la FOTO recortada. Deshacer 1271–1287: el marco vuelve a x = 1254 y el primo reaparece; brillo cálido en 1287 («familias»). Frase remate escrita 1197–1359 | Pull-out `z` 1,12 → 1,04 (1187–1340). M15 resuelve hacia 1328 |
| 12 | **Sting** | 1360–1389 | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre el último cuadro de P7, sin negro | El bucle vuelve a G1: foto completa y mano en `reposo` |

**Nadie habla en cuadro.** Las dos citas las dice el narrador; ningún personaje mueve la boca (la sonrisa de JM es fija).

### Piezas que necesitan un ajuste en código (sin arte nuevo)

Todo se hace dentro de `src/video/episodes/la-familia-de-jesus/`. Si hace falta, los componentes de efectos van en un archivo propio de la carpeta (`overlays.tsx`); `src/video/stage/` no cambia y solo se usan sus funciones exportadas (`cameraAt`, `clampToCover`, `coverZoom`, `valueAt`).

- **Celular, foto e interfaz de recorte (G1, P7).** La FOTO es un `PropLayer` debajo de MANOS-S1, ajustada al hueco de la pantalla de `s1-reposo` (x 135, y 113, 241 × 452 en la celda): la foto cuadrada ocupa el ancho de la pantalla, con bandas oscuras arriba y abajo, como en una galería. Celular, foto e interfaz comparten las mismas claves en pantalla (`x`, `y`, `k`; `k` ≈ 1,8, la foto mide ~430 px de ancho); el push-in de la cámara solo mueve el fondo desenfocado. La interfaz es un componente propio: cuatro esquinas blancas (29), el borde derecho del marco que se cierra de x = 1254 a x = 980 de la foto (104–124, con easing), la franja recortada que se oscurece y desaparece en 124. La foto **no** se recentra después del recorte. En P7 el mismo componente hace el deshacer (1271–1287) y el brillo en 1287.
- **Match cut G1 → P2.** La máscara de revelado de P2 empieza con el mismo rectángulo, en pantalla, que el marco blanco en su último cuadro de G1 (139), y se abre hacia abajo siguiendo al rodillo hasta cubrir la pantalla en 196. Debajo de la máscara, un fondo oscuro cálido (sin arte nuevo). El ROLLO es un `PropLayer` que baja con el borde de la máscara.
- **Luz de los medallones (P2, P3, P5a, P6a).** Un componente que recibe las claves de cámara del plano, calcula la cámara con `clampToCover(cameraAt(...))` y dibuja, en la posición en pantalla de cada medallón, un aro y un brillo radial (modo `screen`) con su opacidad por cuadro. Estados: apagado, encendido cálido, acento (los cuatro de P3), latido (278 en P2) y apagado-a-sombra (Urías en P5a). Los medallones están vacíos en el arte: la luz no dibuja caras ni letras.
- **Iris (P3 → P4a y P6a → P6b).** El plano siguiente entra antes de su cuadro (P4a desde 425; P6b desde 1077) recortado con un `clip-path: circle()` que nace en la posición y el radio del medallón en pantalla y crece hasta cubrir la pantalla (8 y 16 cuadros). En P3 → P4a Tamar queda centrada (540, 960), radio ~200 px; en P6a → P6b la copa queda en ~(540, 466), radio ~360 px. Sin negro.
- **Nombres con tinta (P6a).** Texto en el color de acento, en la mitad alta de cada medallón (Tamar, Rahab, Rut), que se revela de izquierda a derecha con una máscara 1015–1031. Siguen a la cámara durante el tilt (posición calculada como la de las luces). El medallón de Urías queda sin nombre.
- **Parche de parpadeo de Tamar (P4a).** Segunda `FigureLayer` con `arts: { blink }`, mismo ancla y `k`, `cuts` `[[0, ''], [37, 'blink'], [40, '']]` (relativos a 433).
- **Gradaciones y viñeta.** P4a: `tints` cálidos (`screen`, ~0,10). P5b: el atardecer se apaga con un `Tint` `multiply` que sube 870–905 y `shade`/viñeta que se cierra en 894. P6b: `lights` cálidas que crecen 1093–1160.
- **Disolvencia luminosa P6b → P7.** P7 entra con `crossfadeIn` de 10 cuadros (1177–1186) y un destello cálido (`Light` o capa `screen`) que sube y baja en esos cuadros, como la de Zaqueo. Las caras de José y María se desvanecen bajo el destello; P7 no tiene caras grandes (las de la foto son pequeñas).
- **P7 hasta el final.** P7 sigue hasta 1389 y el sting entra encima (arreglo de Zaqueo: sin negro).

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, nunca de la transcripción automática («RAAB», «Ruth», «Urias», «mateo»). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos de la narración** (cuadro de entrada, por la palabra medida):
  - 0 «Todos sonríen en la foto de Navidad.» · 64 «Pero siempre hay alguien a quien recortamos.»
  - 144 «Mateo hizo lo contrario.» · 196 «Abrió su Evangelio con la familia de Jesús…» · 278 «y no recortó a nadie.»
  - 325 «En una lista de padres e hijos,» · 370 «aparecen cuatro mujeres.»
  - 433 «Tamar, a quien su suegro le falló.»
  - 503 «Rahab, una extranjera de Jericó» · 569 «a la que todos señalaban.»
  - 622 «Rut, una moabita, viuda y sin nada.»
  - 715 «Y una que Mateo ni siquiera nombra:»
  - 835 «El recuerdo del peor error del rey David.»
  - 926 «Historias que cualquiera habría escondido.»
  - 996 «Pero Mateo las escribió…» · 1042 «y la lista termina así:»
- **Citas** (otro estilo, entre « », con la referencia; sin subtítulo aparte; son fragmentos y se muestran así):
  - 781–826: «la que fue mujer de Urías» · Mt 1:6, debajo del medallón vacío.
  - 1093–1180: «José, marido de María, de la cual nació Jesús» · Mt 1:16, arriba, sobre las cabezas.
- **Otros textos:**
  - Título «¿A quién recortaste?», 0–90, arriba (y ~300–460), sin tapar la foto.
  - «Mateo 1», 150–240, arriba.
  - Nombres en el color de acento, al nombrarse: **Tamar** 437–500, **Rahab** 507–618, **Rut** 626–706 (encima del subtítulo, y ~1100–1160); y escritos con tinta en P6a (1015 en adelante).
  - Frase remate, sin subtítulo aparte, arriba (y ~280–600): «Jesús no nació en una familia perfecta;» 1197 · se añade «nació para familias como la tuya.» en 1271; se mantiene hasta 1359. Es aplicación: estilo de remate, no de cita.
- **Colocación (subtítulos sin tapar caras):**

  | Plano | Posición | Por qué |
  |---|---|---|
  | G1, P7 | Sobre la banda oscura inferior de la pantalla del celular (línea base y ≈ 1230) | La foto ocupa el centro; el título y la frase remate van arriba |
  | P2, P3, P5a, P6a (árbol) | Abajo, línea base en y ≈ 1250 | No hay caras; en P6a los nombres van en la mitad alta de cada medallón para no chocar con el subtítulo |
  | P4a, P4b, P4c | Abajo (y ≈ 1250), con el nombre encima (y ≈ 1100–1160), sobre el manto o el pecho | Caras en el tercio superior del medio plano |
  | P5b | Abajo | David de espaldas, sin cara |
  | P6b | Sin subtítulo: solo la cita, arriba (y ≈ 280–520) | Caras en el tercio medio (y ~650–1000) |

  Ningún texto entra en las franjas de 250 px arriba, 670 px abajo ni 120 px a la derecha. Si en la revisión de fotogramas un texto tapa una cara, se mueve a la otra banda.

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 13 clips, M15, los efectos de la tabla de sonido y el sting existen en sus rutas. Las 13 transcripciones ya coinciden con el guion (preproducción §6); si al ejecutar un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.
- Elegir el fragmento de cada efecto con `trimBefore` (la campanita y el teclado traen varios golpes o silencio largo) y dejarlo anotado en `sound.ts`.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/la-familia-de-jesus/story.ts` con:
  - `clips` (archivo, inicio y duración según la tabla de medición; voz Joss);
  - `SCENE_FRAMES` = 1360, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1390;
  - los beats `hook`, `bridge`, `conflict`, `tamar`, `rahab`, `ruth`, `unnamed`, `david`, `written`, `family`, `closing` y `sting`, con su narración literal y su referencia (Mt 1:1-6, 16; Gn 38; Jos 2 y 6:25; Rut 1–4; 2 S 11–12);
  - `captions`, `quotes` (texto, referencia, entrada y salida) y `onScreen` (título, «Mateo 1», nombres, frase remate), con los cuadros de «Textos en pantalla».
- Solo texto, tiempos y referencias; ninguna decisión visual. «A quien su suegro le falló», «a la que todos señalaban» y «el peor error del rey David» son paráfrasis y atenuaciones: van como narración, no como cita.

### 3. `CODE`: planos (`shots.ts`)
- Crear `src/video/episodes/la-familia-de-jesus/shots.ts` con los 11 planos (G1 a P7) como `LayeredShot`, según la hoja §7 y la tabla de este plan:
  - placas con `bg.src` y capas con `bg.planes` (`l0` p 0,3 o 0,5, `l1` p 1,0), `size` del lienzo y claves de cámara con `zoom = z · cover`;
  - sets como constantes TypeScript copiadas de cada `*.set.json` (tamaño, ancla y cuadros), sin leer JSON en el render, y `spriteArts()` de `src/video/stage/sprites.ts`;
  - figuras en el lienzo (`space: 'world'`) donde la cámara hace tilt o paneo (P4b, P4c, P5b) para que acompañen al fondo; en pantalla donde la cámara solo empuja (G1, P4a, P6b, P7);
  - `breathe` en DAVID y en las poses sostenidas;
  - medio cuerpo con el ancla 40–90 px por debajo del borde inferior, para que no se vea el corte;
  - las coordenadas de los medallones (afinadas sobre la placa) como constante compartida con la composición.

### 4. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/la-familia-de-jesus/sound.ts` con la lista de efectos y música (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves), como `src/video/episodes/zaqueo/sound.ts`.
- **Niveles calculados por RMS medido** (2026-11-28, con el `ffmpeg` de Remotion; RMS de las partes con sonido). Objetivo, como en Zaqueo ya calibrado: voz ≈ −20 a −24 dBFS (volumen 1), música ≈ −40/−45 de cama y ≈ −36 en el pico, efectos puntuales ≈ −32/−36, ambientes ≈ −46/−50:

  | Cuadros | Pista | RMS del archivo | Nivel inicial |
  |---|---|---:|---:|
  | 66 y 1252 | S13 `s13-toque.wav` | −22 dB | 0,25 |
  | 104 y 1271 | S13 `s13-toque-teclado-celular.mp3`, un toque (`trimBefore` al primer golpe) | −34 dB | 0,8 |
  | 124 | S12 `s12-golpe-corto-suave-44138.mp3` (recorte confirmado) | −24 dB | 0,4 |
  | 140–196 | S21 `s21-pergamino-crujir-57668.mp3` (desenrollado) | −32 dB | 0,4 |
  | 395, 400, 405, 410 | S22 `s22-campanita-mano-45292.mp3`, un golpe cada vez (alternativa `s22-cascabeles-navidad-451852.mp3`) | −20 dB | 0,2 |
  | 433, 503, 622 | S18 `s18-sincopa-suave-47274.mp3`, un toque corto | −21 dB | 0,22 |
  | 829–919 (opcional) | S06 `s06-viento-ambiente-159611.mp3` | −29 dB | 0,1 |
  | 1015 | S21 `s21-paginas-libro-640957.mp3`, un roce | −29 dB | 0,35 |
  | 176–1328 | M15 `m15-nostalgia-autumn-memory-165948.mp3` (`trimBefore` 44, como en Zaqueo): entra baja en 176, casi a cero 765–926, vuelve en 926 y sube, pico en 1158, resuelve hacia 1328 | −26,5 dB | 0,17 → 0,04 → 0,2 → 0,33 → 0 |

  - Si se cambia a M06 (RMS −19 dB), sus niveles bajan a ~0,07 (cama) y ~0,15 (pico).
  - La voz va siempre al frente (volumen 1). No se usan `s22-campanas-iglesia-72261.mp3` ni los archivos marcados «no son lo que se buscaba» en `MUSICA.md` §11.
  - Los niveles salen de medir, no de oír: se revisan en el render.

### 5. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/la-familia-de-jesus/Composition.tsx` (y `overlays.tsx` si hace falta), con la misma estructura que `src/video/episodes/zaqueo/Composition.tsx`:
  - 11 `Sequence` visuales con `LayeredShotView` más los efectos de «Piezas que necesitan un ajuste en código» (interfaz de recorte, revelado del pergamino, luz de medallones, iris, nombres con tinta, disolvencia luminosa); 13 `Audio` de voz (cada uno recortado con `durationInFrames`) y las pistas de `sound.ts`;
  - capa de textos: subtítulos, citas con referencia, título, «Mateo 1», nombres y frase remate, con la colocación de la tabla;
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - `IsmaelSting` en 1360–1389.
- Modificar `src/video/Root.tsx`: agregar dentro de `Folder "Instagram"` las composiciones `LaFamiliaDeJesus` y `LaFamiliaDeJesusPublicacion` (`review: false`), las dos de 1390 cuadros, 30 fps, 1080 × 1920. Otros agentes pueden estar editando `Root.tsx` para HIST-010 y HIST-011: releerlo justo antes y solo añadir las de HIST-009.
- Modificar `package.json`: agregar `render:la-familia-de-jesus` (salida `public/videos/ismael-009-la-familia-de-jesus-review-01.mp4`) y `render:la-familia-de-jesus-publicacion` (salida `public/videos/ismael-009-la-familia-de-jesus-publicacion.mp4`; no se ejecuta en este plan). Mismo cuidado con ediciones paralelas.
- Sin dependencias nuevas.

### 6. `DOCS`: catálogo
- Registrar en `docs/ASSET-CATALOG.md` las piezas de HIST-009 (fondos, personajes, props, narración, música y efectos), con estado `animatic` y sus límites, y anotar que `tamar-portrait` es nueva (HIST-009) sobre la base de Tamar de HIST-004. No se toca ninguna pieza.

### 7. `RENDER`
- Renderizar con `npm run render:la-familia-de-jesus` y confirmar que el MP4 existe con 1390 cuadros. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 8. `REVIEW`
- Revisar los fotogramas 0, 29, 66, 104, 124, 139, 140, 170, 196, 240, 278, 324, 395, 410, 425, 429, 433, 471, 503, 545, 579, 622, 656, 710, 711, 765, 781, 829, 894, 919, 920, 940, 1015, 1031, 1060, 1085, 1093, 1140, 1158, 1181, 1187, 1238, 1271, 1287, 1340, 1360 y 1389. En cada uno: bordes del fondo, huecos entre capas, salto de sprites, corte de cadera, posición de luces y nombres sobre los medallones, iris, legibilidad de textos, caras sin tapar y zonas seguras.
- Comparar los cuadros 139 y 140 (match cut), 124 (línea de recorte: ni filo del primo ni hombro del niño cortado de más) y 1389 y 0 (bucle).
- Medir el nivel de cada pista en el render (RMS por tramo) y ajustar si la voz no queda al frente.
- Registrar en este plan la ejecución, los desvíos y lo no verificado. Siguiente paso: `ismv-revision HIST-009`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/la-familia-de-jesus/story.ts`, `shots.ts`, `sound.ts`, `Composition.tsx` (y `overlays.tsx` si hace falta) |
| Modificar | `src/video/Root.tsx` (composiciones `LaFamiliaDeJesus` y `LaFamiliaDeJesusPublicacion` en `Folder "Instagram"`), `package.json` (`render:la-familia-de-jesus`, `render:la-familia-de-jesus-publicacion`) |
| Crear (render) | `public/videos/ismael-009-la-familia-de-jesus-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Ya hecho al planear | Previa visual: `src/app/historias/[code]/storyboards.ts` (escenas de HIST-009) |
| Más adelante (`ismv-cerrar`) | `Cover.tsx` y su script de portada, copy de redes |
| Sin cambios | `src/video/stage/*`, `IsmaelSting.tsx`, las composiciones de otras historias, los MP3 y los artes |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 1390 cuadros (46,3 s).
- Ningún plano muestra bordes del fondo ni huecos entre capas, ni en tilt, paneo o push-in.
- Subtítulos, citas y frase remate iguales palabra por palabra al guion v1. Las citas se distinguen con « », otro estilo y su referencia (Mt 1:6, Mt 1:16).
- Los cortes de sprite y los eventos caen en su palabra con ±2 cuadros: «pero» (66), «recortamos» (104), «cuatro» (395), parpadeo de Tamar (470), «todos» (579), «sube» (646), «nombra» (753, la luz de Urías ya apagada), «David» (894), «escribió» (1015), «de la cual» (1140), «Jesús» (1158), «nació para» (1271).
- Gancho: el primer fotograma se entiende sin sonido (manos, celular, foto familiar y título); el recorte se completa en 124 (~4,1 s) y deja fuera al primo; el match cut al pergamino se lee.
- El medallón de la mujer de Urías queda vacío y sin nombre; ningún medallón muestra caras ni letras del arte.
- Ningún tramo pasa más de ~2 s sin un evento visual, salvo los dos huecos buscados (P4b 545–579 y P7 1311–1360).
- Nada de texto en las franjas de seguridad y ningún subtítulo tapa una cara.
- La música entra en 176, baja casi a cero en P5a, no suena en P5b, vuelve en 926 y llega al pico en 1158; el sting no pasa por negro y el bucle vuelve a G1.
- La etiqueta de animatic se ve en `LaFamiliaDeJesus` y no existe en `LaFamiliaDeJesusPublicacion`.
- El MP4 existe en la ruta indicada. Las demás composiciones no cambian.

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de 46,3 s y el bucle;
- el gancho: que el recorte se entienda y que la línea de x = 980 no corte de más;
- el match cut, el iris y la disolvencia luminosa;
- la lectura del árbol: los cuatro medallones, el que se apaga y los nombres escritos;
- que los gestos (Tamar, Rahab, Rut, José y María) se lean sin saltos que distraigan;
- los efectos, que todavía nadie ha escuchado, y la cama M15 (repetida de Zaqueo);
- la lectura de textos y citas.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-009?vista=storyboard`) permite anotar ajustes por escena antes de ejecutar.

## Desvíos respecto de la hoja

Todos son de encuadre o de posición de texto; ningún tiempo cambia.

- **Título del gancho:** la hoja lo pone en 4–90; el plan lo muestra desde el cuadro 0 (0–90), como en Zaqueo y HIST-004, para que el primer fotograma y el bucle se entiendan sin sonido.
- **P3, inicio del tilt:** la hoja pide centro `y` 900 a `z` 1,04; ARBOL es 9:16 y a ese zoom el centro solo puede ir de `y` 1308 a 1412. El tilt empieza donde termina P2 (centro del lienzo, `y` 1360) y baja a 1550, que es lo que deja los cuatro medallones en cuadro.
- **P3, acercamiento a Tamar:** para que el medallón de Tamar (400, 1904) quede centrado antes del iris hace falta `z` ≈ 2,0; la hoja no da el valor.
- **P5a:** a `z` 1,6 el centro (1096, 834) queda limitado a ~(1052, 850). El medallón de Urías se ve ~50 px a la derecha del centro y **el de Rahab (fila 4) asoma abajo**, apagado. Como los medallones del arte están vacíos, no muestra nada; su luz se mantiene baja en este plano.
- **P6a:** la hoja pone centro `y` 1400 y luego `y` 600; a `z` 1,25 el centro no puede subir de `y` 1088, y con `y` 1400 el medallón de Tamar cae dentro de la franja baja. El plano repite el encuadre final de P3 (`y` 1550, los cuatro medallones y sus nombres fuera de las franjas) y sube a la copa con un push-in a `z` 2,0 (centro limitado a `y` 680). La copa queda en el tercio alto (~y 466 en pantalla) y el iris nace ahí, no en el centro.
- **P4b:** la hoja no da el zoom del tilt; 400 px de tilt en FJ piden `z` ≥ 1,20.
- **P4c:** el paneo de +200 en FC pide `z` 1,03 en vez de 1,00.

## Riesgos, supuestos y puntos de parada

- **Duración:** 46,3 s, por encima de la guía de 30–45 s; aprobado por la persona sin recortes.
- **Conflicto del gancho:** «recortamos» llega a ~3,5 s; lo sostienen el título «¿A quién recortaste?» desde el cuadro 0 y las esquinas de recorte en 29.
- **Línea de recorte x = 980:** justa (preproducción §3). Si en el cuadro 124 se ve un filo del primo o se corta de más el hombro del niño, se mueve la línea ±10 px en código; no se toca la foto.
- **Match cut:** el marco del recorte es más pequeño que la pantalla; la máscara del pergamino lo agranda. Si no se lee como continuidad, se puede pasar a un corte por luz (destello corto); es un cambio de montaje que se anota para la revisión.
- **Iris y luces sobre medallones medidos a ojo (±15 px):** se afinan sobre la placa antes de dibujar. Si una luz no casa con su aro, se corrige la coordenada, no el arte.
- **Nombres sobre el árbol en P6a:** los medallones de abajo quedan cerca de la banda del subtítulo. Si chocan, el subtítulo de L10–L11 sube a la banda alta.
- **Resolución:** hojas de 512 × 768 y fondos ampliados se verán blandos (límite aceptado del animatic). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %; no se interpola.
- **Holgura:** los fondos 9:16 no tienen margen a `z` 1,00; todo movimiento lleva algo de zoom. Si `clampToCover` frena un movimiento y se nota, se sube el zoom unas centésimas o se acorta el recorrido.
- **Capas:** FJ/l1 arrastra el suelo con la muralla (aceptado); FA sin paneo lateral (si se quisiera, se usa la placa `full-reference`).
- **Efectos sin escuchar y archivos sin normalizar:** los niveles se calcularon por RMS medido; pueden sonar mal y quedan marcados para la revisión. La campanita y el pergamino no son indispensables: el plano funciona sin ellos.
- **Música repetida:** M15 también suena en Zaqueo (publicado el 27 de noviembre). La persona la aceptó por defecto; M06 queda como alternativa.
- **Ediciones en paralelo:** otros agentes planean y ejecutan HIST-010 y HIST-011; al ejecutar, releer `Root.tsx`, `package.json`, `INDEX.md` y `ASSET-CATALOG.md` justo antes de editarlos y solo añadir lo de HIST-009.
- **Render local:** los efectos y la música están fuera de git; el render solo funciona en esta máquina.
- **Video final:** este plan no lo cubre. Faltan las hojas ampliadas ×2 y la portada. Zaqueo se publicó con su animatic aprobado; si HIST-009 hará lo mismo, lo decide la persona.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte, cambiar la voz o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-11-28, la persona: «Apruebo los tres planes, ejecútalos»). Ejecutado el mismo día (ver «Registro de ejecución»). El episodio **no** está aprobado: el animatic espera la revisión de la persona.

## Registro de ejecución (2026-11-28, `ismv-ejecute HIST-009`)

**Resultado:** animatic `review-01` renderizado: `public/videos/ismael-009-la-familia-de-jesus-review-01.mp4` (1080 × 1920, 30 fps, H.264 + AAC, **1390 cuadros, 46,3 s, 47,0 MB**). Hoja de contacto de 16 cuadros en `art-inbox/hist-009/_review/review-01-contacto.png` (fuera de git).

**Tareas:**

1. `AUDIO`: los 13 clips, M15, los 9 efectos y el sting existen. Las transcripciones ya coincidían con el guion (preproducción §6); no se regeneró nada. `trimBefore` medido con `silencedetect` (−45 dB): teclado 19, golpe suave 6, pergamino 53 (crujido continuo), campanita 2, M15 44.
2. `HISTORY`: `src/video/episodes/la-familia-de-jesus/story.ts` (13 clips, 1360 + 30 = 1390 cuadros, 12 beats con narración y referencia, 16 subtítulos, 2 citas, título, «Mateo 1», nombres y frase remate en dos tiempos, del guion v1).
3. `CODE`: `shots.ts` con los 11 planos (placas FN, ARBOL y FNAC; capas F2, FJ, FC y FA), los sets copiados de los `*.set.json`, Tamar `tamar-portrait` con su parche de parpadeo, DAVID con respiración, los 15 medallones del árbol (las medidas de la preproducción casan con la placa: se comprobaron dibujándolas encima, sin cambios) y las cámaras de los planos del árbol. `overlays.tsx` con el celular, la foto y la interfaz de recorte, la máscara del pergamino con el rodillo, la luz de los medallones, los nombres con tinta, el iris y la disolvencia luminosa. `src/video/stage/` sin cambios.
4. `CODE`: `sound.ts` con 16 pistas (efectos y M15), niveles por RMS medido.
5. `CODE`: `Composition.tsx` (composición `LaFamiliaDeJesus`, etiqueta «ANIMATIC DE REVISIÓN», `IsmaelSting` en 1360–1389 sobre P7); `Root.tsx` con `LaFamiliaDeJesus` y `LaFamiliaDeJesusPublicacion` en `Folder "Instagram"`; `package.json` con `render:la-familia-de-jesus` y `render:la-familia-de-jesus-publicacion` (este no se ejecutó). `tsc --noEmit` y `eslint` limpios. Ediciones mínimas y en paralelo con HIST-010/011 (no se tocó nada de ellos).
6. `DOCS`: tres filas de HIST-009 en `docs/ASSET-CATALOG.md` (piezas, narración, música y efectos), en `animatic`, con la nota de `tamar-portrait`.
7. `RENDER`: `npm run render:la-familia-de-jesus`, tres pasadas (la tercera es la entregada). 1390 cuadros comprobados con `ffprobe`.
8. `REVIEW`: se extrajeron y miraron los 47 cuadros de la lista (con `trim` por número de cuadro, exactos), más 124 ampliado (línea de recorte) y 139/140 (match cut). Se midió el RMS por tramo del render.

**Arreglos hechos tras mirar los cuadros y medir:**

- **P6b con la mitad inferior en negro:** el iris crecía hasta 1200 px, que no cubre la pantalla desde la copa (que está arriba, y ≈ 466). Ahora crece hasta 2000 px.
- **Primer subtítulo invisible en el cuadro 0:** tenía fundido de entrada; el de L01 ya se ve en el primer cuadro (bucle y primer fotograma sin sonido).
- **Luces de los medallones lavadas** (blanco sobre pergamino claro, sin contraste): brillo interior más bajo y cálido; el aro manda. En P2 se subió un poco el brillo del encendido para que se lea la cadena de abajo arriba.
- **Nombres con tinta ilegibles** (dorado sobre medallón iluminado): siguen en el color de acento, con trazo marrón oscuro y algo más grandes.
- **P7 entraba con las esquinas de recorte y la mano en `arrastra`** durante la disolvencia (1177–1186) y saltaba en 1187: el estado del deshacer y la hoja de P7 rigen desde la disolvencia.
- **Niveles:** M15 de cama quedaba a −48 dBFS (subida de 0,17 a 0,25), el viento de P5b a −60 (0,1 → 0,3) y la cola de la campanita a −31 (0,2 → 0,15). Medido, no escuchado.

**Medición del render (review-01, RMS por tramo, pasada 2):** voz −22 a −28 dBFS; M15 sola −40/−48 (ya corregida al alza); M15 casi a cero en P5a (−60); pico de M15 tras L12 −36/−40; silencio total 1330–1360 (M15 resuelve en 1329); sting −18.

**Desvíos respecto del plan:**

- **Celular a `k` 2,0 (no 1,8) y más abajo:** con `k` 1,8 y el teléfono a media altura, el corte recto de las mangas de MANOS-S1 quedaba a la vista. Con `k` 2,0 y el ancla 70 px bajo el borde, la pantalla va de y 680 a 1584 y la foto mide 482 px (y 891–1373).
- **Subtítulos de G1 entre el título y el celular** (arriba, y ≈ 470–600), no sobre la banda oscura inferior de la pantalla: esa banda queda bajo y 1373, dentro de la franja de 670 px. En P7 la frase remate va arriba (y 280–600), como pide el plan, sin subtítulo.
- **Bandas del árbol:** P3 (desde «aparecen cuatro mujeres») y P6a hasta 1042 llevan el subtítulo en la banda media (y ≈ 470), entre el medallón de Urías y la fila 4, porque abajo chocaba con el medallón y el nombre de Tamar (el plan lo prevé). P5a lleva el subtítulo arriba y la cita debajo del medallón vacío.
- **Iris de P3 → P4a:** nace en el medallón de Tamar centrado; dentro se ve primero el manto y la cara entra al crecer el círculo.
- **Tamar:** `k` 1,2 → 1,24 durante el push-in del fondo, para que no parezca pegada.
- **Disolvencia luminosa:** el destello va de 1174 a 1193 (sube antes de que P7 empiece a entrar).

**Comprobado en los cuadros:** sin bordes de fondo ni huecos entre capas (F2, FJ, FC y FA); sin cortes de cadera ni de mangas; luces y nombres sobre sus medallones; el medallón de la mujer de Urías se apaga a sombra en P5a y en P6a queda con el aro y sin nombre; la línea de recorte (124) no deja filo del primo ni corta el hombro del niño; match cut 139 → 140 con el mismo rectángulo; textos fuera de las franjas de seguridad; ningún subtítulo ni cita tapa una cara; citas con «», cursiva y referencia (Mt 1:6, Mt 1:16); frase remate escrita 1197–1359 antes del sting; el sting entra sobre P7 sin negro; 1389 → 0 empalma (foto completa y mano en `reposo`).

**No verificado / problemas conocidos:**

- **Nadie ha escuchado el render.** Los niveles salen de medir el RMS; los efectos nunca se habían escuchado (sobre todo la campanita, cortada a 6 cuadros por golpe, y el pergamino).
- **G1:** en `arrastra` (104–139) el pulgar tapa a la abuela y al niño de la foto (es el dibujo de la hoja).
- **Match cut:** el corte pasa del celular con fondo a un rectángulo de pergamino sobre fondo oscuro; se lee como continuidad del marco, pero el cambio de luz es fuerte. Alternativa del plan: corte por destello.
- **Luz de los medallones:** el pergamino es claro y el brillo aditivo aporta poco contraste; se lee sobre todo por el aro. Fondos y hojas blandos en los acercamientos (límite aceptado).
- **Silencio total ~1 s (1330–1360)** antes del sting: M15 resuelve en 1329, como pide la hoja.
- El render solo funciona en esta máquina (música y efectos fuera de git).

**Siguiente paso:** que la persona vea el MP4 con sonido, a tamaño de móvil → `ismv-revision HIST-009`. No se renderizó `LaFamiliaDeJesusPublicacion`.

## Aprobación (2026-11-28)

La persona aprobó el animatic `review-01` («apruebo la familia, renderiza la versión de publicación»). Se publica con el arte del animatic. Versión de publicación: `npm run render:la-familia-de-jesus-publicacion` → `public/videos/ismael-009-la-familia-de-jesus-publicacion.mp4` (sin etiqueta de revisión). Publicación: viernes 18 de diciembre, 5:00 p. m.
