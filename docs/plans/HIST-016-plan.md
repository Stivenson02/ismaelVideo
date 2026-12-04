# Plan de producción — HIST-016

**Historia:** Simeón y Ana: la espera que valió la pena (Eco; primer Eco de 2027 y cierre de la serie de diciembre; publicación prevista: viernes 15 de enero de 2027, 5:00 p. m., según la ficha, movida el 2026-12-01 por la pausa de Ecos del 1 al 14 de enero).
**Documento fuente:** `docs/episodes/16-simeon-y-ana.md` (guion v1 `script-approved`, 2026-11-27) y `docs/episodes/16-simeon-y-ana-preproduccion.md` (hoja de animación §7; opciones de §4 aprobadas el 2026-12-02).
**Estado:** `plan-approved` (2026-12-02, la persona: «Apruebo, ejecútalo»), con las decisiones por defecto del plan.
**Objetivo:** `animatic` audiovisual de revisión, con las piezas de la preproducción (en `animatic`), la voz de Fish (Joss), la música M15 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1200 cuadros (40,0 s)** = 1170 de escenas con voz y remate + 30 del sting integrado sobre M2.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `SimeonYAna`, con el mismo formato de HIST-014 (María) y HIST-015 (Pastores):

- FM (casa de hoy) como **placa** con tinte frío en M1 y **en dos capas** (`l0` 0,6 · `l1` 1,0) en M2; FT (atrio del templo) **en dos capas** (`l0` 0,4 · `l1` 1,0) en todos los planos del templo;
- hojas de sprites cortadas en palabras (12 fps en doses) y ancladas a la voz medida; bustos anclados bajo el borde visible;
- la mano que cuelga el calendario (MANO-S1, **reflejada**) sobre el clavo pintado de FM, y en M2 el calendario suelto (CAL), reflejado igual y **pegado a la capa `l0`**;
- la luz del Espíritu Santo solo como luz cálida que baja (`lights` + `dust`), sin forma ni paloma;
- subtítulos, la cita Lc 2:29-30 (RVR1960, fragmento) palabra por palabra con su referencia, «Lc 2:38» pequeño y frase remate escrita;
- ambiente en cada plano (`EFECTOS-DE-AMBIENTE.md`) y `FilmGrain` una vez;
- bucle a la pared del calendario y sting de ~1 s sin negro.

