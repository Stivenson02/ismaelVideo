# HIST-015 · Preproducción

> **Opciones por defecto de §4 y piezas para el animatic aprobadas por la persona el 2026-12-01 («Apruebo, ejecútalo»).**

**Historia:** [`15-pastores.md`](15-pastores.md) · **Checklist:** [`15-pastores-recursos.md`](15-pastores-recursos.md) · **Prompts:** [`15-pastores-prompts.md`](15-pastores-prompts.md) · **Voz:** [`15-pastores-voz.md`](15-pastores-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-12-01):** los 24 artes del lote (16 A, 7 B, 1 C) están procesados desde el 2026-11-27 y los 12 audios de Fish (Joss, 2026-12-01) ya tienen su `.words.json`. Revisé las hojas de QA y armé la hoja de animación (§7): el Reel dura **44,9 s (1348 cuadros)**, con la frase remate y el sting. Se usan también las piezas B ya procesadas (PASTL-S1, JMP-S1 y HUESTES), porque sirven. Las piezas siguen en **`review`** hasta que la persona apruebe las opciones por defecto de §4; con esa aprobación pasan a `animatic`. No hay nada en `final`. Gate `ready-for-plan` para el animatic (condicionado a §4) y plan en borrador: [`../plans/HIST-015-plan.md`](../plans/HIST-015-plan.md).

> El registro de 2026-11-27 (§1–§2 y los avisos de §3) se conserva tal cual. La «hoja de animación provisional» de esa fecha queda sustituida por la de §7, anclada a la voz medida.

## 1. Inventario

La lista de [`15-pastores-prompts.md`](15-pastores-prompts.md) está completa: 24 IDs (16 A, 7 B y 1 C). Se conservaron las primeras versiones y se eligieron siete variantes `-v2` por el recorte del pastor mayor en la primera base. Registro y aprobación: [`art-inbox/hist-015/_artes-log.md`](../../art-inbox/hist-015/_artes-log.md). Hoja de contacto: [`art-inbox/hist-015/_review/artes-contacto.png`](../../art-inbox/hist-015/_review/artes-contacto.png).

**Reutilizados:** diseños de José, María y el niño, y los vecinos de HIST-010; el interior base `FNAC` de HIST-009; la calle `F1/l0.png` de HIST-010, copiada a `art-inbox/hist-015/CALLE/full.png`; y la figura del pastor de mesa ya procesada en `public/assets/props/hist-010/figuras/figuras-pastor.png`.

**Fuera del procesamiento:** la hoja de contacto no es un recurso de escena. Las versiones iniciales de las siete piezas regeneradas se conservan en la bandeja, pero se procesa la variante vigente consignada en el log.

## 2. Registro de procesamiento

Se usó `tools/ismv_prep.py`. Las hojas de QA quedan en `art-inbox/hist-015/<ID>/_qa/`; los videos breves, en `art-inbox/hist-015/_review/`.

| Recurso | Procesamiento | Salida | Resultado |
|---|---|---|---|
| PAST | `key PAST/base-v2.png` | `characters/hist-015/pastores/pastores-base-v2.png` | PNG con alfa, 1254 × 1254. |
| PASTA | `key PASTA/base-v2.png` | `characters/hist-015/pastores/pastores-arrodillados-base-v2.png` | PNG con alfa, 1254 × 1254. |
| PASTL | `key PASTL/base-v2.png` | `characters/hist-015/pastores/camino/pastores-camino-base-v2.png` | PNG con alfa, 1254 × 1254. |
| VIG | `key VIG/base.png` | `characters/hist-015/vigilante/vigilante-base.png` | PNG con alfa, 1024 × 1536. |
| JMP | `key JMP/base.png` | `characters/hist-015/jose-maria-pesebre/jose-maria-pesebre-base.png` | PNG con alfa, 1254 × 1254. |
| VIG-S1 / VIG-S2 | `sprites --grid 2x2 --scale 2` | `characters/hist-015/vigilante/s1/`, `s2/` | Cuadros de 1024 × 1536. `afuera` cambia 36,8 %; ver §3. |
| PAST-S1 / S2 / S3 | `sprites --grid 2x2 --scale 2` | `characters/hist-015/pastores/s1/`, `s2/`, `s3/` | Cuadros de 1254 × 1254. Cambios grandes en poses de brazos, miradas y cobertura ante la luz; ver §3. |
| PASTL-S1 | `sprites --grid 2x2 --scale 2 --no-align` | `characters/hist-015/pastores/camino/s1/` | Cuadros de 1254 × 1254. Ciclo de pasos sin registro; cambios de 50–53 % esperables por el movimiento amplio. |
| PUEBLO-M | `sprites --grid 2x2 --scale 2` | `characters/hist-015/pueblo-maravillado/` | Cuadros de 1254 × 1254. `se-miran` cambia 35,3 %; ver §3. |
| JMP-S1 | `sprites --grid 2x2 --scale 2` | `characters/hist-015/jose-maria-pesebre/s1/` | Cuadros de 1254 × 1254; cambios de 1,5–10,2 %. |
| FV | `layers --size 1440x2560 --depths 0.4,1,1.2` | `backgrounds/hist-015-porteria/` | Full-reference y tres capas. `l0` y `l1` no registraron con `full`; se dejaron sin mover. Prueba de parallax en `_qa/hist-015-porteria-parallax.mp4`. |
| FC | `layers --size 1680x2520 --depths 0.3,1` | `backgrounds/hist-015-campo-pastores/` | Full-reference y dos capas. `l0` no registró con `full`; se dejó sin mover. Diferencia de la composición apilada: 0,023. Prueba de parallax en `_qa/hist-015-campo-pastores-parallax.mp4`. |
| BELEN-N | `layers --size 1224x2176` | `backgrounds/hist-015-belen-pesebre/` | Escena opaca de capa única con niño visible; diferencia de comparación sin capas: 0,240. |
| CALLE | `layers --size 1620x2160` | `backgrounds/hist-015-calle-amanecer/` | Placa opaca reutilizada de HIST-010; no tiene capas separables. |
| ANG / HUESTES | Copia íntegra, sin recorte | `characters/angel/angel-luz-hist-015.png`, `characters/angel/huestes-luz-hist-015.png` | PNG sobre negro para mezcla `screen`. |
| COVER | Copia íntegra, sin componer | `concepts/episodes/pastores/instagram-cover-guide.png` | Guía de composición; la portada final se compone en Remotion. |

