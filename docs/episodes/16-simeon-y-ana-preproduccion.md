# HIST-016 · Preproducción

> **Opciones por defecto de §4 y piezas para el animatic aprobadas por la persona el 2026-12-02 («Apruebo las 12»).**

**Historia:** [`16-simeon-y-ana.md`](16-simeon-y-ana.md) · **Checklist:** [`16-simeon-y-ana-recursos.md`](16-simeon-y-ana-recursos.md) · **Prompts:** [`16-simeon-y-ana-prompts.md`](16-simeon-y-ana-prompts.md) · **Voz:** [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Ambiente:** [`../technical/EFECTOS-DE-AMBIENTE.md`](../technical/EFECTOS-DE-AMBIENTE.md)

**Estado (2026-12-01):** los 22 artes del lote (14 A, 7 B, 1 C) están procesados con `tools/ismv_prep.py` y los 9 audios de Fish (Joss, 2026-12-01) ya tienen su `.words.json`. Revisé las hojas de QA, generé un video corto por gesto y armé la hoja de animación (§7), anclada a la voz medida: el Reel dura **40,0 s (1200 cuadros)**, con la frase remate y el sting. Se usan también las piezas B, porque sirven (SIMN-S1, ANA-S2, GENTE-S1 y las capas de FT y FM). Las piezas siguen en **`review`** hasta que la persona apruebe las opciones por defecto de §4; con esa aprobación pasan a `animatic`. No hay nada en `final`. **Gate `ready-for-plan` para el animatic, condicionado a §4.** No hay plan escrito todavía.

**Aprobación (2026-12-02):** la persona aprobó las 12 opciones por defecto de §4 tal como están («Apruebo las 12»). Las piezas que usa la hoja de §7 pasan de `review` a **`animatic`** (no a `final`: siguen blandas por resolución, §3). **Gate `ready-for-plan` para el animatic, efectivo** (no habilita el video final). Plan en borrador, pendiente de aprobación: [`../plans/HIST-016-plan.md`](../plans/HIST-016-plan.md).

---

## 1. Inventario

Bandeja `art-inbox/hist-016/` cruzada con la tabla de entrega de [`16-simeon-y-ana-prompts.md`](16-simeon-y-ana-prompts.md). La persona aprobó el lote crudo el 2026-11-27 (registro en [`art-inbox/hist-016/_artes-log.md`](../../art-inbox/hist-016/_artes-log.md)). **Está completo:** 22 de 22 IDs, sin faltantes.

| Recibido | Detalle |
|---|---|
| Escenarios | FT, atrio del templo (`full`, `l0`, `l1`); FM, casa de hoy (`full`, `l0`, `l1`) |
| Bases | SIM, ANA, SIMB, SIMN, GENTE; prop CAL |
| Hojas de sprites | SIM-S1, SIM-S2, SIMB-S1, ANA-S1, MANO-S1, MANO-S2 (A); SIMN-S1, ANA-S2, GENTE-S1 (B) |
| Portada | COVER (C), solo guía |
| Reutilizado | La base `JMN` de HIST-010, ya procesada en `public/assets/characters/jose-maria-nino/base.png` (1254 × 1254). No se volvió a procesar ni se tocó |

**Sobran (variantes archivadas, no se procesan):** `SIM/base-v2.png`, `SIM/base-v3.png`, `SIM/sprite-s1-v2.png`, `SIM/sprite-s1-v3.png`. Se procesó la versión aprobada (`base.png`, `sprite-s1.png`).

`audit`: bases, hojas, CAL y las capas `l1` de FT y FM tienen croma verde liso recortable. `FT/full`, `FT/l0`, `FM/full`, `FM/l0` y COVER son opacos.

**Tamaños:** FT y FM llegaron a **941 × 1672** (9:16) y se ampliaron ×1,72 (FT, a 1620 × 2880) y ×1,53 (FM, a 1440 × 2560). Las celdas de las hojas 2:3 miden **512 × 768** y las de los grupos 1:1, **627 × 627**. Las bases 2:3 miden 1024 × 1536 y las 1:1, 1254 × 1254.

## 2. Registro de procesamiento

Hecho el 2026-12-01 con `python tools/ismv_prep.py` y los comandos exactos de la tabla de entrega (sin `--scale`, como en HIST-014). Hojas de QA en `art-inbox/hist-016/<ID>/_qa/`; videos de cada gesto (12 fps, con respiración) en `art-inbox/hist-016/_review/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| SIM | `key` | `characters/hist-016/simeon/base.png` | 1024 × 1536 con alfa. Boca abierta (observación aceptada) |
| ANA | `key` | `characters/hist-016/ana/base.png` | 1024 × 1536; busto cortado en recto abajo y por la izquierda (filas 1377–1535) |
| SIMB | `key` | `characters/hist-016/simeon-nino/base.png` | 1024 × 1536 |
| SIMN | `key` | `characters/hist-016/simeon-familia/base.png` | 1254 × 1254; cortado por los dos lados y abajo |
| GENTE | `key` | `characters/hist-016/gente/base.png` | 1254 × 1254; cortado por los dos lados y abajo |
| CAL | `key` | `props/hist-016/calendario.png` | 1024 × 1536; papel en x 80–943, y 308–1440; clavo en (511, 84) |
| SIM-S1 | `sprites --grid 2x2 --names mira,mira-blink,escucha,esperanza` | `characters/hist-016/simeon/s1/` | `mira-blink` 3,9 %, `escucha` 26,2 %, `esperanza` 21,9 %. Registro bien en todos. Ancla (258, 751) |
| SIM-S2 | `… --names frente,ve,reconoce,extiende` | `characters/hist-016/simeon/s2/` | `ve` 27,0 %; **`reconoce` 67,0 % y `extiende` 72,2 %, registro fallido** (se usaron sin alinear). Ancla (254, 752) |
| SIMB-S1 | `… --names mira,alza,paz,vuelve` | `characters/hist-016/simeon-nino/s1/` | `alza` 21,8 %, `paz` 1,6 %, `vuelve` 21,8 %. Limpia. Ancla (262, 757) |
| ANA-S1 | `… --names llega,asombro,gracias,sonrie` | `characters/hist-016/ana/s1/` | **`asombro` 53,1 %, `gracias` 70,4 % (registro fallido), `sonrie` 70,5 %.** Ancla (252, 760) |
| ANA-S2 | `… --names vuelve,senala,sonrie,sonrie-blink` | `characters/hist-016/ana/s2/` | **`senala` 74,6 % (registro fallido), `sonrie` 75,9 %**; `sonrie-blink` 4,2 %. Ancla (246, 748) |
| SIMN-S1 | `… --names miran,se-miran,sonrien,sonrien-blink` | `characters/hist-016/simeon-familia/s1/` | 19,1 %, 20,4 %, 3,9 %. Limpia. Ancla (316, 619) |
| GENTE-S1 | `… --names escuchan,se-miran,sonrien,sonrien-blink` | `characters/hist-016/gente/s1/` | `se-miran` 32,5 %, `sonrien` 32,0 % (apenas sobre el umbral), `sonrien-blink` 3,7 %. Ancla (314, 615) |
| MANO-S1 | `… --names sostiene,engancha,suelta,sale` | `props/hist-016/mano-s1/` | **`engancha` 61,8 %, `suelta` 52,2 %, `sale` 39,7 %; registro fallido en los tres** (la mano entra y sale). Ancla (300, 727) |
| MANO-S2 | `… --names abre,apoya,junta,sostiene` | `props/hist-016/mano-s2/` | **`apoya` 55,8 %, `junta` 57,1 %, `sostiene` 32,0 %; registro fallido en los tres.** Ancla (254, 765) |
| FT | `layers --size 1620x2880 --depths 0.4,1` | `backgrounds/hist-016-templo/` | `l0` (cielo, santuario y muros) + `l1` (columnata, patio, muro y puerta) + referencia. **`l0` no registró** contra `full` (se usó sin mover); `l1` registró (cc 0,999). Pila vs referencia **0,015** |
| FM | `layers --size 1440x2560 --depths 0.6,1` | `backgrounds/hist-016-casa-enero/` | `l0` (pared, clavo, ventana y piso) + `l1` (mesa y taza) + referencia. `l0` registró con cc 0,894 y `l1` con 0,998. Pila vs referencia **0,027** |
| COVER | copia | `concepts/episodes/simeon-y-ana/instagram-cover-guide.png` | Guía de 992 × 1586, tal cual |

Cada hoja dejó su `*.set.json` y cada fondo su `*.layers.json` (con `depth: null`: las profundidades se fijan en el plan). Todas las hojas avisan «cada cuadro mide 512 × 768 / 627 × 627: se verá blando».

## 3. QA: qué revisar antes de aprobar

**Hojas de QA:** `art-inbox/hist-016/SIM/_qa/s1-qa.png` y `s2-qa.png`, `SIMB/_qa/s1-qa.png`, `ANA/_qa/s1-qa.png` y `s2-qa.png`, `SIMN/_qa/s1-qa.png`, `GENTE/_qa/s1-qa.png`, `PROPS/_qa/mano-s1-qa.png` y `mano-s2-qa.png`, `FT/_qa/hist-016-templo-qa.png`, `FM/_qa/hist-016-casa-enero-qa.png`. Pruebas de parallax: `FT/_qa/hist-016-templo-parallax.mp4` y `FM/_qa/hist-016-casa-enero-parallax.mp4`.

**Videos de gesto** (2,7–3,3 s cada uno): [`simeon-s1.mp4`](../../art-inbox/hist-016/_review/simeon-s1.mp4), [`simeon-s2.mp4`](../../art-inbox/hist-016/_review/simeon-s2.mp4), [`simeon-nino.mp4`](../../art-inbox/hist-016/_review/simeon-nino.mp4), [`simeon-familia.mp4`](../../art-inbox/hist-016/_review/simeon-familia.mp4), [`ana-s1.mp4`](../../art-inbox/hist-016/_review/ana-s1.mp4), [`ana-s2.mp4`](../../art-inbox/hist-016/_review/ana-s2.mp4), [`gente.mp4`](../../art-inbox/hist-016/_review/gente.mp4), [`mano-s1.mp4`](../../art-inbox/hist-016/_review/mano-s1.mp4) y [`mano-s2.mp4`](../../art-inbox/hist-016/_review/mano-s2.mp4).

### Avisos generales

- **Resolución de las hojas (todas):** celdas de 512 × 768 y 627 × 627. Con los encuadres de §7 los bustos van a ≈ 1,5–2,1 px de pantalla por px de celda (SIMN y GENTE, los más ampliados, a ≈ 2,1–2,5; JMN, base de 1254 px, a ≈ 1,0): **se verán blandos. Sirve para el animatic.** Para el video final: ampliar ×2 las hojas (o con un escalador real) y volver a correr el mismo comando.
- **Fondos pequeños (941 × 1672):** ampliados ×1,72 (FT) y ×1,53 (FM); en los encuadres más cerrados (FT a `z` 1,38, FM a 1,35) quedan a ≈ ×1,6 sobre el original. Blandos pero aceptables en el animatic; para el video final, escalador real.
- **Todos los personajes son bustos cortados en recto** (abajo; SIMN, GENTE y la base de ANA también por los lados). Ninguna capa de FT va delante de las figuras, así que, como en HIST-015, **cada busto se ancla debajo del borde inferior visible** (lienzo y ≥ 2900 en FT, por debajo de su borde de 2880) y con escala suficiente para que la cara caiga en el tercio central. Consecuencia: los bustos llenan de ½ a todo el ancho del cuadro (plano medio), y el atrio se ve arriba y a los lados. Todas las anclas de §7 están comprobadas: el corte queda siempre fuera del cuadro.
- **Cortes laterales pequeños en la celda:** SIMB-S1 toca el borde derecho en 20 filas (y 481–500, la manta del niño), SIMN-S1 en 29 (y 218–246, el pelo de José), ANA-S2 `senala` toca el borde izquierdo en 27 filas (las puntas de los dedos) y JMN el derecho en 125 (y 798–948). En §7 todos caen fuera del cuadro (SIMB queda justo en el límite: x ≈ 1083–1086 de pantalla).
- **Bordes verdes:** medí los píxeles semitransparentes con verde dominante en todas las salidas: **cero**. Ningún halo verde.
- **Bocas:** Simeón tiene la boca abierta en la base, en SIM-S1 (`mira`) y en SIM-S2 (`ve`, `reconoce`); es la observación aceptada al aprobar el lote. No se anima ninguna boca (modo narrador); la boca entreabierta se lee como asombro o sonrisa, no como diálogo. Ana, José, María y la gente tienen los labios cerrados.
- **FT, `l0` sin registro:** `l0` (cielo, santuario y muros del fondo) es una pintura nueva, no una edición de `full`, así que no puede registrarse; solo se ve por el hueco de cielo de `l1`. `l1` registró (cc 0,999) y la pila coincide con la referencia (0,015). Se acepta sin mover, como en HIST-014 y HIST-015.
- **Pruebas de parallax con magenta, sin huecos:** medí los 90 cuadros de cada prueba. FT da hasta 5,6 % y FM hasta 8,3 % de magenta, **siempre en una franja del borde izquierdo** (x 0–59 en FT, 0–89 en FM) y nunca dentro de la escena. Es la prueba, no el arte: los dos lienzos tienen la proporción exacta del Reel, así que a `z` 1,00 no hay holgura horizontal y el paneo de prueba de 300 px se sale. **No hay huecos de cobertura ni de solape.** En §7 ninguna cámara pasa de los rangos de la tabla siguiente.
- **FT, gente pintada:** el fondo trae figuras pequeñas en el patio (x ≈ 500–940, y ≈ 1570–1740) y **una pareja en la puerta** (≈ (1340, 1500) y (1390, 1500), un hombre de blanco y una mujer de rojo). En P4a se ven como peregrinos; en P4b la base JMN las tapa del todo. Si en el tilt de P4a se leen como José y María antes de tiempo, se tapan con un leve `blur` local o se acepta (ver §8).
- **FM, el clavo pintado:** la pared trae un clavo pintado en (430, 430) del lienzo, a la izquierda; la ventana y el sol están a la derecha (x 1000–1440; sol en ≈ (1320, 980)); la mesa ocupa y 1560–2400 y la taza, x 1120–1420, y 1420–1680. MANO-S1 entra **por la derecha** de su celda (el puño del suéter cortado en recto en x 511): para colgar el calendario en ese clavo sin que el corte del puño quede en mitad del cuadro, **la hoja se refleja en horizontal** (la mano entra por la izquierda; ver §4, opción 1).
- **FM, luz:** la escena está pintada con sol de amanecer cálido. El guion pide luz fría de enero en M1 y cálida en M2: M1 se enfría con un tinte en la animación y M2 queda como está.

**Cobertura de cámara medida** (`zoom = z · cobertura`; centro de cámara en px del lienzo):

| Fondo | Lienzo | Cobertura | Centro permitido | Ejemplos |
|---|---|---|---|---|
| FT | 1620 × 2880 | 0,667 | x ∈ [810/z, 1620 − 810/z], y ∈ [1440/z, 2880 − 1440/z] | `z` 1,00: (810, 1440) fijo · 1,05: x 771–849, y 1371–1509 · 1,10: x 736–884, y 1309–1571 · 1,15: x 704–916, y 1252–1628 · 1,20: x 675–945, y 1200–1680 · 1,30: x 623–997, y 1108–1772 · 1,35: x 600–1020, y 1067–1813 · 1,38: x 587–1033, y 1043–1837 |
| FM | 1440 × 2560 | 0,750 | x ∈ [720/z, 1440 − 720/z], y ∈ [1280/z, 2560 − 1280/z] | 1,00: (720, 1280) fijo · 1,25: x 576–864, y 1024–1536 · 1,30: x 554–886, y 985–1575 · 1,35: x 533–907, y 948–1612 |

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **SIM-S1** mira → parpadeo → escucha → esperanza | Limpia (4–26 %). Mira arriba a la derecha (hacia la puerta). `escucha` cierra los ojos; el manto se redibuja un poco en `escucha` y `esperanza` | Aprobar |
| **SIM-S2** frente → ve → reconoce → extiende | `ve` 27 % (gira la mirada a la derecha). **`reconoce` (mano al pecho) 67 % y `extiende` (las dos manos hacia la derecha) 72 %, registro fallido:** son poses nuevas de brazos; la cabeza queda en el mismo sitio (tope de la figura en y 16–20 en los cuatro) | **Cambios de pose en palabras** («niño», «brazos»), como cortes. Alternativa: solo `frente` → `ve` → `extiende` |
| **SIMB-S1** mira al niño → alza → paz → vuelve | Limpia (1,6–22 %); `paz` casi igual a `alza` (solo la sonrisa). Simeón mira abajo a la derecha, al niño | Aprobar |
| **SIMN-S1** miran → se miran → sonríen → parpadeo | Limpia (4–20 %). María a la izquierda, Simeón con el niño al centro, José a la derecha | Aprobar; en P5 basta `miran` → `se-miran` (2:33, se maravillan) |
| **ANA-S1** llega → asombro → gracias → sonríe | `llega` ya tiene las manos juntas (no «llega mirando»); `asombro` 53 % (separa las manos); **`gracias` 70 % con registro fallido** (rostro alzado, ojos cerrados, manos abiertas); `sonrie` 70 % (vuelve a las manos juntas, mira al frente). Mira arriba a la derecha | **Cada cuadro como cambio de pose en una palabra:** `llega` → `asombro` en «Ana» → `sonrie` en «que no se apartaba» → `gracias` en «Daba gracias». Alternativa: sin `sonrie` |
| **ANA-S2** se vuelve → señala → sonríe → parpadeo | `vuelve` es casi igual a `llega` de S1; **`senala` 75 % con registro fallido** (la mano derecha abierta hacia la izquierda, puntas de los dedos en el borde de la celda); `sonrie` 76 % (mano al pecho) | **`vuelve` → `senala` en «niño» → `sonrie` en «todos»**, con cortes en palabras. Alternativa: solo `senala` sostenido |
| **GENTE-S1** escuchan → se miran → sonríen → parpadeo | `se-miran` 32,5 % y `sonrien` 32 % (giran cabezas), apenas sobre el umbral; `sonrien-blink` limpio. Miran arriba a la derecha (hacia Ana) | **`escuchan` → `sonrien` en «esperaban» → parpadeo**, sin `se-miran` (dos giros seguidos en 2 s se verían como tirones). Alternativa: con `se-miran` |
| **MANO-S1** sostiene → engancha → suelta → sale | **Registro fallido en los tres** (la mano entra y sale; el calendario sube del cuadro 1 al 2, como pide el gesto). En `engancha`, `suelta` y `sale` el calendario queda quieto: papel en y 222–644 en los tres, el clavo se mueve 6 px entre `suelta` y `sale`. **`suelta` y `sale` son casi iguales** (en los dos la mano ya salió). El puño del suéter está cortado en recto en el borde derecho de la celda (`sostiene` y `engancha`). El calendario de la hoja trae su propio clavo | **Reflejada en horizontal** y con el clavo de la hoja sobre el clavo pintado de FM: `sostiene` → `engancha` en «calendario» → `suelta` (sostenido); sin `sale` (solo sumaría un salto de 6 px) |
| **MANO-S2** abre → apoya → junta → sostiene | **Registro fallido en los tres.** `abre` es la Biblia cerrada que se abre (otra escala); de `apoya` a `junta` las páginas se corren ≈ 25 px y se achican ≈ 6 % (otro ángulo); `junta` → `sostiene` coincide (páginas iguales; solo cambian las manos). Los puños cortados en recto quedan en el borde inferior | **Cambios en palabras** con un acento de cámara de 6 cuadros en `apoya` → `junta`; los cortes de los puños, bajo el borde del cuadro |
| **CAL** calendario suelto | Más definido que el de la hoja (papel de 864 px de ancho frente a 320). Mismo diseño (sol, colinas, cuadrícula vacía) | **En M2**, reflejado igual que MANO-S1, del mismo tamaño y en el mismo clavo; en M1 se usa el de la hoja |
| **JMN** (HIST-010) | José carga al niño, María a su lado; los dos miran al niño (no a un lado) | Se usa tal cual en P4b, entrando por la derecha. El corte por mirada P4b → P4c lo hace Simeón (`ve`), no ellos (ver §4, opción 5) |
| **FT** atrio | Columnata a la izquierda (columna grande x ≈ 240–520), santuario arriba al centro (x ≈ 580–1360, y ≈ 240–1000), gran puerta a la derecha (x ≈ 1110–1560, y ≈ 1000–1590) con escalones, patio enlosado con sombras de columnas abajo | Aprobar con capas (`l0` 0,4 · `l1` 1,0) |
| **FM** casa de hoy | Pared con el clavo, ventana al amanecer, mesa con taza | Placa en M1 y capas (`l0` 0,6 · `l1` 1,0) en M2 (ver §4, opción 2) |
| **COVER** | Guía sin texto | Se compone en Remotion al cerrar |

## 4. Decisiones para la persona

**Aprobadas por la persona el 2026-12-02 («Apruebo las 12»), las doce tal como están.** Las piezas pasan a `animatic`. Mis opciones por defecto (las de la hoja de §7); cada una se cambia sin rehacer arte:

1. **MANO-S1 reflejada en horizontal:** la mano entra por la izquierda y cuelga el calendario en el clavo pintado de FM, con el clavo de la hoja encima del pintado; así el puño cortado queda fuera del cuadro. Se usan `sostiene` → `engancha` → `suelta` (sin `sale`, casi igual). El anillo pasa a la otra mano (no se nota en un plano de 2 s). Alternativa: sin reflejar, con un clavo nuevo a la derecha y un push-in mayor; el clavo pintado quedaría vacío en la pared.
2. **FM: placa en M1 y capas en M2.** M1 solo hace push-in (la parallax casi no se vería); M2 hace un tilt de la pared a la mesa con `l0` 0,6 · `l1` 1,0, y el calendario va pegado a `l0` (misma profundidad). Si el plan no puede dar profundidad a un prop, M2 también usa la placa. M1 con **tinte frío** de enero; M2 con la luz cálida pintada.
3. **CAL en M2, MANO-S1 en M1:** M2 usa el calendario suelto (más nítido), reflejado, del mismo tamaño y en el mismo clavo que el de la hoja. Alternativa: el cuadro `suelta` de la hoja también en M2 (idéntico, pero más blando).
4. **Bustos anclados bajo el borde** (todos los planos del templo): los personajes llenan de ½ a todo el ancho del cuadro, con el atrio arriba y a los lados; las caras en el tercio central. Simeón a la izquierda mirando hacia la puerta (derecha); Ana a la izquierda mirando a la derecha.
5. **P4b → P4c sin corte por mirada de José y María:** en JMN miran al niño, no a un lado. El corte lo motiva Simeón: abre P4c con `frente` y gira a `ve` en «niño». Alternativa: disolvencia corta de 6 cuadros.
6. **SIM-S2:** `reconoce` (67 %) y `extiende` (72 %), con registro fallido, como cambios de pose en «niño» y «brazos». Alternativa: sin `reconoce`.
7. **ANA-S1 y ANA-S2 con cambios de pose en palabras** (53–76 %): `llega` → `asombro` («Ana») → `sonrie` («que no se apartaba») → `gracias` («Daba gracias»); después `vuelve` → `senala` («niño»). Alternativa: menos cambios (sin `sonrie` en S1, solo `senala` en S2).
8. **P8 en tres planos cortos:** P8a Ana da gracias, P8b Ana se vuelve y señala, P8c contraplano de la gente del templo (`escuchan` → `sonrien`, sin `se-miran`). Alternativa: P8b y P8c en un solo plano con un pull-out (los bustos juntos no caben sin mostrar el corte).
9. **«Lc 2:38» pequeño en P8c** (opcional en el guion): lo incluyo, abajo de la cita del subtítulo, pequeño. Alternativa: sin referencia.
10. **Luz del Espíritu Santo** en P3 solo como luz cálida que baja (`lights` con radio que crece + `dust`), sin destellos que dibujen una forma ni paloma. La misma luz vuelve, más suave, en la cita (P6).
11. **Duración: 40,0 s (1200 cuadros)** con sting, sin recortes de texto (no hace falta ninguno de los recortes del guion).
12. **Sonido** (solo lo registrado en `docs/youtube/MUSICA.md`): **M15** en todo el video (no se usa M06, que es IA); S24 reloj de pared en la casa; S21 papel (calendario) y páginas (Biblia); S23 un golpecito de madera en el clavo; S07 pasos sobre loseta y S15 murmullo de templo, muy bajo, en el atrio; S18 síncopa suave para la luz; S34 pájaros del alba en M2. **Sin tórtolas** (no hay efecto registrado; S10 es canto de jardín y no las sustituye).

## 5. Cambios en la herramienta

Ninguno.

## 6. Voz medida

Los 9 audios (Fish, voz **Joss**, 2026-12-01) se midieron con `python tools/ismv_prep.py voz public/assets/audio/narration/16-simeon-y-ana-L*.mp3`. **9 de 9** presentes y cada transcripción dice su frase; la cita Lc 2:29-30 sale exacta, con sus pausas. Lo que cambia la transcripción («Si Meón» por «Simeón», «espíritu» con minúscula en L04, «Dios.» por «Dios:» en L05, «palabra,» por «palabra;» en L06, «templo,» por «templo…») no está en el audio: el texto de pantalla sale del guion aprobado. Como en HIST-015, la transcripción mete las pausas de los «…» dentro de una palabra: «y» de L01 (0,64 s; empieza de verdad hacia 1,8 s) y «templo,» de L04 (0,86 s). Esas palabras se ajustan de oído.

**«Si Meón» (L02):** son dos palabras seguidas **sin hueco entre ellas** («Si» 0,00–0,24 s y «Meón» 0,24–0,52 s; la primera palabra del audio). En los tiempos es una sola palabra continua de 0,52 s. **Queda por confirmar de oído** que suena «Simeón» seguido y con acento en la *o*; si se oye partido, se regenera solo L02.

| Audio | Duración | Habla | Pausas internas | Plano |
|---|---|---|---|---|
| L01 gancho | 5,17 s | 0–4,88 s | ~0,5 s en el «…» tras «nuevo» (dentro de «y») | M1 |
| L02 puente | 1,93 s | 0–1,52 s | — | P2 |
| L03 promesa | 3,14 s | 0–2,78 s | — | P3 |
| L04 templo | 5,22 s | 0–4,94 s | ~0,6 s en el «…» tras «templo» (dentro de «templo,») | P4a–P4c |
| L05 brazos | 2,01 s | 0–1,68 s | — | P4c–P5 |
| L06 cita Lc 2:29-30 | 6,79 s | 0–6,50 s | 0,60 s tras «Señor,»; 0,48 s tras «paz,»; 0,66 s tras «palabra;» | P6 |
| L07 Ana | 4,57 s | 0–4,38 s | 0,44 s tras «Ana,» | P7 |
| L08 gracias | 3,40 s | 0–3,14 s | — | P8 |
| L09 remate | 2,85 s | 0–2,60 s | — | M2 |

**35,1 s de archivo** (≈ 32,4 s de habla). Con las pausas entre audios la voz termina en el cuadro 1158 (38,6 s) y el Reel dura **40,0 s (1200 cuadros)**. Pendiente del registro de Fish: modelo, ajustes y plan (ver [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md)); no bloquea el animatic.

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en cuadros pares (12 fps en doses), con respiración entre cambios.
- Cámara: `z` es el zoom relativo a la cobertura del fondo; `x`/`y` el centro de cámara en px del lienzo (todas dentro de los rangos de §3; en los movimientos que cambian de `z`, el plan comprueba que la interpolación no salga del rango).
- Figuras con `space: 'world'` (px del lienzo, siguen a la cámara). `k` = px del lienzo por px de la celda. Las posiciones de pantalla que doy (cara, bordes) están medidas con esas anclas y con capas a p 1.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. **Subtítulos sin tapar caras:** se indica la banda de cada plano (arriba ≈ y 290–420, media ≈ y 560, abajo con la línea base en ≈ y 1240).
- **Cita:** Lc 2:29-30 (fragmento de 2:29-32) va entre «», con estilo de cita, su referencia y entrada palabra por palabra (`KineticText`). Mientras se ve la cita no hay subtítulo aparte. La **frase remate** va con otro estilo (aplicación, no cita) y sin referencia.
- **Ambiente:** cada plano mueve cámara, figura y ambiente (`EFECTOS-DE-AMBIENTE.md`); la línea «Ambiente» de cada plano dice cuál. `FilmGrain` una vez sobre todo el video (disimula las hojas ampliadas).
- Rutas cortas: `sim/` = `characters/hist-016/simeon/`, `simb/` = `characters/hist-016/simeon-nino/`, `simn/` = `characters/hist-016/simeon-familia/`, `ana/` = `characters/hist-016/ana/`, `gente/` = `characters/hist-016/gente/`, `props/` = `props/hist-016/`, `sfx/` = `audio/sfx/terceros/`.
- Anclas de los sets (`*.set.json`): SIM-S1 (258, 751) · SIM-S2 (254, 752) · SIMB-S1 (262, 757) · SIMN-S1 (316, 619) · ANA-S1 (252, 760) · ANA-S2 (246, 748) · GENTE-S1 (314, 615) · MANO-S1 (300, 727; reflejada: (212, 727)) · MANO-S2 (254, 765). JMN: centro inferior (627, 1253). CAL: clavo (511, 84).

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra (sin pasar del final del archivo).

| Audio | Entra | Última palabra termina | Corta en |
|---|---|---|---|
| L01 | 0 | 146 | 152 |
| L02 | 168 | 214 | 220 |
| L03 | 232 | 315 | 321 |
| L04 | 336 | 484 | 490 |
| L05 | 500 | 550 | 556 |
| L06 | 568 | 763 | 769 |
| L07 | 790 | 921 | 927 |
| L08 | 936 | 1030 | 1036 |
| L09 | 1080 | 1158 | 1164 |

Palabras de referencia (cuadro global): «Cuelgas» 0, «calendario» 16, «nuevo» 31, «y» 39 (de oído ≈ 54), «pides» 69, «Dios» 82, «años» 99, «sigue» 110, «pendiente» 128 · «Simeón» 168, «sabía» 184, «esperar» 206 · «Espíritu» 237, «Santo» 249, «revelado» 267, «vería» 290, «Mesías» 304 · «Movido» 336, «Espíritu» 357, «fue» 375, «templo» 388, «justo» 414, «José» 432, «María» 446, «llegaban» 452, «niño» 478 · «Lo» 500, «tomó» 505, «brazos» 516, «bendijo» 532, «Dios» 547 · «Ahora» 568, «Señor» 581, «despides» 605, «siervo» 624, «paz» 637, «conforme» 660, «palabra» 678, «porque» 709, «han» 713, «visto» 719, «mis» 726, «ojos» 732, «tu» 740, «salvación» 747 · «En ese momento» 790, «llegó» 809, «Ana» 816, «una» 840, «viuda» 843, «anciana» 860, «que no» 876, «apartaba» 890, «templo» 908 · «Daba» 936, «gracias» 944, «Dios» 959, «hablaba» 973, «niño» 987, «todos» 1000, «esperaban» 1016 · «Esperar» 1080, «cerca» 1095, «de» 1101, «Dios» 1108, «nunca» 1114, «es» 1129, «tiempo» 1136, «perdido» 1144.

Pausas buscadas entre audios: el **barrido de luz** de la casa al templo (152–168), la luz que baja antes de L03 (220–232), el corte al gran plano (321–336), el aire antes de la cita (550–568, tras «bendijo a Dios:»), el **silencio después de la cita** (769–790, Simeón en paz) y la **disolvencia de luz** al presente con ~0,6 s antes del remate (1036–1080).

### Planos

**M1 · gancho · 0–159** · L01
- **Fondo:** FM como placa (`hist-016-casa-enero-full-reference.png`) con **tinte frío** (azul grisáceo en `multiply`, ≈ 0,25) que se va al final con el barrido.
- **Mano (`props/mano-s1/`, reflejada en horizontal):** clavo de la hoja (cuadros `engancha`/`suelta`: celda ≈ (263, 95) ya reflejada) sobre el clavo pintado (430, 430) del lienzo; ancla (343, 1504), **k 1,7**. `sostiene` 0 · `engancha` 16 («calendario») · `suelta` 40 (el «…»), sostenido hasta el corte. El puño queda en x ≤ −17 del lienzo (fuera del cuadro). El papel del calendario ocupa ≈ x 118–526, y 484–1022 de pantalla al inicio.
- **Cámara:** `z` 1,00 (720, 1280) fija 0–58 con acento 1,00 → 1,02 en 16–22 (absorbe el salto `sostiene` → `engancha`); push-in a `z` 1,25 (576, 1024) 58–159, lento: el calendario termina en ≈ x 148–658, y 606–1278 de pantalla, centrado a la izquierda, con la ventana a la derecha.
- **Ambiente:** `dust` en el haz de la ventana (pantalla ≈ x 450–1080, y 250–1100); `handheld` 2 hasta 58; la luz de la ventana late muy poco.
- **Textos:** título **«¿Todavía esperando?»** 0–90, arriba (y ≈ 290). Subtítulos **abajo** (línea base y ≈ 1240, sobre el canto de la mesa, sin caras en el plano): «Cuelgas el calendario nuevo…» 0–57; «y lo que le pides a Dios hace años sigue pendiente.» 58–152.
- **Sonido:** S24 `s24-reloj-pared-67047` bajo 0–159; S21 `s21-pergamino-crujir-57668` (papel) 0–20; S23 `s23-golpes-madera-89420`, un solo golpecito, en 18 (enganche).
- **Salida:** **barrido de luz** 146–175: una `lights` cálida desde la ventana (borde derecho) crece a blanco dorado 0,8 en 160 y baja en P2 (160–175). El tinte frío se va en 146–160.

**P2 · puente · 160–231** · L02
- **Fondo:** FT en capas (`l0` 0,4 · `l1` 1,0).
- **Simeón (`sim/s1`):** ancla (600, 2900), **k 2,3**, bajo la columnata, mirando a la derecha (hacia la puerta). `mira` 160 · `mira-blink` 196–198 · `mira`. Respiración. Cabeza desde y ≈ 810, cara en y ≈ 920–1150, figura en x ≈ 25–775 de pantalla; la puerta queda a la derecha (x ≈ 740–1040).
- **Cámara:** push-in `z` 1,00 (810, 1440) → 1,05 (790, 1480).
- **Ambiente:** `shaft` cálido entre las columnas (desde arriba a la derecha) con `dust` dentro (`behind`); sin cámara en mano.
- **Textos:** «Lucas 2» 172–228, arriba (y ≈ 250–330, pequeño). Subtítulo «Simeón sabía lo que era esperar.» 168–222 en la banda media (y ≈ 560).
- **Sonido:** M15 entra muy baja en 162; S15 `s15-gente-interior-murmullo-22783` muy bajo y lejano 160–495 (atrio).
- **Salida:** continúa en P3 (mismo plano).

**P3 · la promesa · 232–329** · L03
- **Fondo y figura:** FT; `sim/s1`, misma ancla y k. `mira` 232 · `escucha` 238 («Espíritu»: cierra los ojos, la luz baja) · `esperanza` 290 («vería»).
- **Luz del Espíritu Santo:** `lights` cálida y suave sobre Simeón, centro ≈ (560, 700) de pantalla, radio 0 → 420 en 220–270, opacidad 0 → 0,55, sostenida; baja a 0,3 en 300–329. Solo luz: sin forma ni paloma.
- **Cámara:** push-in `z` 1,05 (790, 1480) → 1,15 (760, 1540); al final la cara queda en y ≈ 840–1100.
- **Ambiente:** `dust` dorado dentro de la luz (lento, count ~50); el `shaft` de P2 sigue; sin cámara en mano (momento de lo santo).
- **Textos:** subtítulo «El Espíritu Santo le había revelado que vería al Mesías.» 232–321, banda media (y ≈ 560; la cabeza empieza en y ≈ 710).
- **Sonido:** S18 `s18-sincopa-suave-47274` muy baja en 230 (la luz); M15 sube un poco.
- **Salida:** corte en 330.

**P4a · fue al templo · 330–413** · L04 («Movido por el Espíritu, fue al templo…»)
- **Fondo:** FT en capas, gran plano. Sin figura animada: la gente pintada en el patio.
- **Cámara:** **tilt** `z` 1,20 de (840, 1200) (el santuario arriba, su cresta en y ≈ 190 de pantalla) a (945, 1640) (patio y puerta). Con `l0` a 0,4 el santuario baja más despacio que los muros: es la parallax buscada.
- **Ambiente:** `dust` en los haces de sol (`behind`); `sparkle` muy escaso en los remates dorados del santuario (x ≈ 580–1360, y ≈ 240–320 del lienzo) mientras están en cuadro.
- **Figura:** ninguna animada; la gente del patio y de la puerta está pintada en el fondo. Es el único plano sin figura (ver §8).
- **Textos:** subtítulo «Movido por el Espíritu, fue al templo…» 336–413, banda media (y ≈ 560; sin caras grandes).
- **Sonido:** S07 `s07-pasos-suaves-loseta-68342` lejanos 340–413; S15 sigue.
- **Salida:** la cámara sigue sin corte hacia la puerta.

**P4b · llegaban con el niño · 414–471** · L04 («…justo cuando José y María llegaban con el niño.»)
- **Fondo y figuras:** FT en capas. **JMN** (`characters/jose-maria-nino/base.png`), ancla (627, 1253) en el lienzo de (1500, 2700) → (1250, 2700) 414–465 (entran desde la derecha, con `bob` leve de paso), **k 1,15**. Cara de María y José en y ≈ 800–1190 de pantalla; al final llenan el cuadro (x ≈ 100–1395: el borde derecho, cortado, queda fuera). Tapan la pareja pintada de la puerta.
- **Cámara:** sigue de (945, 1640) `z` 1,20 a `z` 1,35 (960, 1560) en 414–430 y paneo a (1020, 1500) 430–471.
- **Ambiente:** `dust` en la luz de la puerta (detrás de ellos, `behind`); respiración en JMN.
- **Textos:** subtítulo «justo cuando José y María llegaban con el niño.» 414–490, **arriba** (las cabezas empiezan en y ≈ 720–775).
- **Sonido:** S07 pasos más cerca; M15 crece un poco.
- **Salida:** **corte** en 472, motivado por la mirada de Simeón (opción 5).

**P4c · Simeón los ve · 472–531** · L04 («niño») + L05 («Lo tomó en brazos y…»)
- **Fondo y figura:** FT en capas. `sim/s2`, ancla (620, 2900), **k 2,2**: `frente` 472 · `ve` 478 («niño») · `reconoce` 494 · `extiende` 516 («brazos»). Cara en y ≈ 840–1170; las manos de `extiende` llegan a x ≈ 895 de pantalla (hacia la familia, fuera de cuadro a la derecha).
- **Cámara:** `z` 1,15 (704, 1540) fija, con acentos de 6 cuadros 1,15 → 1,17 en 494 y 516 (absorben las poses con registro fallido).
- **Ambiente:** `dust` en el `shaft` (`behind`); la luz cálida de P3, muy baja (0,15), sigue sobre Simeón.
- **Textos:** subtítulo «Lo tomó en brazos y bendijo a Dios:» 500–556, arriba (la cabeza empieza en y ≈ 770).
- **Sonido:** M15.
- **Salida:** corte en 532 («bendijo»), que cubre el cambio de base (sin el niño → con el niño).

**P5 · lo tomó en brazos · 532–567** · L05 («…bendijo a Dios:»)
- **Fondo y figuras:** FT en capas. `simn/s1`, ancla (810, 2950), **k 2,68**: `miran` 532 · `se-miran` 547 («Dios»: José y María se miran, maravillados, 2:33). Caras en y ≈ 830–1210; los cortes laterales de la hoja quedan fuera (x ≈ −127…1205).
- **Cámara:** pull-out leve `z` 1,20 (810, 1680) → 1,15 (810, 1620).
- **Ambiente:** `dust` en la luz; la luz cálida vuelve a subir sobre el niño (0,2 → 0,35).
- **Textos:** el subtítulo de L05 sigue arriba hasta 556.
- **Sonido:** M15.
- **Salida:** corte en 568 («Ahora»), a plano más cerrado.

**P6 · la cita · 568–783** · L06 (cita Lc 2:29-30)
- **Fondo y figura:** FT en capas con `bg.blur` 6. `simb/s1`, ancla (830, 2950), **k 2,25**: `mira` 568 · `alza` 605 («despides») · `paz` 637 («paz») · `vuelve` 709 («porque»: vuelve a mirar al niño), sostenido. Cara en y ≈ 590–1010; el niño a la derecha, en ≈ (800–850, 1120) de pantalla.
- **Cámara:** push-in lento `z` 1,30 (760, 1772) → 1,38 (800, 1790), sin cámara en mano. La cabeza (el manto) queda bajo y ≈ 490.
- **Ambiente:** `lights` cálida sobre los dos que late suave en «paz» (637) y en «salvación» (747); `sparkle` escaso y lento alrededor de la luz (count ~12); `dust` dorado.
- **Textos:** **cita** «Ahora, Señor, despides a tu siervo en paz, conforme a tu palabra; porque han visto mis ojos tu salvación» · **Lc 2:29-30**, 568–783, arriba (y ≈ 220–470, tres o cuatro renglones; la referencia debajo, a la derecha), palabra por palabra con los tiempos de §7. Sin subtítulo aparte.
- **Sonido:** M15 crece en la cita y queda arriba en el silencio 769–790.
- **Salida:** corte en 784.

**P7 · llegó Ana · 784–933** · L07
- **Fondo y figura:** FT en capas, la columnata. `ana/s1`, ancla de (520, 2900) a (640, 2900) en 784–840 (llega, con `bob` leve), **k 2,33**: `llega` 784 · `asombro` 816 («Ana») · `sonrie` 876 («que no se apartaba»), sostenido. Mira arriba a la derecha (hacia el niño, fuera de cuadro). Cara en y ≈ 675–1025; figura en x ≈ 0–820.
- **Cámara:** paneo corto que la acompaña `z` 1,15 (740, 1600) → (880, 1600).
- **Ambiente:** `shaft` de sol entre las columnas con `dust` (`behind`); `handheld` 2 desde 840 (cuando la cámara se detiene).
- **Textos:** subtítulos arriba: «En ese momento llegó Ana,» 790–838; «una viuda muy anciana que no se apartaba del templo.» 840–927 (la cabeza empieza en y ≈ 625).
- **Sonido:** S07 un par de pasos suaves 784–820; M15 se reanima.
- **Salida:** corte en 934.

**P8a · daba gracias · 934–970** · L08 («Daba gracias a Dios»)
- **Fondo y figura:** FT en capas. `ana/s1` `gracias` 934 (rostro alzado, manos abiertas), misma ancla (640, 2900) y k 2,33.
- **Cámara:** pull-out `z` 1,15 (880, 1600) → 1,10 (850, 1560).
- **Ambiente:** `lights` cálida que sube sobre su cara; `dust`.
- **Textos:** subtítulo «Daba gracias a Dios» 936–970, arriba.
- **Salida:** corte en 971.

**P8b · hablaba del niño · 971–999** · L08 («y hablaba del niño»)
- **Fondo y figura:** FT en capas. `ana/s2`, ancla (640, 2900), k 2,33: `vuelve` 971 · `senala` 987 («niño»: la mano abierta hacia la izquierda; las puntas de los dedos de la celda quedan fuera, x < 0).
- **Cámara:** `z` 1,10 (850, 1560) → 1,12 (830, 1560).
- **Ambiente:** `dust`; `handheld` 2.
- **Textos:** subtítulo «y hablaba del niño a todos los que esperaban.» 973–1036, arriba (sigue en P8c).
- **Salida:** corte en 1000 («todos»).

**P8c · a todos los que esperaban · 1000–1059** · L08 («a todos los que esperaban.»)
- **Fondo y figuras:** FT en capas (`bg.blur` 3). `gente/s1`, ancla (810, 2950), **k 3,25**: `escuchan` 1000 · `sonrien` 1016 («esperaban») · `sonrien-blink` 1040–1042 · `sonrien`. Caras en y ≈ 740–1170; los cortes laterales del grupo quedan fuera (x ≈ −213…1293). Miran arriba a la derecha (hacia Ana).
- **Cámara:** push-in `z` 1,10 (810, 1571) → 1,15 (810, 1600).
- **Ambiente:** `dust` dorado; `lights` cálida sobre las caras que crece hacia la salida.
- **Textos:** subtítulo de P8b hasta 1036, arriba; **«Lc 2:38»** pequeño 1007–1050, arriba a la derecha (opción 9).
- **Sonido:** S15 murmullo sube un poco y se va con la salida; M15 abre.
- **Salida:** **disolvencia de luz** 1050–1062: un tinte cálido en `screen` sube a 0,6 en 1056 y baja en M2; cubre el corte en 1060 sin superponer caras.

**M2 · remate y bucle · 1060–1199** · L09
- **Fondo:** FM en capas (`l0` 0,6 · `l1` 1,0), luz cálida pintada (sin tinte frío).
- **Calendario:** **CAL** (`props/calendario.png`), reflejado en horizontal, clavo (511, 84) sobre el clavo pintado (430, 430), **k 0,63** (mismo ancho de papel que en M1), pegado a `l0` (p 0,6). Colgado y quieto, con `sway` de 0,5° y periodo 120 (el cordel).
- **Manos (`props/mano-s2/`):** ancla (630, 2640), **k 1,55**, sobre la mesa (`l1`): `abre` 1060 · `apoya` 1094 («cerca») · `junta` 1114 («nunca») · `sostiene` 1144 («perdido»). Los puños cortados quedan bajo el borde visible (y ≥ 2473 del lienzo; el borde visible está en ≤ 2468).
- **Cámara:** **tilt** `z` 1,30 de (620, 985) (el calendario, a la izquierda) a (640, 1500) en 1060–1100; push-in leve a `z` 1,35 (640, 1520) 1100–1199, con un acento de 6 cuadros en 1114 (salto `apoya` → `junta`). Al final: calendario en y ≈ 130–800 de pantalla, Biblia en y ≈ 1375–1890.
- **Ambiente:** `dust` en el haz de la ventana; la luz de la ventana late muy poco; `handheld` 2 desde 1100.
- **Texto:** frase remate **«Esperar cerca de Dios nunca es tiempo perdido.»** 1080–1199, palabra por palabra con L09 (Esperar 1080, cerca 1095, de 1101, Dios 1108, nunca 1114, es 1129, tiempo 1136, perdido 1144), en dos renglones en la **banda media** (y ≈ 900–1150, entre el calendario y la Biblia), sin subtítulo aparte y con estilo distinto del de la cita.
- **Sonido:** M15 resuelve 1060–1190; S21 `s21-paginas-libro-640957` en 1062 (abre la Biblia); S24 reloj de pared muy bajo; S34 `s34-pajaros-alba-53470` muy bajo por la ventana.
- **Cierre · 1170–1199:** sting de ~1 s (`audio/sfx/ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre M2, sin fundido a negro. El bucle vuelve a M1: la misma pared, el calendario que se cuelga.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, un texto, un cambio de luz o un movimiento de cámara. Los huecos más largos: P4a 336–413 (2,6 s, cubierto por el tilt y la parallax del santuario), P6 637–709 (2,4 s, la cita entra palabra por palabra) y P7 876–933 (1,9 s, con el subtítulo y la cámara en mano).

**Tres movimientos por plano** (cámara · figura · ambiente): M1 push-in · mano · polvo y luz; P2–P3 push-in · parpadeo y poses · haz, polvo y luz del Espíritu; P4a tilt · (gente pintada, sin figura animada: ver §8) · polvo y destellos; P4b push-in y paneo · JMN que entra · polvo; P4c acentos · poses · polvo y luz; P5 pull-out · poses · luz; P6 push-in · poses · luz, destellos y polvo; P7 paneo · Ana que llega y poses · haz y polvo; P8a–c pull-out o push-in · poses y parpadeo · luz y polvo; M2 tilt · manos · polvo, luz y el cordel del calendario.

## 8. Pendientes y riesgos

- **Aprobación de §4:** hecha el 2026-12-02 («Apruebo las 12»). Las piezas están en `animatic` y el gate `ready-for-plan` es efectivo para el animatic.
- **«Si Meón» en L02:** sin hueco en los tiempos, pero falta confirmarlo de oído; si suena partido, se regenera solo L02.
- **P4a sin figura animada:** el plano de 2,8 s solo tiene la gente pintada. Cumple con el tilt, la parallax y el ambiente; si se quiere figura, se puede adelantar la entrada de JMN al final del tilt (sin arte nuevo).
- **La pareja pintada en la puerta de FT** podría leerse como José y María antes de tiempo en P4a; JMN la tapa en P4b. Si molesta, `blur` local o un encuadre que la deje fuera.
- **Boca de Simeón:** entreabierta en la base, SIM-S1 y SIM-S2 (observación aceptada). Se revisa en el render que no parezca que habla durante la cita (en P6 se usa SIMB, con la boca cerrada).
- **MANO-S1 reflejada:** el calendario y el anillo quedan invertidos; CAL en M2 se refleja igual para que coincida. Comprobar en el render que el clavo de la hoja cae exacto sobre el pintado y que no se ven dos clavos.
- **Cortes al límite:** SIMB en P6 deja su borde cortado a x ≈ 1083–1086 de pantalla (justo fuera); si en el render asoma, se corre el ancla 10 px a la derecha.
- **Resolución:** hojas de 512 × 768 / 627 × 627 y fondos de 941 × 1672 ampliados: blandos en planos medios. Sirve para el animatic; para el video final, ampliar y procesar de nuevo.
- **Sonido:** sin tórtolas (no hay efecto registrado); los efectos se clasificaron por título y no se escucharon (`docs/youtube/MUSICA.md` §10–§11). No se usa M06 (IA).
- **Voz:** completar en [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Bases compartidas con HIST-010:** `JMN` (y las referencias de José y María) no se tocan; si cambian en HIST-010, se regeneran aquí `SIMB` y `SIMN`.
- **Portada (C):** solo la guía. Se compone en Remotion al cerrar (`ismv-cerrar`).