El animatic sirve para revisar el ritmo, la lectura en móvil, la sincronía de voz y gesto, el barrido de luz de la casa al templo, la luz del Espíritu, el tilt del templo y la entrada de José y María, el silencio después de la cita, la llegada de Ana, la disolvencia de luz al presente y el bucle. **La fuente de los tiempos es la hoja de animación** (`16-simeon-y-ana-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros (salvo lo anotado en «Desvíos respecto de la hoja»).

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Historia, enfoque y guion v1 `script-approved` (2026-11-27, «Apruebo todo»), con la cita Lc 2:29-30 confirmada en RVR1960 (fragmento de 2:29-32, escrito seguido y en minúscula, sin cambiar palabras). «Movido por el Espíritu», «no se apartaba del templo», «daba gracias a Dios» y «hablaba del niño a todos los que esperaban» van como narración, no como cita.
  - Artes crudos (2026-11-27): 22 imágenes (14 A, 7 B, 1 C); observación aceptada: Simeón con la boca abierta en la base, SIM-S1 y SIM-S2.
  - Voz medida (9 `*.words.json`, Joss, 2026-12-01) y hoja de animación por cuadro (§7).
  - **Opciones por defecto de la preproducción §4, las 12, aprobadas el 2026-12-02 («Apruebo las 12»):** MANO-S1 reflejada en el clavo pintado; FM placa en M1 y capas en M2; CAL en M2; bustos anclados bajo el borde; corte P4b → P4c motivado por Simeón; SIM-S2 con `reconoce` y `extiende` como cambios de pose; ANA-S1/S2 con cambios en palabras; P8 en tres planos; «Lc 2:38» pequeño; luz del Espíritu sin forma; 40,0 s; sonido con M15 y sin tórtolas.
  - Reutilizada ya aprobada: la base `JMN` de HIST-010 (`characters/jose-maria-nino/base.png`).
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; rostros en el tercio central; subtítulos sin tapar caras; lo sobrenatural con sobriedad), `docs/technical/ANIMACION-POR-CAPAS.md` §6 y §8, `docs/technical/EFECTOS-DE-AMBIENTE.md` y `docs/youtube/MUSICA.md` §6, §10–§11. Remotion en el puerto **3101** (`remotion.config.ts`); nunca 3000 ni 3002.
- **No se hace en este animatic:**
  - hojas y fondos con más resolución (video final);
  - portada (C) y su `Still` (`SimeonYAnaCover`): al cerrar, con `ismv-cerrar`;
  - render de publicación (`SimeonYAnaPublicacion` se registra, pero no se renderiza hasta que la persona apruebe la revisión);
  - copy de redes; publicación;
  - cambios al guion, a la voz o a las piezas (si «Si Meón» de L02 suena partido, se regenera solo L02 en Fish, **fuera de este plan**, y se vuelve a medir).

  **No se toca** ningún arte (en particular `JMN` de HIST-010) ni nada de HIST-001 a HIST-015.

## Estado de assets y límites que el plan respeta

Todas las rutas se comprobaron al planear (2026-12-02): existen.

- **Fondos** (`public/assets/backgrounds/`):

  | ID | Archivos | Lienzo | Planos | Uso |
  |---|---|---|---|---|
  | FT | `hist-016-templo/hist-016-templo-l0.png`, `-l1.png` | 1620 × 2880 | P2–P8c | `planes`: `l0` (cielo, santuario y muros, p 0,4), `l1` (columnata, patio, muro y puerta, p 1,0) |
  | FM | `hist-016-casa-enero/hist-016-casa-enero-full-reference.png` | 1440 × 2560 | M1 | Placa (`bg.src`) con tinte frío |
  | FM | `hist-016-casa-enero/hist-016-casa-enero-l0.png`, `-l1.png` | 1440 × 2560 | M2 | `planes`: `l0` (pared, clavo, ventana y piso, p 0,6), `l1` (mesa y taza, p 1,0) |

  - `z` de la hoja es **relativo a la cobertura**: `zoom = z · coverZoom(lienzo, 1080 × 1920)` (FT 0,667; FM 0,750), como en María y Pastores.
  - **Holgura comprobada para cada clave y cada interpolación** (los rangos de §3 de la preproducción): todas las claves de §7 caben, y en los tramos que cambian de `z` (M1, P4b, P5, P8a) la trayectoria interpolada queda dentro del rango en todo el tramo (por ejemplo, P4b de (945, 1640) a `z` 1,20 hasta (960, 1560) a 1,35: el límite derecho crece ≈ 84 px por cada 15 px que avanza `x`). Las claves en el borde exacto (P4a 945, P4b 1020, P4c 704, P5 y 1680, P6 y 1772, P8c y 1571, M1 (576, 1024), M2 (620, 985)) quedan en el límite; `clampToCover` impide ver bordes aunque una easing se pase por décimas.
  - **Ninguna capa con `p > 1`**: no hay primer plano delante de las figuras. `l0` de FT no registró contra `full` (pintura nueva, solo se ve por el hueco de cielo de `l1`): se usa sin mover, como en HIST-014 y HIST-015.
  - Fondos ampliados desde 941 × 1672 (×1,72 FT, ×1,53 FM): blandos en los encuadres cerrados (FT a 1,38, FM a 1,35). Límite aceptado del animatic.
- **Sprites** (`*.set.json`; celdas de 512 × 768 o 627 × 627, se copian como constantes TypeScript, sin leer JSON en el render):

  | Set | Carpeta en `public/assets/` | Cuadros que se usan | Ancla |
  |---|---|---|---|
  | SIM-S1 | `characters/hist-016/simeon/s1/` | mira, mira-blink, escucha, esperanza | (258, 751) |
  | SIM-S2 | `characters/hist-016/simeon/s2/` | frente, ve, reconoce, extiende | (254, 752) |
  | SIMB-S1 | `characters/hist-016/simeon-nino/s1/` | mira, alza, paz, vuelve | (262, 757) |
  | SIMN-S1 | `characters/hist-016/simeon-familia/s1/` | miran, se-miran (**no** sonrien ni su parpadeo) | (316, 619), celda 627 × 627 |
  | ANA-S1 | `characters/hist-016/ana/s1/` | llega, asombro, sonrie, gracias | (252, 760) |
  | ANA-S2 | `characters/hist-016/ana/s2/` | vuelve, senala (**no** sonrie ni sonrie-blink) | (246, 748) |
  | GENTE-S1 | `characters/hist-016/gente/s1/` | escuchan, sonrien, sonrien-blink (**no** se-miran) | (314, 615), celda 627 × 627 |
  | MANO-S1 | `props/hist-016/mano-s1/` | sostiene, engancha, suelta (**no** sale) | (300, 727) |
  | MANO-S2 | `props/hist-016/mano-s2/` | abre, apoya, junta, sostiene | (254, 765) |

  - Archivos `<prefijo>-<cuadro>.png` (`s1-mira.png`, `mano-s1-engancha.png`…), como lee `spriteArts()`.
  - Saltos > 30 % con registro fallido aceptados como **cambios de pose en palabras** (§4, opciones 6 y 7): SIM-S2 `reconoce`/`extiende`, ANA-S1 `asombro`/`gracias`/`sonrie`, ANA-S2 `senala`, MANO-S1 y MANO-S2. No se generan intermedios.
- **Bases y props sueltos:** `characters/jose-maria-nino/base.png` (JMN, 1254 × 1254, ancla de código (627, 1253)); `props/hist-016/calendario.png` (CAL, 1024 × 1536, ancla de código = el clavo (511, 84)). No salen en pantalla: las bases SIM, ANA, SIMB, SIMN y GENTE (solo se usan sus hojas).
- **Audio:**
  - 9 MP3 de Fish, voz Joss (2026-12-01), `audio/narration/16-simeon-y-ana-L01-gancho.mp3` … `-L09-remate.mp3`. Permiso de voces públicas dado por resuelto; falta anotar modelo, ajustes y plan en `16-simeon-y-ana-voz.md` (no bloquea).
  - Música **M15** `audio/music/m15-nostalgia-autumn-memory-165948.mp3` (instrumental, no IA). **No** se usa M06 (IA).
  - Efectos de `audio/sfx/terceros/` (Pixabay, registrados, **sin escuchar**): S07 `s07-pasos-suaves-loseta-68342.mp3`, S15 `s15-gente-interior-murmullo-22783.mp3`, S18 `s18-sincopa-suave-47274.mp3`, S21 `s21-pergamino-crujir-57668.mp3` (papel) y `s21-paginas-libro-640957.mp3` (páginas), S23 `s23-golpes-madera-89420.mp3`, S24 `s24-reloj-pared-67047.mp3`, S34 `s34-pajaros-alba-53470.mp3`. Música y efectos están fuera de git: el render solo funciona en esta máquina.
  - **Ausente:** tórtolas (no hay efecto registrado; S10 no las sustituye). Se omiten.
  - Sting `audio/sfx/ismael-outro-sting-short.wav`.
- La composición lleva la etiqueta «ANIMATIC DE REVISIÓN»; `SimeonYAnaPublicacion` es la misma sin etiqueta.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra.

| Clip | Archivo `16-simeon-y-ana-…` | Entra | Última palabra | Corta en | Cuadros | Plano |
|---|---|---:|---:|---:|---:|---|
| L01 | `L01-gancho.mp3` | 0 | 146 | 152 | 152 | M1 |
| L02 | `L02-puente.mp3` | 168 | 214 | 220 | 52 | P2 |
| L03 | `L03-promesa.mp3` | 232 | 315 | 321 | 89 | P3 |
| L04 | `L04-templo.mp3` | 336 | 484 | 490 | 154 | P4a–P4c |
| L05 | `L05-brazos.mp3` | 500 | 550 | 556 | 56 | P4c–P5 |
| L06 | `L06-cita-lc-2-29-30.mp3` | 568 | 763 | 769 | 201 | P6 |
| L07 | `L07-ana.mp3` | 790 | 921 | 927 | 137 | P7 |
| L08 | `L08-gracias.mp3` | 936 | 1030 | 1036 | 100 | P8a–P8c |
| L09 | `L09-remate.mp3` | 1080 | 1158 | 1164 | 84 | M2 |

Palabras de referencia: las de §7 de la preproducción (se copian a `story.ts`). Pausas buscadas entre audios: barrido de luz (152–168), luz que baja (220–232), corte al gran plano (321–336), aire antes de la cita (550–568), **silencio después de la cita** (769–790) y disolvencia de luz al presente (1036–1080).

## Desglose temporal y visual

Cuadros globales a 30 fps (`to` exclusivo). Cortes de sprite, claves de cámara, ambiente y sonidos de cada plano: hoja §7, copiados a `shots.ts` y `sound.ts`.

| # | Tramo | Cuadros (s) | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** M1 | 0–159 (0,0–5,3) | L01 | FM placa con tinte frío. MANO-S1 reflejada: `sostiene` 0 · `engancha` 16 · `suelta` 40. Título «¿Todavía esperando?» 0–90 | Fija `z` 1,00 con acento 1,02 (16–22); push-in a 1,25 (58–159). **Barrido de luz** 146–175 |
| 2 | **Puente** P2 | 160–231 (5,3–7,7) | L02 | FT capas; SIM-S1 `mira`, `mira-blink` 196–198. «Lucas 2» 172–228 | Push-in 1,00 → 1,05. Sigue en P3 sin corte |
| 3 | Conflicto P3 | 232–329 (7,7–11,0) | L03 | FT; SIM-S1 `escucha` 238 · `esperanza` 290. Luz del Espíritu (desde 220) | Push-in 1,05 → 1,15. Corte |
| 4 | Giro P4a | 330–413 (11,0–13,8) | L04 | FT gran plano, **sin figura animada** (gente pintada) | **Tilt** `z` 1,20 del santuario al patio y la puerta. Sigue sin corte |
| 5 | Giro P4b | 414–471 (13,8–15,7) | L04 | FT; JMN entra desde la derecha (`bob`), tapa la pareja pintada | 1,20 → 1,35 y paneo. **Corte** motivado por Simeón |
| 6 | Giro P4c | 472–531 (15,7–17,7) | L04 + L05 | FT; SIM-S2 `frente` 472 · `ve` 478 · `reconoce` 494 · `extiende` 516 | Fija 1,15 con acentos de 6 cuadros en 494 y 516. Corte en «bendijo» |
| 7 | **Revelación** P5 | 532–567 (17,7–18,9) | L05 | FT; SIMN-S1 `miran` 532 · `se-miran` 547 | Pull-out 1,20 → 1,15. Corte en «Ahora» |
| 8 | **Cita** P6 | 568–783 (18,9–26,1) | L06 (Lc 2:29-30) | FT con `bg.blur` 6; SIMB-S1 `mira` 568 · `alza` 605 · `paz` 637 · `vuelve` 709. Cita 568–783; silencio 769–790 | Push-in lento 1,30 → 1,38. Corte |
| 9 | **Segundo pago** P7 | 784–933 (26,1–31,1) | L07 | FT columnata; ANA-S1 llega (x 520 → 640) · `asombro` 816 · `sonrie` 876 | Paneo 1,15 que la acompaña. Corte |
| 10 | P8a | 934–970 (31,1–32,4) | L08 | ANA-S1 `gracias` | Pull-out 1,15 → 1,10. Corte |
| 11 | P8b | 971–999 (32,4–33,3) | L08 | ANA-S2 `vuelve` 971 · `senala` 987 | 1,10 → 1,12. Corte en «todos» |
| 12 | P8c | 1000–1059 (33,3–35,3) | L08 | FT (`bg.blur` 3); GENTE-S1 `escuchan` 1000 · `sonrien` 1016 · parpadeo 1040–1042. «Lc 2:38» 1007–1050 | Push-in 1,10 → 1,15. **Disolvencia de luz** 1050–1062 |
| 13 | **Remate** M2 | 1060–1199 (35,3–40,0) | L09 | FM capas, luz cálida; CAL reflejado en `l0`; MANO-S2 `abre` 1060 · `apoya` 1094 · `junta` 1114 · `sostiene` 1144. Frase remate 1080–1170 | **Tilt** 1,30 del calendario a la mesa (1060–1100); push-in a 1,35 con acento en 1114 |
| 14 | **Sting** | 1170–1199 (39,0–40,0) | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre M2, sin negro | Bucle a M1: la misma pared y el calendario |

**Nadie habla en cuadro.** La cita la dice el narrador; Simeón no tiene boca animada (su boca entreabierta en SIM-S1/S2 es un gesto fijo, observación aceptada). En la cita (P6) se usa SIMB-S1, de boca cerrada. Lc 2:33 (se maravillaban) no se narra: se muestra con `se-miran` en P5.

### Piezas que necesitan un ajuste en código (sin arte nuevo ni cambios en `stage/`)

Campos y ayudantes que ya existen en `src/video/stage/` (leídos al planear): `LayeredShot` (`bg.src`/`bg.planes`, `bg.blur`, `layers`, `tints`, `lights` con `radius` animable, `shaft`, `particles`, `handheld`, `underlay`, `crossfadeIn`), `FigureLayer` (`space: 'world'`, `flip`, `rot`, `breathe`, `opacity`, `ease`), `spriteArts`, `flicker`, `sway`, `bob`, `planeCamera`, `KineticText`, `FilmGrain`. No hace falta API nueva.

- **MANO-S1 reflejada (M1, opción 1).** `fig(MANO_S1, …)` con `flip: true`, `space: 'world'`, ancla **(300, 727) del set** (no la (212, 727) de §7: esa es el ancla de una hoja ya reflejada; `flip` refleja alrededor del ancla, así que con (300, 727) el resultado es el mismo), en (343, 1504) del lienzo de FM, `k` 1,7. Comprobado: el clavo de la hoja (celda ≈ (249, 95) sin reflejar) cae en (430, 430) del lienzo, sobre el clavo pintado. El puño queda en x < 0 del lienzo. Si en el render se ven dos clavos, se corre el ancla 2–6 px (el clavo se mueve 6 px entre `engancha` y `suelta`).
- **CAL pegado a `l0` en M2 (opciones 2 y 3).** Una figura solo sigue al plano p = 1, así que CAL va en `space: 'screen'` con `x`, `y` y `k` calculados cuadro a cuadro con `planeCamera(cámara, 0,6, …)` (muestras cada 3 cuadros), como el ayudante `onPlane()` de `src/video/episodes/ebenezer/shots.ts`, copiado como función local de `simeon-y-ana/shots.ts`. Ancla = el clavo (511, 84), `flip: true` (gira sobre el clavo y conserva su sitio), sobre (430, 430) del lienzo de `l0`, `k` 0,63 en px de `l0`. `rot: sway(0, 140, 0.5, 120)` (el cordel; gira sobre el clavo). Comprobado: el calendario no toca la mesa (`l1`) en ningún cuadro del tilt.
- **Bustos anclados bajo el borde (opción 4).** Todos en `space: 'world'` sobre FT con las anclas y `k` de §7: SIM-S1 (600, 2900) k 2,3 · SIM-S2 (620, 2900) k 2,2 · SIMN-S1 (810, 2950) k 2,68 · SIMB-S1 (830, 2950) k 2,25 · ANA-S1/S2 (520 → 640, 2900) k 2,33 · GENTE-S1 (810, 2950) k 3,25 · JMN (1500 → 1250, 2700) k 1,15. El lienzo mide 2880 de alto: el corte recto nunca entra en cuadro. Si en el render asoma un corte lateral (SIMB en P6 queda a x ≈ 1083–1086 de pantalla), se corre el ancla 10 px.
- **Luz del Espíritu Santo (P2 → P3, opción 10).** `lights` cálida (≈ `rgba(255, 228, 170, 1)`, `screen`) en (560, 700) de pantalla: `radius` 0 → 420 y `opacity` 0 → 0,55 entre los cuadros globales 220 y 270, así que **empieza en P2** (relativos 60–71) y sigue en P3 (0–38) con las mismas claves globales convertidas; sostenida y baja a 0,3 en 300–329. `particles` `dust` dorado (count ~50, `speed` 0,5) dentro de la luz. Sin `sparkle` que dibuje una forma, sin paloma. Vuelve en P4c (0,15), P5 (0,2 → 0,35 sobre el niño) y P6 (late en «paz» 637 y «salvación» 747).
- **Barrido de luz (M1 → P2).** En M1, `tints` frío (`#6f86a8`, `multiply`, 0,25) que se va en 146–160 y `lights` cálida desde el borde derecho (x ≈ 1080, y ≈ 700) que crece a blanco dorado 0,8 en 160; en P2 la misma luz baja de 0,8 a 0 en 0–15. Sin negro.
- **Disolvencia de luz (P8c → M2).** `tints` cálido en `screen` que sube a 0,6 en 1056 (P8c, relativos 50–56) y en M2 baja de 0,6 a 0 en 0–2 → 0–12; cubre el corte en 1060 sin superponer caras (no se usa `crossfadeIn`).
- **Corte P4b → P4c (opción 5).** Corte seco en 472; lo motiva `ve` de Simeón en «niño» (478). JMN mira al niño y no se refleja.
- **Acentos de cámara de 6 cuadros** para esconder los saltos con registro fallido: M1 16–22 (1,00 → 1,02), P4c 494 y 516 (1,15 → 1,17 → 1,15), M2 1114 (`apoya` → `junta`).
- **P4a sin figura.** Solo el tilt, la parallax de `l0` (0,4) y el ambiente; `sparkle` escaso (count ~10) en el área de pantalla de los remates del santuario al inicio del tilt, con `opacity` que baja a 0 cuando el santuario sale de cuadro (las partículas viven en coordenadas de pantalla y no siguen la cámara).
- **Respiración.** `breathe` en todas las figuras sostenidas (Simeón, Ana, SIMN, GENTE, JMN). No en las manos ni en CAL.
- **Haz de sol (`shaft`) en P2–P4c y P7.** El `shaft` del stage tiene la dirección fija (de arriba a la izquierda hacia abajo a la derecha); §7 pide «desde arriba a la derecha». Se usa tal cual y bajo (0,3–0,4); si en el render choca con la luz pintada de FT, se quita y queda solo `dust` + `lights` (sin cambios en `stage/`).

### Ambiente por plano (los tres movimientos)

| Plano | Cámara | Figura | Ambiente |
|---|---|---|---|
| M1 | fija → push-in 1,25 · `handheld` { amp 2 } hasta 58 | MANO-S1 sostiene → engancha → suelta | `dust` en el haz de la ventana (pantalla x 450–1080, y 250–1100); `lights` de la ventana con `flicker` muy leve; tinte frío |
| P2 | push-in 1,00 → 1,05 | SIM-S1 mira, parpadeo, respiración | `shaft` + `dust` `behind`; entra la luz del Espíritu (220) |
| P3 | push-in 1,05 → 1,15 (sin cámara en mano) | SIM-S1 escucha → esperanza | luz del Espíritu; `dust` dorado lento (count ~50) |
| P4a | tilt 1,20 | — (gente pintada) | `dust` `behind` en los haces; `sparkle` escaso en los remates dorados; parallax de `l0` |
| P4b | 1,20 → 1,35 y paneo | JMN entra con `bob` leve, respiración | `dust` `behind` en la luz de la puerta |
| P4c | fija 1,15 con dos acentos | SIM-S2 frente → ve → reconoce → extiende | `shaft` + `dust`; luz cálida 0,15 sobre Simeón |
| P5 | pull-out 1,20 → 1,15 | SIMN-S1 miran → se-miran | `dust`; luz cálida 0,2 → 0,35 sobre el niño |
| P6 | push-in 1,30 → 1,38 (sin cámara en mano) | SIMB-S1 mira → alza → paz → vuelve | `lights` que late en 637 y 747; `sparkle` lento (count ~12); `dust` dorado; `bg.blur` 6 |
| P7 | paneo 1,15 · `handheld` { amp 2 } desde 840 | ANA-S1 llega → asombro → sonríe | `shaft` + `dust` `behind` |
| P8a | pull-out 1,15 → 1,10 | ANA-S1 gracias | `lights` cálida que sube sobre su cara; `dust` |
| P8b | 1,10 → 1,12 · `handheld` { amp 2 } | ANA-S2 vuelve → señala | `dust` |
| P8c | push-in 1,10 → 1,15 | GENTE-S1 escuchan → sonríen, parpadeo | `dust` dorado; `lights` sobre las caras que crece; `bg.blur` 3; tinte de la disolvencia |
| M2 | tilt 1,30 → push-in 1,35 · `handheld` { amp 2 } desde 1100 | MANO-S2 abre → apoya → junta → sostiene; CAL con `sway` | `dust` en el haz de la ventana; `lights` de la ventana con `flicker` leve; parallax `l0`/`l1` |

`<FilmGrain opacity={0.06} />` una vez, encima de las secuencias visuales y debajo de los textos (disimula las hojas ampliadas). No se usa `haze`.

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, **nunca de la transcripción automática** («Si Meón», «espíritu», «Dios.», «palabra,», «templo,»). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos** (cuadro de entrada; «y» de L01 y «templo» de L04 se ajustan de oído, porque la transcripción mete la pausa del «…» en la palabra):
  - 0 «Cuelgas el calendario nuevo…» · 58 «y lo que le pides a Dios hace años sigue pendiente.»
  - 168 «Simeón sabía lo que era esperar.»
  - 232 «El Espíritu Santo le había revelado que vería al Mesías.»
  - 336 «Movido por el Espíritu, fue al templo…» · 414 «justo cuando José y María llegaban con el niño.»
  - 500 «Lo tomó en brazos y bendijo a Dios:»
  - 790 «En ese momento llegó Ana,» · 840 «una viuda muy anciana que no se apartaba del templo.»
  - 936 «Daba gracias a Dios» · 973 «y hablaba del niño a todos los que esperaban.»
- **Cita** (estilo de cita, entre « », con referencia y entrada palabra por palabra con `KineticText`; sin subtítulo aparte), 568–783: «Ahora, Señor, despides a tu siervo en paz, conforme a tu palabra; porque han visto mis ojos tu salvación» · **Lc 2:29-30**. Palabras (de `L06….words.json`): Ahora 568, Señor 581, despides 605, a 617, tu 622, siervo 624, en 635, paz 637, conforme 660, a 675, tu 676, palabra 678, porque 709, han 713, visto 719, mis 726, ojos 732, tu 740, salvación 747. Se escribe «palabra;» (guion), no «palabra,» (transcripción). Mesías no lleva comillas (resume 2:26).
- **Otros textos:**
  - Título «¿Todavía esperando?», 0–90, arriba (y ≈ 290), bajo la franja de 250 px.
  - «Lucas 2», 172–228, arriba, pequeño.
  - «Lc 2:38», 1007–1050, pequeño, arriba a la derecha (dentro de los 120 px de margen).
  - **Frase remate** «Esperar cerca de Dios nunca es tiempo perdido.», 1080–1170, palabra por palabra con L09 (Esperar 1080, cerca 1095, de 1101, Dios 1108, nunca 1114, es 1129, tiempo 1136, perdido 1144), dos renglones en la banda media (y ≈ 900–1150, entre el calendario y la Biblia), estilo de remate (aplicación), distinto del de la cita y sin referencia.
- **Colocación (subtítulos sin tapar caras):**

  | Plano | Banda | Por qué |
  |---|---|---|
  | M1 | Abajo (línea base y ≈ 1240) | Sin caras; el título arriba |
  | P2, P3, P4a | Media (y ≈ 560) | La cabeza de Simeón empieza en y ≈ 710–810; P4a sin caras grandes |
  | P4b, P4c, P5 | Arriba (y ≈ 290–420) | Cabezas desde y ≈ 720–775 |
  | P6 (cita) | Arriba (y ≈ 220–470, 3–4 renglones; referencia debajo a la derecha) | El manto de Simeón empieza bajo y ≈ 490 |
  | P7, P8a–P8c | Arriba | Cabeza de Ana desde y ≈ 625; caras de la gente en y ≈ 740–1170 |
  | M2 (frase remate) | Media (y ≈ 900–1150) | Calendario en y ≈ 130–800 y Biblia en y ≈ 1375–1890 al final |

  Si en la hoja de cuadros un texto tapa una cara, se mueve a otra banda (lección de José y Zaqueo).

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 9 clips, M15, S07, S15, S18, S21 (×2), S23, S24, S34 y el sting existen (comprobado al planear: existen todos). **Escuchar L02** antes de montar: si «Simeón» suena partido («Si Meón»), **detenerse** y marcar `needs-review`; la regeneración de L02 queda fuera de este plan.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/simeon-y-ana/story.ts` con:
  - `clips` (archivo, inicio y cuadros de la tabla de medición; voz `Joss`);
  - `SCENE_FRAMES` = 1170, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1200;
  - beats `hook`, `bridge`, `promise`, `temple`, `arrive`, `sees`, `arms`, `nunc-dimittis`, `anna`, `thanks`, `closing` y `sting`, con su narración literal y referencia (Lc 2:25, 2:26, 2:27, 2:28, 2:29-30, 2:36-37, 2:38);
  - `captions`, `quote` (con palabras y cuadros para `KineticText`) y `onScreen` (título, «Lucas 2», «Lc 2:38», frase remate con sus palabras).
- Solo texto, tiempos y referencias; ninguna decisión visual.

### 3. `CODE`: planos (`shots.ts`)
- Crear `src/video/episodes/simeon-y-ana/shots.ts` con los 13 planos (M1, P2, P3, P4a, P4b, P4c, P5, P6, P7, P8a, P8b, P8c, M2) como `LayeredShot`, según la hoja §7:
  - FT con `bg.planes` (`l0` 0,4 · `l1` 1,0); FM con `bg.src` (M1) o `bg.planes` (`l0` 0,6 · `l1` 1,0, M2); claves de cámara con `zoom = z · cover`; P2 → P3 y P4a → P4b con la misma cámara en la costura;
  - los 9 sets como constantes copiadas de sus `*.set.json`, con `spriteArts()`; JMN y CAL como arte suelto con su ancla;
  - el ayudante local `onPlane()` (copiado del de Ebenezer) para CAL en `l0`;
  - el ambiente de la tabla por plano y todos los ajustes de «Piezas que necesitan un ajuste en código».
- **No hace falta `Luz.tsx`:** la luz del Espíritu, los barridos y las disolvencias se hacen con `lights` y `tints` del stage; no hay arte de luz que mezclar en `screen` (a diferencia de María y Pastores).
- **Sin cambios en `src/video/stage/`.**

### 4. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/simeon-y-ana/sound.ts` con la forma del de Pastores (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves). Solo pistas registradas en `docs/youtube/MUSICA.md`.
- **Niveles de partida tomados de la mezcla medida de Pastores y María** (no del RMS de cada archivo). Objetivo, **medido en el render**: voz −22/−26 dBFS, cama −36/−45, ambientes −44/−50, golpes puntuales −32/−36, pico < −1 dBFS.

  | Cuadros | Pista | Nivel (ganancia de partida) |
  |---|---|---|
  | 0–160 | S24 `s24-reloj-pared-67047` bajo | 0,18 → 0 (150–160) |
  | 0–20 | S21 `s21-pergamino-crujir-57668` (papel del calendario) | 0,3 |
  | 18 | S23 `s23-golpes-madera-89420`, un solo golpecito (enganche) | 0,3 (tramo de un golpe; `trimBefore` a elegir) |
  | 160–495 | S15 murmullo de templo, muy bajo y lejano | 0,06 |
  | 230 | S18 síncopa suave (la luz baja) | 0,1 |
  | 340–471 | S07 `s07-pasos-suaves-loseta-68342`, lejanos en P4a y más cerca en P4b | 0,15 → 0,25 (414) |
  | 784–820 | S07 un par de pasos de Ana | 0,2 |
  | 1000–1062 | S15 murmullo, un poco más alto, se va con la salida | 0,08 → 0,1 → 0 (1062) |
  | 162–1195 | **M15**: entra muy baja en P2; sube un poco en P3; crece en P4b; crece en la cita y **queda arriba en el silencio 769–790**; se reanima en P7; abre en P8c; resuelve en M2 y se apaga bajo el sting | 0 → 0,3 (180) → 0,36 (240) → 0,4 (430) → 0,45 (600) → 0,5 (769–790) → 0,38 (840) → 0,42 (1016) → 0,3 (1080) → 0,22 (1150) → 0 (1195) |
  | 1062 | S21 `s21-paginas-libro-640957` (abre la Biblia) | 0,25 |
  | 1060–1199 | S24 reloj de pared, muy bajo | 0,08 |
  | 1060–1199 | S34 `s34-pajaros-alba-53470`, muy bajo por la ventana | 0,06 |

  - La voz va siempre al frente (volumen 1). El sting lo pone `IsmaelSting`.
  - Sin tórtolas ni M06. Nadie ha escuchado los efectos: en la ejecución se mide la mezcla y se ajusta; se anotan los niveles finales. Si M15 no «abre» en P8c con el `trimBefore` elegido, se elige otro tramo.

### 5. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/simeon-y-ana/Composition.tsx` con la estructura de `src/video/episodes/pastores/Composition.tsx`:
  - 13 `Sequence` visuales con `LayeredShotView`, 9 `Audio` de voz (recortados con `durationInFrames`) y las pistas de `sound.ts`;
  - capa de textos (`Sequence` de `SCENE_FRAMES`): subtítulos por banda, cita con referencia y `KineticText`, título, «Lucas 2», «Lc 2:38» y frase remate con `KineticText`;
  - `<FilmGrain opacity={0.06} />` una vez, encima de las secuencias visuales y debajo de los textos;
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - `IsmaelSting` en 1170–1199 sobre M2 (que sigue hasta 1200, sin negro).
- Modificar `src/video/Root.tsx`: dentro de `Folder "Instagram"`, después de Pastores, las composiciones `SimeonYAna` y `SimeonYAnaPublicacion` (`review: false`), las dos de `TOTAL_FRAMES` (1200), 30 fps, 1080 × 1920. Releer el archivo justo antes de editar y agregar solo lo de HIST-016.
- Modificar `package.json`: `render:simeon-y-ana` → `remotion render src/video/index.ts SimeonYAna public/videos/ismael-016-simeon-y-ana-review-01.mp4` y `render:simeon-y-ana-publicacion` → `… SimeonYAnaPublicacion public/videos/ismael-016-simeon-y-ana-publicacion.mp4` (este no se ejecuta en este plan).
- Sin dependencias nuevas.

### 6. `DOCS`: catálogo
- Agregar a `docs/ASSET-CATALOG.md` las filas de HIST-016 (piezas procesadas, carpetas, estado `animatic` con sus límites; narración; música y efectos), como las de HIST-015. Anotar que `JMN` es de HIST-010 y no se toca.

### 7. `RENDER`
- `npm run render:simeon-y-ana` (Remotion en el puerto **3101**; si otro render corre a la vez, `--port=3103`). Confirmar con ffprobe que el MP4 existe con 1080 × 1920, 30 fps y **1200 cuadros**. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 8. `REVIEW`
- **Hoja de cuadros** (contacto + cada cuadro a tamaño completo en `art-inbox/hist-016/_review/review-01/`, fuera de git): 0, 16, 22, 40, 58, 90, 146, 159, 160, 168, 175, 197, 220, 238, 270, 290, 329, 330, 336, 380, 413, 414, 430, 465, 471, 472, 478, 494, 516, 531, 532, 547, 567, 568, 605, 637, 709, 747, 769, 783, 784, 816, 840, 876, 933, 934, 970, 971, 987, 999, 1000, 1007, 1016, 1041, 1050, 1056, 1059, 1060, 1094, 1100, 1114, 1144, 1169, 1170 y 1199.
- **Pares de corte:** 159/160 (barrido), 329/330, 413/414 (continuidad del tilt), 471/472, 531/532 (cambio de base sin/con niño), 567/568, 783/784, 933/934, 970/971, 999/1000, 1059/1060 (disolvencia) y 1199/0 (bucle).
- En cada cuadro: clavo de la hoja sobre el clavo pintado (un solo clavo, M1) y CAL en el mismo sitio en M2; cortes rectos de bustos y puños fuera de cuadro; bordes de fondo; saltos de sprite; la luz del Espíritu sin forma; caras sin tapar y zonas seguras; la pareja pintada de la puerta en P4a; la boca de Simeón en P2–P4c.
- **Mezcla medida en dBFS** (RMS por tramo, ventanas de 100 ms): voz por clip, cama entre frases (152–168, 220–232, 321–336, 550–568), silencio tras la cita (769–790), disolvencia (1036–1080), sting y pico. Objetivos: voz −22/−26, cama −36/−45, pico < −1 dBFS.
- Registrar en este plan la ejecución, los desvíos, los niveles finales y lo no verificado. Siguiente paso: `ismv-revision HIST-016`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/simeon-y-ana/story.ts`, `shots.ts`, `sound.ts`, `Composition.tsx` |
| Modificar | `src/video/Root.tsx` (`SimeonYAna` y `SimeonYAnaPublicacion` en `Folder "Instagram"`), `package.json` (`render:simeon-y-ana`, `render:simeon-y-ana-publicacion`) |
| Crear (render) | `public/videos/ismael-016-simeon-y-ana-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Previa visual del panel | Pendiente: las escenas de HIST-016 en `src/app/historias/[code]/storyboards.ts` no se escribieron al planear, porque esta vez se pidió no tocar `src/`. Se agregan cuando la persona lo autorice (antes de ejecutar o como primera tarea de `ismv-ejecute`) |
| Sin cambios | todo `src/video/stage/*`, `IsmaelSting.tsx`, las composiciones de otras historias, los MP3 y todos los artes (en particular `JMN` de HIST-010) |
| Después, al cerrar | `src/video/episodes/simeon-y-ana/Cover.tsx` y `SimeonYAnaCover` (portada desde la guía C), con `ismv-cerrar` |

## Criterios de aceptación

- 1080 × 1920, 30 fps y **1200 cuadros (40,0 s)**; render hecho en el puerto 3101.
- Ningún plano muestra bordes del fondo, el corte recto de los bustos ni el de los puños, ni en tilts, paneos o push-in.
- Un solo clavo en la pared en M1 y M2; el calendario de M2 en el mismo sitio y del mismo ancho que el de M1, y se mueve con la pared (`l0`), no con la mesa.
- Subtítulos, cita y frase remate iguales palabra por palabra al guion v1. La cita se distingue con « », otro estilo y su referencia (Lc 2:29-30); la frase remate, con su propio estilo y sin referencia.
- Los cortes de sprite caen en su palabra con ±2 cuadros: «calendario» (16), «Espíritu» (238), «vería» (290), «niño» (478), «brazos» (516), «Dios» (547), «despides» (605), «paz» (637), «porque» (709), «Ana» (816), «que no» (876), «niño» (987), «esperaban» (1016), «cerca» (1094), «nunca» (1114), «perdido» (1144).
- El Espíritu Santo es solo luz cálida: sin paloma, sin figura, sin destellos que dibujen una forma.
- Simeón no parece hablar durante la cita (P6 con SIMB, boca cerrada).
- Gancho: el primer fotograma se entiende sin sonido (pared, mano, calendario, título).
- El silencio después de la cita (769–790) se siente como paz, no como hueco.
- Ningún tramo pasa más de ~2,6 s sin un evento visual (P4a, P6 637–709 y P7 876–933 son los más largos y están cubiertos).
- Nada de texto en las franjas de seguridad y ningún texto tapa una cara.
- Mezcla medida y anotada: voz −22/−26 dBFS, cama −36/−45, pico < −1 dBFS.
- El sting no pasa por negro y el bucle empalma con M1. La etiqueta de animatic se ve en `SimeonYAna` y no existe en `SimeonYAnaPublicacion`.
- Las demás composiciones no cambian (no se toca `stage/`).

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa: el ritmo de 40 s y el bucle; el gancho y el barrido de luz; la luz del Espíritu; el tilt del templo y la entrada de José y María (y si la pareja pintada se lee antes de tiempo); los cambios de pose de Simeón y de Ana; la cita y su silencio; la llegada de Ana y la gente; la disolvencia al presente y la frase remate; la música y los efectos, que nadie ha escuchado; «Simeón» en L02. Los cambios de arte vuelven a preproducción.

## Desvíos respecto de la hoja

- **Ancla de MANO-S1:** el código usa la (300, 727) del set con `flip: true` y no la (212, 727) de §7 (que supone un PNG ya reflejado). Mismo resultado en pantalla.
- **Frase remate hasta 1170** (no 1199), como en HIST-010, 014 y 015: desde 1170 el velo y el símbolo del sting cubren el cuadro. Queda ~0,9 s de lectura después de «perdido» (1144).
- **CAL en `l0` con `onPlane()`** (posición calculada cuadro a cuadro), porque el stage no da profundidad a una figura; es la vía prevista en la opción 2, sin cambiar `stage/`.
- **Luz del Espíritu desde P2** (cuadro global 220, dentro de P2), como dice la hoja; se reparte en dos planos con claves globales.
- **Sin `Luz.tsx`** (no hay arte de luz). Ningún cambio de cuadros, piezas ni textos.

## Riesgos, supuestos y puntos de parada

- **Clavo pintado vs. mano (M1 y M2):** si el clavo de la hoja no cae exacto sobre el pintado (aparecen dos clavos o el cordel cuelga del aire), se corre el ancla 2–6 px; el clavo de la hoja se mueve 6 px entre `engancha` y `suelta`, así que la posición se ajusta para `suelta` (el cuadro que se sostiene). Si aun así se ven dos, se acepta el clavo de la hoja tapando el pintado con un ancla que lo cubra; no se edita el fondo.
- **Pareja pintada en la puerta de FT (P4a):** el hombre de blanco y la mujer de rojo (≈ (1340–1390, 1500) del lienzo) podrían leerse como José y María antes de tiempo. Con la cámara de P4a está en cuadro todo el tilt (calculado: ≈ (940, 1200) de pantalla al inicio y ≈ (856, 848) al final), así que no basta con correr el encuadre unos píxeles. Mitigación, en este orden: (1) aceptarla si en la hoja de cuadros se lee como peregrinos (opción por defecto de §3); (2) un parche desenfocado solo sobre la pareja: `underlay` con un recorte del propio `l1` (≈ x 1300–1430, y 1400–1560 del lienzo) con `blur` 4, colocado con la cámara del plano; (3) adelantar la entrada de JMN al final del tilt para taparla antes. No se repinta el fondo.
- **Boca de Simeón:** entreabierta en SIM-S1 (`mira`) y SIM-S2 (`ve`, `reconoce`). No hay boca animada y no se usa SIM en la cita (P6 usa SIMB, boca cerrada). Si en el render parece que habla sobre la voz de L02–L05, se cambia de banda el subtítulo para no atraer la mirada a la boca y, si hace falta, se sostiene `escucha` (ojos cerrados) más tiempo en P3; no se pinta una boca.
- **P4a sin figura animada (2,8 s):** cumple con el tilt, la parallax y el ambiente. Si se siente vacío, se adelanta la entrada de JMN al final del tilt (sin arte nuevo); lo decide la persona en la revisión.
- **«Si Meón» en L02:** sin hueco en los tiempos, pero falta oírlo. Se escucha en la tarea 1; si suena partido, **parada**: se regenera solo L02 en Fish (fuera de este plan) y se vuelve a medir antes de montar.
- **Saltos con registro fallido** (SIM-S2, ANA-S1/S2, MANO-S1/S2): se esconden con cortes en palabras y acentos de cámara; si alguno se ve como tirón, se cambia la alternativa de §4 (por ejemplo, SIM-S2 sin `reconoce`) sin arte nuevo.
- **Haz de sol (`shaft`):** dirección fija en el stage; si contradice la luz pintada, se quita.
- **Resolución:** hojas de 512 × 768 / 627 × 627 y fondos ampliados: blandos, sobre todo GENTE (k 3,25) y SIMN (k 2,68). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %.
- **Bordes verdes:** la preproducción midió cero; si aparecen en las manos, filtro de bordes local como `maria-defringe` de HIST-014 (en `Composition.tsx`, no en los artes).
- **Música y efectos sin escuchar:** niveles de partida; se miden en el render. S18 puede sonar musical de más.
- **Fecha:** la ficha y el índice dicen viernes **15** de enero de 2027 (movido el 2026-12-01 por la pausa de Ecos del 1 al 14 de enero); no el 8. Hay tiempo de sobra.
- **Brief del gate:** a diferencia de HIST-014 y HIST-015, la ficha `16-simeon-y-ana.md` no tiene sección «Preparación para plan»; el gate quedó registrado en la preproducción y en el índice. No bloquea el animatic.
- **Render local:** música y efectos fuera de git; el render solo funciona en esta máquina.
- **Video final:** fuera de este plan; si se publica con el animatic aprobado (como HIST-014 y HIST-015), lo decide la persona.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte o voz, tocar `JMN` o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-12-02). Se ejecuta con `$ismv-ejecute HIST-016` para el animatic `review-01`.

