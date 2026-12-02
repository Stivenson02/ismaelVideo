# Plan de producción — HIST-014

**Historia:** María: «He aquí la sierva del Señor» (Eco de diciembre; publicación prevista: viernes 4 de diciembre de 2026, 5:00 p. m.)
**Documento fuente:** `docs/episodes/14-maria.md`, con el brief «Preparación para plan» (gate del 2026-12-01).
**Estado:** `plan-approved` (2026-12-01, la persona: «Apruebo, ejecútalo»), junto con las opciones por defecto de `docs/episodes/14-maria-preproduccion.md` §4.
**Objetivo:** `animatic` audiovisual de revisión, con las piezas de la preproducción, la voz de Fish (Joss), música M15 y M18 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1350 cuadros (45,0 s)** = 1320 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `Maria`, con el mismo formato de HIST-010 (José), del que comparte la calle de Nazaret:

- FH (escritorio de hoy) como placa con push-in y pull-out; FC (casa de María) **en tres capas con parallax** en los planos amplios y como placa desenfocada en los primeros planos; la calle de HIST-010 como placa;
- hojas de sprites cortadas a 12 fps y ancladas a la voz medida;
- la letra manuscrita del cuaderno («Dios, ¿cómo va a salir esto?» y «Sí.») escrita en Remotion siguiendo el lápiz;
- la luz de Gabriel (LUZ) detrás de él, en `screen`;
- subtítulos, tres citas con su referencia (palabra por palabra) y frase remate escrita;
- ambiente en cada plano (`EFECTOS-DE-AMBIENTE.md`) y `FilmGrain` una vez;
- bucle al cuaderno en blanco y sting de ~1 s sin negro.