Las hojas se ampliaron ×2 en la salida de preproducción. El original de las hojas de 1254 × 1254 tiene celdas de 627 px; las de 1024 × 1536, de 512 × 768 px. El escalado permite probar el animatic, pero no recupera detalle y se puede ver blando en pantalla completa.

## 3. QA: qué revisar antes de aprobar

### Avisos del procesamiento (2026-11-27)

**QA de personajes:**

- VIG-S1: `afuera` cambia 36,8 % respecto al cuadro anterior. Propuesta: probarlo como corte de pose; si se busca continuidad suave, regenerar esa hoja con el vigilante en la misma escala y posición.
- PAST-S1: `alzan` cambia 47,4 % y `temor` 74,8 %; el registro de `temor` falló. PAST-S2: `asombro` cambia 40,9 %. PAST-S3: `alzan` y `alaban` cambian 76 % y el registro de `alzan` falló. Propuesta: usar estos estados como cortes/poses sostenidas; si se quiere un gesto continuo, regenerar las hojas con cambios más pequeños entre celdas.
- PUEBLO-M: `se-miran` cambia 35,3 %. Propuesta: probar como corte o regenerar la hoja con menos cambio de cuerpo.
- PASTL-S1: las diferencias de 50–53 % corresponden al ciclo de caminar y se procesó sin alinear para conservar el apoyo de los pies. Revisar el loop en el plano.
- JMP-S1 y VIG-S2 no dieron avisos de cambio mayores a 30 %.

**QA de fondos:**

- FV: las capas `l0` y `l1` se conservaron en su posición porque no registraron contra la escena completa. La composición apilada se parece a la referencia; revisar el parallax antes del plan.
- FC: `l0` se conservó sin mover; la diferencia apilada es baja (0,023). Revisar la prueba de paneo.
- BELEN-N funciona como placa opaca; el niño se distingue dentro del pesebre.
- CALLE funciona como placa opaca reutilizada. La diferencia de 0,338 de la prueba vacía es esperada al no tener capas.

**Hojas QA:** `VIG/_qa/s1-qa.png`, `VIG/_qa/s2-qa.png`, `PAST/_qa/s1-qa.png`, `PAST/_qa/s2-qa.png`, `PAST/_qa/s3-qa.png`, `PASTL/_qa/s1-qa.png`, `PUEBLO/_qa/pueblo-maravillado-qa.png`, `JMP/_qa/s1-qa.png`, y `FV/`, `FC/`, `BELEN/`, `CALLE/_qa/`.

**Videos de gesto** (3,2 s cada uno): [`vigilante-s1.mp4`](../../art-inbox/hist-015/_review/vigilante-s1.mp4), [`vigilante-s2.mp4`](../../art-inbox/hist-015/_review/vigilante-s2.mp4), [`pastores-s1.mp4`](../../art-inbox/hist-015/_review/pastores-s1.mp4), [`pastores-s2.mp4`](../../art-inbox/hist-015/_review/pastores-s2.mp4), [`pastores-s3.mp4`](../../art-inbox/hist-015/_review/pastores-s3.mp4), [`pastores-caminata.mp4`](../../art-inbox/hist-015/_review/pastores-caminata.mp4), [`pueblo.mp4`](../../art-inbox/hist-015/_review/pueblo.mp4) y [`jose-maria.mp4`](../../art-inbox/hist-015/_review/jose-maria.mp4).


### Revisión de las hojas y los fondos (2026-12-01)

Miré las hojas de QA, la hoja de contacto y medí sobre los PNG de `public/assets/` (alfa, cajas y anclas de cada `*.set.json`; posiciones en los fondos).

**Avisos generales:**

- **Resolución de las hojas (todas):** las celdas originales miden 627 × 627 (grupos) o 512 × 768 (vigilante) y salieron ampliadas ×2. Los grupos de pastores van a ≈ 1,0–1,3 px de pantalla por px del PNG (≈ 2–2,6 px por px original): se verán blandos. **Sirve para el animatic.** Para el video final: regenerar o ampliar las hojas con un escalador real y volver a correr el mismo comando.
- **Las hojas de pastores (PAST-S1/S2/S3) y de vecinos (PUEBLO-M) son bustos cortados en recto** (rodillas en los pastores, pecho en los vecinos). El corte tiene que quedar siempre fuera del cuadro. Como ninguna capa de FC va delante de las figuras, el grupo se ancla **debajo del borde inferior del lienzo** (ancla y ≈ 2530 de un lienzo de 2520) y a k ≈ 1,35 de lienzo, para que las caras caigan en el tercio central (y ≈ 930–1200 de pantalla a `z` 1,00). Consecuencia: **el grupo llena el ancho del cuadro y tapa la fogata, el redil y las ovejas**; arriba se ven el cielo, las colinas y Belén. El fuego se sugiere con chispas (`embers`) y una luz cálida que titila desde abajo a la izquierda.
- **El vigilante (VIG-S1/S2) también es medio cuerpo cortado en recto** (manos y chaqueta en la fila 1462 de S1, 1407 de S2). Va sentado en la silla de `l1` y **detrás del escritorio `l2`**, con el ancla en el canto del escritorio (lienzo y ≈ 1850; la fila 1846 de `l2` ya es opaca en todo el ancho): el corte queda escondido y las manos parecen apoyadas en el canto.
- **FV, el pastorcito sobre el escritorio:** con las profundidades del procesamiento (`l2` a 1,2, delante de las figuras) el pastorcito quedaría detrás del escritorio. Por eso propongo **`l0` 0,4 · `l1` 0,95 · `l2` 1,0** y el vigilante con `between` (se dibuja entre `l1` y `l2`); el pastorcito, como figura normal, queda encima del escritorio. Con `l1` a 0,95 y `l2` a 1,0 la lámpara de pie de `l1` y la de mesa de `l2`, que se solapan, se mueven casi igual (mientras están en cuadro se separan 5 px o menos). No hace falta API nueva.
- **FV, `l0` y `l1` sin registro:** `l0` (exterior) es una pintura nueva y solo se ve por la ventana (hueco de `l1` en x 165–1439, y 383–1309); `l1` (caseta y silla) no registró, pero la pila coincide con la referencia (0,024). Se aceptan sin mover, como en HIST-014.
- **FV, los fuegos artificiales están pintados en `l0`** (x ≈ 740–1135, y ≈ 470–830 del lienzo). En M2, ya de madrugada, siguen ahí: se leen como los últimos de la noche; la madrugada se sugiere con luz rosada en la ventana.
- **FC, `l0` sin registro:** `l0` (cielo, colinas y Belén) es una pintura nueva; `l1` registró (cc 0,995) y la pila coincide (0,023). Se aceptan las dos capas (`l0` 0,3 · `l1` 1,0) en todos los planos del campo.
- **BELEN-N:** placa opaca de 1224 × 2176. El pesebre está **contra el borde derecho** (x ≈ 830–1224, y ≈ 985–1206; el niño en ≈ (1000, 1090)); la lámpara del nicho en ≈ (190, 690). El push-in no puede centrar el pesebre: a `z` 1,30 el niño queda en x ≈ 820 de pantalla (dentro de la zona segura derecha).
- **CALLE:** la de HIST-010 (atardecer; la misma calle de HIST-014 P3a). Como amanecer va desenfocada detrás de los vecinos y con un tinte más rosado y frío.

