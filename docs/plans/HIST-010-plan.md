# Plan de producción — HIST-010

**Historia:** José, el héroe callado de la Navidad (Eco de diciembre; publicación prevista: viernes 25 de diciembre)
**Documento fuente:** `docs/episodes/10-jose.md`, con el brief «Preparación para plan» (gate del 2026-11-28).
**Estado:** `plan-approved` (2026-11-28, la persona: «Apruebo los tres planes, ejecútalos»).
**Objetivo:** `animatic` audiovisual de revisión, con las piezas aprobadas para animatic, la voz de Fish (Joss), música M15 y M18 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1416 cuadros (47,2 s)** = 1386 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `Jose`, con el mismo formato de HIST-008 (Zaqueo):

- FM (sala de hoy) y F2 (casa de José) como placa fija con movimiento de cámara; F1 (taller) **en tres capas con parallax**, el primero de esta serie;
- hojas de sprites cortadas a 12 fps y ancladas a la voz medida;
- subtítulos, citas con su referencia y frase remate escrita;
- bucle con el pesebre de casa y sting de ~1 s sin negro.

El animatic sirve para revisar el ritmo, la lectura en móvil, la sincronía entre voz y gesto, el match cut de la figura de la caja a José en el taller, el fundido de la lámpara, la luz del ángel, la disolvencia al pesebre y el bucle. **La fuente de los tiempos es la hoja de animación** (`docs/episodes/10-jose-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros, salvo los desvíos de «Desvíos respecto de la hoja».

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Enfoque y guion v1 `script-approved` (2026-11-25), con las citas Mt 1:19 (completa) y Mt 1:20 (fragmento) en RVR1960.
  - Artes A (2026-11-26).
  - Piezas procesadas aprobadas para el animatic (2026-11-28, «Apruebo, rehacer avaro»), con las opciones por defecto de la preproducción §4: F1 con `l0` y `l2-v2`; altura de MANO corregida en la animación (−14 px en `baja` de S1, −22 px en `baja` de S3, `sostiene` que se desliza 6 cuadros antes, fantasma de la mano enmascarado en `sale`); bucle sin MANO-S2 con barrido de cámara; ángel solo como luz; 47,2 s sin recortes; M18 solo en la sala de hoy y M15 en el relato; estera doble de P5–P6a resuelta con un encuadre más cerrado.
  - Voz medida (11 `*.words.json`; L07 regenerada más lenta) y hoja de animación por cuadro.
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; subtítulos sin tapar caras; seres celestiales como luz, sin alas ni halo), `docs/technical/ANIMACION-POR-CAPAS.md` §6 y `docs/youtube/MUSICA.md` §10–§11.
- **No se hace en este animatic:**
  - las 11 imágenes B (JM y JM-S1, capas de FM y F2, MARIA-S1, PUEBLO-S1, ANGEL, JMN-S1, MANO-S2);
  - ampliar ×2 hojas y fondos;
  - portada (C) y su `Still` (`JoseCover`, como `ZaqueoCover`): se hace al cerrar, con `ismv-cerrar`;
  - render de publicación (`JosePublicacion` se registra, pero no se renderiza hasta que la persona apruebe la revisión);
  - copy de redes;
  - cambios al guion, a la voz o a las piezas;
  - publicación.

  **No se toca** ningún arte, y en particular las bases compartidas `characters/jose/`, `characters/maria/` y `characters/jose-maria-nino/` (las usan HIST-009, 014, 015 y 016). No se modifica nada de HIST-001 a HIST-008 ni de los otros Ecos de diciembre.

## Estado de assets y límites que el plan respeta

- **Fondos:**

  | ID | Carpeta en `public/assets/backgrounds/` | Lienzo | Planos | Uso |
  |---|---|---|---|---|
  | FM | `hist-010-sala-navidad/` | 1440 × 2560 | M1, M2 | Placa `…-full-reference.png` |
  | F1 | `nazaret-taller-jose/` | 1620 × 2160 | P2, P3a, P3b | `planes`: `l0` (p 0,4), `l1` (p 1), `l2` (p 1,3, delante de las figuras) |
  | F1-l0 | `nazaret-taller-jose/nazaret-taller-jose-l0.png` | 1620 × 2160 | P4a | La calle sola, como placa, con gradación de noche |
  | F2 | `nazaret-casa-jose/` | 1440 × 2560 | P4b, P5, P6a, P6b, P6c | Placa `…-full-reference.png` |

  - El zoom `z` de la hoja es **relativo a la cobertura**: en código, `zoom = z · coverZoom(lienzo, 1080 × 1920)`, como en Zaqueo.
  - **Holgura horizontal medida antes de planear** (lección de HIST-008). FM y F2 (1440 × 2560) cubren justo el ancho a `z` 1,00: la holgura es `±720 · (1 − 1/z)`, o sea 0 px a `z` 1,00, ±94 a 1,15 y ±166 a 1,30. F1 (1620 × 2160) cubre por el alto: ±202 px a `z` 1,00 y `810 − 607,5/z` en general.
  - **F1 con la capa del banco (p 1,3):** las capas delanteras no se limitan a la cobertura (`planeCamera` solo limita las lejanas), así que un paneo largo deja ver el borde de `l2`. Condición: `1,3 · |dx| ≤ 810 − 607,5 / (1 + 1,3 · (z − 1))`. A `z` 1,20 el paneo máximo es **±250 px**; el +300 de P3a no cabe (ver «Desvíos»).
  - Los fondos están ampliados ×1,49–1,53 desde el original y se verán blandos, más en el encuadre cerrado de P5–P6a. Límite aceptado para el animatic.
- **Sprites** (`*.set.json`; ancla = centro inferior de la figura, compartida por todos los cuadros del set):

  | Set | Carpeta en `public/assets/` | Cuadro | Cuadros |
  |---|---|---|---|
  | JOSE-S1 | `characters/jose/s1/` | 512 × 768 | trabaja, detiene, dolido, dolido-blink |
  | JOSE-S2 | `characters/jose/s2/` | 512 × 768 | frente, barba, decide, decide-blink |
  | JOSED-S3 | `characters/jose/dormido/s3/` | 627 × 627 | dormido, abre, incorpora, sentado |
  | MANO-S1 | `props/hist-010/mano-s1/` | 512 × 768 | sostiene, baja, suelta, sale (María) |
  | MANO-S3 | `props/hist-010/mano-s3/` | 512 × 768 | sostiene, baja, suelta, sale (José) |

  - Un medio cuerpo de ~1150–1250 px en pantalla da `k` ≈ 1,6–1,7 en las hojas de 512. Se ven blandos: límite aceptado.
  - JOSE-S1 `dolido`, JOSE-S2 `barba`/`decide` y JOSED-S3 `incorpora`/`sentado` se redibujan (> 30 %); la preproducción los aprobó como gestos grandes. No se generan intermedios.
- **Bases sueltas:** `jose/base.png` y `maria/base.png` (1024 × 1536), `jose-maria-nino/base.png` y `hist-010/pueblo/base.png` (1254 × 1254). `jose/dormido/base.png` no sale en pantalla (es diseño).
- **Props:** `props/hist-010/figuras/figuras-{nino,pastor}.png` (439 × 740; `figuras-maria` y `figuras-jose` **no** se usan: María y José de la mesa salen siempre de MANO), `props/hist-010/caja.png` (1254 × 1254, José de pie dentro), lámpara `props/hist-004/oil-lamp/` (base y llama, 1254 × 1254, ancla 612, 879).
- **Avisos aceptados** (preproducción §3–§4): MANO-S1/S3 cambian de altura entre celdas y `sale` trae un fantasma de la mano; F1 `l0`/`l1` sin registro (la pila coincide con la referencia, 0,032); la calle `l0` tiene un olivo no pedido; F2 tiene una estera pintada además de la del sprite; sin JM, P6b va con las dos bases enfrentadas.
- **Audio:**
  - 11 MP3 de Fish, voz Joss (2026-11-27). Permiso de voces públicas dado por resuelto por la persona; falta anotar modelo y plan en `10-jose-voz.md` (no bloquea).
  - Música M15 `audio/music/m15-nostalgia-autumn-memory-165948.mp3` y M18 `audio/music/m18-villancico-that-christmas-176114.mp3` (registradas en `MUSICA.md` §10–§11).
  - Efectos de `audio/sfx/terceros/` (Pixabay, registrados, **sin escuchar**). Música y efectos están fuera de git: el render solo funciona en esta máquina.
  - No hay chisporroteo de lámpara ni brillo del ángel (opcionales; se omiten). No se usan `s31` (cepillo de dientes) ni `s23-rasgunos`.
  - Sting `audio/sfx/ismael-outro-sting-short.wav` (ya existe).
- La composición lleva la etiqueta «ANIMATIC DE REVISIÓN»; `JosePublicacion` es la misma sin etiqueta.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra.

| Clip | Archivo `10-jose-…` | Entra | Última palabra | Corta en | Cuadros | Plano |
|---|---|---:|---:|---:|---:|---|
| L01 | `L01-gancho.mp3` | 0 | 173 | 179 | 179 | M1 |
| L02 | `L02-puente.mp3` | 189 | 266 | 272 | 83 | P2 |
| L03 | `L03-conflicto.mp3` | 284 | 440 | 446 | 162 | P3a–P3b |
| L04 | `L04-podia.mp3` | 458 | 574 | 580 | 122 | P4a–P4b |
| L05 | `L05-cita-mt-1-19.mp3` | 590 | 744 | 750 | 160 | P4b |
| L06 | `L06-sueno.mp3` | 770 | 849 | 855 | 85 | P5 |
| L07 | `L07-cita-mt-1-20.mp3` | 865 | 941 | 947 | 82 | P5 |
| L08 | `L08-desperto.mp3` | 965 | 1047 | 1053 | 88 | P6a |
| L09 | `L09-ni-una-palabra.mp3` | 1063 | 1128 | 1134 | 71 | P6b |
| L10 | `L10-jesus.mp3` | 1144 | 1227 | 1233 | 89 | P6c |
| L11 | `L11-remate.mp3` | 1260 | 1367 | 1373 | 113 | M2 |

Palabras de referencia (cuadro global): «niño» 42, «María» 61, «siempre» 122, «caja» 164 · «José» 195, «Y sin él» 218 · «y antes» 333–349, «hijo» 404, «suyo» 429 · «avergonzarla» 475, «pueblo» 521, «pero» 544 · «marido» 605, «infamarla» 672, «secretamente» 723 · «sueños» 803, «ángel» 828 · «María» 908 · «despertó» 973, «e hizo» 992, «ángel» 1015 · «palabra» 1104 · «obedeció» 1164, «y le puso» 1181, «Jesús» 1218 · «exponer» 1303, «proteger» 1351.

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara y los sonidos de cada plano están en la hoja (§7 de la preproducción) y se copian a `shots.ts` y `sound.ts`, con los desvíos registrados.

| # | Tramo | Cuadros | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** M1 | 0–183 | L01 | FM. Sobre la mesa, delante del establo: `figuras-nino` y `figuras-pastor`; la caja con José a la derecha. MANO-S1 pone a María: `sostiene` entra desde arriba 26–40 y se desliza 6 cuadros · `baja` 50 · `suelta` 58 · `sale` 68 (enmascarado; la mano sale hacia arriba 68–80). Título «El que siempre olvidamos» 0–90 | Fija hasta 104; push-in `z` 1,00 → 1,30 hacia la caja (`x` +150, `y` +100) 104–178. **Match cut** en 184: la cabeza de la figura de José en la caja → la cabeza de José en el taller, en el mismo punto de pantalla |
| 2 | **Puente** P2 | 184–283 | L02 | F1 en tres capas; JOSE-S1 `trabaja` detrás del banco (`l2`), a la izquierda-centro; respiración. «Mateo 1» 195–265 | Push-in 1,00 → 1,10 con deriva `x` +40 (se nota el parallax); acento leve en 218. Corte |
| 3 | Conflicto P3a | 284–339 | L03 («María estaba comprometida con él.») | F1; `maria/base.png` en el vano de la puerta, **entre `l0` y `l1`** (`between`), con la calle del atardecer detrás; mira a la izquierda | Paneo `x` **+240** con `z` 1,00 → 1,20 (284–320), fija después. **Corte por mirada** en 340 |
| 4 | Conflicto P3b | 340–457 | L03 («Y antes de vivir juntos…») | F1, José detrás del banco: `trabaja` → `detiene` 352 → `dolido` 404 → `dolido-blink` 424–426 → `dolido` | Fija; push-in `z` 1,10 → 1,14 (404–457). Corte en 458; el murmullo entra antes (J-cut) |
| 5 | Giro 1 P4a | 458–537 | L04 («José podía avergonzarla delante de todo el pueblo,») | F1-l0 sola con gradación de noche; PUEBLO a la izquierda, recortado abajo, mirando de reojo a la derecha; respiración | Paneo `x` −100 → +100; micro-empujón en 521. El murmullo se apaga en el corte |
| 6 | Giro 1 P4b | 538–769 | L04 («Pero la Biblia dice:») + L05 (cita Mt 1:19) | F2 de noche; JOSE-S2 de pie junto a la mesa, a la izquierda-centro: `frente` → `barba` 606 → `decide` 672 → `decide-blink` 700–702 → `decide`. Lámpara de HIST-004 sobre la mesa, a la derecha de José, con la llama parpadeando | Push-in lento 1,00 → 1,12 (538–750), acento en 723. **Fundido motivado por la lámpara** 750–769: la llama baja y el cuarto se oscurece (sin llegar a negro) |
| 7 | Giro 2 P5 | 770–964 | L06 + L07 (cita Mt 1:20) | F2 de noche profunda, **encuadre cerrado** (ver «Estera doble»); JOSED-S3 `dormido`, respiración lenta. Luz cálida por la ventana en 797; presencia luminosa difusa en 828, sin forma humana, sin alas ni halo; latido en 908 | Push-in lento; tilt corto hacia la ventana 828–860 y vuelta a José 880–900. **Barrido de luz** 947–964: la luz llena el cuadro y al bajar ya es la mañana, sin lavar la cara de José |
| 8 | **Revelación** P6a | 965–1062 | L08 | F2 de mañana, mismo encuadre que P5; JOSED-S3 `dormido` → `abre` 970 → `incorpora` 992 → `sentado` 1016 | Fija; subida leve `y` −40 con `sentado` (1016–1030). Corte |
| 9 | Revelación P6b | 1063–1143 | L09 | F2 de día; `jose/base.png` a la izquierda mirando a la derecha y `maria/base.png` a la derecha mirando a la izquierda, enfrentados (sin JM: sin la mano en el hombro) | Pull-out leve 1,08 → 1,00, acento en 1104. Corte |
| 10 | Revelación P6c | 1144–1247 | L10 | F2 con luz cálida; `jose-maria-nino/base.png` al centro | Push-in leve 1,00 → 1,08 hacia el niño. M15 abre en «Jesús» (1218). **Disolvencia corta** 1238–1247 al pesebre de mesa, con el niño de JMN sobre `figuras-nino` |
| 11 | **Remate** M2 | 1248–1385 | L11 | FM; sobre la mesa, niño, pastor y María (`mano-s1` `sale` enmascarado, como quedó en M1); la caja con José a la derecha. MANO-S3 pone a José junto a María: `sostiene` entra desde arriba 1270–1284 y se desliza 6 cuadros · `baja` 1290 · `suelta` 1302 · `sale` 1320 (enmascarado; la mano sale hacia arriba 1320–1332). Frase remate 1260–1385 | 1248–1265 se ve la caja con José; **barrido a la izquierda** 1266–1282 hacia el establo y la caja sale de cuadro; pull-out leve (1290–1385) con las cuatro figuras juntas |
| 12 | **Sting** | 1386–1415 | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre el último cuadro de M2, sin negro | El bucle vuelve a M1: allí José vuelve a estar en la caja |

**Nadie habla en cuadro.** Las dos citas las dice el narrador; José y María tienen la boca cerrada y no se anima ninguna boca. El ángel no tiene figura.

### Piezas que necesitan un ajuste en código (sin arte nuevo)

- **MANO-S1 y MANO-S3 (M1 y M2), altura y ancla.** Los sets se copian como constantes, pero con el ancla en la **línea de apoyo de la figura**, no la del `set.json` (que es la de la mano en `sostiene`), como hizo Zaqueo con su MANO: S1 `{ x: 236, y: 638 }` y S3 `{ x: 253, y: 657 }`. Así el ancla se coloca sobre la madera de la mesa. Corrección de `baja` en los `arts` (subir la figura = ancla más abajo): S1 `baja` con `y` 638 + 14 = **652**, S3 `baja` con `y` 657 + 22 = **679**. Los `set.json` no se tocan.
- **MANO, deslizamiento de `sostiene`.** En `sostiene` la base de la figura está en y = 551 (S1) y 595 (S3) de la celda; con la corrección, `baja` la deja en 638 y 657. Antes del cambio, `sostiene` baja deslizándose **+81 px de celda (S1, cuadros 44–50)** y **+56 px (S3, 1284–1290)**, multiplicados por la escala, para que el cambio a `baja` se lea continuo.
- **MANO, máscara de `sale` y salida de la mano.** `sale` trae un fantasma de la mano (alfa < 50 %) en las filas de arriba; la cabeza de la figura empieza en y = 245 (S1) y 254 (S3). Se dibujan dos piezas desde el cambio a `sale`:
  1. la figura: `sale` recortado arriba en y = **225** (S1) y **234** (S3) — queda sobre la mesa hasta el final del plano (y en M2, la María de M1);
  2. la mano: `suelta` recortado abajo en esa misma línea (solo la mano), que sube y sale de cuadro en 12 cuadros (68–80 y 1320–1332) con un fundido corto al final.

  `FigureLayer` no recorta hoy. **Único cambio en `src/video/stage/`:** un campo opcional `clip?: { top?: number; bottom?: number }` en `FigureArt` (px de celda), que `FigureView` aplica como `clipPath: inset(…)` en la `Img`. Es compatible: sin `clip` nada cambia en las otras historias. Se registra en el plan al ejecutar. Alternativa si se prefiere no tocar `stage`: `PropLayer` (ya recorta), pero va en coordenadas de pantalla y no sigue el push-in de M1 ni el barrido de M2.
- **Escala de la mesa (M1 y M2).** Con FIG a escala *k* (orientativo, *k* ≈ 0,35 px de lienzo por px de celda), MANO-S1 a ×1,40 *k* y MANO-S3 a ×1,55 *k* (preproducción §3), todo con `space: 'world'` para que siga a la cámara. El niño y el pastor delante del establo (x ≈ 400–800 del lienzo); María y José junto a ellos.
- **La caja y el match cut (M1 → P2).** La caja va a la derecha de la mesa con su borde izquierdo en x ≥ **1130** del lienzo de FM (así entra en el encuadre del push-in de M1 y sale de cuadro en el barrido de M2; ver abajo). En el cuadro 183 se mide en pantalla la cabeza de la figura de José en la caja y, en P2, la cabeza de José (`trabaja`) se coloca en ese mismo punto (±40 px). La escala no puede igualarse (la figura de la caja es mucho más pequeña); el corte se lee por posición. Si no funciona, se acerca más el final del push-in (hasta `z` 1,40, holgura ±206).
- **Bucle sin MANO-S2 (M2).** A `z` 1,15 la holgura de FM (±94 px) no basta para sacar la caja de cuadro. M2 abre a **`z` 1,30** con el centro en x ≈ 886 (caja visible a la derecha, pesebre a la izquierda), barre a x ≈ 554 (1266–1282: el encuadre queda en x 0–1108 y la caja, desde 1130, fuera) y **la caja deja de dibujarse en cuanto sale de cuadro** (1283), para que el pull-out no la vuelva a mostrar. El pull-out queda en `z` 1,30 → 1,15 (ver «Desvíos»).
- **María en la puerta (P3a).** `FigureLayer` con `between: true` y `space: 'world'`: se dibuja entre `l0` (calle) y `l1` (pared y puerta), dentro del vano (x 1057–1485, y 360–1755 del lienzo de F1), a ~1100 px de lienzo de alto.
- **José detrás del banco (P2, P3b).** Figura en `space: 'world'` con el banco `l2` (p 1,3) delante: el banco tapa la cintura.
- **Noche en la calle (P4a).** `bg.src` = `nazaret-taller-jose-l0.png` (lienzo 1620 × 2160), con un `Tint` azul en `multiply` y `bg.dim` ≈ 0,25 (azul, menos saturado); PUEBLO con `grade` ≈ 0,2.
- **Lámpara (P4b).** Dos `FigureLayer` con el mismo ancla (612, 879) sobre la mesa de F2: la base y la llama; la llama con `opacity` de `flicker()` y una `Light` cálida pequeña encima. **Fundido motivado** 750–769: la llama baja a 0 en 750–762 y un `Tint` oscuro sube a ~0,85; P5 entra con `fadeIn` corto desde esa penumbra (no es negro puro).
- **Luz del ángel (P5).** `lights` cálidas (blanco y dorado, `screen`): entra por la ventana en 797 (con `shaft` suave), se condensa en una mancha difusa cerca de la ventana en 828 y late en 908. Sin silueta (no se usa la de HIST-001).
- **Barrido de luz (P5 → P6a).** Una capa cálida de pantalla completa (como `WarmFlash` de Zaqueo, en `screen`) sube 947–962, cubre el corte de 965 y baja hasta ~980 sobre P6a, que ya tiene gradación de mañana. Pico ≤ 0,85 para no lavar la cara de José.
- **Estera doble (P5–P6a), encuadre cerrado.** La estera pintada de F2 ocupa x 0–900, y ≈ 1560–2320 del lienzo; la mesa, x 440–1340, y 1320–1780; la ventana, x 100–720, y 440–1040.
  - **Opción por defecto (A):** encuadre arriba a la izquierda (ventana, pared y franja de suelo) con el borde inferior del cuadro en y ≤ 1560, lo que pide `z` ≥ **1,64** (centro y ≤ 780). JOSED-S3 con su propia estera en y ≈ 1540, debajo de la ventana y a la izquierda de la mesa, a ~600–700 px de ancho en pantalla. Push-in de P5 `z` 1,64 → 1,80; el tilt a la ventana cabe entre y 711 y 849.
  - **Si A choca con la mesa o se ve demasiado blando (B):** `z` ≈ 1,40 con José sobre la estera pintada y una `shade` (sombra desde abajo, de noche) que oscurece lo que se vea de ella.
  - Si ni A ni B evitan las dos esteras, se detiene y se devuelve a preproducción (no se genera arte en la ejecución).
- **Disolvencia al pesebre (P6c → M2).** M2 entra con `crossfadeIn: 10` (1238–1247), con `figuras-nino` colocado donde cae en pantalla el niño de JMN al final de P6c, para que los dos niños coincidan y no haya caras dobles.
- **Gradación.** Noche (P4a, P4b, P5): `Tint` azul `multiply`. Mañana (P6a): `Tint` cálido suave en `screen`. Día (P6b) y luz cálida (P6c): sin tinte o muy leve.
- **Respiración desfasada (P6b).** `breathe` va en fase para todas las figuras; no se cambia `stage` por esto: se acepta en fase.

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, nunca de la transcripción automática («recibirá María», «dice.»). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos de la narración** (cuadro de entrada, por la palabra medida):
  - 0 «Armamos el pesebre: el niño, María, los pastores…» · 122 «y siempre hay uno que se queda en la caja.»
  - 189 «Es José.» · 218 «Y sin él, no habría pesebre.»
  - 284 «María estaba comprometida con él.» · 333 «Y antes de vivir juntos, esperaba un hijo que no era suyo.»
  - 458 «José podía avergonzarla delante de todo el pueblo.» · 544 «Pero la Biblia dice:»
  - 770 «Entonces, en sueños, un ángel le habló:»
  - 965 «José despertó e hizo lo que el ángel le había mandado.»
  - 1063 «La Biblia no guarda ni una palabra suya.»
  - 1144 «Solo dice que obedeció…» · 1181 «y le puso por nombre Jesús.»
- **Citas** (otro estilo, entre « », con la referencia; sin subtítulo aparte):
  - 590–748: «José su marido, como era justo, y no quería infamarla, quiso dejarla secretamente» · Mt 1:19.
  - 865–945: «no temas recibir a María tu mujer» · Mt 1:20 (fragmento, como lo dice el guion).
- **Otros textos:**
  - Título «El que siempre olvidamos», 0–90, en la franja alta, por debajo de los 250 px.
  - «Mateo 1», 195–265, arriba.
  - Frase remate «Ser justo no siempre es exponer; a veces, es proteger.», 1260–1385, en la banda superior, sin subtítulo aparte. Es aplicación: estilo de remate, no de cita.
- **Paráfrasis, no cita:** «esperaba un hijo que no era suyo», «podía avergonzarla delante de todo el pueblo», «La Biblia no guarda ni una palabra suya» y «Solo dice que obedeció… y le puso por nombre Jesús» van como narración.
- **Colocación (subtítulos sin tapar caras), según la hoja:**

  | Plano | Posición | Por qué |
  |---|---|---|
  | M1, M2 | Banda media-alta (y ≈ 560–760), bajo el título / frase remate arriba | Pared y ventana; las figuras están en la mesa, abajo |
  | P2, P3a, P3b | Abajo (línea base y ≈ 1250) | Las caras de José y María en el tercio superior |
  | P4a | Arriba (y ≈ 280–420) | Las caras del grupo en el centro y la mitad baja |
  | P4b (subtítulo y cita Mt 1:19) | Abajo (y ≈ 1100–1250) | La cara de José arriba |
  | P5 (subtítulo y cita Mt 1:20), P6a | Arriba | José en la mitad baja |
  | P6b, P6c | Abajo, por debajo de las caras | Caras en el tercio superior-medio |

  Ningún texto entra en las franjas de 250 px arriba, 670 px abajo ni 120 px a la derecha. Lección de Zaqueo: con medios cuerpos grandes las caras pueden caer más abajo de lo previsto; si en la revisión de fotogramas un texto tapa una cara, se mueve a la otra banda.

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 11 clips, M15, M18, los efectos de la tabla de sonido y el sting existen en sus rutas (comprobado al planear: existen todos). Las 11 transcripciones ya coinciden con el guion (preproducción §6); si al ejecutar un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/jose/story.ts` con:
  - `clips` (archivo, inicio y cuadros según la tabla de medición; voz `Joss`);
  - `SCENE_FRAMES` = 1386, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1416;
  - los beats `hook`, `bridge`, `betrothed`, `news`, `town`, `decision`, `dream`, `wake`, `receives`, `name`, `closing` y `sting`, con su narración literal y su referencia (Mt 1:18, 1:19, 1:20, 1:24, 1:25);
  - `captions`, `quotes` y `onScreen` (título, «Mateo 1», frase remate), con los cuadros de «Textos en pantalla».
- Solo texto, tiempos y referencias; ninguna decisión visual.

### 3. `CODE`: planos (`shots.ts`)
- Crear `src/video/episodes/jose/shots.ts` con los 11 planos (M1 a M2) como `LayeredShot`, según la hoja §7 y los desvíos:
  - FM y F2 con `bg.src`; F1 con `bg.planes` (`l0` 0,4 · `l1` 1 · `l2` 1,3); P4a con `l0` como `bg.src`; claves de cámara con `zoom = z · cover`;
  - sets como constantes TypeScript copiadas de cada `*.set.json` (tamaño, ancla y cuadros), sin leer JSON en el render, y `spriteArts()`; MANO con el ancla de apoyo, la corrección de `baja` y los recortes;
  - todos los ajustes de «Piezas que necesitan un ajuste en código»;
  - `breathe` en las figuras sostenidas (José en P2, María, PUEBLO, JOSED, bases de P6b, JMN);
  - medio cuerpo con el ancla 40–90 px por debajo del borde inferior, para que no se vea el corte de cadera.
- **Cambio en `src/video/stage/layered.tsx`:** solo el `clip` opcional de `FigureArt` (ver MANO). Nada más en `stage/`.

### 4. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/jose/sound.ts` con la misma forma que el de Zaqueo (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves).
- **Niveles calculados con el RMS medido de cada archivo** (lección de HIST-008: la biblioteca no viene normalizada). Medido al planear, en dBFS sobre el sonido activo: voz −19,7 a −21,6; M15 −27,0 (primer sonido en el cuadro 45 del archivo); M18 −16,7; S08 multitud −39,8; S09 crujido −25,6; S09 cerrándose −27,0 (empieza en el cuadro 38); S12 golpe −25,9 (cuadro 6); S20 hojas −37,9 (casi todo silencio hasta el cuadro ~264); S23 golpes −23,5 (golpes cada ~18 cuadros: 12, 28, 47, 65…); S29 −34,1 (cuadro 15). Objetivo de mezcla, como en Zaqueo: voz ≈ −21/−26, música ≈ −40/−45 (más alta al abrir), ambientes ≈ −44/−50, golpes puntuales ≈ −32/−36.

  | Cuadros | Pista | `trimBefore` | Nivel (ganancia) |
  |---|---|---:|---|
  | 0–183 | M18 villancico, «desde otra habitación»; **se corta con el match cut** | 0 | 0,07 (≈ −40) |
  | 60 | S12 `s12-golpe-corto-suave-44138.mp3` («tic»: la base de María toca la mesa) | 4 | 0,5 |
  | 150 (opcional) | S20 `s20-hojas-crujir-89419.mp3`, ~20 cuadros (papel de seda), solo si suena a papel | ≈ 262 | 0,3 |
  | 186, 236, 344 | S23 `s23-golpes-madera-89420.mp3`, un golpe de ~14 cuadros cada vez | ≈ 26 | 0,25 (≈ −36) |
  | 190–1373 | M15: entra muy baja en 190; más baja en «suyo» (429); casi a cero en P4a; contenida en P4b; casi en silencio en P5; vuelve en 992; **abre en 1218**; resuelve 1260–1373 | 44 | 0,13 → 0,08 → 0,03 → 0,10 → 0,04 → 0,13 → 0,32 → 0 |
  | 286 | S09 `s09-puerta-crujido.wav`, muy bajo (llega María) | 2 | 0,19 (≈ −40) |
  | 450–537 | S08 `s08-multitud-preocupada-90368.mp3`: entra en J-cut, sube en 475, se apaga 530–537 | — | 0,5 → 0,8 → 0 |
  | 770–900 | S29 `s29-respiracion-dormido-98931.mp3`, bajo, con fundido de salida | 14 | 0,25 (≈ −46) |
  | 1066 | S09 `s09-puerta-cerrandose.mp3`, muy bajo | 36 | 0,18 |
  | 1248–1400 | M18 vuelve bajo en la sala de hoy, cruzándose con la cola de M15; se apaga bajo el sting | a elegir (p. ej. 184, donde se cortó) | 0,07 → 0 |
  | 1302 | S12 «tic»: la base de José toca la mesa | 4 | 0,5 |

  - La voz va siempre al frente (volumen 1). El sting lo pone `IsmaelSting`.
  - «La música baja a un tono grave» (429) y «un acorde suave» (828) se hacen **con nivel**: no hay otra pista aprobada. Si la persona quiere el cambio de tono, se elige otro tramo de M15 con `trimBefore` en la revisión.
  - Los niveles son un punto de partida calculado; en la ejecución se vuelven a medir sobre la mezcla y se anotan. Nadie ha escuchado los efectos.

### 5. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/jose/Composition.tsx`, con la misma estructura que `src/video/episodes/zaqueo/Composition.tsx`:
  - 11 `Sequence` visuales con `LayeredShotView` (con `crossfadeIn` en M2), 11 `Audio` de voz (cada uno recortado con `durationInFrames`) y las pistas de `sound.ts`;
  - el barrido de luz P5 → P6a como `Sequence` propia (como `WarmFlash` de Zaqueo);
  - capa de textos: subtítulos por banda, citas con referencia, título, «Mateo 1» y frase remate, con la colocación de la tabla;
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - `IsmaelSting` en 1386–1415, sobre M2 (que sigue hasta 1416, sin negro).
- Modificar `src/video/Root.tsx`: agregar dentro de `Folder "Instagram"`, después de Zaqueo, las composiciones `Jose` y `JosePublicacion` (`review: false`), las dos de 1416 cuadros, 30 fps, 1080 × 1920. (Otros agentes preparan HIST-009 y HIST-011: al ejecutar, releer `Root.tsx` y `package.json` justo antes de editar y solo agregar lo de HIST-010.)
- Modificar `package.json`: agregar `render:jose` (salida `public/videos/ismael-010-jose-review-01.mp4`) y `render:jose-publicacion` (salida `public/videos/ismael-010-jose-publicacion.mp4`; no se ejecuta en este plan).
- Sin dependencias nuevas.

### 6. `DOCS`: catálogo
- Registrar en `docs/ASSET-CATALOG.md` las piezas de HIST-010 (fondos, personajes, props, MANO), la narración y la música/efectos, con estado `animatic` y sus límites, como las filas de HIST-008. Anotar que las bases de José, María y JMN son compartidas. No se toca ninguna pieza.

### 7. `RENDER`
- Renderizar con `npm run render:jose` y confirmar que el MP4 existe con 1416 cuadros. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 8. `REVIEW`
- Revisar los fotogramas 0, 42, 50, 58, 68, 80, 104, 150, 183, 184, 218, 283, 284, 320, 340, 352, 404, 425, 458, 521, 538, 606, 672, 701, 750, 762, 769, 770, 797, 828, 908, 947, 960, 965, 973, 992, 1016, 1063, 1104, 1144, 1218, 1238, 1247, 1248, 1265, 1282, 1290, 1302, 1320, 1332, 1385, 1400 y 1415. En cada uno: bordes del fondo (sobre todo el banco de F1 en P3a), salto de sprites, corte de cadera, altura de la figura de MANO frente a la mesa, fantasma de la mano, estera doble, legibilidad de textos, caras sin tapar y zonas seguras.
- Comparar los cuadros 183 y 184 (match cut), 1237 y 1247 (los dos niños), 1282 y 1283 (la caja ya fuera de cuadro) y 1415 y 0 (bucle).
- Registrar en este plan la ejecución, los desvíos y lo no verificado. Siguiente paso: `ismv-revision HIST-010`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/jose/story.ts`, `shots.ts`, `sound.ts`, `Composition.tsx` |
| Modificar | `src/video/stage/layered.tsx` (solo el `clip` opcional de `FigureArt`), `src/video/Root.tsx` (composiciones `Jose` y `JosePublicacion` en `Folder "Instagram"`), `package.json` (`render:jose`, `render:jose-publicacion`) |
| Crear (render) | `public/videos/ismael-010-jose-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Ya hecho al planear | Previa visual: `src/app/historias/[code]/storyboards.ts` (escenas de HIST-010) |
| Sin cambios | el resto de `src/video/stage/*`, `IsmaelSting.tsx`, las composiciones de otras historias, los MP3 y todos los artes (en particular las bases compartidas) |
| Después, al cerrar | `src/video/episodes/jose/Cover.tsx` y `JoseCover` (portada), con `ismv-cerrar` |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 1416 cuadros (47,2 s).
- Ningún plano muestra bordes del fondo ni de la capa del banco, ni en paneos ni en push-in.
- Subtítulos, citas y frase remate iguales palabra por palabra al guion v1. Las citas se distinguen con « », otro estilo y su referencia (Mt 1:19, Mt 1:20).
- Los cortes de sprite caen en su palabra con ±2 cuadros: «antes» (352), «hijo» (404), «marido» (606), «infamarla» (672), «despertó» (970–973), «e hizo» (992), «ángel» (1016), «exponer» (1302–1303).
- La figura de María y la de José **no cambian de altura** al pasar de `baja` a `suelta` y `sale`; no se ve el fantasma de la mano; la figura apoya en la mesa (no flota ni se hunde).
- Gancho: el primer fotograma se entiende sin sonido (mesa, pesebre, título); el match cut se lee.
- El parallax de F1 se nota en P2 y P3a sin huecos.
- No se ven dos esteras en P5–P6a. El ángel es solo luz, sin figura.
- La caja no vuelve a verse en M2 después del barrido; el bucle vuelve a M1 con José en la caja.
- Ningún tramo pasa más de ~2,2 s sin un evento visual, salvo M2 1332–1386 (buscado, para leer la frase remate).
- Nada de texto en las franjas de seguridad y ningún subtítulo tapa una cara.
- M18 solo en M1 y M2; M15 abre en 1218; el sting no pasa por negro.
- La etiqueta de animatic se ve en `Jose` y no existe en `JosePublicacion`.
- El MP4 existe en la ruta indicada. Las demás composiciones no cambian (el `clip` opcional no altera a nadie).

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de 47,2 s y el bucle;
- el match cut, el corte por mirada, el fundido de la lámpara, el barrido de luz y la disolvencia al pesebre;
- que los gestos (P3b, P4b, P6a) y las manos de la mesa (M1, M2) se lean sin saltos que distraigan;
- el tono de José (sin sentimientos afirmados como hechos: la cara dolida es dramatización) y la luz del ángel;
- la música y los efectos, que todavía nadie ha escuchado;
- la lectura de textos y citas.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-010?vista=storyboard`, 12 escenas) permite anotar ajustes por escena antes de ejecutar.

## Desvíos respecto de la hoja

- **Subtítulos de M1 desde el cuadro 0:** la hoja los pone desde 90 (después del título). El plan los muestra desde 0 en la banda media, bajo el título, como en Zaqueo, para que el gancho se entienda sin sonido. El título sigue en 0–90.
- **Paneo de P3a: +240 en lugar de +300.** Con +300 a `z` 1,20 la capa del banco (p 1,3) se mueve 390 px y deja ver su borde derecho; el máximo es ±250. El vano de la puerta (x 1057–1485) sigue entero en cuadro.
- **Encuadre de P5–P6a:** `z` 1,64 → 1,80 en lugar de 1,00 → 1,15, para dejar fuera la estera pintada (decisión de la persona del 2026-11-28). Si no funciona, opción B (`z` ≈ 1,40 con sombra). Tilt y subida de P6a se mantienen dentro de la holgura.
- **M2:** abre a `z` 1,30 (no indicado en la hoja), el barrido se hace a esa escala y el pull-out queda en 1,30 → 1,15 en lugar de 1,15 → 1,05; la caja deja de dibujarse al salir de cuadro (1283). Sin esto la caja no sale de cuadro.
- **S29:** se usa 770–900, como dice P5; la nota de P6a («se corta en 965») no cambia nada, porque ya terminó.
- **MANO:** el ancla del código es la línea de apoyo de la figura, no la del set.

## Riesgos, supuestos y puntos de parada

- **Duración:** 47,2 s, por encima de la guía de 30–45 s; aprobado por la persona sin recortes. Si se quiere bajar a 46,2 s, la preproducción §4 propone apretar pausas (no texto).
- **Conflicto del gancho:** «siempre hay uno que se queda en la caja» llega en 4,1–5,8 s, después de los 3 s de la guía; lo sostienen la mano que pone a María (26–80) y el push-in a la caja. Se revisa en el render.
- **Match cut:** las escalas no coinciden (la figura de la caja es pequeña); se apuesta por la posición.
- **Encuadre de P5–P6a:** blando (×~2,5 sobre el original) y apretado; puede chocar con la mesa. Opción B y punto de parada previstos.
- **`clip` en `stage`:** es el único cambio compartido; si la persona prefiere no tocar `stage`, se usa `PropLayer` y se pierde el seguimiento de cámara de las figuras de MANO.
- **Resolución:** hojas y fondos se verán blandos (límite aceptado del animatic). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %; no se interpola.
- **Sin JM, ANGEL ni MANO-S2:** P6b sin la mano en el hombro, ángel solo como luz y bucle con barrido. Para el video final hacen falta las piezas B.
- **Música y efectos sin escuchar:** niveles calculados por RMS; pueden necesitar ajuste de oído. Sin chisporroteo ni brillo.
- **Concurrencia:** HIST-009 y HIST-011 se preparan a la vez y tocarán `Root.tsx`, `package.json`, `INDEX.md`, `ASSET-CATALOG.md` y `storyboards.ts`: releer cada archivo justo antes de editarlo y cambiar solo lo de HIST-010.
- **Render local:** música y efectos fuera de git; el render solo funciona en esta máquina.
- **Video final:** este plan no lo cubre. Faltan las 11 piezas B, hojas y fondos ×2 y la portada. HIST-004 y HIST-008 se publicaron con su animatic aprobado; si HIST-010 hará lo mismo, lo decide la persona.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte, cambiar la voz, tocar las bases compartidas o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-11-28, la persona: «Apruebo los tres planes, ejecútalos»). Ejecutado el mismo día (ver «Registro de ejecución»). El episodio **no** está aprobado: el animatic espera la revisión de la persona.

## Registro de ejecución (2026-11-28, `ismv-ejecute HIST-010`)

**Resultado:** animatic `review-01` renderizado: `public/videos/ismael-010-jose-review-01.mp4` (1080 × 1920, 30 fps, H.264 + AAC, **1416 cuadros, 47,2 s, 42,5 MB**). Hoja de contacto de 16 cuadros en `art-inbox/hist-010/_review/review-01-contacto.png` (fuera de git).

**Tareas:**

1. `AUDIO`: los 11 clips, M15, M18, los efectos usados y el sting existen. Las 11 transcripciones dicen la frase de su línea (errores solo en «recibirá María» y «dice.»; el texto de pantalla sale del guion). No se regeneró nada.
2. `HISTORY`: `src/video/episodes/jose/story.ts` (11 clips, 1386 + 30 = 1416 cuadros, 12 beats con narración y referencia, subtítulos, citas Mt 1:19 y Mt 1:20 y textos en pantalla, del guion v1).
3. `CODE`: `shots.ts` con los 11 planos (F1 en tres capas; FM y F2 placas). MANO-S1/S3 con el ancla de apoyo, `baja` corregida, `sostiene` deslizado y `sale`/mano recortados con `clip`. Sets copiados de los `*.set.json`.
   - **Cambio en `src/video/stage/layered.tsx` (el único en `stage/`):** campo opcional `clip?: { top?: number; bottom?: number }` en `FigureArt` (px de celda), que `FigureView` aplica como `clipPath: inset(top·k px 0 (alto − bottom)·k px 0)` en la `Img`. Sin `clip`, `clipPath` queda `undefined` y no se escribe: las demás composiciones no cambian (comprobado con dos cuadros de `Zaqueo`, 420 y 1300, frente a `ismael-008-zaqueo-review-01.mp4`: iguales salvo la compresión, PSNR 36–38 dB).
4. `CODE`: `sound.ts` con 12 pistas (M15, M18 ×2, S08, S09 ×2, S12 ×2, S23 ×3, S29).
5. `CODE`: `Composition.tsx` (composición `Jose`, barrido de luz como `Sequence` propia, etiqueta «ANIMATIC DE REVISIÓN», `IsmaelSting` sobre M2); `Root.tsx` con `Jose` y `JosePublicacion` en `Folder "Instagram"` (después de HIST-009); `package.json` con `render:jose` y `render:jose-publicacion` (este no se ejecutó). `tsc --noEmit` y `eslint` limpios.
6. `DOCS`: tres filas de HIST-010 en `docs/ASSET-CATALOG.md` (piezas, narración, música y efectos), en `animatic`, con las bases compartidas anotadas.
7. `RENDER`: `npm run render:jose`, dos pasadas (la segunda es la entregada).
8. `REVIEW`: se extrajeron y miraron los 53 cuadros de la lista y los pares 183/184, 1237/1247, 1282/1283 y 1415/0, más detalles a tamaño completo de MANO (42–80 y 1282–1332).

**Arreglos hechos tras mirar los cuadros y medir la mezcla (segunda pasada):**

- **Disolvencia P6c → M2:** el niño de JMN caía ~120 px a la izquierda del niño de la mesa; JMN se movió a x = 600 y ahora coinciden (±40 px).
- **Mano recortada (MANO-S1 y S3, en `sale`):** el recorte en y = 225/234 deja planas las puntas de los dedos mientras sube; la mano se funde antes (de `sale` + 2 a `sale` + 8).
- **José dormido (P5–P6a):** algo más grande (k 0,95) y más al centro (x = 330).
- **Música inaudible:** con los niveles del plan, M15 quedaba a −54/−60 dBFS en las pausas y M18 a −55: el tramo de M15 usado antes de «Jesús» mide −34/−38 dBFS (no −27 de media) y M18 mide −30 (no −16,7). Niveles nuevos: M18 0,22; M15 0,5 → 0,3 («suyo») → 0,08 (P4a) → 0,3 (P4b) → 0,12 (P5) → 0,4 (992) → 0,28 (abre en «Jesús», donde el archivo sube) → 0,2 → 0. Medido en la mezcla: voz ≈ −25 dBFS, música de fondo ≈ −44/−45, fundido de la lámpara y barrido de luz ≈ −50/−52 (buscado), M15 al abrir ≈ −33, pico −3,7. Medido, no escuchado.

**Desvíos respecto del plan:**

- **Caja, match cut y barrido de M2 (geometría):** con la caja desde x = 1130 la cabeza de la figura de José quedaba en x ≈ 990 de pantalla y el José del taller tendría que estar en el borde derecho. Para que el match cut caiga en el centro-derecha y la caja salga de cuadro: la caja va **reflejada** (José queda a su izquierda), a k 0,35, con el borde izquierdo en x = 860; el push-in de M1 termina en **`z` 1,40** con centro (926, 1583) (el plan lo permitía); **M2** abre a `z` 1,15 (centro 626, 1113), barre a **`z` 1,70** (centro 424, 1450; borde derecho del cuadro en 847 < 860) y hace el pull-out 1,70 → 1,60. La caja deja de dibujarse en 1283. Las figuras de la mesa, más juntas: pastor 260, niño 430, María 590, José 740 (y = 1740), a k 0,42 (MANO-S1 ×1,40, MANO-S3 ×1,55).
- **Match cut medido:** cabeza de la figura en la caja en (≈ 640, 780) en 183; cabeza de José en el taller en (≈ 660, 740) en 184. José en P2 queda en el **centro-derecha** (no «izquierda-centro»), delante del pilar de la puerta; su tamaño lo fija el banco: el cepillo del sprite cae sobre la tabla del banco y el banco tapa la cintura.
- **P2 y P3a:** P2 abre en x = 656 (con x < 655 el banco, p 1,3, dejaría ver su borde izquierdo a `z` 1,00). P3a va de x 760 a 1000 (+240) y **muestra también a José** trabajando a la izquierda, porque el paneo pasa por donde está; María en la puerta a k 0,6 (no ~1100 px de alto: así el banco la tapa a la cintura y cabe bajo el dintel).
- **Reflejos al dibujar (sin tocar el arte):** `maria/base.png` mira a la derecha en el arte; se refleja en P3a y P6b para que mire a la izquierda. JMN se refleja en P6c para que José quede a la izquierda y María a la derecha, como en P6b.
- **Bandas de texto:** P4b (subtítulo y cita Mt 1:19) y P6c van **arriba**: la cara de José en P4b queda en el centro y la cita larga, abajo, la taparía; en P6c las caras de JMN llegan a y ≈ 1000–1100. En M1, el segundo subtítulo (122–179) pasa arriba porque la caja sube al centro con el push-in. Las citas van en 56 px (Zaqueo usaba 60) para que Mt 1:19 quepa en cuatro líneas.
- **P4b:** José en el mundo a k 1,65 de pantalla (ancla bajo el borde); lámpara a k 0,3 en (1000, 1430) de F2.
- **P4a:** PUEBLO en coordenadas de pantalla (x 540 → 470), no en el mundo: con el paneo de +200 las caras de la izquierda salían de cuadro.
- **«Tic» de S12:** el golpe cae en `suelta` (58 y 1302): la pista empieza en 56 y 1300 (el plan decía 60 y 1302).
- **S20 (papel de seda) omitido:** el plan lo condicionaba a que sonara a papel y no hay forma de comprobarlo sin escucharlo.
- **M2:** el pull-out termina en `z` 1,60 y deja ver una franja de ~40 px donde estaba la caja (vacía), en el borde derecho.

**Comprobado en los cuadros:** sin bordes de fondo ni del banco (incluido el paneo de P3a); MANO-S1 y S3: la figura no cambia de altura entre `baja`, `suelta` y `sale`, apoya en la mesa y no se ve el fantasma de la mano; no se ven dos esteras en P5–P6a; el ángel es solo luz (sin figura, alas ni halo); la caja no vuelve a verse después de 1282; el sting entra sobre M2, sin negro; textos fuera de las franjas de seguridad y ningún subtítulo ni cita tapa una cara; citas con «», cursiva y referencia; frase remate escrita 1260–1385 antes del sting; la etiqueta de animatic solo en `Jose`. Los cortes de sprite caen en los cuadros de la hoja (352, 404, 606, 672, 970, 992, 1016, 1302).

**No verificado / problemas conocidos:**

- **Nadie ha escuchado el render.** Los niveles salen de medir el RMS, no del oído; los efectos nunca se habían escuchado.
- **José dormido (P5–P6a) queda abajo del cuadro** (cara en y ≈ 1750–1850, a la izquierda): es la consecuencia de la opción A (encuadre cerrado sin la estera pintada), que lo pone sobre el borde inferior; en Instagram el texto del pie puede taparlo. Si molesta, opción B del plan (`z` ≈ 1,40, José sobre la estera pintada, con sombra).
- **Manga cortada:** las hojas MANO terminan en el borde de la celda; el puño del suéter se ve cortado en recto mientras la mano está en cuadro (más visible en M2, a `z` 1,7). Solo se arregla con arte (celda más alta) o con MANO-S2.
- **Mano que sube:** sus primeros cuadros se ven con las puntas de los dedos planas (el recorte); se funde en 6 cuadros.
- **Escala del match cut:** la figura de la caja es mucho más pequeña que José; el corte se lee por posición.
- **P6b de día** con estrellas en la ventana (F2 está pintada de noche; la gradación cálida no las quita).
- **P4b:** la lámpara se ve pequeña junto a José. La presencia luminosa de P5 es una esfera de luz fuerte que puede leerse como «sol».
- **Bucle:** 1415 → 0 es un corte (de las cuatro figuras a `z` 1,6 al plano abierto con José en la caja), como pide el guion.
- Fondos y hojas blandos (límite aceptado), sobre todo FM a `z` 1,7 y F2 a 1,8. El render solo funciona en esta máquina (música y efectos fuera de git).

**Siguiente paso:** que la persona vea el MP4 con sonido, a tamaño de móvil → `ismv-revision HIST-010`. No se renderizó `JosePublicacion`.

## Aprobación (2026-11-28)

La persona aprobó el animatic `review-01` («José · animatic review-01 … aprobado pásalo a publicación»). Se publica con el arte del animatic. Versión de publicación: `npm run render:jose-publicacion` → `public/videos/ismael-010-jose-publicacion.mp4` (sin etiqueta de revisión). Publicación: viernes 25 de diciembre, 5:00 p. m.
