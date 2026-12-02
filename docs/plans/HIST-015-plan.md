# Plan de producción — HIST-015

**Historia:** Los pastores: la noticia llegó al turno de noche (Eco de diciembre; publicación prevista: viernes 11 de diciembre de 2026, 5:00 p. m.)
**Documento fuente:** `docs/episodes/15-pastores.md`, con el brief «Preparación para plan» (gate del 2026-12-01).
**Estado:** `plan-approved` (2026-12-01, la persona: «Apruebo, ejecútalo»), junto con las opciones por defecto de `docs/episodes/15-pastores-preproduccion.md` §4.
**Objetivo:** `animatic` audiovisual de revisión, con las piezas de la preproducción, la voz de Fish (Joss), música M15 y M18 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1348 cuadros (44,9 s)** = 1318 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `Pastores`, con el mismo formato de HIST-010 (José) y HIST-014 (María):

- FV (portería de hoy) **en tres capas** con el vigilante entre la caseta y el escritorio y el pastorcito de HIST-010 encima del escritorio; FC (campo de los pastores) **en dos capas con parallax** en todos sus planos, con gradación de noche, luz del ángel y amanecer; BELEN-N y la calle como placas;
- hojas de sprites cortadas a 12 fps y ancladas a la voz medida, y un ciclo de pasos (`loopCuts`) para la caminata;
- la luz del ángel (ANG) y de las huestes (HUESTES) en `screen`, con el `underlay` del plano;
- subtítulos, dos citas con su referencia (palabra por palabra) y frase remate escrita;
- ambiente en cada plano (`EFECTOS-DE-AMBIENTE.md`) y `FilmGrain` una vez;
- bucle a la portería y sting de ~1 s sin negro.