El animatic sirve para revisar el ritmo, la lectura en móvil, la sincronía entre voz y gesto, la escritura del cuaderno, la entrada de la luz y de Gabriel, el aire alrededor de «¿Cómo será esto?», el salto del «sí» (MARIAC-S2), el silencio en que el ángel se va, las dos disolvencias por luz y el bucle. **La fuente de los tiempos es la hoja de animación** (`docs/episodes/14-maria-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros.

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Historia, enfoque y guion v1 `script-approved` (2026-11-27, «Apruebo todo»), con las citas Lc 1:34 y Lc 1:37 (fragmentos) y Lc 1:38 (hasta «palabra») en RVR1960; las inferencias «no entendía cómo» y «el ángel no la regañó» van como narración.
  - Artes crudos (2026-11-27): 17 recursos (10 A, 6 B, 1 C); Gabriel como varón de rostro sereno, lino marfil, luz de borde, sin alas ni halo.
  - Voz medida (11 `*.words.json`, Joss, 2026-12-01) y hoja de animación por cuadro.
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Pendiente de la persona (se aprueba con este plan):** las 13 opciones por defecto de la preproducción §4 (FC en capas; MANO-S1 sin corrección y girada; MANO-S2 en el bucle; MARIA-S1 sin `inquieta-blink`; MARIA-S2 sin `pecho`; salto de MARIAC-S2 como corte; P2 con MARIAC-S1 `piensa`; LUZ detrás de Gabriel; corte de reacción P6b; el paño; aire de L06; 45,0 s; sonido). Si cambia una, se ajusta este plan antes de ejecutar.
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; subtítulos sin tapar caras; seres celestiales sin solución automática), `docs/technical/ANIMACION-POR-CAPAS.md` §6, `docs/technical/EFECTOS-DE-AMBIENTE.md` y `docs/youtube/MUSICA.md` §10–§11. Remotion en el puerto 3101 (`remotion.config.ts`).
- **No se hace en este animatic:**
  - ampliar ×2 hojas y fondos;
  - portada (C) y su `Still` (`MariaCover`, como `JoseCover`): se hace al cerrar, con `ismv-cerrar`;
  - render de publicación (`MariaPublicacion` se registra, pero no se renderiza hasta que la persona apruebe la revisión);
  - copy de redes;
  - cambios al guion, a la voz o a las piezas (si L06 se siente apurada, se regenera en Fish, fuera de este plan);
  - publicación.

  **No se toca** ningún arte, y en particular la base compartida `characters/maria/base.png` y la calle `backgrounds/nazaret-taller-jose/` (HIST-009, 010, 015 y 016). No se modifica nada de HIST-001 a HIST-013.

## Estado de assets y límites que el plan respeta

- **Fondos:**

  | ID | Carpeta en `public/assets/backgrounds/` | Lienzo | Planos | Uso |
  |---|---|---|---|---|
  | FH | `hist-014-escritorio-noche/` | 1440 × 2560 | M1, M9 | Placa `…-full-reference.png` |
  | FC | `nazaret-casa-maria/` | 1680 × 2240 | P3b, P4a, P6c, P8 | `planes`: `l0` (p 0,4), `l1` (p 1), `l2` (p 1,3, delante de las figuras) |
  | FC sin `l2` | `nazaret-casa-maria/` | 1680 × 2240 | P4b, P6a | `planes`: `l0` (0,4) y `l1` (1): el taburete no sale en ese encuadre y su borde se vería |
  | FC placa | `nazaret-casa-maria/nazaret-casa-maria-full-reference.png` | 1680 × 2240 | P2, P5, P6b, P7 | Desenfocada (`bg.blur` 8) detrás de los primeros planos |
  | Calle | `nazaret-taller-jose/nazaret-taller-jose-l0.png` | 1620 × 2160 | P3a | Placa (la usa HIST-010 en P4a) |

  - El zoom `z` de la hoja es **relativo a la cobertura**: `zoom = z · coverZoom(lienzo, 1080 × 1920)`, como en José.
  - **Holgura medida antes de planear** (lección de HIST-008 y HIST-010). FH (1440 × 2560, cobertura 0,75): sin holgura a `z` 1,00; centro x ∈ [720/z, 1440 − 720/z], y ∈ [1280/z, 2560 − 1280/z] (a 1,12: x 643–797; a 1,20: x 600–840, y 1067–1493). FC (1680 × 2240, cobertura 0,857): x ∈ [630/z, 1680 − 630/z], y ∈ [1120/z, 2240 − 1120/z] (a 1,00: x 630–1050, y = 1120; a 1,50: x 420–1260, y 747–1493). Calle (1620 × 2160, cobertura 0,889): x ∈ [607,5/z, 1620 − 607,5/z], y ∈ [1080/z, 2160 − 1080/z].
  - **FC con el taburete (`l2`, p 1,3):** `planeCamera` no limita las capas delanteras. `l2` es transparente salvo el taburete y las vasijas, que tocan sus bordes izquierdo e inferior: el borde solo se ve si la cámara mira a la izquierda o hacia abajo. Condición: `840 + 1,3·(x − 840) ≥ 540 / (0,857·(1 + 1,3·(z − 1)))` (a `z` 1,00: x ≥ 678) y, si y > 1120, `1120 + 1,3·(y − 1120) ≤ 2240 − 960 / (0,857·(1 + 1,3·(z − 1)))`. Todos los planos con `l2` de la hoja cumplen (x ≥ 740; P3b mira algo hacia abajo, y = 1180–1200, con el borde inferior en y ≥ 1969 de pantalla).
  - Los fondos están ampliados ×1,53–1,55 desde el original y se verán blandos, más en P4b–P6a (`z` 1,5–1,7). Límite aceptado para el animatic.
- **Sprites** (`*.set.json`; todas las celdas de 512 × 768):

  | Set | Carpeta en `public/assets/` | Cuadros que se usan | Ancla del set |
  |---|---|---|---|
  | GAB-S1 | `characters/gabriel/s1/` | quieto, abre, extiende, extiende-blink | (234, 750) |
  | MARIA-S1 | `characters/maria/hist-014/s1/` | pano, mira, inquieta (**no** inquieta-blink) | (268, 760) |
  | MARIA-S2 | `characters/maria/hist-014/s2/` | mira, paz, paz-blink (**no** pecho) | (267, 757) |
  | MARIAC-S1 | `characters/maria/primer-plano/s1/` | piensa, pregunta, pregunta-blink, escucha | (256, 752) |
  | MARIAC-S2 | `characters/maria/primer-plano/s2/` | inclina, levanta, sonrie, sonrie-blink | (258, 729) |
  | MANO-S1 | `props/hist-014/mano-s1/` | escribe, detiene, duda, suelta | código: punta del lápiz (171, 421) |
  | MANO-S2 | `props/hist-014/mano-s2/` | toma, escribe, levanta, reposa | código: punta del lápiz (132, 455) |

  - Primeros planos a k ≈ 2,1 px de pantalla por px de celda; medio cuerpo de María a k ≈ 2,2 px de lienzo (≈ 1,9 de pantalla). Se ven blandos: límite aceptado.
  - MARIA-S1 `inquieta` (43 %) y MARIAC-S2 `levanta` (46 %) se aceptan como cortes en su palabra; no se generan intermedios.
- **Bases sueltas:** `characters/gabriel/espalda.png` (GABE, P3a). `characters/gabriel/base.png`, `characters/maria/primer-plano/base.png` y `characters/maria/base.png` no salen en pantalla.
- **Luz:** `characters/gabriel/luz-hist-014.png` (1024 × 1536, RGB sobre negro), en `mix-blend-mode: screen`.
- **Avisos aceptados** (preproducción §3–§4, pendientes de la persona): MANO-S1/S2 sin registro y con el puño cortado en la celda; `l0` de FC sin registro (solo por la puerta; parallax sin huecos); cinturón ocre de MARIA-S2 (lo tiene la base); el paño desaparece entre P6c y P8 (lo cubre P7); FH pequeña (×1,53).
- **Audio:**
  - 11 MP3 de Fish, voz Joss (2026-12-01). Permiso de voces públicas dado por resuelto por la persona; falta anotar modelo y plan en `14-maria-voz.md` (no bloquea).
  - Música M15 `audio/music/m15-nostalgia-autumn-memory-165948.mp3` y M18 `audio/music/m18-villancico-that-christmas-176114.mp3`. **No** se usa M06 (es IA y obligaría a declararla).
  - Efectos de `audio/sfx/terceros/` (Pixabay, registrados, **sin escuchar**): S06 `s06-viento-ambiente-159611.mp3`, S12 `s12-golpe-corto-suave-44138.mp3`, S18 `s18-sincopa-suave-47274.mp3`. Música y efectos están fuera de git: el render solo funciona en esta máquina.
  - **Ausentes:** lápiz sobre papel (se omite; ni S20 ni S21 suenan a lápiz) y brillo (S18 lo sustituye; alternativa `s22-campanita-mano-45292.mp3`).
  - Sting `audio/sfx/ismael-outro-sting-short.wav` (ya existe).
- La composición lleva la etiqueta «ANIMATIC DE REVISIÓN»; `MariaPublicacion` es la misma sin etiqueta.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra (sin pasar del final del archivo).

| Clip | Archivo `14-maria-…` | Entra | Última palabra | Corta en | Cuadros | Plano |
|---|---|---:|---:|---:|---:|---|
| L01 | `L01-gancho.mp3` | 0 | 154 | 159 | 159 | M1 |
| L02 | `L02-puente.mp3` | 176 | 209 | 215 | 39 | P2 |
| L03 | `L03-conflicto.mp3` | 226 | 379 | 385 | 159 | P3a–P3b |
| L04 | `L04-noticia.mp3` | 404 | 566 | 572 | 168 | P4a–P4b |
| L05 | `L05-pregunta.mp3` | 584 | 652 | 658 | 74 | P5 |
| L06 | `L06-cita-lc1-34.mp3` | 672 | 695 | 701 | 29 | P5 |
| L07 | `L07-respuesta.mp3` | 724 | 882 | 888 | 164 | P6a–P6b |
| L08 | `L08-cita-lc1-37.mp3` | 900 | 942 | 948 | 48 | P6c |
| L09 | `L09-entonces.mp3` | 961 | 991 | 997 | 36 | P7 |
| L10 | `L10-cita-lc1-38.mp3` | 1007 | 1121 | 1127 | 120 | P7 |
| L11 | `L11-remate.mp3` | 1190 | 1294 | 1298 | 108 | M9 |

Palabras de referencia (cuadro global): «escribes» 7, «pregunta» 31, «culpa» 85, «dudar» 140 · «María» 176 · «Nazaret» 232, «Gabriel» 285, «una» 305, «María» 371 · «inquietó» 417, «El ángel» 445, «dijo» 462, «no temiera» 473, «Jesús» 556 · «y preguntó» 634 · «¿Cómo» 672, «será» 679, «esto?» 685 · «regañó» 748, «explicó» 780, «vendría» 824, «sobre ella» 840 · «Nada» 900, «Dios» 936 · «He aquí» 1007, «Hágase» 1065, «palabra» 1111 · «aún así» 1256, «decirle» 1269, «sí» 1288.

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara, el ambiente y los sonidos de cada plano están en la hoja (§7 de la preproducción) y se copian a `shots.ts` y `sound.ts`.

| # | Tramo | Cuadros | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** M1 | 0–169 | L01 | FH. MANO-S1: `escribe` 0 · `detiene` 48 · `duda` 86 · `suelta` 140. Letra «Dios, ¿cómo va / a salir esto?» 4–46. Título «¿Se vale preguntarle a Dios?» 0–90 | Fija hasta 20; push-in `z` 1,00 → 1,12 hacia la página. **Disolvencia por luz** 150–176 (P2 con `crossfadeIn` 10) |
| 2 | **Puente** P2 | 170–223 | L02 | FC desenfocada; MARIAC-S1 `piensa`, respiración. «Lucas 1» 182–222 | `z` 1,15 → 1,20. Corte |
| 3 | Conflicto P3a | 224–304 | L03 («En Nazaret… Gabriel») | Calle; GABE de espaldas camina hacia la puerta de la derecha y se aleja (k 0,62 → 0,48), con `bob` | Paneo `z` 1,00 → 1,05, x 760 → 960. Corte por la puerta en «una» |
| 4 | Conflicto P3b | 305–389 | L03 («a una virgen… María.») | FC en capas; MARIA-S1 `pano`, medio cuerpo a la derecha | `z` 1,10 → 1,16; acento en «María» (371). Corte |
| 5 | Giro 1 P4a | 390–444 | L04 («Ella se inquietó.») | FC en capas, plano amplio. Gabriel (`quieto`) en el vano, LUZ que sube 390–410. María: `pano` → `mira` 400 → `inquieta` 418 | `z` 1,00 → 1,04. **Corte por mirada** en «El ángel» |
| 6 | Giro 1 P4b | 445–579 | L04 (resto) | FC sin `l2`; GAB-S1 `quieto` → `abre` 460 → `extiende` 474 → `extiende-blink` 520–522; LUZ late en «Jesús» (556) | Push-in `z` 1,50 → 1,62. Corte |
| 7 | **Giro 2** P5 | 580–721 | L05 + L06 (cita Lc 1:34) | FC desenfocada; MARIAC-S1 `piensa` → `pregunta` 634 → `pregunta-blink` 648–650 → `escucha` 708. Cita 672–721 | Push-in 1,15 → 1,22. Música casi a cero 650–722. Corte |
| 8 | Respuesta P6a | 722–823 | L07 («El ángel no la regañó… Espíritu Santo») | FC sin `l2`; GAB-S1 `extiende`, parpadeo 764–766; LUZ crece desde 780 | `z` 1,62 → 1,70. Corte en «vendría» |
| 9 | Respuesta P6b | 824–897 | L07 («vendría sobre ella, y dijo:») | FC desenfocada; MARIAC-S1 `escucha`, parpadeo 862–864; luz cálida que crece sobre ella desde 840 | Push-in 1,18 → 1,22. Corte |
| 10 | Respuesta P6c | 898–956 | L08 (cita Lc 1:37) | FC en capas, plano amplio: Gabriel `extiende` con LUZ; María MARIA-S1 `mira` (con el paño) | Pull-out 1,08 → 1,00. Corte |
| 11 | **Revelación** P7 | 957–1131 | L09 + L10 (cita Lc 1:38) | FC desenfocada; MARIAC-S2 `inclina` → `levanta` 1006 → `sonrie` 1064 → `sonrie-blink` 1100–1102 | Fija `z` 1,18; acento 1,18 → 1,20 (1006–1016). M15 abre en 1007. Corte al plano amplio |
| 12 | El ángel se va P8 | 1132–1181 | — (silencio) | FC en capas; la puerta vacía; LUZ se retira 1132–1165; MARIA-S2 `mira` → `paz` 1156 → `paz-blink` 1170–1172 | Push-in 1,00 → 1,05 hacia María. **Disolvencia por luz** 1170–1190 (M9 con `crossfadeIn` 10) |
| 13 | **Remate** M9 | 1182–1319 | L11 | FH con la pregunta escrita y el lápiz suelto. MANO-S2 `toma` entra 1186–1204 → `escribe` 1256 → «Sí.» 1270–1292 → `levanta` 1296 → `reposa` 1310. Frase remate 1190–1349 | Pull-out `z` 1,20 → 1,04 |
| 14 | **Sting** | 1320–1349 | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre M9 (que sigue hasta 1350), sin negro | El bucle vuelve a M1: la página en blanco |

**Nadie habla en cuadro.** Las tres citas las dice el narrador; María y Gabriel tienen la boca cerrada y no se anima ninguna boca. Lc 1:38b («y el ángel se fue de su presencia») no se narra: se muestra en P8.

### Piezas que necesitan un ajuste en código (sin arte nuevo ni cambios en `stage/`)

- **MANO-S1 y MANO-S2: ancla en la punta del lápiz y giro.** Los sets se copian como constantes, pero con el ancla en la punta del lápiz de `escribe` (S1 `{ x: 171, y: 421 }`, S2 `{ x: 132, y: 455 }`) para que el ancla caiga en la letra; los demás cuadros con esa misma ancla (sin corrección: el registro fallido es el gesto). La figura va en `space: 'world'` sobre FH, a k ≈ 1,6 px de pantalla por px de celda (≈ 2,0 de lienzo a `z` 1,05) y con `rot` ≈ **−25°** (gira alrededor del ancla), para que el puño, cortado en recto por la celda, salga por el borde derecho del cuadro. Comprobación: con la punta en (520, 1060) de pantalla, la esquina inferior derecha de la celda cae en ≈ (1250, 1330), fuera por la derecha; si se ve un trozo del corte, se sube el giro a −30° o se acerca la mano.
- **MANO-S1, la mano escribe.** Durante `escribe` (0–47) la figura se desliza en x siguiendo la letra: renglón 1, 4–28, de x ≈ 180 a 600 del lienzo; vuelta al inicio del renglón 2 (28–30); renglón 2, 30–46. En `detiene`, `duda` y `suelta` queda quieta.
- **MANO-S2, entrada.** `toma` entra deslizándose desde abajo a la derecha (1186–1204), con el lápiz suelto donde lo dejó M1 (la punta de `toma` está a 13 px de la de `suelta`); en `escribe` la punta queda al inicio del «Sí.» y se desliza ~90 px de lienzo mientras se escribe (1270–1292).
- **Letra manuscrita (componente nuevo del episodio, `Manuscrito`).** Se dibuja con el **`underlay` del plano** (existe desde HIST-011): va entre el fondo y la mano, recibe la cámara y convierte coordenadas del lienzo de FH a pantalla, así que sigue el push-in y el pull-out. Fuente **Caveat** (`@remotion/google-fonts/Caveat`, OFL; el paquete ya está instalado y `brand/app/theme.ts` carga así Lora y Geist), color grafito (≈ `#3b3430`, opacidad 0,85), ~70 px de lienzo. Cada renglón se descubre de izquierda a derecha con `clipPath: inset(0 X% 0 0)` según el cuadro. Textos y posición en el lienzo: «Dios, ¿cómo va» (y ≈ 1330) y «a salir esto?» (y ≈ 1420), de x ≈ 180; «Sí.» (y ≈ 1510). En M9 los dos primeros renglones ya están completos desde el primer cuadro y el «Sí.» se descubre 1270–1292. Los tres renglones quedan en y < 1250 de pantalla (fuera de la franja de la interfaz) con las cámaras de la hoja; se comprueba en el render.
- **LUZ detrás de Gabriel (P4a–P6c, P8).** Otro `underlay` (P4a, P4b, P6a, P6c, P8): un `Img` de `luz-hist-014.png` con `mixBlendMode: 'screen'`, en coordenadas del lienzo de FC (centro ≈ (370, 950), k ≈ 0,85; en P4b/P6a la misma posición del mundo) y opacidad por claves: sube 390–410 (0 → 0,9), late en 556 (1,0), crece 780–823 (0,9 → 1,0, con escala 0,85 → 0,95), plena en P6c y se retira en P8 (1132–1165, 0,9 → 0). **Gabriel va delante de `l1` (sin `between`)**: así la luz queda detrás de él y delante de la pared, y se derrama en el cuarto. Sin halo ni resplandor alrededor de la cabeza (la LUZ es vertical y queda detrás del cuerpo).
- **Gabriel en el vano.** GAB-S1 en `space: 'world'`, pies en ≈ (370, 1560) del lienzo (un paso dentro del umbral), k ≈ 1,37 de lienzo; mira a la derecha (no se refleja). El vano mide x 177–560: con `extiende` la mano puede pasar sobre la hoja derecha de la puerta (está delante de `l1`, se ve bien).
- **María en primer término (P3b, P4a, P6c, P8).** MARIA-S1 y S2 miran a la izquierda en el arte (no se reflejan). Medio cuerpo con el ancla ≈ (1180–1250, 2240–2300) del lienzo, debajo del borde inferior del cuadro (el corte de la cintura no se ve), a k ≈ 2,2 de lienzo: la barbilla queda en y ≤ 1140 de pantalla, por encima de los subtítulos de abajo. Las dos hojas con la misma escala y ancla en pantalla, para que P8 empalme con P6c.
- **Primeros planos (P2, P5, P6b, P7).** MARIAC-S1/S2 en coordenadas de pantalla, a la derecha del centro (ancla x ≈ 600), k ≈ 2,1, ancla 30–60 px bajo el borde inferior: la cara queda en y ≈ 700–1140 y el velo empieza en y ≈ 460–540. Fondo: la placa de FC con `bg.blur` 8. Subtítulos y citas **arriba**.
- **Gabriel de espaldas (P3a).** GABE en `space: 'world'` sobre la calle, ancla en los pies: x 900 → 1180, y 1900 → 1640, k 0,62 → 0,48 (se aleja hacia la puerta de la derecha, x ≈ 1390–1435), con `bob(…)` de `sprites.ts` (amplitud ~6 px, ciclo de 16 cuadros) para el paso. Sin ciclo de caminata (no hay hoja).
- **Disolvencias por luz (M1 → P2 y P8 → M9).** Dos `Sequence` propias, como `LightSweep` de José: un resplandor cálido en `screen` sube, cubre el cruce y baja (150–176 y 1170–1192), con pico ≤ 0,8 para no lavar la cara de María en P2. P2 y M9 entran con `crossfadeIn` 10.
- **Acento del sí (P7).** En 1006 (cambio a `levanta`) la cámara da un acento 1,18 → 1,20 en 10 cuadros para absorber el salto de 46 %.
- **Respiración.** `breathe` en todas las figuras sostenidas (María, MARIAC, Gabriel). No en las manos.

### Ambiente por plano (los tres movimientos)

Campos de `LayeredShot` que ya existen (`layered.tsx`, `effects.tsx`, `sprites.ts`); no hace falta API nueva.

| Plano | Cámara | Figura | Ambiente |
|---|---|---|---|
| M1 | push-in 1,00 → 1,12 · `handheld` { amp 2 } | MANO-S1 escribe y suelta | `lights` sobre 4–5 bombillas (borde izquierdo y superior) con `opacity: flicker('luces', …, 0,55, 0,15)`; `particles` `dust` (count 25, opacidad 0,3) en el cono cálido |
| P2 | push-in 1,15 → 1,20 | MARIAC-S1 `piensa`, respiración | `dust` `behind` en el haz de la ventana (derecha); `bg.blur` 8 |
| P3a | paneo +200 | GABE con `bob` | `petals` (count 12, `speed` 0,6) y `dust` contra el sol (arriba a la derecha) |
| P3b | push-in 1,10 → 1,16 · `handheld` { amp 2 } | MARIA-S1 `pano`, respiración | `dust` en el haz pintado de la ventana |
| P4a | 1,00 → 1,04 | María `pano` → `mira` → `inquieta`; Gabriel aparece | LUZ sube (underlay); `dust` en la luz de la puerta; `lights` cálida baja en el suelo frente al vano |
| P4b | push-in 1,50 → 1,62 (sin cámara en mano) | GAB-S1 abre y extiende | LUZ con latido en «Jesús»; `dust` lento |
| P5 | push-in 1,15 → 1,22 | MARIAC-S1 piensa → pregunta → escucha | `dust` casi invisible (count 15, opacidad 0,2) |
| P6a | 1,62 → 1,70 | GAB-S1 `extiende`, parpadeo | LUZ crece; `sparkle` escaso (count 8, `behind`) en el vano, lejos de la cabeza |
| P6b | 1,18 → 1,22 | MARIAC-S1 `escucha`, parpadeo | `lights` cálida sobre la cara con `radius` animado (crece desde 840); `dust` lento |
| P6c | pull-out 1,08 → 1,00 | Gabriel y María sostenidos, respiración | LUZ plena; `dust` |
| P7 | fija 1,18 + acento | MARIAC-S2 el sí | la luz cálida de P6b sostenida; `dust` casi invisible; sin cámara en mano |
| P8 | push-in 1,00 → 1,05 | MARIA-S2 `mira` → `paz` | LUZ se retira; el `dust` de la puerta baja a 0 con ella |
| M9 | pull-out 1,20 → 1,04 · `handheld` { amp 2 } | MANO-S2 toma → escribe → reposa | las mismas `lights` con `flicker` |

`<FilmGrain opacity={0.06} />` una vez, encima de las secuencias (unifica FH, FC y la calle de otra generación y disimula las hojas ampliadas). No se usa `haze` (no hay calor ni agua).

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, nunca de la transcripción automática («temiera,», «dijo.», «Señor.», la «y» del «…»). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos de la narración** (cuadro de entrada, por la palabra medida):
  - 0 «Le escribes a Dios una pregunta…» · 63 «y enseguida te da culpa, como si preguntar fuera dudar.»
  - 176 «María también preguntó.»
  - 226 «En Nazaret, Dios envió al ángel Gabriel» · 305 «a una virgen comprometida con José: María.»
  - 404 «Ella se inquietó.» · 445 «El ángel le dijo que no temiera:» · 501 «tendría un hijo, y lo llamaría Jesús.»
  - 584 «Pero ella no entendía cómo, y preguntó:»
  - 724 «El ángel no la regañó:» · 775 «le explicó que el Espíritu Santo» · 824 «vendría sobre ella, y dijo:»
  - 961 «Entonces María dijo:»
- **Citas** (otro estilo, entre « », con la referencia y entrada palabra por palabra con `KineticText`, tiempos de los `*.words.json`; sin subtítulo aparte):
  - 672–721: «¿Cómo será esto?» · Lc 1:34 (fragmento).
  - 900–956: «nada hay imposible para Dios» · Lc 1:37 (fragmento, en minúscula y sin «porque», como en el guion).
  - 1007–1131: «He aquí la sierva del Señor; hágase conmigo conforme a tu palabra» · Lc 1:38.
- **Otros textos:**
  - Título «¿Se vale preguntarle a Dios?», 0–90, en la franja alta, por debajo de los 250 px.
  - «Lucas 1», 182–222, arriba.
  - Letra manuscrita del cuaderno (parte del escenario, no subtítulo): «Dios, ¿cómo va a salir esto?» (4–46, y visible en M9) y «Sí.» (1270–1349).
  - Frase remate «Puedes preguntarle a Dios cómo… y aun así decirle que sí.», 1190–1349, palabra por palabra con L11, en la banda superior, sin subtítulo aparte. Es aplicación: estilo de remate, no de cita.
- **Paráfrasis e inferencias, no cita:** «Dios envió al ángel Gabriel a una virgen comprometida con José», «Ella se inquietó», «le dijo que no temiera: tendría un hijo, y lo llamaría Jesús», «no entendía cómo», «El ángel no la regañó», «le explicó que el Espíritu Santo vendría sobre ella» van como narración.
- **Colocación (subtítulos sin tapar caras):**

  | Plano | Posición | Por qué |
  |---|---|---|
  | M1 | Banda media (y ≈ 560), bajo el título | Sobre la Biblia y la taza; la página y la letra quedan abajo (y ≈ 1000–1250) |
  | P2, P5, P6b, P7 (primeros planos; también las citas Lc 1:34 y Lc 1:38) | Arriba (y ≈ 290–520) | La cara en y ≈ 700–1140; arriba solo el velo |
  | P3a | Arriba | Gabriel en el centro; arriba, cielo |
  | P3b, P4a, P4b, P6a | Abajo (línea base y ≈ 1240) | Caras en el tercio medio-alto; en P4a el subtítulo es de una línea |
  | P6c (cita Lc 1:37) | Arriba, a 52 px | En el plano amplio la barbilla de María está en y ≈ 1140; la cabeza de Gabriel empieza en y ≈ 460 |
  | M9 (frase remate) | Arriba (y ≈ 300–540) | La página y la mano abajo |

  Ningún texto entra en las franjas de 250 px arriba, 670 px abajo ni 120 px a la derecha. Lección de José y Zaqueo: con medios cuerpos grandes las caras pueden caer más abajo de lo previsto; si en la revisión de fotogramas un texto tapa una cara, se mueve a la otra banda.

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 11 clips, M15, M18, S06, S12, S18 y el sting existen en sus rutas (comprobado al planear: existen todos). Las 11 transcripciones ya coinciden con el guion; si al ejecutar un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/maria/story.ts` con:
  - `clips` (archivo, inicio y cuadros según la tabla de medición; voz `Joss`);
  - `SCENE_FRAMES` = 1320, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1350;
  - los beats `hook`, `bridge`, `sent`, `virgin`, `troubled`, `fearnot`, `question`, `answer`, `upon`, `impossible`, `yes`, `departed`, `closing` y `sting`, con su narración literal y su referencia (Lc 1:26-27, 1:29, 1:30-31, 1:34, 1:35, 1:37, 1:38);
  - `captions`, `quotes` (con las palabras y su cuadro para `KineticText`) y `onScreen` (título, «Lucas 1», letra manuscrita, frase remate con sus palabras), con los cuadros de «Textos en pantalla».
- Solo texto, tiempos y referencias; ninguna decisión visual.

### 3. `CODE`: planos (`shots.ts`) y letra manuscrita
- Crear `src/video/episodes/maria/shots.ts` con los 13 planos (M1 a M9) como `LayeredShot`, según la hoja §7:
  - FH con `bg.src`; FC con `bg.planes` (`l0` 0,4 · `l1` 1 · `l2` 1,3) o sin `l2` (P4b, P6a) o la placa `full` con `bg.blur` (primeros planos); la calle con `bg.src`; claves de cámara con `zoom = z · cover`;
  - sets como constantes TypeScript copiadas de cada `*.set.json` (tamaño, ancla y cuadros), sin leer JSON en el render, y `spriteArts()`; MANO con el ancla en la punta del lápiz;
  - el ambiente de la tabla «Ambiente por plano» (`particles`, `handheld`, `lights` con `flicker`, `bg.blur`);
  - todos los ajustes de «Piezas que necesitan un ajuste en código».
- Crear `src/video/episodes/maria/Manuscrito.tsx` (letra manuscrita con Caveat, en coordenadas del lienzo de FH) y `Luz.tsx` (LUZ en `screen`, en coordenadas del lienzo de FC), que `shots.ts` usa como `underlay`.
- **Sin cambios en `src/video/stage/`.**

### 4. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/maria/sound.ts` con la misma forma que el de José (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves).
- **Niveles de partida tomados de la mezcla medida de José** (no del RMS medio de cada archivo, que en HIST-010 dejó la música inaudible: el tramo de M15 usado medía −34/−38 dBFS y M18 −30). Objetivo, **medido en el render**: voz −22/−26 dBFS, cama −36/−45, ambientes −44/−50, golpes puntuales −32/−36, pico < −1 dBFS.

  | Cuadros | Pista | `trimBefore` | Nivel (ganancia de partida) |
  |---|---|---:|---|
  | 0–170 | M18 villancico, lejano («desde otra habitación»); se apaga en la disolvencia (160–170) | 0 | 0,22 → 0 |
  | 138 | S12 «tic» (el lápiz cae, `suelta` 140) | 4 | 0,35 |
  | 162–1345 | M15: entra muy baja en la disolvencia; sostenida en P2–P3b; sube un poco con la luz (390); contenida en P4b; **casi a cero 650–722** (la pregunta); vuelve cálida en 724; **abre en 1007** («He aquí»); respiro en P8; resuelve en M9 y se apaga bajo el sting | 44 | 0 → 0,4 (176) → 0,5 (395) → 0,4 (584) → 0,08 (650–722) → 0,4 (734) → 0,55 (1012) → 0,15 (1140–1182) → 0,3 (1195) → 0,25 (1300) → 0 (1345) |
  | 224–400 | S06 viento suave: P3a, más bajo en P3b, se apaga cuando entra la luz | — | 0,25 → 0,12 (305) → 0 (400) |
  | 390 | S18 síncopa suave (sustituto del «brillo»; la luz entra en la puerta) | — | 0,15 |
  | 1132–1185 | S06 viento muy bajo por la puerta vacía (el respiro de P8) | a elegir (un tramo sin ráfaga) | 0 → 0,1 → 0 |
  | 1182–1345 | M18 vuelve lejano en el escritorio, desde donde se cortó, y se apaga bajo el sting | 170 | 0 → 0,2 (1196) → 0 (1345) |
  | 1308 | S12 «tic» (el lápiz vuelve a la página, `reposa` 1310) | 4 | 0,35 |

  - La voz va siempre al frente (volumen 1). El sting lo pone `IsmaelSting`.
  - El «acorde suave» de la luz y el «abre» de M15 se hacen **con nivel**: no hay otra pista aprobada. Lo que el archivo de M15 haga en 1007 (≈ 28 s dentro del archivo) se escucha en la revisión; si no abre ahí, se elige otro `trimBefore`.
  - No hay lápiz sobre papel (ausente) ni M06.
  - Nadie ha escuchado los efectos: en la ejecución se mide la mezcla (voz, cama, pico) y se ajusta; se anotan los niveles finales.

### 5. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/maria/Composition.tsx`, con la misma estructura que `src/video/episodes/jose/Composition.tsx`:
  - 13 `Sequence` visuales con `LayeredShotView` (con `crossfadeIn` en P2 y M9), 11 `Audio` de voz (cada uno recortado con `durationInFrames`) y las pistas de `sound.ts`;
  - las dos disolvencias por luz como `Sequence` propias (150–176 y 1170–1192);
  - capa de textos: subtítulos por banda, citas con referencia y `KineticText`, título, «Lucas 1» y frase remate con `KineticText`, con la colocación de la tabla;
  - `<FilmGrain opacity={0.06} />` una vez, encima de las secuencias visuales y debajo de los textos;
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - `IsmaelSting` en 1320–1349, sobre M9 (que sigue hasta 1350, sin negro).
- Modificar `src/video/Root.tsx`: agregar dentro de `Folder "Instagram"`, después de Ebenezer, las composiciones `Maria` y `MariaPublicacion` (`review: false`), las dos de 1350 cuadros, 30 fps, 1080 × 1920. (Otros agentes preparan HIST-015 y HIST-016: al ejecutar, releer `Root.tsx` y `package.json` justo antes de editar y solo agregar lo de HIST-014.)
- Modificar `package.json`: agregar `render:maria` (salida `public/videos/ismael-014-maria-review-01.mp4`) y `render:maria-publicacion` (salida `public/videos/ismael-014-maria-publicacion.mp4`; no se ejecuta en este plan).
- Sin dependencias nuevas (`@remotion/google-fonts` ya está).

### 6. `DOCS`: catálogo
- En `docs/ASSET-CATALOG.md`, la fila de HIST-014 está **duplicada** (líneas 77 y 84): dejar una y pasarla a `animatic` con sus límites, como las de HIST-010; agregar la narración y la música/efectos. Anotar que `characters/maria/primer-plano/` sirve para HIST-015 y 016. No se toca ninguna pieza.

### 7. `RENDER`
- Renderizar con `npm run render:maria` (Remotion en el puerto 3101) y confirmar que el MP4 existe con 1350 cuadros. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 8. `REVIEW`
- Revisar los fotogramas 0, 20, 46, 48, 86, 140, 150, 160, 170, 182, 223, 224, 264, 304, 305, 371, 389, 390, 400, 410, 418, 445, 460, 474, 521, 556, 580, 634, 672, 685, 708, 721, 722, 765, 780, 823, 824, 840, 897, 898, 936, 957, 1006, 1007, 1064, 1101, 1131, 1132, 1156, 1165, 1181, 1182, 1204, 1256, 1280, 1292, 1310, 1319, 1335 y 1349. En cada uno: bordes del fondo (sobre todo el taburete `l2` en P3b, P4a, P6c y P8), salto de sprites, corte de cadera de María, el puño cortado de la mano, legibilidad de la letra manuscrita, la LUZ (que no se lea como halo), textos legibles, caras sin tapar y zonas seguras.
- Comparar los cuadros 169 y 170 (disolvencia al primer plano), 444 y 445 (corte por mirada), 1005 y 1006 (salto del sí), 1131 y 1132 (Gabriel ya no está), 1181 y 1182 (la letra de M1 sigue en su sitio en M9) y 1349 y 0 (bucle).
- Medir la mezcla (voz −22/−26 dBFS, cama −36/−45, pico < −1) y escuchar L06 en su contexto.
- Registrar en este plan la ejecución, los desvíos y lo no verificado. Siguiente paso: `ismv-revision HIST-014`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/maria/story.ts`, `shots.ts`, `sound.ts`, `Manuscrito.tsx`, `Luz.tsx`, `Composition.tsx` |
| Modificar | `src/video/Root.tsx` (composiciones `Maria` y `MariaPublicacion` en `Folder "Instagram"`), `package.json` (`render:maria`, `render:maria-publicacion`) |
| Crear (render) | `public/videos/ismael-014-maria-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Ya hecho al planear | Previa visual: `src/app/historias/[code]/storyboards.ts` (escenas de HIST-014) |
| Sin cambios | todo `src/video/stage/*`, `IsmaelSting.tsx`, las composiciones de otras historias, los MP3 y todos los artes (en particular la base de María y la calle compartidas) |
| Después, al cerrar | `src/video/episodes/maria/Cover.tsx` y `MariaCover` (portada, desde la guía C), con `ismv-cerrar` |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 1350 cuadros (45,0 s).
- Ningún plano muestra bordes del fondo ni del taburete `l2`, ni en paneos ni en push-in.
- Subtítulos, citas y frase remate iguales palabra por palabra al guion v1. Las citas se distinguen con « », otro estilo y su referencia (Lc 1:34, Lc 1:37, Lc 1:38).
- Los cortes de sprite caen en su palabra con ±2 cuadros: «pregunta» (48), «culpa» (86), «dudar» (140), «inquietó» (418), «dijo» (460), «no temiera» (474), «y preguntó» (634), «He aquí» (1006–1007), «Hágase» (1064), «aún así» (1256).
- La letra «Dios, ¿cómo va a salir esto?» se escribe al paso del lápiz, se lee en móvil y sigue en su sitio en M9; el «Sí.» cae con «decirle que sí».
- No se ve el corte recto del puño de la mano.
- Gancho: el primer fotograma se entiende sin sonido (cuaderno, mano, título).
- Gabriel con rostro, sin alas, halo ni resplandor alrededor de la cabeza; la LUZ queda detrás de él.
- El parallax de FC se nota en los planos amplios sin huecos.
- «¿Cómo será esto?» tiene aire antes y después y se lee 1,7 s.
- Ningún tramo pasa más de ~2,2 s sin un evento visual.
- Nada de texto en las franjas de seguridad y ningún subtítulo tapa una cara.
- M18 solo en M1 y M9; M15 abre en 1007; el sting no pasa por negro; en P8 no hay voz.
- La etiqueta de animatic se ve en `Maria` y no existe en `MariaPublicacion`.
- El MP4 existe en la ruta indicada. Las demás composiciones no cambian (no se toca `stage/`).

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de 45,0 s y el bucle al cuaderno en blanco;
- la mano que escribe y duda (M1) y la que escribe «Sí.» (M9);
- la entrada de Gabriel y de la luz, el corte por mirada y la reacción de P6b;
- el aire de «¿Cómo será esto?» (L06) y si la voz suena apurada;
- el salto del sí (P7) y el silencio de P8;
- el tono de María (la inquietud y el sí son dramatización, no sentimientos afirmados más allá de «se turbó»);
- la música y los efectos, que todavía nadie ha escuchado;
- la lectura de textos y citas.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-014?vista=storyboard`, 14 escenas) permite anotar ajustes por escena antes de ejecutar.

## Desvíos respecto de la hoja

Ninguno: el plan copia los cuadros de la hoja (§7). Respecto del desglose del recursos (§1), con el visto bueno pendiente de la persona (preproducción §4):

- **P2** con MARIAC-S1 `piensa` en lugar de la base MARIAC.
- **P6** partido en tres: P6a (Gabriel), **P6b** (reacción de María, nuevo) y P6c (plano amplio con la cita).
- **P8** con MARIA-S2 (B ya procesada) y **M9** con MANO-S2 (B ya procesada), en lugar de la base de María y de MANO-S1 cuadros 1–2.
- **P8** dura 1,7 s (el recursos estimaba ~1,2 s) para que quepan `mira` → `paz` y la luz que se retira.

## Riesgos, supuestos y puntos de parada

- **L06 rápida (0,76 s):** el aire del montaje puede no bastar; si la cita suena apurada, se regenera solo L06 en Fish (fuera de este plan) y se vuelve a medir.
- **Plazo:** se publica el viernes 4 de diciembre (hoy es 1 de diciembre) y la fecha límite del flujo (el domingo anterior) ya pasó. Ejecutar, revisar y renderizar la publicación caben en dos días solo si la persona aprueba plan y §4 sin cambios de arte.
- **Letra manuscrita:** la fuente Caveat se carga de Google Fonts al renderizar (como Lora y Geist); sin red, cae a una cursiva del sistema. Su tamaño y posición se ajustan en la revisión de fotogramas.
- **Manga cortada:** el giro de −25° es un cálculo; si en el render se ve el corte, se gira más o se acerca la mano. Si nada lo esconde, se detiene y se devuelve a preproducción (celda más alta).
- **Salto del sí (46 %):** aceptado como corte; si se ve como error y no como gesto, la alternativa es un dip de 3 cuadros (sin arte nuevo) o regenerar MARIAC-S2.
- **LUZ:** si se lee como un foco o un «sol» (le pasó a la luz del ángel de José), se baja su opacidad y su escala. Nunca alrededor de la cabeza.
- **Resolución:** hojas y fondos se verán blandos (límite aceptado del animatic), sobre todo P4b–P6a (`z` 1,5–1,7). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %; no se interpola.
- **Música y efectos sin escuchar:** niveles de partida de la mezcla de José; se miden en el render. Sin lápiz; S18 como brillo puede sonar musical de más.
- **Concurrencia:** HIST-015 y HIST-016 se preparan a la vez y tocarán `Root.tsx`, `package.json`, `INDEX.md`, `ASSET-CATALOG.md` y `storyboards.ts`: releer cada archivo justo antes de editarlo y cambiar solo lo de HIST-014.
- **Render local:** música y efectos fuera de git; el render solo funciona en esta máquina.
- **Video final:** este plan no lo cubre. Faltan hojas y fondos ×2 y la portada. HIST-004, 008, 009, 010 y 011 se publicaron con su animatic aprobado; si HIST-014 hará lo mismo, lo decide la persona.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte, cambiar la voz, tocar las piezas compartidas o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-12-01) y ejecutado el mismo día: animatic `review-01`, pendiente de revisión de la persona (ver «Registro de ejecución»).

## Aprobación (2026-12-01)

La persona aprobó este plan y las opciones por defecto de la preproducción §4 el 2026-12-01 («Apruebo, ejecútalo»). Se ejecuta con `$ismv-ejecute HIST-014` para el animatic `review-01`.

## Registro de ejecución (2026-12-01, `ismv-ejecute HIST-014`)

**Resultado:** animatic `review-01` renderizado: `public/videos/ismael-014-maria-review-01.mp4` (1080 × 1920, 30 fps, H.264 + AAC, **1350 cuadros, 45,0 s, 37,7 MB**). Hoja de contacto de 63 cuadros (la lista de `REVIEW` más los pares de corte) en `art-inbox/hist-014/_review/review-01/review-01-contacto.png`, con cada cuadro a tamaño completo en la misma carpeta (fuera de git).

**Tareas:**

1. `AUDIO`: los 11 clips, M15, M18, S06, S12, S18 y el sting existen. Las transcripciones dicen la frase de su línea; nada regenerado.
2. `HISTORY`: `src/video/episodes/maria/story.ts` (11 clips, 1320 + 30 = 1350 cuadros, 14 beats con narración y referencia, 13 subtítulos, tres citas palabra por palabra con los tiempos de los `*.words.json`, título, «Lucas 1», letra manuscrita y frase remate).
3. `CODE`: `shots.ts` con los 13 planos (FC en capas en P3b, P4a, P6c y P8; sin `l2` en P4b y P6a; placa desenfocada en P2, P5, P6b y P7; FH y la calle como placas), sets copiados de los `*.set.json` (MANO con el ancla en la punta del lápiz) y el ambiente de la tabla por plano. `Manuscrito.tsx` (Caveat, grafito, descubierta con `clipPath`) y `Luz.tsx` (LUZ en `screen`), dibujados con `underlay` desde `Composition.tsx`.
4. `CODE`: `sound.ts` con 8 pistas (M18 ×2, M15, S06 ×2, S18, S12 ×2).
5. `CODE`: `Composition.tsx` (composición `Maria`, dos disolvencias por luz como `Sequence` propias, `FilmGrain` 0,06 una vez, etiqueta «ANIMATIC DE REVISIÓN», `IsmaelSting` sobre M9); `Root.tsx` con `Maria` y `MariaPublicacion` en `Folder "Instagram"` (después de HIST-011); `package.json` con `render:maria` y `render:maria-publicacion` (este no se ejecutó). `npx tsc --noEmit` limpio.
6. `DOCS`: en `docs/ASSET-CATALOG.md` la fila duplicada de HIST-014 quedó en una, en `animatic`, más las filas de narración y de música/efectos.
7. `RENDER`: `npm run render:maria`, dos pasadas (la segunda es la entregada). Remotion en el puerto 3101.
8. `REVIEW`: se miraron los cuadros de la lista y los pares 169/170, 444/445, 1005/1006, 1131/1132, 1181/1182 y 1349/0, más detalles a tamaño completo de la mano (0, 46, 140, 1204, 1256, 1292), de Gabriel (474) y de María (305, 410, 580, 936, 1101).

**Arreglos tras la primera pasada:**

- **Letra manuscrita:** de 70 a 80 px de lienzo (se leía chica en móvil); anchos de renglón medidos en el render (425 y 377 px; «Sí.» 85 px), con la punta del lápiz siguiendo el borde de lo escrito.
- **Filo verde del croma en las manos:** se veía un borde verdoso alrededor de la mano y del puño. Filtro SVG `maria-defringe` (erosiona 1,5 px el alfa) solo en las capas de MANO, definido en `Composition.tsx`; los artes no se tocan.
- **Mezcla:** con los niveles de partida, M15 a 0,4 medía −31/−32 dBFS en el centro del relato y S18 a 0,15 subía la cama a −27/−28 al entrar la luz. Niveles finales: M18 0,22 (gancho) y 0,2 (remate); M15 0,4 (P2–P3a, donde el archivo es suave) → 0,3 → 0,38 (la luz) → 0,25 (relato) → 0,06 (la pregunta, 650–722) → 0,25 → 0,45 (abre en «He aquí») → 0,15 (P8) → 0,3 → 0,25 → 0; S06 0,25 → 0,12 → 0 y 0,1 en P8; S18 0,06; S12 0,35.

**Mezcla medida en review-01 (RMS por tramo, ventanas de 100 ms):** voz −22,8 a −26,9 dBFS (L07 −26,9 y L01 −26,6, apenas bajo el objetivo; L03 −23,1; L10 −22,8); cama −34,7/−43 entre frases (disolvencia −39,6, P2 −43,3, P4b −35,9, P6b −34,7, P7 −36,7, final −36,4); M15 al abrir ≈ −35; aire de la pregunta −52,5 (buscado: casi silencio); P8 −46 (respiro con viento); entrada de la luz con S18 −30 (golpe puntual, algo por encima de −32); sting −17,8. **Pico −3,6 dBFS** (en el sting). El primer cuadro trae un pico de −0,6 en la muestra 8: es un artefacto del decodificador AAC y aparece igual en `ismael-010-jose-review-01.mp4`. Medido, no escuchado.

**Desvíos respecto del plan:**

- **La letra va en la página derecha del cuaderno** (lienzo x 790–1215, renglones en y 1330 y 1420; «Sí.» en x 985, y 1515), no en la izquierda (x 180–640). Medido: con la punta del lápiz al inicio de la página izquierda (pantalla x ≈ 135), el corte recto del puño quedaba dentro del cuadro con cualquier giro, incluso con la mano a k 2,6; en la página derecha sale por el borde derecho. Por eso el push-in de M1 va hacia (797, 1250) a `z` 1,12 (no hacia (650, 1250)) y M9 abre en (797, 1250) a `z` 1,20 y termina en (748, 1280) a `z` 1,04.
- **Mano:** giro de **−28°** (no −25°) y k 2,0 de lienzo (1,5–1,8 de pantalla según el zoom). Comprobado en 0, 46 y 140: el puño sale de cuadro por la derecha y no se ve el corte.
- **M9, el lápiz suelto y la mano que entra:** `toma` se ancla para que su lápiz caiga donde quedó el de `suelta` en M1; hasta 1204 se dibuja aparte el lápiz (parte alta de `toma`, `clip` en y = 424 de celda) y la mano (parte baja) entra deslizándose desde abajo a la derecha (1186–1204); desde 1204, `toma` entera. Así el lápiz no se mueve con la mano.
- **Frase remate hasta 1320** (no hasta 1349): el símbolo del sting ocupa la misma franja alta (como en HIST-010). La letra manuscrita y el «Sí.» siguen bajo el sting.
- **Gabriel aparece con la luz en P4a** (fundido de 16 cuadros, 390–406), en lugar de estar ya en el vano desde el primer cuadro.

**Comprobado en los cuadros:** sin bordes de fondo ni del taburete `l2` (P3b, P4a, P6c, P8), ni huecos en el parallax ni en el paneo de la calle; cortes de sprite en sus palabras (48, 86, 140, 418, 460, 474, 634, 1006, 1064, 1256); la letra se escribe al paso del lápiz, se lee en móvil y sigue en su sitio en M9; el «Sí.» cae con «decirle que sí» (1270–1292); no se ve el corte del puño; sin magenta ni filo verde en las manos; Gabriel con rostro, sin alas ni halo, con la LUZ detrás del cuerpo; ningún subtítulo ni cita tapa una cara (P3b–P4b abajo, sobre el pecho o la túnica; primeros planos arriba, sobre el velo); citas con «», cursiva y referencia; en 1132 Gabriel ya no está; el sting entra sobre M9, sin negro; la etiqueta de animatic solo en `Maria`.

**No verificado / problemas conocidos:**

- **Nadie ha escuchado el render.** Niveles medidos por RMS, no por oído; los efectos nunca se habían escuchado. L06 «¿Cómo será esto?» tiene su aire (14 cuadros antes, 23 después), pero si suena apurada solo se sabe al oírla.
- **Bucle 1349 → 0:** es un corte de la página escrita (con «Sí.» y el lápiz) a la página en blanco con la mano escribiendo, como pide el guion.
- **Citas palabra por palabra:** las palabras que aún no entran ya ocupan su sitio, así que el renglón incompleto se ve corrido a la izquierda (igual que en otros episodios con `KineticText`).
- **En M9 la mano tapa el final de la pregunta mientras escribe el «Sí.»** (1256–1310); al soltar el lápiz (1310) todo vuelve a leerse. El lápiz suelto queda sobre el primer renglón, rozando «¿cómo va».
- **P8:** la puerta queda muy luminosa en sus primeros cuadros (la LUZ se retira hasta 1165).
- **Salto del sí (1006, 46 %):** se ve como corte con el acento de cámara; si se lee como error, la alternativa del plan es un dip de 3 cuadros.
- Fondos y hojas blandos (límite aceptado), sobre todo P4b–P6a. El render solo funciona en esta máquina (música y efectos fuera de git).

**Archivos:** creados `src/video/episodes/maria/{story.ts,shots.ts,sound.ts,Manuscrito.tsx,Luz.tsx,Composition.tsx}`; modificados `src/video/Root.tsx`, `package.json`, `docs/ASSET-CATALOG.md`, este plan y la fila HIST-014 de `docs/episodes/INDEX.md`. Sin cambios en `src/video/stage/*`, en los artes ni en otros episodios.

**Siguiente paso:** que la persona vea el MP4 con sonido, a tamaño de móvil → `ismv-revision HIST-014`. No se renderizó `MariaPublicacion`. El episodio no está aprobado.

## Aprobación del animatic y cierre (2026-12-01, `ismv-cerrar HIST-014`)

La persona aprobó el animatic `review-01` el 2026-12-01 («Apruebo los dos», junto con el otro Eco de diciembre) para pasar a publicación. Se publica con el arte del animatic.

- **Versión de publicación:** `npm run render:maria-publicacion` (composición `MariaPublicacion`, sin etiqueta de revisión) → `public/videos/ismael-014-maria-publicacion.mp4`, medido con ffprobe: 1080 × 1920, 30 fps, H.264 + AAC, 1350 cuadros, 45,0 s, 37,6 MB.
- **Portada (propuesta):** `src/video/episodes/maria/Cover.tsx`, Still `MariaCover` en `Root.tsx`, `npm run render:maria-portada` → `public/assets/social/hist-014/instagram-reel-cover.png` (renderizada con Remotion en el puerto 3105, revisada a tamaño completo).
- **Copy:** `docs/deliveries/HIST-014-copy-redes.md` (Instagram Reels y YouTube Shorts, etiquetas contadas con script).
- **Pendiente:** aprobación de la portada y el copy por la persona. Publicación: viernes 4 de diciembre de 2026, 5:00 p. m.. No está publicado.