**Cobertura de cámara medida** (`zoom = z · cobertura`; centro de cámara en px del lienzo):

| Fondo | Lienzo | Cobertura | Centro permitido | Ejemplos |
|---|---|---|---|---|
| FV | 1440 × 2560 | 0,750 | x ∈ [720/z, 1440 − 720/z], y ∈ [1280/z, 2560 − 1280/z] | `z` 1,00: (720, 1280) fijo · 1,25: x 576–864, y 1024–1536 · 1,30: x 554–886, y 985–1575 · 1,45: x 497–943, y 883–1677 |
| FC | 1680 × 2520 | 0,762 | x ∈ [708,75/z, 1680 − 708,75/z], y ∈ [1260/z, 2520 − 1260/z] | 1,00: x 709–971, y = 1260 · 1,10: x 644–1036, y 1145–1375 · 1,20: x 591–1089, y 1050–1470 · 1,25: x 567–1113, y 1008–1512 |
| BELEN-N | 1224 × 2176 | 0,882 | x ∈ [612/z, 1224 − 612/z], y ∈ [1088/z, 2176 − 1088/z] | 1,00: (612, 1088) fijo · 1,08: x 567–657, y 1007–1169 · 1,30: x 471–753, y 837–1339 |
| CALLE | 1620 × 2160 | 0,889 | x ∈ [607,5/z, 1620 − 607,5/z], y ∈ [1080/z, 2160 − 1080/z] | 1,00: x 608–1013, y = 1080 · 1,05: x 579–1041, y 1029–1131 |