El animatic sirve para revisar el ritmo, la lectura en móvil, la sincronía entre voz y gesto, el match cut del pastorcito al pastor, el corte por luz y el «temor», la presencia del ángel y de las huestes (que no se lean como figuras aladas ni como halo), el aire alrededor de «¡Gloria a Dios en las alturas…!», la caminata, el amanecer y el bucle. **La fuente de los tiempos es la hoja de animación** (`docs/episodes/15-pastores-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros.

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Historia, enfoque A y guion v1 `script-approved` (2026-11-27, «Apruebo todo»), con las citas Lc 2:10-11 (fragmento con dos elipsis, «CRISTO» en mayúsculas como en la RVR1960) y Lc 2:14 (fragmento); «No lo dejaron para mañana» es inferencia y va como narración.
  - Artes crudos (2026-11-27): 24 imágenes (16 A, 7 B, 1 C), con siete variantes `-v2`; el ángel como presencia de luz y las huestes como cielo de luces, sin alas, halo ni figuras.
  - Voz medida (12 `*.words.json`, Joss, 2026-12-01) y hoja de animación por cuadro.
  - Reutilizados ya aprobados: la calle y el pastorcito de HIST-010; el interior `FNAC` de HIST-009 (base de BELEN-N); los diseños de José, María, el niño y los vecinos de HIST-010.
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Pendiente de la persona (se aprueba con este plan):** las 14 opciones por defecto de la preproducción §4 (FV con profundidades 0,4 · 0,95 · 1,0 y el vigilante `between`; `afuera` como corte; match cut por punto; pastores anclados bajo el lienzo y P2 con `velan`; `temor` escondido por el destello; `asombro` en «Salvador»; PAST-S3 sin `alaban`; caminata de rodillas arriba; PUEBLO-M sin `se-miran`; P5 partido en dos; ANG pequeño y HUESTES con destellos; aire de L09; 44,9 s; sonido). Si cambia una, se ajusta este plan antes de ejecutar.
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; rostros en el tercio central; subtítulos sin tapar caras; seres celestiales con sobriedad), `docs/technical/ANIMACION-POR-CAPAS.md` §6 y §8, `docs/technical/EFECTOS-DE-AMBIENTE.md` y `docs/youtube/MUSICA.md` §6, §10–§11. Remotion en el puerto 3101 (`remotion.config.ts`).
- **No se hace en este animatic:**
  - hojas y fondos con más resolución;
  - portada (C) y su `Still` (`PastoresCover`, como `JoseCover`): se hace al cerrar, con `ismv-cerrar`;
  - render de publicación (`PastoresPublicacion` se registra, pero no se renderiza hasta que la persona apruebe la revisión);
  - copy de redes;
  - cambios al guion, a la voz o a las piezas (si L09 se siente apurada, se regenera en Fish, fuera de este plan);
  - publicación.

  **No se toca** ningún arte, y en particular el pastorcito `props/hist-010/figuras/` y los fondos de HIST-009 y HIST-010. No se modifica nada de HIST-001 a HIST-014 (otro agente ejecuta HIST-014 en `src/video/episodes/maria/`).

## Estado de assets y límites que el plan respeta

- **Fondos:**

  | ID | Carpeta en `public/assets/backgrounds/` | Lienzo | Planos | Uso |
  |---|---|---|---|---|
  | FV | `hist-015-porteria/` | 1440 × 2560 | M1, M2 | `planes`: `l0` (exterior, p 0,4), `l1` (caseta y silla, p 0,95), `l2` (escritorio, p 1,0) |
  | FC | `hist-015-campo-pastores/` | 1680 × 2520 | P2, P3, P4, P5a, P5b, P7, P8, P11 | `planes`: `l0` (cielo, colinas y Belén, p 0,3), `l1` (campo, redil, ovejas y fogata, p 1,0) |
  | BELEN-N | `hist-015-belen-pesebre/hist-015-belen-pesebre-full-reference.png` | 1224 × 2176 | P6, P9 | Placa |
  | CALLE | `hist-015-calle-amanecer/hist-015-calle-amanecer-full-reference.png` | 1620 × 2160 | P10 | Placa con `bg.blur` 4 y tinte de amanecer |

  - El zoom `z` de la hoja es **relativo a la cobertura**: `zoom = z · coverZoom(lienzo, 1080 × 1920)`, como en José y María.
  - **Holgura medida antes de planear** (lección de HIST-008 y HIST-010). FV (cobertura 0,75): x ∈ [720/z, 1440 − 720/z], y ∈ [1280/z, 2560 − 1280/z] (a 1,30: x 554–886, y 985–1575; a 1,45: x 497–943, y 883–1677). FC (0,762): x ∈ [708,75/z, 1680 − 708,75/z], y ∈ [1260/z, 2520 − 1260/z] (a 1,00: x 709–971, y = 1260; a 1,25: x 567–1113, y 1008–1512). BELEN-N (0,882): x ∈ [612/z, 1224 − 612/z], y ∈ [1088/z, 2176 − 1088/z] (a 1,30: x 471–753, y 837–1339). Calle (0,889): x ∈ [607,5/z, 1620 − 607,5/z], y ∈ [1080/z, 2160 − 1080/z]. Todas las claves de la hoja caben.
  - **Ninguna capa con `p > 1`**: no hay bordes de capas delanteras. En FV, `l2` va a p 1,0 (no 1,2 como en el procesamiento) para que el pastorcito pueda dibujarse encima del escritorio; el vigilante va con `between`, que lo dibuja justo antes de la capa de p 1 (`l2`), así que queda entre la caseta y el escritorio. Solo `l2` tiene p 1 (si dos capas lo tuvieran, `between` se dibujaría dos veces).
  - Los fondos son ampliaciones de originales más pequeños y se verán blandos, más en M1 (`z` 1,45) y P6 (`z` 1,30). Límite aceptado para el animatic.
- **Sprites** (`*.set.json`; lienzos ×2 de celdas de 627 × 627 o 512 × 768):

  | Set | Carpeta en `public/assets/` | Cuadros que se usan | Ancla del set |
  |---|---|---|---|
  | VIG-S1 | `characters/hist-015/vigilante/s1/` | reloj, afuera, cansado, cansado-blink | (512, 1462) |
  | VIG-S2 | `characters/hist-015/vigilante/s2/` | mira-figura, sonrie, ventana, ventana-blink | (514, 1407) |
  | PAST-S1 | `characters/hist-015/pastores/s1/` | velan, velan-blink, alzan, temor | (626, 1224) |
  | PAST-S2 | `characters/hist-015/pastores/s2/` | escuchan, asombro, alegria, alegria-blink | (625, 1192) |
  | PAST-S3 | `characters/hist-015/pastores/s3/` | alegres, alzan (**no** alaban ni alaban-blink) | (636, 1236) |
  | PASTL-S1 | `characters/hist-015/pastores/camino/s1/` | paso1, alto1, paso2, alto2 (ciclo) | (634, 1114) |
  | PUEBLO-M | `characters/hist-015/pueblo-maravillado/` | escuchan, maravillan (**no** se-miran ni su parpadeo) | (622, 1248) |
  | JMP-S1 | `characters/hist-015/jose-maria-pesebre/s1/` | miran, maria-levanta, maria-guarda, maria-guarda-blink | (564, 1232) |

  - PAST, PUEBLO y VIG son bustos cortados en recto: el ancla (centro inferior) es la línea del corte, y se coloca siempre donde no se ve (bajo el lienzo o detrás del escritorio).
  - PAST-S1 `alzan` (47 %) y `temor` (75 %, registro fallido), PAST-S2 `asombro` (41 %), PAST-S3 `alzan` (76 %, registro fallido) y VIG-S1 `afuera` (37 %) se aceptan como cortes en su palabra; no se generan intermedios.
- **Bases sueltas:** `characters/hist-015/pastores/pastores-arrodillados-base-v2.png` (PASTA, P9; ancla de código (590, 1206)) y el pastorcito `props/hist-010/figuras/figuras-pastor.png` (M1 y M2; ancla (219, 724), como en José). No salen en pantalla: `pastores-base-v2.png`, `camino/pastores-camino-base-v2.png`, `vigilante-base.png`, `jose-maria-pesebre-base.png`.
- **Luces:** `characters/angel/angel-luz-hist-015.png` (1024 × 1536) y `characters/angel/huestes-luz-hist-015.png` (941 × 1672), RGB sobre negro, en `mix-blend-mode: screen`.
- **Avisos aceptados** (preproducción §3–§4, pendientes de la persona): `l0`/`l1` de FV y `l0` de FC sin registro; los pastores tapan fogata y redil; match cut por punto y no por escala; vecinos de los extremos cortados por los lados; fuegos pintados en la ventana también en M2.
- **Audio:**
  - 12 MP3 de Fish, voz Joss (2026-12-01). Permiso de voces públicas dado por resuelto por la persona; falta anotar modelo y plan en `15-pastores-voz.md` (no bloquea).
  - Música M15 `audio/music/m15-nostalgia-autumn-memory-165948.mp3` y M18 `audio/music/m18-villancico-that-christmas-176114.mp3`. **No** se usa M06 (es IA y obligaría a declararla).
  - Efectos de `audio/sfx/terceros/` (Pixabay, registrados, **sin escuchar**): S07 `s07-pasos-461702.mp3`, S08 `s08-murmullo-ferry-72366.mp3`, S18 `s18-sincopa-suave-47274.mp3`, S24 `s24-reloj-tictac-467486.mp3`, S26 `s26-pirotecnia-207366.mp3`, S32 `s32-viento-noche-26448.mp3`, S34 `s34-pajaros-alba-53470.mp3`, S37 `s37-noche-ciudad-76337.mp3`. Ninguno de estos está marcado como IA. Música y efectos están fuera de git: el render solo funciona en esta máquina.
  - **Ausentes:** ovejas, fogata y grillos (se omiten; ningún efecto registrado los sustituye bien) y brillo (S18 lo sustituye, como en HIST-014).
  - Sting `audio/sfx/ismael-outro-sting-short.wav` (ya existe).
- La composición lleva la etiqueta «ANIMATIC DE REVISIÓN»; `PastoresPublicacion` es la misma sin etiqueta.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra (sin pasar del final del archivo).

| Clip | Archivo `15-pastores-…` | Entra | Última palabra | Corta en | Cuadros | Plano |
|---|---|---:|---:|---:|---:|---|
| L01 | `L01-gancho.mp3` | 0 | 122 | 127 | 127 | M1 |
| L02 | `L02-puente.mp3` | 144 | 215 | 221 | 77 | P2 |
| L03 | `L03-pastores.mp3` | 233 | 317 | 323 | 90 | P3 |
| L04 | `L04-angel.mp3` | 337 | 429 | 435 | 98 | P4 |
| L05 | `L05-pero.mp3` | 451 | 476 | 482 | 31 | P5a |
| L06 | `L06-cita-lc-2-10-11.mp3` | 490 | 642 | 648 | 158 | P5b |
| L07 | `L07-senal.mp3` | 664 | 735 | 741 | 77 | P6 |
| L08 | `L08-multitud.mp3` | 758 | 818 | 824 | 66 | P7 |
| L09 | `L09-cita-lc-2-14.mp3` | 832 | 878 | 884 | 52 | P7 |
| L10 | `L10-fueron.mp3` | 914 | 1071 | 1077 | 163 | P8–P9 |
| L11 | `L11-volvieron.mp3` | 1096 | 1190 | 1196 | 100 | P10–P11 |
| L12 | `L12-remate.mp3` | 1226 | 1302 | 1308 | 82 | M2 |

Palabras de referencia (cuadro global): «Todos» 32, «él» 76 · «primera» 149 · «pastores» 266, «velaban» 283 · «pronto» 342, «ángel» 367, «luz» 398 · «Pero» 451 · «No» 490, «os» 525, «hoy» 544, «Salvador» 572, «CRISTO» 614, «Señor» 635 · «señal» 668, «niño» 699 · «multitud» 768, «alababa» 802 · «¡Gloria» 832, «alturas» 863 · «mañana» 938, «Fueron» 963, «hallaron» 1002, «María» 1015, «niño» 1064 · «todos» 1118, «volvieron» 1143, «glorificando» 1157 · «noticia» 1238, «no esperó» 1252, «turno» 1291.

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara, el ambiente y los sonidos de cada plano están en la hoja (§7 de la preproducción) y se copian a `shots.ts` y `sound.ts`.

| # | Tramo | Cuadros | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** M1 | 0–137 | L01 | FV en capas. VIG-S1 (`between`): `reloj` 0 · `afuera` 32 · `cansado` 76 · `cansado-blink` 112–114. Pastorcito en el escritorio. Título «Navidad en turno de noche» 0–72 | Fija hasta 20; acento en 32; push-in `z` 1,00 → 1,30 (20–118) y acelera a 1,45 (118–137) hacia el pastorcito. **Match cut** por punto |
| 2 | **Puente** P2 | 138–228 | L02 | FC en capas; PAST-S1 `velan`, `velan-blink` 190–192. «Lucas 2» 150–222 | Pull-out `z` 1,10 → 1,00, abre al cielo y a Belén. Corte |
| 3 | Conflicto P3 | 229–330 | L03 | FC; PAST-S1 `velan`, `velan-blink` 300–302 | Push-in 1,25 → 1,30. **Corte por luz** 325–337 |
| 4 | Giro 1 P4 | 331–444 | L04 | FC; PAST-S1 `alzan` 342 · `temor` 398 (bajo el destello 396–402). ANG sube 360–410 | Fija 1,25; **tilt al cielo** 418–444. Corte |
| 5 | Giro 2 P5a | 445–489 | L05 | FC amplio; ANG arriba a la izquierda; PAST-S2 `escuchan` | `z` 1,00 → 1,03. Corte en «No» |
| 6 | **Giro 2** P5b | 490–655 | L06 (cita Lc 2:10-11) | FC; PAST-S2 `escuchan` → `asombro` 572; ANG a 0,5; luz que late en «hoy» y «Señor». Cita 490–655 | Push-in 1,20 → 1,26. Corte |
| 7 | Giro 3 P6 | 656–751 | L07 | BELEN-N (placa; el niño pintado en el pesebre); lámpara que titila | Push-in 1,00 → 1,30 hacia el pesebre. M15 casi a cero 650–700. Corte |
| 8 | **Clímax** P7 | 752–911 | L08 + L09 (cita Lc 2:14) | FC; HUESTES 0 → 1 (768–832), se apagan 884–911; PAST-S2 `asombro` → `alegria` 832 → `alegria-blink` 870–872. Cita 832–905 | Cielo `z` 1,25 → **tilt** a los pastores 790–830. M18 crece. Corte cuando el cielo vuelve a la noche |
| 9 | Respuesta P8 | 912–1001 | L10 («No lo dejaron… apresuradamente») | FC; PASTL-S1 en ciclo (`loopCuts`, `hold` 2), de rodillas arriba, `strideKeys` x 300 → 1500 | Paneo `z` 1,25, x 640 → 1060; `handheld` 4. Corte en «hallaron» |
| 10 | Hallazgo P9 | 1002–1090 | L10 («y hallaron a María, a José y al niño») | BELEN-N; JMP-S1 `miran` → `maria-levanta` 1015 → `maria-guarda` 1064 → parpadeo 1080–1082; PASTA en primer término | Pull-out 1,08 → 1,00. Corte |
| 11 | Revelación P10 | 1091–1142 | L11 («Lo contaron a todos,») | CALLE desenfocada, amanecer; PUEBLO-M (en pantalla) `escuchan` → `maravillan` 1118 | Paneo 1,00 → 1,05. Corte en «volvieron» |
| 12 | **Revelación** P11 | 1143–1211 | L11 («y volvieron glorificando a Dios.») | FC al amanecer; PAST-S3 `alegres` → `alzan` 1157, sostenido | Push-in 1,15 → 1,20. M15 abre. **Corte motivado por el amanecer** |
| 13 | **Remate** M2 | 1212–1317 | L12 | FV de madrugada; VIG-S2 (`between`) `mira-figura` → `sonrie` 1238 → `ventana` 1291 → `ventana-blink` 1306–1308; pastorcito. Frase remate 1226–1347 | Pull-out `z` 1,25 → 1,10 |
| 14 | **Sting** | 1318–1347 | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre M2 (que sigue hasta 1348), sin negro | El bucle vuelve a M1: la portería de noche |

**Nadie habla en cuadro.** Las dos citas las dice el narrador; pastores, vigilante, José y María tienen la boca cerrada (o abierta en alegría como gesto fijo, en `alegria` y `alzan`) y no se anima ninguna boca. Lc 2:15 («cuando los ángeles se fueron») no se narra: se muestra con las luces que se apagan en P7. Lc 2:19 («María guardaba todas estas cosas») no se narra: se insinúa con `maria-guarda` en P9.

### Piezas que necesitan un ajuste en código (sin arte nuevo ni cambios en `stage/`)

- **Vigilante entre la caseta y el escritorio (M1, M2).** VIG-S1 y VIG-S2 en `space: 'world'` con `between: true`, ancla en (810, 1850) del lienzo de FV (sentado en la silla de `l1`, x ≈ 810), k 0,65. La fila 1846 de `l2` ya es opaca en todo el ancho, así que el corte recto del torso queda debajo del canto y las manos parecen apoyadas en él. Comprobación: en M1 a `z` 1,45 el canto queda en y ≈ 1100 de pantalla; si asoma una franja del corte, se baja el ancla 10–20 px.
- **Pastorcito encima del escritorio.** `figuras-pastor.png` como figura normal (sin `between`) en `space: 'world'`, ancla (1120, 1960), k 0,5: se dibuja después de `l2`. Puede tapar parte del antebrazo izquierdo del vigilante (está delante): es correcto.
- **Match cut M1 → P2.** Al final de M1 (cuadro 137, cámara (940, 1670) a `z` 1,45) la cabeza del pastorcito queda en ≈ (725, 958) de pantalla; P2 abre (cámara (645, 1332) a `z` 1,10) con la cabeza del pastor principal en el mismo punto. La escala no calza (el pastor real ≈ 3 veces más grande): es la opción por defecto. Alternativa sin arte nuevo: `crossfadeIn` 8 en P2.
- **Grupos de pastores anclados bajo el lienzo (P2–P5b, P7, P11).** PAST-S1/S2/S3 en `space: 'world'`, ancla (840, 2530) (el lienzo de FC mide 2520: el corte nunca entra en cuadro con ninguna cámara), k 1,35. Las caras quedan en y ≈ 930–1240 de pantalla a `z` 1,00 y en y ≈ 730–1120 a `z` 1,20–1,25. Los tres sets tienen anclas distintas (1224, 1192, 1236), así que la altura del grupo cambia unos 40 px entre P4 y P5a: es un corte, no se nota.
- **Fogata tapada.** El grupo cubre el fuego (≈ (374, 1922) del lienzo). Se sugiere con `embers` `behind` en el área de pantalla x 0–420, y 900–1900, y una `lights` cálida en ≈ (120, 1700) con `opacity: flicker('fogata', …)`. En P4 los `embers` se apagan con la luz del ángel y en P11 ya no hay fuego.
- **Ángel y huestes (`Luz.tsx`, `underlay`).** Un componente con dos piezas, como `Luz.tsx` de María: un `Img` en `mixBlendMode: 'screen'` en coordenadas del lienzo de FC. ANG: centro (560, 560), k 0,35 (≈ 358 × 538 de lienzo: pequeño, sobre las colinas, a la izquierda de Belén); opacidad 0 → 0,9 en 360–410 (P4), 0,9 en P5a, 0,5 en P5b, 0,7 en P7 y fuera con las huestes (884–911). HUESTES: centro (840, 700), k 1,5; 0 → 1 en 768–832, un latido suave en «Dios» (849), fuera en 884–911. Van detrás de los pastores (el `underlay` se dibuja antes de las figuras). Sin alas ni aro: si el núcleo de la cabeza del ángel se lee como halo, se baja su escala o se le da `blur` 2–3.
- **Corte por luz (P3 → P4) y `temor`.** `tints` cálido en `screen` (≈ `rgba(255, 236, 200, …)`): en P3 sube de 0 a 0,55 (cuadros relativos 96–101); en P4 baja de 0,55 a 0,15 (0–15) y vuelve a subir a 0,5 en 65–71 (global 396–402), justo cuando entra `temor` (398): el destello esconde el salto de 75 %.
- **Caminata (P8).** PASTL-S1 en `space: 'world'`, `cuts: loopCuts(['paso1', 'alto1', 'paso2', 'alto2'], 0, 90, { hold: 2 })`, ancla de pies en y 2480 (bajo el borde visible a `z` 1,25 con y = 1400, que llega a 2408: los pies no salen), k 1,1. `x: strideKeys(300, 0, 90, …)` hasta ≈ 1500 de lienzo: el avance real se mide en la ejecución (zancada de la hoja) y, como los pies no se ven, se acepta un avance menor que la zancada para que el grupo no cruce el cuadro en menos de 1 s. Caras en y ≈ 1080–1170.
- **Hallazgo (P9).** JMP-S1 en `space: 'world'`, ancla (720, 1400) de BELEN-N, k 0,40 (a la izquierda del pesebre; miran abajo a la derecha). PASTA en `space: 'world'`, ancla (590, 1206) del PNG en (520, 2100) del lienzo, k 0,85, de espaldas en primer término (sus cabezas en y ≈ 1160–1350: no son caras de frente; el subtítulo va arriba). Sin reflejar a nadie.
- **Vecinos (P10).** PUEBLO-M en `space: 'screen'`, ancla en (540, 1965) de pantalla, k 1,35: el corte del pecho queda fuera, el turbante del anciano empieza en y ≈ 370 y los ojos de la fila de abajo en y ≈ 1220; los vecinos de los extremos salen cortados por los lados. Subtítulo de una línea arriba (y ≈ 280–345).
- **Gradación por plano.** Noche en P2–P8 (sin tinte o un `tints` azul muy leve); luz del ángel con `lights` cálida arriba (P4–P5b, P7); amanecer en P10 (calle: `tints` lavanda en `multiply` ≈ 0,15 y rosado en `screen` ≈ 0,10) y P11 (campo: `tints` rosado-dorado en `screen` ≈ 0,2 y una `lights` cálida desde el horizonte de la derecha); madrugada en M2 (`lights` rosada sobre la ventana, arriba).
- **Respiración.** `breathe` en todas las figuras sostenidas (vigilante, pastores, José y María, PASTA, vecinos). No en el pastorcito ni en la caminata.

### Ambiente por plano (los tres movimientos)

Campos de `LayeredShot` que ya existen (`layered.tsx`, `effects.tsx`, `sprites.ts`); no hace falta API nueva.

| Plano | Cámara | Figura | Ambiente |
|---|---|---|---|
| M1 | push-in 1,00 → 1,45 · `handheld` { amp 2 } | VIG-S1 reloj → afuera → cansado; respiración | `particles` `sparkle` sobre los fuegos de la ventana (área x 520–900, y 300–660; opacidad que baja a 0 en 60–90, cuando la cámara se acerca); `lights` con `flicker('guirnalda', …)` sobre dos o tres tramos de guirnalda |
| P2 | pull-out 1,10 → 1,00 | PAST-S1 `velan`, parpadeo, respiración | `embers` `behind` (fogata); `lights` de la fogata con `flicker`; `sparkle` lento y pequeño (count 25, size 0,5, `behind`) como estrellas en y < 700 |
| P3 | push-in 1,25 → 1,30 · `handheld` { amp 2 } | PAST-S1 `velan`, parpadeo | los mismos `embers`, fogata y estrellas; `tints` del corte por luz al final |
| P4 | fija 1,25 → tilt | PAST-S1 alzan → temor | ANG sube (underlay); `tints` con dos destellos; `lights` cálida arriba que crece; los `embers` bajan a 0 |
| P5a | 1,00 → 1,03 | PAST-S2 `escuchan`, respiración | ANG 0,9; `lights` cálida desde el ángel; `dust` lento en la luz |
| P5b | push-in 1,20 → 1,26 (sin cámara en mano) | PAST-S2 escuchan → asombro | `lights` que late en «hoy» y «Señor»; `dust` en la luz; ANG 0,5 |
| P6 | push-in 1,00 → 1,30 | — (el niño está pintado; no hay figura animada) | la llama de la lámpara con `lights` y `flicker` mientras está en cuadro; `dust` `behind` en su luz; `lights` muy suave sobre el pesebre |
| P7 | cielo → tilt a los pastores | PAST-S2 asombro → alegría, parpadeo | HUESTES (underlay) y `sparkle` que suben (count ~60, opacidad atada a HUESTES); `lights` cálida en las caras; todo se apaga en 884–911 |
| P8 | paneo +420 · `handheld` { amp 4 } | PASTL-S1 en ciclo, avanza a la derecha | estrellas; luces de Belén con `lights` pequeñas y `flicker`; parallax de `l0` (0,3) |
| P9 | pull-out 1,08 → 1,00 | JMP-S1 miran → levanta → guarda; PASTA respira | la lámpara con `lights` y `flicker` (≈ (110, 570) de pantalla); `dust` lento |
| P10 | paneo +200, 1,00 → 1,05 · `handheld` { amp 2 } | PUEBLO-M escuchan → maravillan, respiración | `dust` dorado contra el sol (`behind`); `petals` (count 5) que cruzan; `bg.blur` 4 |
| P11 | push-in 1,15 → 1,20 | PAST-S3 alegres → alzan | `dust` dorado en la luz baja; las estrellas se apagan; gradación de amanecer |
| M2 | pull-out 1,25 → 1,10 · `handheld` { amp 2 } | VIG-S2 mira → sonríe → ventana, parpadeo | guirnaldas con `flicker` suave; `dust` en el cono de la lámpara; `lights` rosada de madrugada en la ventana |

`<FilmGrain opacity={0.06} />` una vez, encima de las secuencias (unifica FV, FC, BELEN-N y la calle, de generaciones distintas, y disimula las hojas ampliadas). No se usa `haze`.

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, nunca de la transcripción automática («brindan y», «dijo.», «temáis,», «señal,», «alturas!», «mañana.», «Cristo»). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos de la narración** (cuadro de entrada, por la palabra medida; donde la transcripción mete una pausa en la palabra, se ajusta de oído):
  - 0 «Nochebuena. Todos brindan…» · 72 «y él sigue de turno en la portería.»
  - 144 «La primera Navidad se anunció en un turno de noche.»
  - 233 «Cerca de Belén, unos pastores velaban su rebaño.»
  - 337 «De pronto, un ángel…» · 388 «y una luz que los envolvió.»
  - 451 «Pero el ángel dijo:»
  - 664 «¿La señal? Un niño acostado en un pesebre.»
  - 758 «Y una multitud del cielo alababa:»
  - 914 «No lo dejaron para mañana:» · 963 «fueron apresuradamente» · 1002 «y hallaron a María, a José y al niño.»
  - 1096 «Lo contaron a todos,» · 1143 «y volvieron glorificando a Dios.»
- **Citas** (otro estilo, entre « », con la referencia y entrada palabra por palabra con `KineticText`, tiempos de los `*.words.json`; sin subtítulo aparte):
  - 490–655: «No temáis… os ha nacido hoy… un Salvador, que es CRISTO el Señor» · Lc 2:10-11 (fragmento). Palabras: No 490, temáis… 496, os 525, ha 530, nacido 533, hoy… 544, un ≈ 566, Salvador 572, que 606, es 609, CRISTO 614, el 629, Señor 635.
  - 832–905: «¡Gloria a Dios en las alturas…!» · Lc 2:14 (fragmento). Palabras: ¡Gloria 832, a 845, Dios 849, en 854, las 860, alturas…! 863.
- **Otros textos:**
  - Título «Navidad en turno de noche», 0–72, en la franja alta, por debajo de los 250 px.
  - «Lucas 2», 150–222, arriba.
  - Frase remate «La mejor noticia no esperó a que terminara tu turno.», 1226–1347, palabra por palabra con L12, en la banda superior, en dos renglones, sin subtítulo aparte. Es aplicación: estilo de remate, no de cita.
- **Paráfrasis e inferencias, no cita:** «velaban su rebaño», «un ángel… y una luz que los envolvió», «¿La señal? Un niño acostado en un pesebre», «una multitud del cielo alababa», «No lo dejaron para mañana» (inferencia), «fueron apresuradamente y hallaron…», «Lo contaron a todos» y «volvieron glorificando a Dios» van como narración.
- **Colocación (subtítulos sin tapar caras):**

  | Plano | Posición | Por qué |
  |---|---|---|
  | M1 | Primer subtítulo en la banda media (y ≈ 560), bajo el título; el segundo **arriba** | La cara a y ≈ 780–1010 al empezar; con el push-in sube a y ≈ 475–775 |
  | P2 | Banda media; «Lucas 2» arriba | Las cabezas empiezan en y ≈ 750–820 |
  | P3 | Arriba | Las capuchas y el pelo empiezan en y ≈ 580 |
  | P4, P5a | Banda media | Las caras abajo; el ángel arriba (en P4 el subtítulo se va en 430, antes de que el tilt suba al ángel) |
  | P5b, P7 (y las dos citas) | Arriba (y ≈ 290–520) | Caras en y ≈ 730–1120; la luz del ángel o de las huestes queda detrás del texto, con sombra fuerte |
  | P6, P8, P9 | Arriba | El niño en y ≈ 890; caras en y ≈ 850–1170 |
  | P10 | Arriba, una línea (y ≈ 280–345) | El turbante del anciano empieza en y ≈ 370 |
  | P11 | Abajo (línea base y ≈ 1240) | Caras en y ≈ 800–1120; arriba suben los cayados y los puños |
  | M2 (frase remate) | Arriba (y ≈ 290–430) | La cabeza del vigilante empieza en y ≈ 520 |

  Ningún texto entra en las franjas de 250 px arriba, 670 px abajo ni 120 px a la derecha. Lección de José y Zaqueo: con grupos grandes las caras pueden caer más abajo de lo previsto; si en la revisión de fotogramas un texto tapa una cara, se mueve a otra banda.

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 12 clips, M15, M18, S07, S08, S18, S24, S26, S32, S34, S37 y el sting existen en sus rutas (comprobado al planear: existen todos). Las 12 transcripciones ya coinciden con el guion; si al ejecutar un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/pastores/story.ts` con:
  - `clips` (archivo, inicio y cuadros según la tabla de medición; voz `Joss`);
  - `SCENE_FRAMES` = 1318, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1348;
  - los beats `hook`, `bridge`, `watch`, `angel`, `spoke`, `fearnot`, `sign`, `host`, `hurried`, `found`, `told`, `returned`, `closing` y `sting`, con su narración literal y su referencia (Lc 2:8, 2:9, 2:10-11, 2:12, 2:13-14, 2:15-16, 2:17-18, 2:20);
  - `captions`, `quotes` (con las palabras y su cuadro para `KineticText`) y `onScreen` (título, «Lucas 2», frase remate con sus palabras), con los cuadros de «Textos en pantalla».
- Solo texto, tiempos y referencias; ninguna decisión visual.

### 3. `CODE`: planos (`shots.ts`) y luces
- Crear `src/video/episodes/pastores/shots.ts` con los 13 planos (M1 a M2) como `LayeredShot`, según la hoja §7:
  - FV con `bg.planes` (`l0` 0,4 · `l1` 0,95 · `l2` 1,0); FC con `bg.planes` (`l0` 0,3 · `l1` 1,0); BELEN-N y la calle con `bg.src` (la calle con `bg.blur` 4); claves de cámara con `zoom = z · cover`;
  - sets como constantes TypeScript copiadas de cada `*.set.json` (tamaño, ancla y cuadros), sin leer JSON en el render, y `spriteArts()`; PASTA y el pastorcito como arte suelto con su ancla;
  - el ambiente de la tabla «Ambiente por plano» (`particles`, `handheld`, `lights` con `flicker`, `tints`, `bg.blur`), los ciclos con `loopCuts`/`strideKeys`;
  - todos los ajustes de «Piezas que necesitan un ajuste en código».
- Crear `src/video/episodes/pastores/Luz.tsx` (ANG y HUESTES en `screen`, en coordenadas del lienzo de FC), que `shots.ts` usa como `underlay`.
- **Sin cambios en `src/video/stage/`.**

### 4. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/pastores/sound.ts` con la misma forma que el de José (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves).
- **Niveles de partida tomados de la mezcla medida de José y María** (no del RMS medio de cada archivo). Objetivo, **medido en el render**: voz −22/−26 dBFS, cama −36/−45, ambientes −44/−50, golpes puntuales −32/−36, pico < −1 dBFS.

  | Cuadros | Pista | `trimBefore` | Nivel (ganancia de partida) |
  |---|---|---:|---|
  | 0–140 | M18 villancico, lejano («tras el vidrio»); se corta en el match cut | 0 | 0,18 → 0 (130–140) |
  | 0–137 | S26 pirotecnia lejana | a elegir (un tramo de estallidos sueltos) | 0,12 |
  | 0–40 | S24 tictac del reloj (`reloj`) | — | 0,2 → 0 (40) |
  | 0–137 | S37 noche de ciudad, muy baja | — | 0,08 |
  | 138–345 | S32 viento de noche en el campo; se apaga cuando entra la luz | — | 0,12 → 0 (331–345) |
  | 142–1340 | M15: entra muy baja en P2; sube con la luz (340–420); cálida en P5; **casi a cero 650–700** («¿La señal?»); se retira 775–800 (huestes); vuelve en 905 con la caminata; recogida en P9; **abre en 1157** («glorificando»); resuelve en M2 y se apaga bajo el sting | a elegir | 0 → 0,35 (160) → 0,5 (420) → 0,45 (490) → 0,08 (650–700) → 0,35 (720) → 0 (800–905) → 0,4 (930) → 0,35 (1010) → 0,55 (1160) → 0,35 (1230) → 0 (1340) |
  | 331 | S18 síncopa suave (sustituto del «brillo»; entra la luz) | — | 0,15 |
  | 780–911 | M18 con las huestes: crece, pleno en «¡Gloria…!» y se apaga con las luces | a elegir (el tramo más luminoso, con campanas) | 0 → 0,45 (832) → 0,45 (884) → 0 (911) |
  | 912–1001 | S07 pasos rápidos | — | 0,3 |
  | 912–1001 | S32 viento de noche, bajo | — | 0,08 |
  | 1091–1142 | S08 murmullo amable | — | 0,15 |
  | 1091–1211 | S34 pájaros del alba | — | 0 → 0,12 (1100) → 0,12 (1211) |
  | 1212–1330 | S34 pájaros, muy bajos por la ventana (M2) | — | 0,06 → 0 (1330) |

  - La voz va siempre al frente (volumen 1). El sting lo pone `IsmaelSting`.
  - El «acorde» de la luz y el «abre» de M15 se hacen **con nivel**: no hay otra pista aprobada. Lo que el archivo de M15 haga en 1157 se escucha en la revisión; si no abre ahí, se elige otro `trimBefore`.
  - M18 es instrumental (campanas, sin coro): Lucas dice que las huestes alababan y decían, no que cantaran; la música acompaña, no las hace cantar.
  - No hay ovejas, fogata ni grillos (ausentes) ni M06.
  - Nadie ha escuchado los efectos: en la ejecución se mide la mezcla (voz, cama, pico) y se ajusta; se anotan los niveles finales.

### 5. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/pastores/Composition.tsx`, con la misma estructura que `src/video/episodes/jose/Composition.tsx`:
  - 13 `Sequence` visuales con `LayeredShotView`, 12 `Audio` de voz (cada uno recortado con `durationInFrames`) y las pistas de `sound.ts`;
  - capa de textos: subtítulos por banda (tabla de colocación), citas con referencia y `KineticText`, título, «Lucas 2» y frase remate con `KineticText`;
  - `<FilmGrain opacity={0.06} />` una vez, encima de las secuencias visuales y debajo de los textos;
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - `IsmaelSting` en 1318–1347, sobre M2 (que sigue hasta 1348, sin negro).
- Modificar `src/video/Root.tsx`: agregar dentro de `Folder "Instagram"`, después de Ebenezer (y de María, si ya está), las composiciones `Pastores` y `PastoresPublicacion` (`review: false`), las dos de 1348 cuadros, 30 fps, 1080 × 1920. (Otro agente ejecuta HIST-014 y otro prepara HIST-016: al ejecutar, releer `Root.tsx` y `package.json` justo antes de editar y solo agregar lo de HIST-015.)
- Modificar `package.json`: agregar `render:pastores` (salida `public/videos/ismael-015-pastores-review-01.mp4`) y `render:pastores-publicacion` (salida `public/videos/ismael-015-pastores-publicacion.mp4`; no se ejecuta en este plan).
- Sin dependencias nuevas.

### 6. `DOCS`: catálogo
- En `docs/ASSET-CATALOG.md` no hay fila de HIST-015: agregarla (piezas procesadas, carpetas, estado `animatic` con sus límites, como la de HIST-014), con la narración y la música/efectos. Anotar que la calle y el pastorcito son de HIST-010 y no se tocan.

### 7. `RENDER`
- Renderizar con `npm run render:pastores` (Remotion en el puerto 3101; si otro render corre a la vez, `--port=3103`) y confirmar que el MP4 existe con 1348 cuadros. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 8. `REVIEW`
- Revisar los fotogramas 0, 20, 32, 38, 76, 113, 118, 137, 138, 150, 191, 228, 229, 301, 325, 330, 331, 342, 360, 398, 418, 444, 445, 489, 490, 525, 544, 572, 614, 655, 656, 699, 745, 751, 752, 790, 832, 849, 884, 905, 911, 912, 960, 1001, 1002, 1015, 1064, 1081, 1090, 1091, 1118, 1142, 1143, 1157, 1211, 1212, 1238, 1291, 1307, 1317, 1330 y 1347. En cada uno: corte recto del torso del vigilante bajo el escritorio, cortes de los grupos (pastores y vecinos) fuera del cuadro, salto de sprites, ANG y HUESTES (que no se lean como alas ni halo), textos legibles sobre la luz, caras sin tapar y zonas seguras.
- Comparar los cuadros 137 y 138 (match cut), 330 y 331 (corte por luz), 397 y 398 (`temor` bajo el destello), 911 y 912 (las huestes ya no están), 1211 y 1212 (corte por el amanecer) y 1347 y 0 (bucle).
- Medir la mezcla (voz −22/−26 dBFS, cama −36/−45, pico < −1) y escuchar L09 en su contexto.
- Registrar en este plan la ejecución, los desvíos y lo no verificado. Siguiente paso: `ismv-revision HIST-015`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/pastores/story.ts`, `shots.ts`, `sound.ts`, `Luz.tsx`, `Composition.tsx` |
| Modificar | `src/video/Root.tsx` (composiciones `Pastores` y `PastoresPublicacion` en `Folder "Instagram"`), `package.json` (`render:pastores`, `render:pastores-publicacion`) |
| Crear (render) | `public/videos/ismael-015-pastores-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Ya hecho al planear | Previa visual: `src/app/historias/[code]/storyboards.ts` (escenas de HIST-015) |
| Sin cambios | todo `src/video/stage/*`, `IsmaelSting.tsx`, las composiciones de otras historias (en particular `src/video/episodes/maria/`), los MP3 y todos los artes (en particular el pastorcito y la calle de HIST-010) |
| Después, al cerrar | `src/video/episodes/pastores/Cover.tsx` y `PastoresCover` (portada, desde la guía C), con `ismv-cerrar` |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 1348 cuadros (44,9 s).
- Ningún plano muestra bordes del fondo, el corte recto de los grupos ni el del vigilante, ni en paneos, tilts o push-in.
- Subtítulos, citas y frase remate iguales palabra por palabra al guion v1. Las citas se distinguen con « », otro estilo y su referencia (Lc 2:10-11, Lc 2:14); «CRISTO» en mayúsculas.
- Los cortes de sprite caen en su palabra con ±2 cuadros: «Todos» (32), «él» (76), «pronto» (342), «luz» (398), «Salvador» (572), «¡Gloria» (832), «María» (1015), «niño» (1064), «todos» (1118), «glorificando» (1157), «noticia» (1238), «turno» (1291).
- Gancho: el primer fotograma se entiende sin sonido (portería de noche, vigilante, fuegos, título).
- El ángel y las huestes son luz: sin alas, halo ni figuras; el ángel no se lee como un «sol».
- No hay estrella en ningún plano.
- El parallax de FV y FC se nota sin huecos.
- «¡Gloria a Dios en las alturas…!» tiene aire y se lee 2,4 s.
- Ningún tramo pasa más de ~2,2 s sin un evento visual.
- Nada de texto en las franjas de seguridad y ningún subtítulo tapa una cara.
- M18 solo en M1 y P7; el sting no pasa por negro.
- La etiqueta de animatic se ve en `Pastores` y no existe en `PastoresPublicacion`.
- El MP4 existe en la ruta indicada. Las demás composiciones no cambian (no se toca `stage/`).

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de 44,9 s y el bucle a la portería;
- el gancho (Nochebuena, el turno, los fuegos) y el match cut del pastorcito al pastor;
- el corte por luz, el «temor» y la presencia del ángel;
- la cita Lc 2:10-11 sobre los pastores bañados en luz y el silencio de «¿La señal?»;
- las huestes, el aire de L09 y las luces que se apagan;
- la caminata, el hallazgo, los vecinos y el amanecer;
- la música y los efectos, que todavía nadie ha escuchado;
- la lectura de textos y citas.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-015?vista=storyboard`, 14 escenas) permite anotar ajustes por escena antes de ejecutar.

## Desvíos respecto de la hoja

Ninguno: el plan copia los cuadros de la hoja (§7). Respecto del desglose del recursos (§1), con el visto bueno pendiente de la persona (preproducción §4):

- **P2** con PAST-S1 `velan` en lugar de la base PAST, y en plano medio (no «pequeños en el cuadro»): los bustos cortados no permiten otra cosa.
- **P5** partido en dos: P5a (ángel arriba, «Pero el ángel dijo:») y **P5b** (la cita sobre los pastores).
- **P7** con HUESTES (B ya procesada) y destellos, en lugar de solo partículas; **P8** con PASTL-S1 (B) y **P9** con JMP-S1 (B), ya procesadas.
- **M1** termina en `z` 1,45 (el recursos estimaba 1,25) para acercar el pastorcito al match cut.
- **FV** con `l1` a 0,95 y `l2` a 1,0 (el procesamiento sugería 1 y 1,2), para que el pastorcito vaya encima del escritorio.
- **Duración:** 44,9 s (el recursos estimaba ~40 s); dentro de la guía, sin recortes.

## Riesgos, supuestos y puntos de parada

- **Plazo:** se publica el viernes 11 de diciembre; el domingo 6 es el día de producción en tanda. Ejecutar, revisar y renderizar la publicación caben si la persona aprueba plan y §4 sin cambios de arte.
- **Match cut:** por punto, no por escala; si se ve como error, `crossfadeIn` 8 en P2 (sin arte nuevo).
- **Grupos grandes:** los pastores tapan la fogata y el redil; si la persona quiere ver el fuego y las ovejas con ellos, hace falta una base de cuerpo entero (arte nuevo, vuelve a preproducción).
- **Vigilante detrás del escritorio:** el ancla se ajusta en el render si asoma el corte.
- **ANG:** si se lee como halo o como foco, se baja su opacidad y su escala. Nunca un aro sobre la cabeza.
- **Textos sobre la luz:** las citas de P5b y P7 van sobre el brillo del ángel o de las huestes; si no se leen, se refuerza la sombra o se baja la luz detrás del texto.
- **Caminata:** el avance no casa con la zancada (los pies no se ven); si se nota que «patinan» las rodillas, se encuadra más arriba.
- **L09 breve (1,52 s):** el aire del montaje puede no bastar; si la cita suena apurada, se regenera solo L09 en Fish (fuera de este plan) y se vuelve a medir.
- **Resolución:** hojas y fondos se verán blandos (límite aceptado del animatic), sobre todo M1 al final (`z` 1,45) y P6 (`z` 1,30). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %; no se interpola.
- **Música y efectos sin escuchar:** niveles de partida de la mezcla de José y María; se miden en el render. S18 como brillo puede sonar musical de más.
- **Concurrencia:** HIST-014 se ejecuta ahora (toca `Root.tsx`, `package.json`, `INDEX.md`, `ASSET-CATALOG.md` y `storyboards.ts`) y HIST-016 se prepara: releer cada archivo justo antes de editarlo y cambiar solo lo de HIST-015.
- **Render local:** música y efectos fuera de git; el render solo funciona en esta máquina.
- **Video final:** este plan no lo cubre. HIST-004, 008, 009, 010 y 011 se publicaron con su animatic aprobado; si HIST-015 hará lo mismo, lo decide la persona.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte, cambiar la voz, tocar las piezas compartidas o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-12-01) y ejecutado el mismo día: animatic `review-01`, pendiente de revisión de la persona (ver «Registro de ejecución»).

## Aprobación (2026-12-01)

La persona aprobó este plan y las 14 opciones por defecto de la preproducción §4 el 2026-12-01 («Apruebo, ejecútalo»). Se ejecuta con `$ismv-ejecute HIST-015` para el animatic `review-01`.

## Registro de ejecución (2026-12-01, `ismv-ejecute HIST-015`)

**Resultado:** animatic `review-01` renderizado: `public/videos/ismael-015-pastores-review-01.mp4` (1080 × 1920, 30 fps, H.264 + AAC, **1348 cuadros, 44,9 s, 50,7 MB**). Hoja de contacto de 63 cuadros (la lista de `REVIEW`) en `art-inbox/hist-015/_review/review-01/review-01-contacto.png`, con cada cuadro a tamaño completo en la misma carpeta (`fNNNN.png`, más los pares de corte 136, 330, 331, 397, 911 y 1211; fuera de git).

**Tareas:**

1. `AUDIO`: los 12 clips, M15, M18, S07, S08, S18, S24, S26, S32, S34, S37 y el sting existen; las 12 transcripciones dicen la frase de su línea. Nada regenerado.
2. `HISTORY`: `src/video/episodes/pastores/story.ts` (12 clips, 1318 + 30 = 1348 cuadros, 14 beats con narración y referencia, 14 subtítulos, dos citas palabra por palabra con los tiempos de los `*.words.json`, título, «Lucas 2» y frase remate).
3. `CODE`: `shots.ts` con los 13 planos (FV en tres capas con el vigilante `between` y el pastorcito encima del escritorio; FC en dos capas en los ocho planos del campo; BELEN-N y la calle como placas), sets copiados de los `*.set.json` y el ambiente de la tabla por plano (`particles`, `lights` con `flicker`, `tints`, `handheld`, `bg.blur`, `loopCuts`/`strideKeys`). `Luz.tsx` dibuja ANG y HUESTES en `screen` con el `underlay`.
4. `CODE`: `sound.ts` con 15 pistas (M18 ×2, M15, S26, S24, S37, S32 ×3 —el archivo dura 5 s y se encadena—, S18, S07, S08, S34 ×2).
5. `CODE`: `Composition.tsx` (composición `Pastores`, `FilmGrain` 0,06 una vez, etiqueta «ANIMATIC DE REVISIÓN», `IsmaelSting` sobre M2, que sigue hasta 1348); `Root.tsx` con `Pastores` y `PastoresPublicacion` en `Folder "Instagram"` después de María; `package.json` con `render:pastores` y `render:pastores-publicacion` (este no se ejecutó). `npx tsc --noEmit` limpio.
6. `DOCS`: tres filas de HIST-015 en `docs/ASSET-CATALOG.md` (piezas, narración, música y efectos), en `animatic`.
7. `RENDER`: `npm run render:pastores`, dos pasadas (la segunda es la entregada), Remotion en el puerto 3101.
8. `REVIEW`: cuadros de la lista y pares 136/137 → 138, 330/331, 397/398, 911/912, 1211/1212 y 1347/0; detalles a tamaño completo de los bordes de las figuras (filo de croma), del ángel (cabeza) y de los vecinos.

**Arreglos tras la primera pasada:**

- **Huestes casi invisibles en P7:** con el centro de HUESTES en (840, 700) y el tilt hasta y 1450, las bandas de luz quedaban sobre el borde de arriba cuando la cita estaba en pantalla. Ahora HUESTES va centrada en (840, **1000**) del lienzo de FC, sube antes (0,85 ya en 802, «alababa») y el tilt termina en y **1330** (no 1450): el cielo lleno de luces se ve detrás de la cita y las caras quedan en y ≈ 900–1240.
- **P4 lavado:** el tinte de base (0,15) más la luz de arriba (0,38) dejaban el plano gris; bajados a 0,06 y 0,30. Los dos destellos (0,55 al entrar y 0,5 en 396–402) se conservan.
- **P11 (amanecer):** luz rosada más alta y fuerte (0,40 → 0,55) y tinte en `screen` 0,24.
- **Mezcla:** M15 subida a 0,45 en P2–P3 (el comienzo del archivo es suave: la cola de P2 medía −55,6), bajada en la apertura (0,36 en 1160, 0,32 en 1212, 0,22 → 0,2 en M2; la vuelta a la portería medía −30,2); M18 de las huestes de 0,2 a 0,14 (el aire tras «¡Gloria…!» medía −33,5).

**Niveles finales:** M18 0,22 (gancho, la intro suave del archivo) y 0,14 (huestes, desde el cuadro 368 del archivo, para que las campanas entren en «¡Gloria»); S26 0,35 (desde 24 s del archivo); S24 0,2; S37 0,08; S32 0,12 (campo) y 0,08 (caminata); M15 0 → 0,45 → 0,3 → 0,42 (la luz) → 0,38 → 0,06 (650–700) → 0,3 → 0 (800–905) → 0,35 → 0,3 → 0,36 («glorificando») → 0,32 → 0,22 → 0,2 → 0; S18 0,1; S07 0,3; S08 0,15; S34 0,12 y 0,06.

**Mezcla medida en review-01 (RMS por tramo, ventanas de 100 ms):** voz −23,2 a −26,0 dBFS en diez clips; **L08 −21,9 y L09 −21,2** (esos dos clips de Fish salen más fuertes; la voz va a volumen 1, así que quedan apenas sobre −22). Cama entre frases: cola de M1 −43,2; corte por luz −37,8; antes de que hable el ángel −35,2; P5a −40,8; aire de las huestes −36,4; P9 −37,8; vuelta a la portería −33,0 (M15 «abre», algo sobre −36); final −42,7. Silencios buscados: «¿La señal?» −49,9 y la entrada de P7 −50,2; el match cut −69 (M15 todavía no entra) y la cola de P2 −54,4. Sting −17,8. **Pico −3,7 dBFS** (en el sting). Medido, no escuchado.

**Desvíos respecto del plan:**

- **HUESTES en (840, 1000)** y **tilt de P7 hasta y 1330** (no (840, 700) ni 1450), por lo dicho arriba.
- **José y María (JMP-S1) en x 680** (no 720) de BELEN-N, para que no se monten sobre el borde del pesebre.
- **ANG con `blur` 2,5 px** desde el principio (el plan lo dejaba como remedio): la cabeza se lee como parte del cuerpo de luz, sin aro.
- **Caminata:** 840 px de lienzo en 90 cuadros (`strideKeys` de 420 a 1260), con la cámara recorriendo 420; los pies quedan fuera del cuadro.
- **S32 se encadena** (el archivo dura 5,04 s): dos tramos en el campo (138–288 y 286–346, el segundo desde el cuadro 20 del archivo) y uno en la caminata.
- **Frase remate hasta 1318** (no 1347), como en HIST-010 y HIST-014: el símbolo del sting ocupa la misma franja alta.
- **Sin filtro de bordes de croma:** en los detalles a tamaño completo no se vio filo verde en ninguna figura, así que no se definió `pastores-defringe`.

**Comprobado en los cuadros:** el corte recto del torso del vigilante queda bajo el canto del escritorio en M1 (también a `z` 1,45) y en M2; el de los grupos de pastores y de los vecinos nunca entra en cuadro; sin bordes de fondo ni huecos en el parallax de FV y FC ni en los paneos (P8, P10); match cut 137 → 138 con la cabeza del pastorcito y la del pastor principal en ≈ (720, 900–960) de pantalla; corte por luz 330 → 331; `temor` entra en 398 bajo el destello; las huestes ya no están en 911/912; corte por el amanecer 1211 → 1212; cortes de sprite en sus palabras (32, 76, 342, 398, 572, 832, 1015, 1064, 1118, 1157, 1238, 1291); el ángel y las huestes son luz, sin alas ni aro; la cita Lc 2:10-11 sobre el cielo y Lc 2:14 sobre las huestes se leen con sombra fuerte; ningún subtítulo ni cita tapa una cara (P11 va abajo, sobre los pechos y el brazo alzado); el sting entra sobre M2, sin negro; la etiqueta de animatic solo en `Pastores`.

**No verificado / problemas conocidos:**

- **Nadie ha escuchado el render.** Niveles medidos por RMS. Los efectos nunca se habían escuchado (S26 elegido por su curva de volumen; S18 como «brillo» puede sonar musical de más). L09 tiene su aire (cita 2,4 s en pantalla), pero si suena apurada solo se sabe al oírla.
- **P11:** el subtítulo cruza el brazo y el cayado alzados del pastor principal (no la cara); el amanecer se lee más lila que dorado.
- **Corte por luz (325–345):** el destello lava todo el cuadro durante ~0,5 s (buscado); los textos siguen legibles.
- **M1:** los destellos sobre los fuegos son partículas fijas en pantalla; al acercarse la cámara se apagan (60–90), como pide el plan.
- **BELEN-N** tiene estrellas pintadas en la ventana (cielo, no la estrella de Belén); no hay estrella en ningún plano del campo.
- Fondos y hojas blandos (límite aceptado), sobre todo M1 al final y los grupos de pastores a `zr` 1,25–1,30. El render solo funciona en esta máquina (música y efectos fuera de git).

**Archivos:** creados `src/video/episodes/pastores/{story.ts,shots.ts,sound.ts,Luz.tsx,Composition.tsx}`; modificados `src/video/Root.tsx`, `package.json`, `docs/ASSET-CATALOG.md`, este plan y la fila HIST-015 de `docs/episodes/INDEX.md`. Sin cambios en `src/video/stage/*`, en los artes ni en otros episodios (María incluida).

**Siguiente paso:** que la persona vea el MP4 con sonido, a tamaño de móvil → `ismv-revision HIST-015`. No se renderizó `PastoresPublicacion`. El episodio no está aprobado.

## Aprobación del animatic y cierre (2026-12-01, `ismv-cerrar HIST-015`)

La persona aprobó el animatic `review-01` el 2026-12-01 («Apruebo los dos», junto con el otro Eco de diciembre) para pasar a publicación. Se publica con el arte del animatic.

- **Versión de publicación:** `npm run render:pastores-publicacion` (composición `PastoresPublicacion`, sin etiqueta de revisión) → `public/videos/ismael-015-pastores-publicacion.mp4`, medido con ffprobe: 1080 × 1920, 30 fps, H.264 + AAC, 1348 cuadros, 44,9 s, 50,7 MB.
- **Portada (propuesta):** `src/video/episodes/pastores/Cover.tsx`, Still `PastoresCover` en `Root.tsx`, `npm run render:pastores-portada` → `public/assets/social/hist-015/instagram-reel-cover.png` (renderizada con Remotion en el puerto 3105, revisada a tamaño completo).
- **Copy:** `docs/deliveries/HIST-015-copy-redes.md` (Instagram Reels y YouTube Shorts, etiquetas contadas con script).
- **Pendiente:** aprobación de la portada y el copy por la persona. Publicación: viernes 11 de diciembre de 2026, 5:00 p. m.. No está publicado.
