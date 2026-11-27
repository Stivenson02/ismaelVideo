# Plan de producción — HIST-008

**Historia:** Zaqueo: el día que Jesús se invitó a su casa (Eco para la semana de Navidad)
**Documento fuente:** `docs/episodes/08-zaqueo.md`, con el brief «Preparación para plan» (gate del 2026-11-27).
**Estado:** `plan-approved` (2026-11-27, la persona: «Apruebo, ejecútalo»).
**Objetivo:** `animatic` audiovisual de revisión, con las piezas aprobadas para animatic, la voz de Fish (Joss), música M15 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1380 cuadros (46,0 s)** = 1350 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `Zaqueo`, con el mismo formato de HIST-004:

- fondos como placa fija con movimiento de cámara (sin parallax en este animatic);
- hojas de sprites cortadas a 12 fps y ancladas a la voz medida;
- subtítulos, citas con su referencia y frase remate escrita;
- bucle con el gancho moderno y sting de ~1 s sin negro.

El animatic sirve para revisar ritmo, lectura en móvil, sincronía entre voz y gesto, el match cut de la silla al hueco de la multitud, el plano/contraplano de la llamada, la disolvencia luminosa y el bucle. **La fuente de los tiempos es la hoja de animación** (`docs/episodes/08-zaqueo-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros, salvo el desvío registrado en «Desvíos respecto de la hoja».

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Enfoque y guion v1 `script-approved` (2026-11-25), con las citas de Lc 19:5, 19:8 y 19:9 en RVR1960.
  - Artes A (2026-11-26). Jesús va con cara, sobrio y sin halo: quedó confirmado al aprobar el lote.
  - Piezas procesadas aprobadas para el animatic (2026-11-27, «Apruebo, sigue»), con los arreglos de la preproducción §4: MUL con `base-v2` (ya instalada como `multitud/base.png`), hueco de MULE abierto en Remotion, rama de ZQ-S2 fijada por desplazamiento en Y, 46 s sin recortes.
  - Voz medida (14 `*.words.json`) y hoja de animación por cuadro.
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; subtítulos sin tapar caras), `docs/technical/ANIMACION-POR-CAPAS.md` §6 y `docs/youtube/MUSICA.md` §10.
- **No se hace en este animatic:**
  - capas B de los fondos (parallax) ni la hoja PAR-S1 (la pareja va sostenida con respiración);
  - ampliar ×2 las hojas;
  - portada (C);
  - render de publicación (la composición `ZaqueoPublicacion` se registra, pero no se renderiza hasta que la persona apruebe la revisión);
  - copy de redes;
  - cambios al guion, a la voz o a las piezas;
  - publicación.

  No se modifica nada de HIST-001, HIST-002, HIST-004, HIST-006 ni HIST-007.

## Estado de assets y límites que el plan respeta

- **Fondos** (placas `…-full-reference.png`, sin capas; los `*.layers.json` traen `layers: []`):

  | ID | Carpeta en `public/assets/backgrounds/` | Lienzo | Planos |
  |---|---|---|---|
  | FN | `hist-008-mesa-navidad/` | 1440 × 2560 | M1, M9 |
  | FJ | `hist-008-calle-jerico/` | 1600 × 2400 | P2, P3a, P3b, P6a |
  | FS | `hist-008-sicomoro/` | 1440 × 2560 | P4, P5b, P6b |
  | FP | `hist-008-desde-el-arbol/` | 1440 × 2560 | P5a, P5c |
  | FC | `hist-008-casa-zaqueo/` | 1440 × 2560 | P7, P8 |

  - Se usa `bg.src` (un solo plano), como HIST-002. El zoom `z` de la hoja es **relativo a la cobertura**: en código, `zoom = z · coverZoom(lienzo, 1080 × 1920)`.
  - Los paneos se limitan con `clampToCover`: en FN, FS, FP y FC (1440 de ancho) la holgura horizontal a `z` 1,00 es de ±180 px; el paneo de P7 (+150) cabe. En FJ (1600 × 2400, cobertura por el alto) la holgura es ~±260 px; el paneo de P6a (−200 → +200) cabe con un `z` ≥ 1,00. Si un movimiento no cabe, se reduce, no se escala el arte.
  - Los fondos están ampliados ×1,53–1,56 desde el original: en el push-in de M9 (`z` 1,25) se verán blandos. Límite aceptado para el animatic.
- **Sprites** (`*.set.json`; ancla = centro inferior de la figura, compartida por todos los cuadros del set):

  | Set | Carpeta en `public/assets/` | Cuadro | Cuadros |
  |---|---|---|---|
  | ZQ-S1 | `characters/hist-008/zaqueo/s1/` | 512 × 768 | ansioso, parpadeo, empina, frustrado |
  | ZQ-S2 | `characters/hist-008/zaqueo/s2/` | 512 × 768 | cuelga, rodilla, impulsa, sentado |
  | ZQ-S3 | `characters/hist-008/zaqueo/s3/` | 512 × 768 | mira, sorpresa, yo, alegria |
  | ZQ-S4 | `characters/hist-008/zaqueo/s4/` | 512 × 768 | pecho, parpadeo, abre, da |
  | JE-S1 | `characters/hist-008/jesus/s1/` | 418 × 627 | camina, levanta, mira, parpadeo, llama, sostiene |
  | MUL-S1 | `characters/hist-008/multitud/s1/` | 627 × 627 | reojo, cuchichean, senalan, niegan |
  | MANO | `props/hist-008/mano-plato/` | 512 × 768 | entra, baja, apoya, plato |

  - Un medio cuerpo de ~1150–1250 px en pantalla da `k` ≈ 1,6–1,7 en las hojas de 512. Se ven blandos: límite aceptado.
  - Para que Zaqueo tenga la misma escala entre P3a y P3b, y entre P5b y P6b, `k` se calcula con la altura del `bbox` de cada set.
- **Bases sueltas:** `zaqueo/espalda.png` y `jesus-zaqueo/base.png` (1024 × 1536), `multitud/base.png` y `multitud/espalda.png` (1254 × 1254). `jesus/base.png` y `zaqueo/base.png` no salen en pantalla (son diseño).
- **Avisos aceptados** (preproducción §3): `empina` de ZQ-S1 cambia de escala (se tapa con un empujón de cámara); `alegria` de ZQ-S3 y `llama` de JE-S1 se redibujan, pero caen después de un corte; MUL-S1 se redibuja en cada cuadro (va con paneo); en `reojo` la mujer del manto índigo mira a la derecha; la mesa de PAR es redonda y alta, distinta de la de FC; en MANO la mano desaparece de golpe al pasar a `plato` (fundido de 4 cuadros).
- **Audio:**
  - 14 MP3 de Fish, voz Joss (2026-11-26). Permiso de voces públicas dado por resuelto por la persona; falta anotar modelo y plan en `08-zaqueo-voz.md` (no bloquea).
  - Música M15 `audio/music/m15-nostalgia-autumn-memory-165948.mp3` (registrada).
  - Efectos de `audio/sfx/terceros/` (Pixabay, registrados en `MUSICA.md` §10, **sin escuchar**). Esa carpeta está fuera de git: el render solo funciona en esta máquina.
  - Sting `audio/sfx/ismael-outro-sting-short.wav` (ya existe, de HIST-004).
- La composición lleva la etiqueta «ANIMATIC DE REVISIÓN»; `ZaqueoPublicacion` es la misma sin etiqueta.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra.

| Clip | Archivo `08-zaqueo-…` | Entra | Última palabra | Corta en | Plano |
|---|---|---:|---:|---:|---|
| L01 | `L01-gancho-silla.mp3` | 0 | 62 | 68 | M1 |
| L02 | `L02-gancho-invitar.mp3` | 78 | 142 | 148 | M1 |
| L03 | `L03-puente.mp3` | 160 | 221 | 227 | P2 |
| L04 | `L04-conflicto.mp3` | 235 | 364 | 370 | P3a |
| L05 | `L05-multitud.mp3` | 378 | 483 | 489 | P3b |
| L06 | `L06-arbol.mp3` | 495 | 547 | 553 | P4 |
| L07 | `L07-llamada.mp3` | 559 | 690 | 696 | P5a |
| L08 | `L08-cita-lc19-5.mp3` | 706 | 833 | 839 | P5b–P5c |
| L09 | `L09-murmuran.mp3` | 851 | 881 | 887 | P6a |
| L10 | `L10-baja.mp3` | 893 | 970 | 976 | P6b–P7 |
| L11 | `L11-cita-lc19-8.mp3` | 984 | 1083 | 1089 | P7 |
| L12 | `L12-respuesta.mp3` | 1099 | 1136 | 1142 | P8 |
| L13 | `L13-cita-lc19-9.mp3` | 1148 | 1200 | 1206 | P8 |
| L14 | `L14-remate.mp3` | 1226 | 1310 | 1316 | M9 |

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara y los sonidos de cada plano están en la hoja (§7 de la preproducción) y se copian tal cual a `shots.ts` y `sound.ts`.

| # | Tramo | Cuadros | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** M1 | 0–159 | L01, L02 | FN. Título «La silla vacía»; burbujas «¿Lo invitamos?» (52) y «Mejor no.» (104) | Push-in `z` 1,00 → 1,15 hacia la silla (0–150). **Match cut** en 160: el hueco frente a la silla → el hueco entre la gente, en la misma posición y escala |
| 2 | **Puente** P2 | 160–234 | L03 | FJ; MULE partida en dos mitades separadas ~200 px; ZQE en el borde derecho, delante. «Lucas 19» | Push-in 1,00 → 1,05. Corte con cambio de eje en 235 |
| 3 | Conflicto P3a | 235–377 | L04 | FJ; ZQ-S1 a la izquierda (`ansioso`, `parpadeo` 300–302); MUL-S1 `reojo` a la derecha, en primer término y cortada por el borde | Deriva `x` 0 → +30; paneo −120 hacia las miradas en 328 («despreciado», 12 cuadros). Corte |
| 4 | Conflicto P3b | 378–494 | L05 | FJ; MUL base en primer término, recortada abajo, duplicada y volteada; Zaqueo detrás: `ansioso` → `empina` 394 (sube 40 px en 6 cuadros) → `frustrado` 458 | Empujón de cámara de 4 cuadros en 394; tilt arriba 394–410 y vuelta 458–470. **Corte por acción** |
| 5 | Giro 1 P4 | 495–558 | L06 | FS; ZQ-S2 de cuerpo entero con la rama del sprite sobre la rama de FS: `cuelga` → `rodilla` 508 → `impulsa` 521 (−179 px de celda) → `sentado` 533 (−190 px) | Tilt arriba ~300 px (495–540). **Corte por mirada** |
| 6 | Giro 1 P5a | 559–705 | L07 | FP; JE-S1 en el claro: `camina` (sube ~2 px por cuadro) → se detiene 596 → `levanta` 619 → `mira` 633 → `parpadeo` 650–652 → `mira` | Fija hasta 640; push-in 1,00 → 1,10 (640–705). **Silencio súbito** en 596. Contraplano |
| 7 | Cita P5b | 706–733 | L08 («Zaqueo,») | FS; ZQ-S3 sentado en lo alto: `mira` → `sorpresa` 712 → `yo` 722 | Fija. Entra la cita Lc 19:5. Contraplano |
| 8 | Cita P5c | 734–850 | L08 (resto) | FP; JE-S1 `mira` → `llama` 741 → `sostiene` 760 | Push-in 1,10 → 1,16, acento en 804 («pose»). M15: primera nota en 776 («hoy»). **Puente de audio** (S08 entra en 835) |
| 9 | Giro 2 P6a | 851–892 | L09 | FJ; MUL-S1 de frente: `cuchichean` → `senalan` 864 → `niegan` 878 | Paneo `x` −200 → +200. El murmullo sube y se corta seco en 892 |
| 10 | Giro 2 P6b | 893–937 | L10 («Pero Zaqueo bajó feliz,») | FS; ZQ-S3 `yo` → `alegria` 909; desde 925 baja +60 px | Fija. **Corte de elipsis** al interior de la casa |
| 11 | Cita P7 | 938–1098 | L10 (resto), L11 | FC; ZQ-S4 de pie, cofre detrás a la derecha: `pecho` → `parpadeo` 976–978 → `pecho` → `abre` 1022 → `da` 1058 | Push-in 1,00 → 1,06 (938–980); paneo +150 hacia el cofre (1058–1090). Monedas en 1062. Corte |
| 12 | **Revelación** P8 | 1099–1215 | L12, L13 | FC en encuadre cerrado; PAR sostenida con respiración, su mesa en el borde inferior y la mesa de FC fuera de cuadro; brillo de lámpara opcional | Push-in 1,00 → 1,05, acento en 1171 («salvación»). M15 abre en 1148. **Disolvencia luminosa** 1206–1215: la lámpara → las luces de Navidad |
| 13 | **Remate** M9 | 1216–1349 | L14 | FN; MANO sobre el hueco frente a la silla: `entra` → `baja` 1224 → `apoya` 1232 → fundido a `plato` 1250–1254. Sombra del plato en Remotion. Frase remate escrita 1226–1349 | Push-in 1,15 → 1,25 hacia el plato (1216–1340). Plato que se apoya en 1234 |
| 14 | **Sting** | 1350–1379 | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre el último cuadro de M9, sin negro | El bucle vuelve a M1, con la silla otra vez sin plato |

**Nadie habla en cuadro.** Las tres citas las dice el narrador; Jesús y Zaqueo tienen la boca cerrada y no se anima ninguna boca.

### Piezas que necesitan un ajuste en código (sin arte nuevo)

- **MULE partida (P2):** dos `PropLayer` sobre la misma imagen `multitud/espalda.png` (1254 × 1254), con `crop` x 0–608 (el viejo y la mujer) y x 608–1254 (el joven y la mujer mayor), separadas ~200 px en pantalla. El hueco queda en la misma posición y escala que el hueco frente a la silla al final de M1. El corte recto por debajo de la cadera va fuera de cuadro.
- **ZQ-S2 con la rama quieta (P4):** en lugar de `spriteArts` sin cambios, los `arts` de `impulsa` y `sentado` llevan el ancla desplazada en Y (+179 y +190 px de celda, el equivalente a subir la figura 179 y 190 px) para que la rama del sprite quede fija sobre la rama de FS. El `s2.set.json` no se toca. Si se notan dos ramas, se encuadra más cerrado (preproducción §8).
- **MUL base duplicada (P3b):** dos `FigureLayer` con el mismo arte, uno con `flip`, a distinta escala, para que parezca más gente.
- **ZQ-S1 `empina` (P3b):** subida `y` −40 px en 6 cuadros y empujón de cámara de 4 cuadros (zoom +0,02 y vuelta) en 394.
- **MANO (M9):** el paso de `apoya` a `plato` usa `dissolve: 4` del `FigureLayer`. La sombra del plato es una elipse oscura difusa debajo, en la composición.
- **Lámpara de P8 (opcional):** una `Light` cálida con opacidad de `flicker()` sobre la lámpara dibujada de FC; si cae fuera del encuadre cerrado, se omite. No se usa `props/hist-004/oil-lamp/` como figura.
- **Disolvencia luminosa P8 → M9:** M9 entra con `crossfadeIn` de 10 cuadros (1206–1215) y un destello cálido (`Light` o `Tint` en modo `screen`) que sube y baja en esos cuadros. Las caras de PAR se desvanecen bajo el destello; M9 no tiene caras.

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, nunca de la transcripción automática («saqueo», «bajo», «Jerico»). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos de la narración** (cuadro de entrada, por la palabra medida):
  - 0 «En la cena de Navidad hay una silla vacía.» · 78 «Es la de alguien a quien todos dejaron de invitar.»
  - 160 «En Jericó, ese era Zaqueo.»
  - 235 «Jefe de los cobradores de impuestos,» · 296 «rico… y despreciado por todos.»
  - 378 «Quería ver a Jesús,» · 410 «pero era pequeño, y la multitud no lo dejaba pasar.»
  - 495 «Así que corrió y se subió a un árbol.»
  - 559 «Jesús se detuvo justo ahí,» · 619 «miró hacia arriba y lo llamó por su nombre:»
  - 851 «Todos murmuraban.»
  - 893 «Pero Zaqueo bajó feliz,» · 938 «se puso de pie y dijo:»
  - 1099 «Y Jesús le respondió:»
- **Citas** (otro estilo, entre « », con la referencia; sin subtítulo aparte):
  - 706–845: «Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa» · Lc 19:5. Cruza el corte P5b → P5c sin moverse.
  - 984–1094: «He aquí, Señor, la mitad de mis bienes doy a los pobres» · Lc 19:8 (fragmento, como lo dice el guion).
  - 1148–1210: «Hoy ha venido la salvación a esta casa» · Lc 19:9 (fragmento).
- **Otros textos:**
  - Título «La silla vacía», 0–80, en la franja alta, por debajo de los 250 px.
  - Burbujas de chat sin nombres ni fotos: «¿Lo invitamos?» en 52 y «Mejor no.» en 104, hasta 159, con el aviso S14 bajo.
  - «Lucas 19», 166–228.
  - Frase remate «Jesús no esperó a que Zaqueo cambiara para entrar a su casa.», 1226–1349, sin subtítulo aparte. Es aplicación: estilo de remate, no de cita.
- **Colocación (subtítulos sin tapar caras):**

  | Plano | Posición | Por qué |
  |---|---|---|
  | M1, M9 | Banda media-alta (y ≈ 560–760), bajo el título | La silla y el plato están en el tercio inferior; no hay caras |
  | P2, P5a, P6a, P6b | Abajo, línea base en y ≈ 1250 | Gente de espaldas (P2); caras de FP en los bordes; caras de la multitud y de Zaqueo en el tercio medio |
  | P3a, P7, P8 | Abajo (y ≈ 1250), sobre el pecho o la mesa | Las caras quedan en el tercio superior del medio plano |
  | P3b, P4 | Arriba (y ≈ 280–420) | Caras de la multitud en primer término abajo; Zaqueo sube hacia el centro |
  | Citas Lc 19:5 (P5b–P5c) | Arriba (y ≈ 280–560) | Jesús en el claro central; Zaqueo en lo alto de FS se encuadra por debajo |
  | Citas Lc 19:8 y 19:9 (P7, P8) | Abajo (y ≈ 1100–1250) | Las caras van arriba |

  Ningún texto entra en las franjas de 250 px arriba, 670 px abajo ni 120 px a la derecha. Si en la revisión de fotogramas un texto tapa una cara, se mueve a la otra banda.

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 14 clips y los efectos de la tabla de sonido existen en sus rutas. Las 14 transcripciones ya coinciden con el guion (preproducción §6); si al ejecutar un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.
- Los efectos no se han escuchado. Al ejecutar se colocan con volúmenes bajos y se anotan para que la persona los oiga en el render; las risas S15 (enlatadas) van muy bajas y filtradas por volumen, o se omiten si no hay forma de comprobarlas.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/zaqueo/story.ts` con:
  - `clips` (archivo, inicio y duración según la tabla de medición);
  - `SCENE_FRAMES` = 1350, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1380;
  - los beats `hook`, `bridge`, `conflict`, `crowd`, `climb`, `call`, `quote519`, `murmur`, `down`, `give`, `reveal`, `closing` y `sting`, con su narración literal y su referencia;
  - `captions`, `quotes` (texto, referencia, entrada y salida) y `onScreen` (título, burbujas, «Lucas 19», frase remate), con los cuadros de «Textos en pantalla».
- Solo texto, tiempos y referencias; ninguna decisión visual. «Cobradores de impuestos», «bajó feliz» y «era pequeño» son paráfrasis y van como narración, no como cita.

### 3. `CODE`: planos (`shots.ts`)
- Crear `src/video/episodes/zaqueo/shots.ts` con los 13 planos (M1 a M9) como `LayeredShot`, según la hoja §7:
  - `bg.src` con la placa del fondo, `size` del lienzo y claves de cámara con `zoom = z · cover`;
  - sets como constantes TypeScript copiadas de cada `*.set.json` (tamaño, ancla y cuadros), sin leer JSON en el render, y `spriteArts()` de `src/video/stage/sprites.ts`;
  - los ajustes de «Piezas que necesitan un ajuste en código» (MULE partida, ancla desplazada de ZQ-S2, MUL duplicada, `empina`, `dissolve` de MANO, luz de P8, disolvencia luminosa);
  - `breathe` en las figuras sostenidas (ZQE, PAR, MUL base);
  - medio cuerpo con el ancla 40–90 px por debajo del borde inferior, para que no se vea el corte de cadera.
- Sin cambios en `src/video/stage/` (`layered.tsx`, `sprites.ts` y `camera.ts` ya tienen todo lo necesario). Si algo no se puede hacer sin tocarlos, se agrega de forma opcional y compatible, y se registra.

### 4. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/zaqueo/sound.ts` con la lista de efectos y música (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves), como `src/video/testimonios/lucia-dios-no-me-solto/sound.ts`:

  | Cuadros | Pista | Nivel orientativo |
  |---|---|---|
  | 0–159 y 1216–1349 | S15 `s15-gente-interior-murmullo-22783.mp3` (cena lejana) | 0,05–0,08 |
  | 0–159 | S12 `s12-cubiertos-tenedor-169735.mp3` | 0,10 |
  | 0–159 (opcional) | S15 `s15-risas-de-programas-468064.mp3`, un trozo | ≤ 0,04 |
  | 52 y 104 | S14 `s14-entrada-app-notification.mp3` | 0,15 |
  | 160–596 | S08 `s08-murmullo-ferry-72366.mp3`, se corta en 596 | 0,10–0,14 |
  | 235–377 | S07 `s07-pasos-suaves-02-68341.mp3` | 0,08 |
  | 485–500 | S07 `s07-pasos-461702.mp3` (carrera, J-cut) | 0,15 |
  | 508, 521 | S20 `s20-hojas-romper-81407.mp3`, corto | 0,12 |
  | 533 | S20 `s20-hojas-crujir-89419.mp3`, un trozo | 0,10 |
  | 835–892 | S08 `s08-multitud-preocupada-90368.mp3`, sube y se corta seco en 892 | 0,12 → 0,22 |
  | 776–1316 | M15 `m15-nostalgia-autumn-memory-165948.mp3`: entra baja en 776, casi a cero en P6a, vuelve en P6b, abre en 1148 y resuelve hacia 1316 | 0,10 → 0,02 → 0,12 → 0,22 → 0 |
  | 1062 | S16 `s16-monedas-coin-spill-105867.mp3`, un tintineo recortado | 0,12 |
  | 1234 | S12 `s12-golpe-corto-suave-44138.mp3` (plato) | 0,18 |

  - La voz va siempre al frente (volumen 1). No se usan S17 ni `s12-plato-roto-101816.mp3`.
  - Los niveles son un punto de partida: se ajustan en la ejecución para que la voz se entienda.

### 5. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/zaqueo/Composition.tsx`, con la misma estructura que `src/video/episodes/juda-tamar/Composition.tsx`:
  - 13 `Sequence` visuales con `LayeredShotView`, 14 `Audio` de voz (cada uno recortado con `durationInFrames`) y las pistas de `sound.ts`;
  - capa de textos: subtítulos, citas con referencia, título, burbujas, «Lucas 19» y frase remate, con la colocación de la tabla;
  - las burbujas copian el componente `Bubbles` de HIST-004 dentro de la composición de Zaqueo (no se importa ni se cambia el de HIST-004, que no está exportado);
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - `IsmaelSting` en 1350–1379.
- Modificar `src/video/Root.tsx`: agregar dentro de `Folder "Instagram"` las composiciones `Zaqueo` y `ZaqueoPublicacion` (`review: false`), las dos de 1380 cuadros, 30 fps, 1080 × 1920.
- Modificar `package.json`: agregar `render:zaqueo` (salida `public/videos/ismael-008-zaqueo-review-01.mp4`) y `render:zaqueo-publicacion` (salida `public/videos/ismael-008-zaqueo-publicacion.mp4`; no se ejecuta en este plan).
- Sin dependencias nuevas.

### 6. `DOCS`: catálogo
- Registrar en `docs/ASSET-CATALOG.md` las piezas de HIST-008 (fondos, personajes, MANO), con estado `animatic` y sus límites. No se toca ninguna pieza.

### 7. `RENDER`
- Renderizar con `npm run render:zaqueo` y confirmar que el MP4 existe con 1380 cuadros. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 8. `REVIEW`
- Revisar los fotogramas 0, 52, 104, 150, 159, 160, 200, 300, 328, 394, 400, 458, 495, 521, 533, 558, 596, 633, 706, 722, 741, 804, 851, 878, 909, 937, 938, 1022, 1058, 1099, 1171, 1210, 1216, 1232, 1254, 1300, 1360 y 1379. En cada uno: bordes del fondo, salto de sprites, corte de cadera, rama de ZQ-S2, hueco de MULE, legibilidad de textos, caras sin tapar y zonas seguras.
- Comparar los cuadros 159 y 160 (match cut) y 1379 y 0 (bucle).
- Registrar en este plan la ejecución, los desvíos y lo no verificado. Siguiente paso: `ismv-revision HIST-008`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/zaqueo/story.ts`, `shots.ts`, `sound.ts`, `Composition.tsx` |
| Modificar | `src/video/Root.tsx` (composiciones `Zaqueo` y `ZaqueoPublicacion` en `Folder "Instagram"`), `package.json` (`render:zaqueo`, `render:zaqueo-publicacion`) |
| Crear (render) | `public/videos/ismael-008-zaqueo-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Ya hecho al planear | Previa visual: `src/app/historias/[code]/storyboards.ts` (escenas de HIST-008) |
| Sin cambios | `src/video/stage/*`, `IsmaelSting.tsx`, las composiciones de otras historias, los MP3 y los artes |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 1380 cuadros (46,0 s).
- Ningún plano muestra bordes del fondo, ni en paneos ni en push-in.
- Subtítulos, citas y frase remate iguales palabra por palabra al guion v1. Las citas se distinguen con « », otro estilo y su referencia (Lc 19:5, Lc 19:8, Lc 19:9).
- Los cortes de sprite caen en su palabra con ±2 cuadros: «Jesús» (394), «no» (458), «corrió» (508), «ahí» (596), «miró» (619), «desciende» (747, con `llama` en 741), «bajó» (909–911), «La mitad» (1022), «doy» (1058).
- Gancho: el primer fotograma se entiende sin sonido (mesa, silla vacía y título); el conflicto llega antes del segundo 3 («todos dejaron de invitar», ~3,4 s; ver Riesgos); el match cut se lee.
- La rama de ZQ-S2 no salta entre cuadros; el hueco de MULE casa con el de la silla.
- Ningún tramo pasa más de ~2,2 s sin un evento visual, salvo M9 1254–1350 (buscado, para leer la frase remate).
- Nada de texto en las franjas de seguridad y ningún subtítulo tapa una cara.
- El murmullo se corta en 596; la música entra en 776 y abre en 1148; el sting no pasa por negro y el bucle vuelve a M1.
- La etiqueta de animatic se ve en `Zaqueo` y no existe en `ZaqueoPublicacion`.
- El MP4 existe en la ruta indicada. Las demás composiciones no cambian.

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de 46 s y el bucle;
- el match cut, el plano/contraplano de la llamada y la disolvencia luminosa;
- que los gestos (P3b, P4, P5b, P7) se lean sin saltos que distraigan;
- el tono de Jesús (sobrio, sin halo) y de Zaqueo (sin caricatura);
- los efectos, que todavía nadie ha escuchado;
- la lectura de textos y citas.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-008?vista=storyboard`) permite anotar ajustes por escena antes de ejecutar.

## Desvíos respecto de la hoja

- **Título del gancho:** la hoja lo pone en 4–80; el plan lo muestra desde el cuadro 0 (0–80), como se hizo en HIST-004, para que el primer fotograma y el bucle se entiendan sin sonido. No cambia ningún otro tiempo.

## Riesgos, supuestos y puntos de parada

- **Duración:** 46,0 s, por encima de la guía de 30–45 s; aprobado por la persona sin recortes.
- **Conflicto del gancho:** «dejaron de invitar» llega hacia 3,4–4,4 s, algo después de los 3 s de la guía; lo sostienen la imagen de la silla vacía y las burbujas (52 y 104). Se revisa en el render.
- **Resolución:** hojas y fondos se verán blandos (límite aceptado del animatic). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %; no se interpola.
- **ZQ-S2:** si el desplazamiento no deja la rama quieta o se notan dos ramas, se encuadra más cerrado; no se regenera arte.
- **PAR:** si la mesa redonda de PAR choca con la sala de FC, se cierra más el encuadre o se oscurece el fondo alrededor.
- **Efectos sin escuchar y risas enlatadas:** pueden sonar mal; se dejan bajos y se marcan para la revisión.
- **Render local:** los efectos y la música están fuera de git; el render solo funciona en esta máquina.
- **Video final:** este plan no lo cubre. Según el checklist, faltan las capas B, PAR-S1, las hojas ampliadas ×2 y la portada. HIST-004 se publicó con su animatic aprobado; si HIST-008 hará lo mismo, lo decide la persona.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte, cambiar la voz o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-11-27, la persona: «Apruebo, ejecútalo»). Ejecutado el mismo día (ver «Registro de ejecución»). El episodio **no** está aprobado: el animatic espera la revisión de la persona.

## Registro de ejecución (2026-11-27, `ismv-ejecute HIST-008`)

**Resultado:** animatic `review-01` renderizado: `public/videos/ismael-008-zaqueo-review-01.mp4` (1080 × 1920, 30 fps, H.264 + AAC, **1380 cuadros, 46,0 s, 51,4 MB**). Hoja de contacto de 16 cuadros en `art-inbox/hist-008/_review/review-01-contacto.png` (fuera de git).

**Tareas:**

1. `AUDIO`: los 14 clips, la música M15, los 11 efectos usados y el sting existen. Las 14 transcripciones dicen la frase de su línea (errores de la transcripción solo en «saqueo», «bajo», «Jerico»; el texto de pantalla sale del guion). No se regeneró nada.
2. `HISTORY`: `src/video/episodes/zaqueo/story.ts` (clips, 1350 + 30 = 1380 cuadros, 13 beats con narración y referencia, subtítulos, citas y textos en pantalla, del guion v1).
3. `CODE`: `shots.ts` con los 13 planos y los ajustes de código (MULE partida en x = 608 con hueco de 200 px; anclas de ZQ-S2 desplazadas +179/+190 px de celda; MUL base duplicada y volteada; empujón y tilt de `empina`; `dissolve: 4` de MANO; sombra del plato; disolvencia luminosa). Sets copiados de los `*.set.json`; `src/video/stage/` sin cambios.
4. `CODE`: `sound.ts` con 15 pistas (efectos y M15).
5. `CODE`: `Composition.tsx` (composición `Zaqueo`, con `Bubbles` copiado y adaptado de HIST-004, etiqueta «ANIMATIC DE REVISIÓN» y `IsmaelSting`); `Root.tsx` con `Zaqueo` y `ZaqueoPublicacion` en `Folder "Instagram"`; `package.json` con `render:zaqueo` y `render:zaqueo-publicacion` (este no se ejecutó). `tsc --noEmit` y `eslint` limpios.
6. `DOCS`: tres filas de HIST-008 en `docs/ASSET-CATALOG.md` (piezas, narración, música y efectos), en `animatic`.
7. `RENDER`: `npm run render:zaqueo`, tres pasadas (la tercera es la entregada).
8. `REVIEW`: se extrajeron y miraron los 38 cuadros de la lista, más 159/160, 507/508, 520/521 y 532/533 a tamaño completo.

**Arreglos hechos tras mirar los cuadros:**

- **Sting en negro:** M9 terminaba en 1350 y el sting caía sobre fondo negro. M9 sigue ahora hasta 1380 y el símbolo entra sobre la mesa, sin negro.
- **Cita Lc 19:5 sobre el pelo de Zaqueo (P5b):** Zaqueo baja 80 px en P5b y P6b.
- **«Lucas 19» casi invisible sobre el cielo:** más grande y con el degradado alto detrás.
- **Frase remate y subtítulos de M1 sobre las velas:** degradado medio más oscuro.
- **Efectos y música inaudibles:** con los niveles del plan (0,05–0,22) los ambientes quedaban a −50/−70 dBFS (los archivos no vienen normalizados). Se midió el RMS de cada archivo y se subieron los niveles (ambientes ≈ −44/−50 dBFS, M15 ≈ −40/−45, voz ≈ −21/−26). Además, `trimBefore` salta el silencio inicial de M15 (1,5 s: la primera nota cae en 776), cubiertos, monedas, hojas y el golpe del plato. Medido, no escuchado.

**Desvíos respecto del plan:**

- **Holgura de los fondos:** el plan suponía ±180 px horizontales en los fondos de 1440 × 2560 y ±260 en FJ a `z` 1,00; en realidad es 0 px y ±125 px (la cobertura la manda el alto). Los movimientos se ajustaron con algo más de zoom: P3a con `z` 1,05; P3b, P4, P5b y P6b con `z` 1,2; P6a con `z` 1,3 (paneo ±200 completo); P8 con `z` 1,3 → 1,365 (el ×1,05 del plan). **P7:** el paneo al cofre queda en +77 px con `z` 1,06 → 1,12 (el +150 no cabe sin acercar más la cara). `clampToCover` impide bordes en todos los casos.
- **Bandas de subtítulos:** la tabla del plan ponía P5a, P6a y P6b abajo; con las figuras a tamaño de medio cuerpo las caras caen en el tercio medio-bajo, así que esos tramos van **arriba** (como prevé el plan: «se mueve a la otra banda»). P3a también va arriba (el grupo en primer término tiene las caras abajo).
- **Risas S15 omitidas** (el plan lo permite si no se pueden comprobar). La cena lejana usa solo `s15-gente-interior-murmullo` y cubiertos.
- **Lámpara de P8 omitida:** queda detrás de la pareja en el encuadre cerrado (el plan lo prevé).
- **MANO:** el ancla del código es el centro del plato en `plato` (237, 548), no la del set, para apoyarlo en el hueco frente a la silla; el set no se toca.
- **Sombra del plato:** es el mismo dibujo de `plato` en negro y difuminado (no una elipse dibujada), y aparece al apoyarse.
- **Burbujas:** «¿Lo invitamos?» a la derecha y «Mejor no.» a la izquierda (dos personas del chat), sin nombres ni fotos.
- **Etiqueta de revisión:** «ANIMATIC DE REVISIÓN» (sin «voz temporal»: la voz es la de Fish aprobada).

**Comprobado en los cuadros:** sin bordes de fondo; sin cortes de cadera a la vista; la rama de ZQ-S2 casi quieta (salta ~10–20 px entre `rodilla` e `impulsa`, al ritmo del tilt; se leen dos ramas superpuestas, la fina del dibujo sobre la gruesa de FS); el hueco de MULE queda centrado (x 440–640) en el sitio del hueco de la silla; textos fuera de las franjas de seguridad; ningún subtítulo ni cita tapa una cara; citas con «», cursiva y referencia; frase remate escrita 1226–1349 antes del sting.

**No verificado / problemas conocidos:**

- **Nadie ha escuchado el render.** Los niveles salen de medir el RMS, no del oído; los efectos tampoco se habían escuchado nunca.
- **P7:** en `abre` y `da` (1022–1098) la mano abierta de Zaqueo queda en parte bajo la cita Lc 19:8 (no tapa la cara, sí el gesto).
- **P2 / match cut:** ZQE, de espaldas a la derecha, tapa al joven del grupo; la gente ocupa la mitad baja y la calle la alta. El hueco casa en posición con el de la silla, pero el hueco es más estrecho que la silla.
- **P5a/P5c:** Jesús va a medio cuerpo grande, más cerca de lo que sugeriría un punto de vista desde el árbol.
- **Bucle:** 1379 → 0 es un corte (con plato → sin plato, push-in → plano abierto), como pide el guion.
- Fondos y hojas blandos (límite aceptado del animatic); la placa de FN se ve blanda en el push-in de M9.
- El render solo funciona en esta máquina (música y efectos fuera de git).

**Siguiente paso:** que la persona vea el MP4 con sonido, a tamaño de móvil → `ismv-revision HIST-008`. No se renderizó `ZaqueoPublicacion`.

## Aprobación (2026-11-27)

La persona aprobó el animatic `review-01` («apruebo zaqueo, renderiza la versión de publicación») y lo publica con el arte del animatic; las piezas B quedan fuera. Versión de publicación: `npm run render:zaqueo-publicacion` → `public/videos/ismael-008-zaqueo-publicacion.mp4` (composición `ZaqueoPublicacion`, sin etiqueta de revisión).