## Aprobación (2026-12-02)

La persona aprobó este plan el 2026-12-02 («Apruebo, ejecútalo») y, con él, sus decisiones por defecto: la pareja pintada de la puerta de FT se acepta si se lee como peregrinos (mitigación 1); el haz `shaft` se quita si choca con la luz pintada de FT; la frase remate va hasta el cuadro 1170 (no 1199); publicación el viernes 15 de enero de 2027, 5:00 p. m. Las 12 opciones de la preproducción §4 ya estaban aprobadas («Apruebo las 12»). Se ejecuta con `$ismv-ejecute HIST-016` para el animatic `review-01`.

## Aprobación del animatic y cierre (2026-12-03, `ismv-cerrar HIST-016`)

La persona aprobó el animatic `review-01` el 2026-12-03 («Lo apruebo») para pasar a publicación. Se publica con el arte del animatic.

- **Versión de publicación:** `npm run render:simeon-y-ana-publicacion` (composición `SimeonYAnaPublicacion`, sin etiqueta de revisión) → `public/videos/ismael-016-simeon-y-ana-publicacion.mp4`, medido con `npx remotion ffprobe`: 1080 × 1920, 30 fps, H.264 + AAC, 1200 cuadros, 40,0 s, 38,7 MB.
- **Mezcla medida** (sobre `review-01`, mismo audio; RMS con `npx remotion ffmpeg` y ventanas de 100 ms; no se cambió nada):
  - Voz por clip: L01 −25,1 · L02 −25,1 · L03 −24,0 · L04 −24,3 · L05 −23,6 · L06 (cita) −25,6 · L07 −26,3 · L08 −24,5 · L09 (remate) −26,1 dBFS. Dentro del objetivo (−22/−26), con L07 al borde.
  - Cama entre frases: 152–168 −56,5 (el reloj se apaga y M15 apenas entra: más baja que el objetivo); 220–232 −32,4; 321–336 −29,7; 556–568 −33,7; silencio tras la cita (769–790) −31,1; disolvencia (1036–1080) −33,8 dBFS. **Más alta que el objetivo −36/−45** (unos 3–6 dB): solo unos 7–10 dB por debajo de la voz.
  - Sting −17,8 dBFS; pico −3,7 dBFS (< −1).
  - La persona aprobó el animatic con esta mezcla. Si al escucharlo en el celular la música compite con la voz, se bajan los niveles de M15 en `sound.ts` y se vuelve a renderizar la publicación.
- **Portada (propuesta):** `src/video/episodes/simeon-y-ana/Cover.tsx`, Still `SimeonYAnaCover` en `Root.tsx`, `npm run render:simeon-y-ana-portada` → `public/assets/social/hist-016/instagram-reel-cover.png` (renderizada con Remotion en el puerto 3105, revisada a tamaño completo; Simeón bajado 55 px para que la capucha no toque el título).
- **Copy:** `docs/deliveries/HIST-016-copy-redes.md` (Instagram Reels y YouTube Shorts, etiquetas contadas con script).
- **Pendiente:** aprobación de la portada y el copy por la persona. Publicación: viernes 15 de enero de 2027, 5:00 p. m. No está publicado.