Ninguna capa va delante de las figuras (no hay `p > 1`), así que no hay bordes de capas delanteras que vigilar. Todas las claves de cámara de §7 están dentro de estos rangos.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **VIG-S1** reloj → afuera → cansado → parpadeo | `afuera` cambia 36,8 % y se desplaza (dx 13 px, cc 0,86): la cabeza gira hacia la ventana y la chaqueta se redibuja. `cansado` (23 %) y su parpadeo (10 %) son limpios | **Aceptar `afuera` como corte** en «Todos» (mira los fuegos), con un acento de cámara de 6 cuadros que lo absorbe. Alternativa: regenerar la hoja |
| **VIG-S2** mira el pastorcito → sonríe → ventana → parpadeo | Limpia (2–17 %). Ancla (514, 1407), más alta que la de S1 | Aprobar. M1 y M2 son planos distintos: no hace falta que S1 y S2 calcen |
| **PAST-S1** velan → parpadeo → alzan → temor | `alzan` 47 % (miradas arriba, brazos sueltos); `temor` 75 % y **registro fallido** (se cubren de la luz: el principal extiende la mano, el mayor se tapa la cara) | `velan` y `velan-blink` en P2–P3; **`alzan` como corte en «pronto»** y **`temor` como corte en «luz»**, escondido por el destello del corte por luz (pico del tinte cálido en 396–402). Alternativa: solo `velan` → `alzan` (se pierde el «gran temor») |
| **PAST-S2** escuchan → asombro → alegría → parpadeo | `asombro` 41 % (bocas y manos); `alegria` 26 % y su parpadeo 9 % | **`asombro` como corte en «Salvador»**; `alegria` en «¡Gloria» y `alegria-blink`. Alternativa: `escuchan` sostenido hasta P7 |
| **PAST-S3** alegres → alzan → alaban → parpadeo | `alzan` 76 % con **registro fallido** (brazos y cayados arriba: es el gesto pedido); `alaban` 76 % frente a `alzan` pero 35 % frente a `alegres` | **`alegres` → `alzan` en «glorificando»**, sostenido hasta el final del plano; sin `alaban` (dos saltos de 76 % en 2,3 s se verían como tirones). Alternativa: `alegres` → `alaban` → `alaban-blink` (35 %, sin brazos arriba) |
| **PASTL-S1** pasos (4 cuadros) | 50–53 % entre cuadros, esperable: es un ciclo; procesado sin alinear. Cuerpo entero, de perfil, caminan a la derecha (hacia Belén). La zancada de la hoja es larga (≈ 480 px de celda entre pies) | **Ciclo con `loopCuts` a 12 fps (`hold` 2)**, encuadre **de rodillas arriba** (los pies fuera del cuadro), para que el avance en el mundo no tenga que casar con los apoyos. Alternativa: base PASTL deslizándose con `bob` (A) |
| **PUEBLO-M** escuchan → maravillan → se miran → parpadeo | `maravillan` 19 %; `se-miran` 35 % (giran cabezas y hombros). Bustos cortados en recto: la fila de abajo tiene las caras a ≈ 400–650 px sobre el corte | **Solo `escuchan` → `maravillan`** (el plano dura 1,7 s); sin `se-miran`. A k 1,35 de pantalla los ojos de la fila de abajo quedan en y ≈ 1220 y los vecinos de los extremos salen cortados por los lados. Alternativa: con `se-miran` como corte |
| **JMP-S1** miran → María levanta → guarda → parpadeo | Limpia (1,5–10 %). José y María arrodillados, miran abajo a la derecha | Aprobar. `maria-guarda` (la mano al pecho) muestra sin narrarlo «María guardaba todas estas cosas» (2:19) |
| **PASTA** arrodillados de espaldas | Miran a la derecha (hacia el pesebre); cuerpo entero, sin corte | Aprobar, sin reflejar; primer término abajo a la izquierda en P9 |
| **Pastorcito** (`props/hist-010/figuras/figuras-pastor.png`, HIST-010) | Ya procesado (439 × 740, ancla (219, 724) como en José). Repite los colores del pastor principal | Sobre el escritorio, a k 0,5 de lienzo (≈ 350 px: grande por estar en primer término, sin pasar de ~40 % del vigilante) |
| **ANG** | Silueta de luz cálida con los brazos abiertos, sin alas ni aro; la cabeza es un núcleo brillante del mismo cuerpo de luz | **Usarla** en `screen` con el `underlay`, en el cielo a la izquierda (centro ≈ (560, 560) del lienzo de FC, k ≈ 0,35): pequeña y lejana, sobre las colinas. Si en el render el núcleo de la cabeza se lee como halo, se baja su escala o se le da `blur` |
| **HUESTES** (B, ya procesada) | Bandas de destellos sobre negro (941 × 1672), sin figuras | **Usarla** en `screen` con el `underlay` (k ≈ 1,5, centro ≈ (840, 700) de FC) y destellos `sparkle` encima, en vez de solo partículas |
| **FV** portería | Ventana amplia con edificios, guirnaldas y fuegos; silla al centro (x ≈ 810); escritorio con lámpara, termo y taza a la izquierda (x 0–416) | Aprobar con capas (`l0` 0,4 · `l1` 0,95 · `l2` 1,0) |
| **FC** campo | Fogata abajo a la izquierda (≈ (374, 1922)); redil y ovejas a la derecha (x ≈ 870–1680, y ≈ 1480–2040); Belén en la colina (x 895–1529, y 1006–1097); horizonte de `l1` en y ≈ 1190–1320 | Aprobar con capas (`l0` 0,3 · `l1` 1,0) en todos los planos del campo |
| **BELEN-N** | Placa con el niño en el pesebre (derecha), lámpara encendida (izquierda) | Aprobar como placa |
| **CALLE** | Atardecer de HIST-010 | Aprobar como placa desenfocada y teñida de amanecer |

## 4. Decisiones para la persona

**Pendiente de aprobación de la persona.** Las piezas siguen en `review`. Mis opciones por defecto (las de la hoja de §7); cada una se cambia sin rehacer arte:

1. **FV en capas con profundidades nuevas:** `l0` 0,4 · `l1` 0,95 · `l2` 1,0; el vigilante con `between` (detrás del escritorio, que tapa su corte) y el pastorcito encima del escritorio. Se aceptan `l0` y `l1` sin registro (pila 0,024). Alternativa: las profundidades del procesamiento (0,4 · 1 · 1,2), pero el pastorcito no podría ir sobre el escritorio.
2. **VIG-S1:** el salto de `afuera` (37 %) es un corte en «Todos», con acento de cámara. Alternativa: regenerar la hoja.
3. **Match cut M1 → P2 por punto, no por escala:** al final de M1 la cabeza del pastorcito queda en ≈ (725, 958) de pantalla y P2 abre con la cabeza del pastor principal en el mismo punto, pero unas 3 veces más grande (el grupo no puede ser más pequeño sin mostrar su corte; ver §3). Se lee como un corte hacia adelante, del muñeco al hombre. Alternativa (la del recursos si no calza): disolvencia corta de 8 cuadros.
4. **Pastores en el campo:** el grupo siempre anclado bajo el borde del lienzo (k ≈ 1,35), así que tapa fogata, redil y ovejas; el fuego se sugiere con `embers` y luz que titila. **P2 no muestra «pastores pequeños»:** abre en plano medio del grupo, con el cielo y Belén arriba, y se abre a `z` 1,00. Además P2 usa PAST-S1 `velan` (no la base PAST), para que P2 y P3 sean el mismo dibujo; la base queda de reserva.
5. **PAST-S1 en P4:** `alzan` en «pronto» y `temor` (75 %, registro fallido) en «luz», escondido por el destello del corte por luz. Alternativa: sin `temor`.
6. **PAST-S2:** `asombro` (41 %) como corte en «Salvador»; `alegria` en «¡Gloria».
7. **PAST-S3 en P11:** `alegres` → `alzan` en «glorificando», sostenido; sin `alaban`. Alternativa: `alegres` → `alaban` → `alaban-blink`.
8. **PASTL-S1 en P8:** ciclo de pasos a 12 fps, de rodillas arriba (pies fuera del cuadro), con paneo. Alternativa: la base con `bob`.
9. **PUEBLO-M en P10:** solo `escuchan` → `maravillan`; los vecinos de los extremos salen cortados y la fila de abajo queda en el límite del tercio central (ojos en y ≈ 1220). Alternativa: con `se-miran`.
10. **P5 partido en dos:** P5a (plano amplio con el ángel arriba, «Pero el ángel dijo:») y **P5b** (los pastores bañados en luz, toda la cita Lc 2:10-11), para que la cita no caiga sobre la figura del ángel y no haya 7 s seguidos en un plano. Alternativa: un solo plano con push-in y la cita sobre la luz.
11. **ANG pequeño y lejano** (sin alas ni aro; la cabeza es parte del cuerpo de luz) y **HUESTES (B) con destellos encima** en P7; las luces se apagan antes de la caminata (2:15). Alternativa: solo partículas en P7.
12. **L09 «¡Gloria a Dios en las alturas…!» (1,52 s de voz):** se le da aire: la cita queda **2,4 s** en pantalla (832–905) y las huestes brillan 30 cuadros más antes de apagarse. Si al oírla suena apurada, se regenera solo L09.
13. **Duración: 44,9 s (1348 cuadros)** con sting, sin recortes de texto (no hace falta el recorte de L10 del guion).
14. **Sonido** (solo lo registrado en `docs/youtube/MUSICA.md`): M18 lejano en la portería (M1) y creciendo con las huestes (P7, instrumental, sin coro); M15 en el resto (no se usa M06, que es IA); S26 pirotecnia y S24 reloj en M1; S32 viento de noche en el campo; S18 como «brillo» de la luz; S07 pasos; S08 murmullo; S34 pájaros del alba en P10–P11 y M2. **Ausentes, se omiten:** ovejas, fogata y grillos (ningún efecto registrado los sustituye bien).

## 5. Cambios en la herramienta

Ninguno.

## 6. Voz medida

Los 12 audios (Fish, voz **Joss**, 2026-12-01) se midieron con `python tools/ismv_prep.py voz public/assets/audio/narration/15-pastores-L*.mp3`. **12 de 12** presentes y cada transcripción dice su frase. Lo que la transcripción automática cambia («brindan y» sin el «…», «dijo.» por «dijo:», «temáis,» por «temáis…», «señal,» sin los signos de pregunta, «alturas!» sin el «…», «mañana.» por «mañana:», «Cristo» por «CRISTO») no está en el audio: el texto de pantalla sale del guion aprobado. La transcripción mete las pausas de los «…» dentro de la palabra siguiente («y» de L01 y L04, «un» de L06): esas palabras empiezan más tarde de lo que dice el `.words.json` y se ajustan de oído.

| Audio | Duración | Habla | Pausas internas | Plano |
|---|---|---|---|---|
| L01 gancho | 4,23 s | 0–4,06 s | 0,44 s tras «Nochebuena.»; ~0,5 s en el «…» tras «brindan» | M1 |
| L02 puente | 2,72 s | 0–2,38 s | — | P2 |
| L03 pastores | 3,03 s | 0–2,80 s | — | P3 |
| L04 ángel | 3,27 s | 0–3,06 s | 0,43 s tras «pronto,»; ~0,4 s en el «…» tras «ángel» | P4 |
| L05 pero | 1,12 s | 0–0,84 s | — | P5a |
| L06 cita Lc 2:10-11 | 5,46 s | 0–5,08 s | 0,53 s tras «temáis…»; ~0,6 s tras «hoy…»; 0,63 s tras «Salvador,» | P5b |
| L07 señal | 2,61 s | 0–2,38 s | 0,40 s tras «¿La señal?» | P6 |
| L08 multitud | 2,30 s | 0–2,00 s | — | P7 |
| L09 cita Lc 2:14 | 1,93 s | 0–1,52 s | — (**breve**: se le da aire en el montaje) | P7 |
| L10 fueron | 5,49 s | 0–5,24 s | 0,47 s tras «mañana:»; 0,47 s tras «María,» | P8–P9 |
| L11 volvieron | 3,61 s | 0–3,14 s | ~0,3 s tras «todos,» | P10–P11 |
| L12 remate | 2,72 s | 0–2,54 s | — | M2 |

**38,5 s de archivo** (≈ 35,0 s de habla). Con las pausas entre audios la voz termina en el cuadro 1308 (43,6 s) y el Reel dura **44,9 s (1348 cuadros)**. Pendiente del registro de Fish: modelo, ajustes y plan (ver [`15-pastores-voz.md`](15-pastores-voz.md)); no bloquea el animatic.

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en cuadros pares (12 fps en doses), con respiración entre cambios.
- Cámara: `z` es el zoom relativo a la cobertura del fondo; `x`/`y` el centro de cámara en px del lienzo (todas dentro de los rangos de §3).
- Figuras con `space: 'world'` (en px del lienzo, siguen a la cámara) salvo los vecinos de P10, en pantalla.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. **Subtítulos sin tapar caras:** se indica la banda de cada plano (arriba ≈ y 290, media ≈ y 560, abajo con la línea base en ≈ y 1240).
- **Citas:** Lc 2:10-11 (fragmento con dos elipsis) y Lc 2:14 (fragmento) van entre «», con estilo de cita, su referencia y entrada palabra por palabra (`KineticText`). Mientras se ve la cita no hay subtítulo aparte. «CRISTO» en mayúsculas, como en la RVR1960.
- **Ambiente:** cada plano mueve cámara, figura y ambiente (`EFECTOS-DE-AMBIENTE.md`); la línea «Ambiente» de cada plano dice cuál. `FilmGrain` una vez sobre todo el video.
- Rutas cortas: `vig/` = `characters/hist-015/vigilante/`, `past/` = `characters/hist-015/pastores/`, `jmp/` = `characters/hist-015/jose-maria-pesebre/`, `pueblo/` = `characters/hist-015/pueblo-maravillado/`, `ang/` = `characters/angel/`, `sfx/` = `audio/sfx/terceros/`.
- Anclas de los sets (`*.set.json`): VIG-S1 (512, 1462) · VIG-S2 (514, 1407) · PAST-S1 (626, 1224) · PAST-S2 (625, 1192) · PAST-S3 (636, 1236) · PASTL-S1 (634, 1114) · PUEBLO-M (622, 1248) · JMP-S1 (564, 1232). Bases sueltas: PASTA (590, 1206); pastorcito (219, 724).

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra (sin pasar del final del archivo).

| Audio | Entra | Última palabra | Corta en |
|---|---|---|---|
| L01 | 0 | 122 | 127 |
| L02 | 144 | 215 | 221 |
| L03 | 233 | 317 | 323 |
| L04 | 337 | 429 | 435 |
| L05 | 451 | 476 | 482 |
| L06 | 490 | 642 | 648 |
| L07 | 664 | 735 | 741 |
| L08 | 758 | 818 | 824 |
| L09 | 832 | 878 | 884 |
| L10 | 914 | 1071 | 1077 |
| L11 | 1096 | 1190 | 1196 |
| L12 | 1226 | 1302 | 1308 |

Palabras de referencia (cuadro global): «Nochebuena» 0, «Todos» 32, «brindan» 43, «él» 76, «turno» 92, «portería» 106 · «primera» 149, «Navidad» 157, «turno de noche» 196 · «Belén» 246, «pastores» 266, «velaban» 283, «rebaño» 303 · «pronto» 342, «ángel» 367, «luz» 398, «envolvió» 414 · «Pero el ángel» 451, «dijo» 470 · «No» 490, «temáis» 496, «os» 525, «nacido» 533, «hoy» 544, «Salvador» 572, «CRISTO» 614, «Señor» 635 · «señal» 668, «niño» 699, «pesebre» 724 · «multitud» 768, «cielo» 791, «alababa» 802 · «¡Gloria» 832, «Dios» 849, «alturas» 863 · «mañana» 938, «Fueron» 963, «apresuradamente» 970, «hallaron» 1002, «María» 1015, «José» 1038, «niño» 1064 · «contaron» 1102, «todos» 1118, «volvieron» 1143, «glorificando» 1157, «Dios» 1185 · «noticia» 1238, «no esperó» 1252, «terminara» 1273, «turno» 1291.

Pausas buscadas entre audios: el match cut del pastorcito al campo (127–144), el **destello del corte por luz** (323–337), la presencia del ángel antes de que hable (435–451), el **silencio de la señal** antes del pesebre (648–664), el **aire de las huestes** tras «¡Gloria…!» (884–914, con las luces que se apagan) y la vuelta a la portería antes del remate (1196–1226).

### Planos

**M1 · gancho · 0–137** · L01
- **Fondo:** FV en capas (`l0` 0,4 · `l1` 0,95 · `l2` 1,0).
- **Vigilante (`vig/s1`, `between`):** ancla (810, 1850), k 0,65 de lienzo, sentado en la silla, detrás del escritorio. `reloj` 0 · `afuera` 32 («Todos»: mira los fuegos) · `cansado` 76 («él») · `cansado-blink` 112–114 · `cansado`. Respiración.
- **Pastorcito:** `props/hist-010/figuras/figuras-pastor.png`, ancla (1120, 1960), k 0,5, sobre el escritorio, a la derecha. Quieto.
- **Cámara:** `z` 1,00 (720, 1280) hasta 20; acento 1,00 → 1,02 en 32–38 (absorbe `afuera`); push-in a `z` 1,30 (880, 1540) 20–118; acelera a `z` 1,45 (940, 1670) 118–137 hacia el pastorcito (su cabeza termina en ≈ (725, 958) de pantalla).
- **Ambiente:** `sparkle` sobre los fuegos pintados de la ventana (área de pantalla ≈ x 520–900, y 300–660, 0–90, se apaga cuando la cámara se acerca); `lights` cálidas con `flicker` sobre dos o tres tramos de guirnalda; `handheld` 2.
- **Textos:** título «Navidad en turno de noche» 0–72, arriba. Subtítulo «Nochebuena. Todos brindan…» 0–70 en la banda media (y ≈ 560; sobre la ventana, la cara está en y ≈ 780–1010); «y él sigue de turno en la portería.» 72–130 **arriba** (con el push-in la cara sube a y ≈ 475–775).
- **Sonido:** S26 pirotecnia lejana 0–137; M18 lejano «tras el vidrio» 0–137; S24 tictac de reloj bajo 0–40; S37 noche de ciudad muy bajo.
- **Salida:** **match cut** en 138: la cabeza del pastorcito → la cabeza del pastor principal, en el mismo punto (opción 3).

**P2 · puente · 138–228** · L02
- **Fondo:** FC en capas (`l0` 0,3 · `l1` 1,0).
- **Pastores (`past/s1`):** ancla (840, 2530), k 1,35. `velan` 138 · `velan-blink` 190–192 · `velan`. Respiración.
- **Cámara:** pull-out `z` 1,10 (645, 1332) → 1,00 (760, 1260) 138–228: el pastor principal arranca con la cabeza en ≈ (725, 958) y el plano se abre al cielo y a Belén.
- **Ambiente:** `embers` `behind` desde abajo a la izquierda (fogata tapada por el grupo); `lights` cálida con `flicker('fogata')` en ≈ (120, 1700) de pantalla; `sparkle` pequeño y lento en el cielo (estrellas, `behind`).
- **Textos:** «Lucas 2» 150–222, arriba. Subtítulo en la banda media (las cabezas empiezan en y ≈ 750–820).
- **Sonido:** M18 se corta en el match cut (130–140); S32 viento de noche bajo desde 138; M15 entra muy baja en 142.
- **Salida:** corte en 229.

**P3 · velaban su rebaño · 229–330** · L03
- **Fondo y personajes:** FC en capas; `past/s1`, misma ancla y k. `velan` · `velan-blink` 300–302 · `velan`.
- **Cámara:** push-in `z` 1,25 → 1,30, centro (760, 1480) → (760, 1500).
- **Ambiente:** los mismos `embers` y la luz de la fogata; estrellas; `handheld` 2.
- **Textos:** subtítulo arriba (cielo; las cabezas empiezan en y ≈ 580).
- **Sonido:** S32 sostenido; M15 baja.
- **Salida:** **corte por luz** 325–337: un tinte cálido en `screen` sube a 0,55 (325–330) y baja en P4 (331–346).

**P4 · un ángel y una luz · 331–444** · L04
- **Fondo y personajes:** FC en capas; `past/s1`: `velan` 331 · `alzan` 342 («pronto») · `temor` 398 («luz»). **ANG** (`ang/angel-luz-hist-015.png`, `underlay` en `screen`, centro (560, 560) del lienzo, k 0,35) sube de 0 a 0,9 en 360–410.
- **Cámara:** `z` 1,25 (760, 1480) fija hasta 418; **tilt al cielo** 418–444 hasta (760, 1040).
- **Ambiente:** tinte cálido con un segundo destello 396–402 (0,15 → 0,5 → 0,2) que esconde el salto a `temor`; `lights` cálida arriba que crece 337–420; los `embers` se apagan con la luz.
- **Textos:** subtítulo en la banda media («De pronto, un ángel…» 337–388; «y una luz que los envolvió.» 388–430, se va antes de que el tilt suba al ángel).
- **Sonido:** S18 síncopa suave muy baja en 331 (el «brillo»); M15 sube (acorde de la luz, con nivel); S32 se apaga 331–345.
- **Salida:** corte en 445.

**P5a · el ángel habló · 445–489** · L05
- **Fondo y personajes:** FC en capas, plano amplio. ANG arriba a la izquierda (0,9). `past/s2` `escuchan` (todavía con temor), ancla (840, 2530), k 1,35.
- **Cámara:** `z` 1,00 → 1,03, centro (840, 1260).
- **Ambiente:** `lights` cálida desde el ángel; `dust` lento en la luz; estrellas.
- **Textos:** «Pero el ángel dijo:» 451–489, banda media (y ≈ 560–620: entre el ángel, y ≈ 220–630, y las caras, y ≈ 960–1235).
- **Salida:** corte en 490, con «No».

**P5b · os ha nacido hoy · 490–655** · L06 (cita Lc 2:10-11)
- **Fondo y personajes:** FC en capas; los pastores más cerca, bañados en luz. `past/s2`: `escuchan` 490 · `asombro` 572 («Salvador»). ANG baja a 0,5 (queda arriba a la izquierda, casi fuera del cuadro).
- **Cámara:** push-in `z` 1,20 (840, 1470) → 1,26 (840, 1480).
- **Ambiente:** `lights` cálida desde arriba que late en «hoy» (544) y en «Señor» (635); `dust` en la luz; sin cámara en mano.
- **Textos:** **cita** «No temáis… os ha nacido hoy… un Salvador, que es CRISTO el Señor» · **Lc 2:10-11**, 490–655, arriba, palabra por palabra (No 490, temáis… 496, os 525, ha 530, nacido 533, hoy… 544, un ≈ 566, Salvador 572, que 606, es 609, CRISTO 614, el 629, Señor 635). Caras en y ≈ 730–1060.
- **Sonido:** M15 cálida.
- **Salida:** corte en 656.

**P6 · la señal · 656–751** · L07
- **Fondo:** BELEN-N (placa). Sin figura animada: el niño está pintado en el pesebre.
- **Cámara:** push-in `z` 1,00 (612, 1088) → 1,30 (750, 1150) 656–745, lento: el niño termina en ≈ (820, 890) de pantalla.
- **Ambiente:** la llama de la lámpara con `lights` y `flicker` (mientras está en cuadro); `dust` en la luz de la lámpara (`behind`); una `lights` cálida muy suave sobre el pesebre.
- **Textos:** subtítulo arriba.
- **Sonido:** **M15 casi a cero** 650–700 (el silencio de «¿La señal?»), vuelve suave en «Un niño» (694). S32 fuera.
- **Salida:** corte en 752.

**P7 · la multitud del cielo · 752–911** · L08 + L09 (cita Lc 2:14)
- **Fondo y personajes:** FC en capas. **HUESTES** (`ang/huestes-luz-hist-015.png`, `underlay` en `screen`, centro (840, 700), k 1,5): 0 → 1 en 768–832 («multitud» → «¡Gloria»), late suave, **se apaga 884–911** (2:15). ANG a 0,7 y se va con ellas. `past/s2`: `asombro` 752 · `alegria` 832 («¡Gloria») · `alegria-blink` 870–872 · `alegria`.
- **Cámara:** `z` 1,25 en el cielo (840, 1010) 752–790; **tilt** a los pastores (840, 1450) 790–830; fija hasta el corte.
- **Ambiente:** `sparkle` que suben con las huestes (count ~60, opacidad que sigue a HUESTES); `lights` cálida sobre las caras; sin cámara en mano.
- **Textos:** subtítulo «Y una multitud del cielo alababa:» 758–828, arriba. **Cita** «¡Gloria a Dios en las alturas…!» · **Lc 2:14**, 832–905, arriba, palabra por palabra (¡Gloria 832, a 845, Dios 849, en 854, las 860, alturas…! 863). Caras en y ≈ 740–1080.
- **Sonido:** M15 se retira 775–800; **M18 crece** 780 → pleno en 832–884 (instrumental, campanas; sin coro) → se apaga 884–911.
- **Salida:** las luces se apagan, el cielo vuelve a la noche y **corte** en 912.

**P8 · no lo dejaron para mañana · 912–1001** · L10 («No lo dejaron para mañana: fueron apresuradamente»)
- **Fondo y personajes:** FC en capas. `past/camino/s1` con `loopCuts(['paso1', 'alto1', 'paso2', 'alto2'], 912, 1002, { hold: 2 })`, ancla de pies en y 2480 (bajo el borde visible: los pies no salen), k 1,1, x con `strideKeys` de 300 a 1500 (hacia la derecha, hacia Belén).
- **Cámara:** paneo `z` 1,25, centro (640, 1400) → (1060, 1400).
- **Ambiente:** `handheld` 4 (prisa); estrellas; luces de Belén con `lights` pequeñas y `flicker`; la parallax de `l0` (0,3) da la distancia.
- **Textos:** subtítulo arriba («No lo dejaron para mañana:» 914–960; «fueron apresuradamente» 963–1001). Caras en y ≈ 1080–1170.
- **Sonido:** S07 pasos rápidos 912–1001; S32 bajo; M15 con energía.
- **Salida:** corte en 1002 («hallaron»).

**P9 · hallaron a María, a José y al niño · 1002–1090** · L10 (resto)
- **Fondo y personajes:** BELEN-N. `jmp/s1`, ancla (720, 1400), k 0,40, a la izquierda del pesebre: `miran` 1002 · `maria-levanta` 1015 («María») · `maria-guarda` 1064 («niño») · `maria-guarda-blink` 1080–1082. **PASTA** (`past/pastores-arrodillados-base-v2.png`), ancla (520, 2100), k 0,85, en primer término abajo a la izquierda, de espaldas. Respiración en los dos.
- **Cámara:** pull-out leve `z` 1,08 (640, 1100) → 1,00 (612, 1088).
- **Ambiente:** la lámpara con `lights` y `flicker` (≈ (110, 570) de pantalla); `dust` lento en la luz.
- **Textos:** subtítulo «y hallaron a María, a José y al niño.» 1002–1077, arriba (caras de José y María en y ≈ 850–1000; el niño en ≈ (880, 960)).
- **Sonido:** M15 se recoge, cálida.
- **Salida:** corte en 1091.

**P10 · lo contaron a todos · 1091–1142** · L11 («Lo contaron a todos,»)
- **Fondo y personajes:** CALLE (placa, `bg.blur` 4, tinte de amanecer). `pueblo` en pantalla, ancla (540, 1965), k 1,35: `escuchan` 1091 · `maravillan` 1118 («todos»).
- **Cámara:** paneo corto `z` 1,00 (700, 1080) → 1,05 (900, 1060).
- **Ambiente:** `dust` dorado contra el sol bajo (`behind`); unas pocas hojas (`petals`, count 5) que cruzan; `handheld` 2.
- **Textos:** subtítulo arriba, **de una línea** (y ≈ 280–345), por encima del turbante del anciano (y ≈ 370).
- **Sonido:** S08 murmullo muy bajo; S34 pájaros del alba entran bajos.
- **Salida:** corte en 1143 («volvieron»).

**P11 · volvieron glorificando a Dios · 1143–1211** · L11 («y volvieron glorificando a Dios.»)
- **Fondo y personajes:** FC en capas con **gradación de amanecer** (tinte rosado-dorado en `screen` y una `lights` cálida desde el horizonte de la derecha). `past/s3`, ancla (840, 2530), k 1,35: `alegres` 1143 · `alzan` 1157 («glorificando»), sostenido.
- **Cámara:** push-in `z` 1,15 (840, 1400) → 1,20 (840, 1430).
- **Ambiente:** `dust` dorado en la luz baja; las estrellas se apagan; sin fogata.
- **Textos:** subtítulo **abajo** (línea base y ≈ 1240; caras en y ≈ 800–1120; los cayados y puños suben a y ≈ 480).
- **Sonido:** **M15 abre** en 1157; S34 pájaros del alba.
- **Salida:** **corte motivado por el amanecer** en 1212: la luz rosada del campo pasa a la de la ventana.

**M2 · remate y bucle · 1212–1347** · L12
- **Fondo:** FV en capas, de madrugada: `lights` rosada sobre la ventana (arriba), tinte frío muy leve; la lámpara del escritorio sigue encendida; las guirnaldas titilan menos.
- **Vigilante (`vig/s2`, `between`):** misma ancla (810, 1850) y k 0,65. `mira-figura` 1212 · `sonrie` 1238 («noticia») · `ventana` 1291 («turno») · `ventana-blink` 1306–1308 · `ventana`.
- **Pastorcito:** en su sitio (1120, 1960), k 0,5.
- **Cámara:** pull-out `z` 1,25 (860, 1500) → 1,10 (780, 1380) 1212–1347.
- **Ambiente:** guirnaldas con `flicker` suave; `dust` en el cono de la lámpara; `handheld` 2.
- **Texto:** frase remate «La mejor noticia no esperó a que terminara tu turno.» 1226–1347, palabra por palabra con L12 (La 1226, mejor 1231, noticia 1238, no 1252, esperó 1258, a 1268, que 1270, terminara 1273, tu 1286, turno 1291), en dos renglones arriba (y ≈ 290–430; la cabeza del vigilante empieza en y ≈ 520), sin subtítulo aparte.
- **Sonido:** M15 resuelve 1212–1340; S34 pájaros muy bajos por la ventana.
- **Cierre · 1318–1347:** sting de ~1 s (`audio/sfx/ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre M2, sin fundido a negro. El bucle vuelve a M1: la misma portería, otra vez de noche.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, un texto, un cambio de luz o un movimiento de cámara. Los huecos más largos: P2 142–190 (1,6 s, con el pull-out y «Lucas 2»), P5b 490–572 (2,7 s, la cita entra palabra por palabra y la luz late en «hoy») y P6 699–745 (1,5 s, con el push-in).

## 8. Pendientes y riesgos

- **Aprobación de §4:** todo en `review`. La persona ve las hojas de QA y los videos de §3 y decide lo de §4; con eso las piezas pasan a `animatic`.
- **Piezas compartidas:** el pastorcito de HIST-010, la calle de HIST-010 y los diseños de José, María y los vecinos no se tocan.
- **Match cut por punto, no por escala:** si en el render el salto se ve como error, se cambia a la disolvencia corta (opción 3), sin arte nuevo.
- **Grupos grandes:** los pastores llenan el ancho del cuadro y tapan la fogata; si la persona quiere ver el fuego, haría falta una base de pastores de cuerpo entero (arte nuevo, fuera de este animatic).
- **Vigilante detrás del escritorio:** el corte recto del torso queda bajo el canto (fila 1846); se comprueba en el render que no asome con el push-in.
- **ANG y halo:** el núcleo brillante de la cabeza podría leerse como aureola; si pasa, se baja su escala o se desenfoca.
- **L09 breve (1,52 s):** se le da aire en el montaje; si suena apurada, se regenera solo L09.
- **Video final:** ampliar con un escalador real las hojas y los fondos y procesar de nuevo.
- **Efectos que faltan:** ovejas, fogata y grillos (se omiten); el «brillo» lo hace S18. Los efectos se clasificaron por título y no se escucharon (`docs/youtube/MUSICA.md` §10–§11).
- **Voz:** completar en [`15-pastores-voz.md`](15-pastores-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Portada (C):** solo la guía. Se compone en Remotion al cerrar (`ismv-cerrar`).
