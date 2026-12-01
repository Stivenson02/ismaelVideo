# Plan de producción — HIST-011

**Historia:** Ebenezer: hasta aquí nos ayudó Jehová (Eco de fin de año)
**Documento fuente:** `docs/episodes/11-ebenezer.md`, con el brief «Preparación para plan» (gate del 2026-11-28).
**Estado:** `plan-approved` (2026-11-28, la persona: «Apruebo los tres planes, ejecútalos»).
**Objetivo:** `animatic` audiovisual de revisión, con las piezas aprobadas para animatic, la voz de Fish (Joss), música M15 y efectos registrados. No es el video final.
**Formato:** 1080 × 1920, 30 fps, H.264. **1365 cuadros (45,5 s)** = 1335 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion v1 aprobado en una composición Remotion nueva, `Ebenezer`, con el formato de HIST-008, pero **con las capas de los fondos** (parallax), que esta vez sí existen:

- fondos multiplano con la profundidad de la tabla de entrega y movimiento de cámara;
- hojas de sprites cortadas a 12 fps y ancladas a la voz medida;
- subtítulos, la cita de 1 S 7:12 con su referencia y la frase remate escrita;
- efectos de luz deterministas (vela, barrido, un solo relámpago, atardecer);
- galería del celular hecha en código, sin marca ni interfaz de ninguna app;
- bucle al avaro y sting de ~1 s sin negro.

El animatic sirve para revisar ritmo, lectura en móvil, sincronía entre voz y gesto, la vela que se apaga, el relámpago, el barrido cálido, la galería y el bucle. **La fuente de los tiempos es la hoja de animación** (`docs/episodes/11-ebenezer-preproduccion.md` §7); este plan la convierte en tareas y no cambia sus cuadros, salvo los desvíos de «Desvíos respecto de la hoja».

**El avaro es provisional.** La persona pidió rehacerlo (AV v2) antes de publicar. El animatic usa el AV actual, pero el código lo deja en un solo lugar para que el cambio sea de una línea, y la versión de publicación no se renderiza con él.

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Enfoque y guion v1 `script-approved` (2026-11-25), con la cita de 1 S 7:12 (fragmento final) en RVR1960.
  - Artes A (2026-11-26).
  - Piezas procesadas aprobadas para el animatic (2026-11-28, «Apruebo, rehacer avaro») con las decisiones por defecto de la preproducción §4: F1 a 1584 × 2240 con el encuadre corrido a la derecha; CANT como placeholder de 24 cuadros en E3b; un solo destello en «tronó» (718), sin estroboscopio; barrido de luz cálida de E5 a E6; M15; 45,5 s sin recortes; MAN-S1 con el doble recorte de alfa.
  - Voz medida (14 `*.words.json`) y hoja de animación por cuadro.
  - Sting corto y símbolo oficial (`brand/ismael-symbol-light-variant.png`).
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras: ~250 px arriba, ~670 px abajo y ~120 px a la derecha; subtítulos sin tapar caras), `docs/technical/ANIMACION-POR-CAPAS.md` §6 y `docs/youtube/MUSICA.md` §10–§11.
- **No se hace en este animatic:**
  - AV v2 (se planifica el cambio, pero el arte no existe todavía);
  - CANT y FOTOS (B): van como placeholder visible;
  - ampliar ×2 las hojas y los fondos;
  - portada (C) y `Cover.tsx`;
  - render de publicación (la composición `EbenezerPublicacion` se registra, pero no se renderiza: necesita AV v2 y la aprobación de la revisión);
  - copy de redes;
  - cambios al guion, a la voz o a las piezas;
  - publicación.

  No se modifica nada de las otras historias (HIST-001 a HIST-010 y siguientes).

## Estado de assets y límites que el plan respeta

### Fondos (con capas; `*.layers.json`)

| ID | Carpeta en `public/assets/backgrounds/` | Lienzo | Capas (p) | Planos |
|---|---|---|---|---|
| F1 | `hist-011-avaro/` | 1584 × 2240 | `l0` cuarto (0,6) · `l1` escritorio con la vela apagada (**1,0**, ver desvíos) | E1 |
| F2 | `hist-011-mizpa/` | 1840 × 2300 | `l0` cielo (0,1) · `l1` colinas y horizonte (0,3) · `l2` terreno (1,0) | E3a, E3c, E4a, E4b, E5a, E5c |
| F3 | `hist-011-campo-piedra/` | 1500 × 2250 | `l0` cielo y colinas (0,3) · `l1` campo sin la piedra (1,0) | E2, E6 |
| F4 | `hist-011-mesa-hoy/` | 1224 × 2176 | `l0` ventana con luces (0,4) · `l1` cuarto, mesa y celular (1,0) | E7 (solo `l0`), E8 |

- Se usa `bg.planes` de `src/video/stage/layered.tsx` (como HIST-004). El zoom `z` de la hoja es **relativo a la cobertura**: en código, `zoom = z · coverZoom(lienzo, 1080 × 1920)`.
- **Holgura medida (lección de HIST-008: los fondos tienen poco margen).** La cobertura la manda el alto en los cuatro fondos. A `z` 1,00, el centro de la cámara (en px del lienzo) solo puede moverse así:

  | Fondo | Cobertura | Ancho visible | Centro x posible a `z` 1,00 | Vertical a `z` 1,00 |
  |---|---|---|---|---|
  | F1 | 0,857 | 1260 | 630–954 (el centro del lienzo es 792) | ninguno |
  | F2 | 0,835 | 1294 | 647–1193 (±273 alrededor de 920) | ninguno |
  | F3 | 0,853 | 1266 | 633–867 (±117 alrededor de 750) | ninguno |
  | F4 | 0,882 | 1224 | **ninguno** (el lienzo es justo 9:16) | ninguno |

  Toda deriva vertical o lateral necesita algo de zoom. `clampToCover` impide bordes, pero recorta el movimiento sin avisar: por eso cada movimiento de la hoja se comprobó contra esta tabla (ver desvíos).
- Los fondos están ampliados ×1,30–1,64 (F2, el más blando, ocupa seis planos). Límite aceptado para el animatic.
- Capas sin registrar contra `full` (preproducción §3): diferencias bajas y sin saltos visibles en la QA.
- **F4:** esquinas aproximadas de la pantalla del celular en `l1` (px del lienzo): arriba (565, 1455), derecha (720, 1473), abajo (553, 1760), izquierda (296, 1712). Hueco libre para la piedra pequeña: x ≈ 760–1100, y ≈ 1500–1750.

### Sprites y piezas (`*.set.json`; ancla = centro inferior de la figura, compartida por todos los cuadros del set)

| Set | Carpeta en `public/assets/` | Cuadro | Cuadros | Ancla |
|---|---|---|---|---|
| AV-S1 (**provisional**) | `characters/hist-011/avaro/s1/` | 512 × 768 | cuenta, mira, levanta, parpadeo | (256, 750) |
| SAM-S1 | `characters/hist-011/samuel/s1/` | 512 × 768 | ora, alza, clama, parpadeo | (257, 747) |
| SAM-S2 | `characters/hist-011/samuel/s2/` | 512 × 768 | empuja, endereza, apoya, cielo | (261, 757) |
| PUEC-S1 | `characters/hist-011/pueblo-cerca/s1/` | 512 × 768 | cabizbajos, levantan, miedo, asombro | (256, 758) |
| MAN-S1 | `props/hist-011/manos-celular/` | 512 × 768 | sostiene, toca, desliza, suelta | (256, 768) |
| MAN-S2 | `props/hist-011/mano-piedra/` | 512 × 768 | trae, apoya, suelta, piedra | (296, 565) |

- **Sueltas:** `pueblo-lejos/multitud.png` (1254 × 1254, figura en y 334–1004), `props/hist-011/piedra.png` (1024 × 1536, piedra en x 123–878, y 43–1480), `llama.png` (1024 × 1536, llama en x 270–750, y 84–1373) y `filisteos.png` (1254 × 1254, franja en y 525–702). Las bases `avaro/base.png`, `samuel/base.png` y `pueblo-cerca/base.png` son diseño y no salen en pantalla.
- **Hueco de la pantalla en MAN-S1** (medido en el alfa): x 135–378, y 105–592 de la celda (243 × 487) en `sostiene`, `toca` y `desliza`. En `suelta` el pulgar tapa la parte baja del hueco (queda abierto y 105–419): la galería va detrás y se ve por el hueco.
- **MAN-S2 `piedra`:** la piedra pequeña ocupa x 132–313, y 589–706 de la celda; su base está en (222, 706).
- Un medio cuerpo de ~1100–1300 px en pantalla da `k` ≈ 1,6–1,8 en las hojas de 512. Se verán blandos: límite aceptado.
- **Avisos aceptados (preproducción §3):** SAM-S1 `alza` y `clama` redibujados (55–67 %) y sin registrar; SAM-S2 con la piedra que cambia un poco de contorno en `apoya`; PUEC-S1 con cambios de 30–46 %; MAN-S2 con registro fallido (esperado: la mano se mueve); en PUEC `miedo` miran a la izquierda (el grupo va a la derecha del cuadro).

### El avaro, en un solo lugar (AV v1 → AV v2)

- Se crea `src/video/episodes/ebenezer/avaro.ts` con todo lo que depende del arte del avaro: carpeta, prefijo, tamaño de la celda, ancla, nombres de los cuadros, la altura del `bbox` del set y la marca `version`:
  - `AVARO_V1`: lo de hoy (`characters/hist-011/avaro/s1/`, ancla (256, 750), `bbox` 9–503 × 40–750, alto 710 px).
  - `AVARO_V2`: plantilla comentada con las rutas nuevas, a completar con su `s1.set.json`.
  - `export const AVARO = AVARO_V1;` — **la única línea que cambia** cuando llegue AV v2.
- `shots.ts` no escribe ningún número del avaro: calcula `k` a partir de la altura del `bbox` (para que la figura mida lo mismo en pantalla con cualquier versión) y coloca el ancla bajo el borde del escritorio (y ≈ 1363 del lienzo) con un margen fijo, para que el corte de la cintura quede siempre tapado.
- **AV v2 se procesa en una carpeta nueva** para no pisar el arte del animatic:
  - `python tools/ismv_prep.py key art-inbox/hist-011/AV/base-v2.png --out public/assets/characters/hist-011/avaro-v2`
  - `python tools/ismv_prep.py sprites art-inbox/hist-011/AV/sprite-s1-v2b.png public/assets/characters/hist-011/avaro-v2/s1 --grid 2x2 --names cuenta,mira,levanta,parpadeo`
- **Guardia de publicación:** mientras `AVARO.version` sea `'v1'`, la composición sin etiqueta (`EbenezerPublicacion`) muestra en E1 un aviso visible «AVARO V1 · NO PUBLICAR». El render de publicación no se hace hasta que AV v2 esté procesado y aprobado.

### Audio

- 14 MP3 de Fish, voz Joss (2026-11-27), con su `.words.json`. Permiso de voces públicas dado por resuelto por la persona; falta anotar modelo y plan en `11-ebenezer-voz.md` (no bloquea).
- Música M15 `audio/music/m15-nostalgia-autumn-memory-165948.mp3` (registrada; empieza con 1,5 s de silencio).
- Efectos de `audio/sfx/terceros/` (Pixabay, registrados en `MUSICA.md` §10–§11, **sin escuchar**). Esa carpeta está fuera de git: el render solo funciona en esta máquina.
- Sting `audio/sfx/ismael-outro-sting-short.wav` (ya existe).
- **Niveles medidos (lección de HIST-008: los archivos no vienen normalizados).** RMS medido el 2026-11-28 con ffmpeg sobre cada archivo; el nivel del plan es la ganancia lineal para llegar al objetivo de HIST-008 (voz ≈ −21 dBFS, ambientes ≈ −44/−50, música ≈ −40/−45):

  | Archivo | Dura | RMS | Pico | Primer sonido | Objetivo | Nivel |
  |---|---|---|---|---|---|---|
  | Voz (L01, L09, L14) | — | −21/−22 | −2/−4 | 0 s | — | 1 |
  | `s24-reloj-pendulo-tictac-337031.mp3` | 14,4 s | −46,9 | −23 | 0 s | −47 | 1,0 |
  | `s16-monedas-som-de-moedas-226160.mp3` | 37,2 s | −25,7 (activo) | −1,1 | 1,8 s | −36 | 0,3 |
  | `s06-viento-ambiente-159611.mp3` | 11,2 s | −26,2 | −11,8 | 0,1 s | −48/−50 | 0,06–0,08 |
  | `s06-viento-rafagas-45272.mp3` | 6,4 s | −38,4 | −23 | 0,1 s | −40 | 0,85 |
  | `s08-multitud-preocupada-90368.mp3` | 7,2 s | −37,3 | −20 | 0 s | −48 | 0,29 |
  | `s25-tambores-guerra-103870.mp3` | 7,1 s | −14,8 | +0,2 | 0 s | −46 → −40 | 0,03 → 0,055 |
  | `s11-trueno-fuerte-521194.mp3` | 7,2 s | −13,3 (activo) | **+3,3** | 0,5 s (pico 0,6 s) | −22 | 0,39 |
  | `s27-explosion-3-386885.mp3` (opcional) | 3,0 s | −13,4 | +1,4 | 0 s | −34 | 0,09 |
  | `s12-golpe-corto-suave-44138.mp3` | 1,5 s | −24,6 (activo) | −9,5 | 0,2 s | −32 | 0,4 |
  | `s13-toque.wav` | 0,2 s | −29,7 (activo) | −7,3 | 0 s | −38 | 0,38 |
  | `s26-pirotecnia-207366.mp3` | 43,8 s | −36 (activo) | +0,2 | 0,3 s | −50/−54 | 0,2 → 0,13 |
  | `s28-piedra-sobre-madera-82327.mp3` | 1,2 s | −12,7 (activo) | +0,5 | 0,1 s | −32 | 0,11 |
  | M15 | 88,1 s | −24,7 | −6,8 | 1,5 s | −45 / −42 / −37 | 0,10 / 0,14 / 0,28 |

  Son puntos de partida medidos, no escuchados. El trueno y la pirotecnia traen picos por encima de 0 dBFS: con su nivel quedan en ≈ −5 y −14 dBFS, pero hay que comprobar que la mezcla no sature en 718.

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra.

| Clip | Archivo `11-ebenezer-…` | Entra | Última palabra | Corta en | Cuadros | Plano |
|---|---|---:|---:|---:|---:|---|
| L01 | `L01-gancho.mp3` | 0 | 85 | 91 | 91 | E1 |
| L02 | `L02-guino.mp3` | 99 | 148 | 154 | 55 | E1 |
| L03 | `L03-significado.mp3` | 174 | 244 | 250 | 76 | E2 |
| L04 | `L04-biblia.mp3` | 256 | 288 | 294 | 38 | E2 |
| L05 | `L05-lamento.mp3` | 306 | 413 | 419 | 113 | E3a |
| L06 | `L06-vuelven.mp3` | 429 | 481 | 487 | 58 | E3a–E3c |
| L07 | `L07-filisteos.mp3` | 501 | 598 | 604 | 103 | E4a |
| L08 | `L08-miedo.mp3` | 612 | 642 | 648 | 36 | E4b |
| L09 | `L09-trueno.mp3` | 660 | 761 | 767 | 107 | E5a–E5b |
| L10 | `L10-vencido.mp3` | 791 | 825 | 831 | 40 | E5c |
| L11 | `L11-piedra.mp3` | 851 | 1000 | 1006 | 155 | E6 |
| L12 | `L12-cita.mp3` | 1016 | 1056 | 1062 | 46 | E6 |
| L13 | `L13-presente.mp3` | 1086 | 1173 | 1179 | 93 | E7 |
| L14 | `L14-remate.mp3` | 1193 | 1314 | 1320 | 127 | E8 |

## Desglose temporal y visual

Cuadros globales a 30 fps; `a–b` incluye los dos extremos (en código, `to` = b + 1). Los cortes de sprite, las claves de cámara y los sonidos de cada plano son los de la hoja (§7 de la preproducción) y se copian tal cual a `shots.ts` y `sound.ts`, con los ajustes de «Desvíos».

| # | Tramo | Cuadros | Voz | Recursos | Cámara / transición |
|---|---|---|---|---|---|
| 1 | **Gancho** E1 | 0–163 | L01, L02 | F1 (`l0` p 0,6; `l1` p 1,0). AV-S1 sentado detrás del escritorio (`between`, cintura tapada por `l1`): `cuenta` 0 → `mira` 52 → `levanta` 64 → `parpadeo` 112–114 → `levanta`. LLAMA sobre la mecha (x 1407, base y 1388 del lienzo) con resplandor cálido y parpadeo ±3 %. Título «¿Ebenezer?» 0–90 | Push-in `z` 1,00 → 1,12 (0–150) hacia la cara del avaro, centro x 954 → 1020, y 1120 → 1100. **La vela se apaga** 146–152; casi negro en 156. **Cambio de luz motivado** a E2 |
| 2 | **Puente** E2 | 164–300 | L03, L04 | F3 (`l0` p 0,3; `l1` p 1,0). PIE de pie en el centro, un poco por debajo de la mitad, con sombra de contacto larga a la derecha. «Eben-ezer = piedra de ayuda» 210–252; «1 Samuel 7» 263–300 | Empieza a oscuras; **luz cálida que barre desde la izquierda** y revela la piedra (164–200). Push-in 1,00 → 1,08 hacia la piedra. Corte |
| 3 | **Conflicto** E3a | 301–440 | L05, L06 (inicio) | F2 completo. PUEL detrás (`between`, profundidad 0,7 emulada); SAM-S1 `ora` en el centro, plano medio, con respiración; PUEC-S1 `cabizbajos` en primer término a la derecha, cortado por el borde inferior | Centro x 1190 (lado derecho del valle). Push-in 1,02 → 1,08; deriva `y` +40 en 356 («lamentándose»); ráfaga en 389 («lejos»). Corte |
| 4 | Inserto E3b | 441–464 | L06 | **Placeholder visible** «CANT · agua derramada (1 S 7:6) · pendiente B» a pantalla completa, fondo neutro | Fijo. Corte por acción |
| 5 | Conflicto E3c | 465–500 | L06 (resto) | F2 detrás; PUEC-S1 en primer plano: `cabizbajos` 465 → `levantan` 470 | Push-in 1,00 → 1,04, centro x 1190. **Movimiento continuo** a E4a |
| 6 | **Giro 1** E4a | 501–604 | L07 | F2. FIL sobre el horizonte de la izquierda (profundidad 0,3 emulada): aparece con el paneo; desde 549 escala 1,00 → 1,04 e `y` +6 px | **Paneo** de x 1190 a x 647 (−543 px del lienzo, todo el recorrido; 501–560); quieta después. Corte |
| 7 | Giro 1 E4b | 605–659 | L08 | PUEC-S1 en primer plano a la derecha; F2 desenfocada detrás: `levantan` 605 → `miedo` 626 | Push-in rápido 1,00 → 1,10 hacia la mujer del centro (626–640). **Corte por mirada** |
| 8 | **Giro 2** E5a | 660–729 | L09 hasta «tronó» | F2 `l0` y `l1` (sin `l2`); SAM-S1 plano medio desde abajo: `ora` 660 → `alza` 670 → `clama` 678 → `parpadeo` 700–702 → `clama` | Fija con `z` 1,10 y el centro hacia el cielo. Cielo se oscurece 670–716 (brillo 55 %, menos saturación). **Relámpago único** en 718: blanco al 85 % en 2 cuadros y baja; sacudida ±6 px 718–726. Corte en 730, dentro del destello |
| 9 | Giro 2 E5b | 730–775 | L09 («con gran estruendo») | PUEC-S1 `asombro` en primer plano, cielo oscuro detrás | Quieta con respiración. La cola del destello termina aquí (730–736). Corte |
| 10 | Giro 2 E5c | 776–850 | L10 | F2, plano general corto del horizonte; FIL en su sitio, **se dispersa** (opacidad 1 → 0 y desenfoque 0 → 12 px, 791–830) | Cielo recupera la luz (791–845). **Barrido de luz cálida** 840–850 (no es otro destello) |
| 11 | **Revelación** E6 | 851–1085 | L11, L12 | F3 con gradación de atardecer; PUEL pequeña al fondo a la izquierda (profundidad 0,7 emulada, gradación cálida); SAM-S2 centrado, cadera en el borde inferior: `empuja` 851 → `endereza` 894 → `apoya` 928 → `cielo` 1012. Cita «Hasta aquí nos ayudó Jehová» · 1 S 7:12, 1016–1080 | Push-in 1,00 → 1,10 (851–1085); paneo x 633 → 900 (851–1000). **Disolvencia corta** 1076–1085 sin rostros superpuestos |
| 12 | **Puente al presente** E7 | 1086–1186 | L13 | F4 `l0` desenfocada; MAN-S1 centrado; **galería detrás de las manos**, vista por el hueco de la pantalla: `sostiene` 1086 → `toca` 1100 → `desliza` 1104 → `suelta` 1108 → `sostiene` 1126 → `toca` 1156 → `desliza` 1160 → `suelta` 1164. Pasa una foto 1102–1112 y otra 1160–1170 | Fija con `z` 1,04 y deriva mínima (±10 px). **Corte por acción** |
| 13 | **Remate** E8 | 1187–1364 | L14 | F4 (`l0` p 0,4; `l1` p 1,0). Galería compuesta en perspectiva sobre la pantalla del celular; MAN-S2 deja la piedra pequeña en el hueco a la derecha del celular (≈ x 880, y 1700 del lienzo): `trae` 1187 → `apoya` 1207 → `suelta` 1219 → fundido de 4 cuadros a `piedra` 1229–1233. En 1290 («trajo») la galería pasa sola una foto. Frase remate escrita 1193–1334, arriba | Push-in 1,00 → 1,08 (1187–1330), hacia x 657, y 1169 (el celular y la piedra). El plano sigue debajo del sting hasta 1364 |
| 14 | **Sting** | 1335–1364 | — | Símbolo claro + `ismael-outro-sting-short.wav` sobre el último cuadro de E8, sin negro | Bucle a E1: el brillo cálido del celular rima con la llama de la vela |

**Nadie habla en cuadro.** La cita la dice el narrador; Samuel y el avaro tienen la boca cerrada y no se anima ninguna boca. **Un solo destello en todo el video** (718).

### Piezas que necesitan un ajuste en código (sin arte nuevo)

- **Avaro detrás del escritorio (E1):** `F1 l1` va con p 1,0 y AV-S1 con `between: true` (se dibuja entre `l0` y `l1`) en coordenadas del lienzo, centrado en x ≈ 990. Con `l1` en p 1,0 la llama y el escritorio se mueven juntos y la capa no deja ver su borde (con p 1,3 asomaría ~50 px a la derecha).
- **La llama (E1):** `FigureLayer` de un solo arte en `space: 'world'`, ancla en la base de la llama (≈ (510, 1373) de su PNG) sobre la mecha. `k` con `flicker()` (±3 %); se encoge a 0 en 146–152. Resplandor: una `Light` cálida grande (radio ~520 px) con opacidad de `flicker()` que baja a 0 en 152, más un `Tint` negro que sube a ~0,92 en 146–156. El reloj se corta en 152.
- **Barrido de luz (E2 y E5c → E6):** un componente `Sweep` en `Composition.tsx`: un degradado cálido que avanza de izquierda a derecha sobre un velo oscuro que se retira. En E2 revela la piedra (164–200, empieza casi negro). En E5c → E6 cubre el corte (840–860) y el paso de SAM-S1 a SAM-S2.
- **Sombra de la piedra (E2):** el mismo PNG de PIE en negro, difuminado (`brightness(0) blur(14px)`), con opacidad 0,45 y girado ~−75° sobre su base para que caiga larga hacia la derecha. Es una aproximación para el animatic.
- **Profundidad de figuras (PUEL 0,7 y FIL 0,3):** `FigureLayer` no tiene profundidad. Se ponen en coordenadas de pantalla con `ease: true` y claves de `x`/`y`/`k` calculadas en `shots.ts` con `planeCamera()` de `layered.tsx` en los mismos cuadros que las claves de cámara: así siguen a su capa (`l1` de F2 para FIL; la colina de F3 para PUEL) sin cambiar el escenario. PUEC (p 1,3 en la hoja) va con p 1,0.
- **FIL que se dispersa (E5c):** el filtro de una figura no se anima. Tres copias del mismo PNG con desenfoque 0, 6 y 12 px y opacidades cruzadas (791–830) dan el desenfoque progresivo y la desaparición.
- **Cielo de tormenta y relámpago (E5a):** `bg.dim` 0 → 0,45 y `grade` 0 → 0,3 del fondo (670–716; Samuel no se oscurece). El destello es un `Tint` blanco (`screen`) 0 → 0,85 en 718–720 y baja hasta 0,3 en 729; E5b empieza con 0,3 → 0 (730–736), para que el corte caiga dentro del destello. La sacudida son claves de cámara de ±6 px de pantalla en 718, 720, 722, 724 y 726.
- **Galería del celular (E7 y E8):** componente `Gallery` en `Composition.tsx`: seis rectángulos de color con la etiqueta «foto» (FOTOS es B), sin marca, interfaz ni texto de ninguna app; pasa una foto deslizando en 1102–1112, 1160–1170 y 1290–1300. Cuando llegue FOTOS, los rectángulos se cambian por las imágenes (video final).
  - **E7:** la galería va **detrás de las manos**, en el rectángulo del hueco medido (x 135–378, y 105–592 de la celda, escalado por la `k` de MAN-S1).
  - **E8:** la galería va **sobre la pantalla de `l1`** y debajo de la mano, deformada con una `matrix3d` (homografía) calculada desde las cuatro esquinas de F4 en cada cuadro, pasadas a pantalla con la cámara del plano. Si las esquinas aproximadas dejan ver un filo gris, se agranda el cuadrilátero 4–6 px o se ajustan las esquinas a ojo; no se toca el arte.
  - **Cambio mínimo en el escenario (requiere el visto bueno de la persona):** para dibujar algo entre el fondo y las figuras hace falta un punto de inserción que hoy no existe. Se agrega a `LayeredShot`, en `src/video/stage/layered.tsx`, una propiedad **opcional** `underlay?: (frame, camera, viewport) => ReactNode`, que se dibuja después de las capas de fondo (`depth ≤ 1`) y antes de las figuras, fuera del filtro de desenfoque del fondo. Ningún plano existente la usa, así que nada cambia para las otras historias (misma regla que HIST-008: «se agrega de forma opcional y compatible, y se registra»).
- **MAN-S2 (E8):** el ancla del código es la base de la piedra en `piedra` (222, 706), no la del set, para dejarla en el hueco a la derecha del celular; el set no se toca. `dissolve: 4` en el paso de `suelta` a `piedra`.
- **Brillo del celular y bucle (E8):** una `Light` cálida suave sobre la pantalla desde 1300, que sube un poco bajo el sting: rima con la llama de E1. No es un match cut exacto (el celular y la vela no están en el mismo punto de la pantalla).

## Textos en pantalla (para `story.ts`)

Texto del guion aprobado, nunca de la transcripción automática («20», «Ayudo», «Piedra de Ayuda», «Ebenezer» junto en L11). Cada subtítulo dura hasta el corte de su clip o hasta el siguiente.

- **Subtítulos de la narración** (cuadro de entrada, por la palabra medida):
  - 0 «El avaro más famoso de la Navidad se llamaba Ebenezer.» · 99 «Y seguro no sabía lo que significaba.»
  - 174 «Ebenezer quiere decir piedra de ayuda.» · 256 «Y viene de la Biblia.»
  - 306 «Israel llevaba veinte años lamentándose,» · 389 «lejos de Dios.»
  - 429 «Hasta que volvieron a él de todo corazón.»
  - 501 «Pero justo entonces,» · 546 «los filisteos subieron contra ellos.»
  - 612 «Y el pueblo tuvo miedo.»
  - 660 «Samuel clamó a Dios…» · 692 «y Dios tronó» · 730 «con gran estruendo.» (partido en el corte de E5a a E5b, que cambia de banda)
  - 791 «El enemigo fue vencido.»
  - 851 «Entonces Samuel tomó una piedra,» · 920 «la llamó Eben-ezer,» · 979 «y dijo:»
  - 1086 «El año se acaba,» · 1111 «y es fácil ver solo lo que salió mal.»
- **Cita** (otro estilo, entre « », con la referencia; sin subtítulo aparte):
  - 1016–1080: «Hasta aquí nos ayudó Jehová» · 1 S 7:12 (fragmento final del versículo, como lo dice el guion).
- **Otros textos:**
  - Título «¿Ebenezer?», 0–90, en la franja alta (y ≈ 300–420), sobre la pared.
  - «Eben-ezer = piedra de ayuda», 210–252, arriba. Es el significado del hebreo, no una cita: sin comillas.
  - «1 Samuel 7», 263–300, arriba.
  - Frase remate «Antes de pedirle algo al año nuevo, mira hasta dónde te trajo Dios.», 1193–1334, arriba (sobre la ventana), sin subtítulo aparte. Es aplicación: estilo de remate, no de cita.
  - Placeholder de E3b (441–464): «CANT · agua derramada (1 S 7:6) · pendiente B».
- **Colocación (subtítulos sin tapar caras):**

  | Plano | Banda | Por qué |
  |---|---|---|
  | E1, E2 | Abajo (`bottom: 680`) | E1: la cara del avaro en el tercio medio, el escritorio abajo. E2: la hierba; los títulos van arriba |
  | E3a, E3c, E4b, E5b, E7 | Arriba (`top: 290`) | Caras en el tercio medio e inferior; E7 no tiene caras y las manos van abajo |
  | E4a, E5c | Abajo | No hay caras (horizonte) |
  | E5a | Abajo, sobre la túnica | Samuel desde abajo: la cara va arriba |
  | E6 | L11 abajo; la cita en el tercio medio-bajo (y ≈ 1100–1250), sobre la túnica | La cara de Samuel queda arriba |
  | E8 | Frase remate arriba | La mesa, el celular y la mano van abajo |

  Ningún texto entra en las franjas de 250 px arriba, 670 px abajo ni 120 px a la derecha. Si en la revisión de fotogramas un texto tapa una cara, se mueve a la otra banda.

## Tareas, en orden

### 1. `AUDIO`: comprobación
- Confirmar que los 14 clips, M15, los efectos de la tabla y el sting existen en sus rutas (comprobado al planear el 2026-11-28). Las 14 transcripciones dicen la frase de su línea (preproducción §6); si al ejecutar un clip no coincide, **detenerse** y marcar `needs-review`; no se regenera la voz.
- No usar `s06-viento-vento-na-vela-426551.mp3` (es IA y viento en la vela de un barco). `s27-explosion-3` solo como refuerzo grave, muy bajo, o fuera.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/episodes/ebenezer/story.ts` con:
  - `clips` (archivo, inicio y cuadros según la tabla de medición, voz `Joss`);
  - `SCENE_FRAMES` = 1335, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 1365;
  - los beats `hook` (0–164), `bridge` (164–301), `conflict` (301–501), `threat` (501–660), `thunder` (660–851), `reveal` (851–1086), `present` (1086–1187), `closing` (1187–1335) y `sting` (1335–1365), con su narración literal y su referencia (1 S 7:2-4, 7:6, 7:7, 7:10-11, 7:12);
  - `captions`, `quotes` y `onScreen` (título, significado, «1 Samuel 7», frase remate, placeholder de CANT), con los cuadros de «Textos en pantalla».
- Solo texto, tiempos y referencias; ninguna decisión visual. «Piedra de ayuda», «lejos de Dios», «tronó con gran estruendo» y «el enemigo fue vencido» son narración o paráfrasis, no cita.

### 3. `CODE`: el avaro (`avaro.ts`)
- Crear `src/video/episodes/ebenezer/avaro.ts` como en «El avaro, en un solo lugar»: `AVARO_V1`, la plantilla comentada de `AVARO_V2` con las rutas de `avaro-v2/s1/` y `export const AVARO = AVARO_V1`.

### 4. `CODE`: planos (`shots.ts`)
- Crear `src/video/episodes/ebenezer/shots.ts` con los 13 planos (E1 a E8) como `LayeredShot`, según la hoja §7:
  - `bg.planes` con las capas y profundidades de la tabla de fondos y claves de cámara con `zoom = z · cover`, comprobadas contra la tabla de holgura;
  - sets como constantes TypeScript copiadas de cada `*.set.json` (tamaño, ancla y cuadros), sin leer JSON en el render, y `spriteArts()` de `src/video/stage/sprites.ts`; el avaro sale de `avaro.ts`;
  - los ajustes de «Piezas que necesitan un ajuste en código» (avaro `between`, llama, sombra de la piedra, profundidad emulada de PUEL y FIL, dispersión de FIL, cielo y relámpago, galería por `underlay`, ancla de MAN-S2, brillo del celular);
  - `breathe` en las figuras sostenidas (SAM-S1 `ora`, PUEC, PUEL);
  - medios cuerpos con el ancla 40–90 px por debajo del borde inferior, para que no se vea el corte de cadera; si SAM-S1 `alza` salta en el animatic, se sostiene 6 cuadros (preproducción §3).
- **Único cambio en `src/video/stage/`:** la propiedad opcional `underlay` de `LayeredShot` en `layered.tsx` (si la persona lo aprueba). `sprites.ts` y `camera.ts` no cambian.

### 5. `CODE`: sonido (`sound.ts`)
- Crear `src/video/episodes/ebenezer/sound.ts` con la lista de efectos y música (`id`, `file`, `from`, `to`, `trimBefore`, `level` con claves y, nuevo en esta historia, `loop` opcional para el viento), como `src/video/episodes/zaqueo/sound.ts`:

  | Cuadros | Pista | Nivel de partida |
  |---|---|---|
  | 0–152 | S24 `s24-reloj-pendulo-tictac-337031.mp3`, se corta seco en 152 | 1,0 |
  | 4 y 40 | S16 `s16-monedas-som-de-moedas-226160.mp3`, dos tintineos cortos (~0,5 s; `trimBefore` elige una toma, el primer sonido está en 1,8 s) | 0,3 |
  | 164–1076 | S06 `s06-viento-ambiente-159611.mp3` con `loop` (11 s): muy bajo en E2, sigue en Mizpa, suave en E6 | 0,06 → 0,08 → 0,06 |
  | 389 | S06 `s06-viento-rafagas-45272.mp3`, corta | 0,85 |
  | 301–440 | S08 `s08-multitud-preocupada-90368.mp3`, muy bajo | 0,29 |
  | 546–718 | S25 `s25-tambores-guerra-103870.mp3`, crece un poco hasta 660 y **se corta en 718** | 0,03 → 0,055 |
  | 716–790 | S11 `s11-trueno-fuerte-521194.mp3` con `trimBefore` 13 (ataque en 718); la cola baja en 760–790 | 0,39 → 0 |
  | 718 (opcional) | S27 `s27-explosion-3-386885.mp3`, refuerzo grave | 0,09 |
  | 174–722 | M15, `trimBefore` 44: entra grave en 174 («Ebenezer»), baja en Mizpa y **calla desde 718** | 0,14 → 0,10 → 0 |
  | 870–1330 | M15 (segunda entrada; `trimBefore` elegido por la envolvente para que una frase abra cerca de 1016): muy suave en 870, **abre en 1016** («Hasta»), baja en E7 y resuelve hacia 1320 | 0,06 → 0,28 → 0,12 → 0 |
  | 894 | S12 `s12-golpe-corto-suave-44138.mp3`, `trimBefore` 6 (la piedra queda derecha) | 0,4 |
  | 1100 y 1156 | S13 `s13-toque.wav` | 0,38 |
  | 1086–1335 | S26 `s26-pirotecnia-207366.mp3`, un tramo sin estallidos fuertes (elegido por la envolvente) | 0,2 → 0,13 |
  | 1207–1219 | S28 `s28-piedra-sobre-madera-82327.mp3`, `trimBefore` 3, recortado a ~0,4 s | 0,11 |

  - Sin música en E1 ni en E5a–E5c (desde 718). La voz va siempre al frente (volumen 1).
  - Los niveles salen del RMS medido (tabla de audio); se ajustan en la ejecución para que la voz se entienda y la mezcla no sature en 718.

### 6. `CODE`: composición, registro y scripts
- Crear `src/video/episodes/ebenezer/Composition.tsx`, con la estructura de `src/video/episodes/zaqueo/Composition.tsx`:
  - 13 `Sequence` visuales con `LayeredShotView` (E7 con `crossfadeIn` de 10 cuadros, 1076–1085; E8 hasta 1365), la `Sequence` del placeholder de E3b, 14 `Audio` de voz (cada uno recortado con `durationInFrames`) y las pistas de `sound.ts` (con `loop` donde se pida);
  - los componentes `Sweep` y `Gallery`, y el ayudante de la homografía de E8 (en el mismo archivo o en `src/video/episodes/ebenezer/perspective.ts`);
  - capa de textos: subtítulos, cita con referencia, título, significado, «1 Samuel 7» y frase remate, con la colocación de la tabla;
  - etiqueta «ANIMATIC DE REVISIÓN» con la propiedad `review` (por defecto `true`);
  - guardia del avaro: con `review: false` y `AVARO.version === 'v1'`, aviso visible «AVARO V1 · NO PUBLICAR» en E1;
  - `IsmaelSting` en 1335–1364.
- Modificar `src/video/Root.tsx`: agregar dentro de `Folder "Instagram"` las composiciones `Ebenezer` y `EbenezerPublicacion` (`review: false`), las dos de 1365 cuadros, 30 fps, 1080 × 1920.
- Modificar `package.json`: agregar `render:ebenezer` (salida `public/videos/ismael-011-ebenezer-review-01.mp4`) y `render:ebenezer-publicacion` (salida `public/videos/ismael-011-ebenezer-publicacion.mp4`; **no se ejecuta en este plan**).
- Sin dependencias nuevas.

### 7. `DOCS`: catálogo
- Registrar en `docs/ASSET-CATALOG.md` las piezas de HIST-011 (fondos, personajes, props, manos, narración, música y efectos), con estado `animatic` y sus límites. El avaro se marca «provisional: se reemplaza por AV v2 antes de publicar». No se toca ninguna pieza.

### 8. `RENDER`
- Renderizar con `npm run render:ebenezer` y confirmar que el MP4 existe con 1365 cuadros. No arrancar Studio, Next ni `npm run dev`; no hacer commits; no publicar.

### 9. `REVIEW`
- Revisar los fotogramas 0, 52, 64, 112, 146, 152, 156, 163, 164, 200, 210, 263, 301, 356, 389, 440, 441, 465, 470, 501, 530, 560, 605, 626, 640, 660, 670, 678, 716, 718, 720, 729, 730, 745, 776, 791, 830, 845, 851, 894, 928, 1012, 1016, 1076, 1086, 1100, 1108, 1168, 1187, 1207, 1219, 1229, 1233, 1290, 1334, 1340 y 1364. En cada uno: bordes del fondo y de las capas, saltos de sprite, corte de cadera y de cintura, la llama sobre la mecha, la galería dentro de la pantalla (E7 y E8), legibilidad de textos, caras sin tapar y zonas seguras.
- Comparar 163/164 (la vela → la piedra), 729/730 (el corte dentro del destello), 850/851 (el barrido), 1186/1187 (corte por acción) y 1364/0 (bucle).
- Medir la mezcla: pico de todo el audio por debajo de −1 dBFS (sobre todo en 718) y la voz por encima de la música y los ambientes en todo el video.
- Registrar en este plan la ejecución, los desvíos y lo no verificado. Siguiente paso: `ismv-revision HIST-011`. No marcar `approved`.

### 10. `ART` (después del animatic, antes de publicar): AV v2
- **Hecho (2026-11-28):** la persona aprobó `art-inbox/hist-011/AV/base-v2.png` y `AV/sprite-s1-v2b.png`. Procesados con `tools/ismv_prep.py` en `public/assets/characters/hist-011/avaro-v2/` (base y `s1/`), con QA en `art-inbox/hist-011/AV/_qa-v2/s1-qa.png`. La hoja entrega cuatro cuadros de 512 × 768; revisar su nitidez al usarlos en pantalla completa.
- Completar `AVARO_V2` con su `s1.set.json`, cambiar la línea `export const AVARO = AVARO_V2` y revisar E1 (0, 64, 112, 150, 163) y el bucle: la figura corpulenta debe caber entre el borde izquierdo y la vela, con la cintura tapada por el escritorio.
- Solo entonces se puede renderizar `EbenezerPublicacion` (en `ismv-cerrar`, tras aprobar la revisión).

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/episodes/ebenezer/story.ts`, `avaro.ts`, `shots.ts`, `sound.ts`, `Composition.tsx` (y, si se separa, `perspective.ts`) |
| Modificar | `src/video/Root.tsx` (composiciones `Ebenezer` y `EbenezerPublicacion` en `Folder "Instagram"`), `package.json` (`render:ebenezer`, `render:ebenezer-publicacion`), `src/video/stage/layered.tsx` (solo la propiedad opcional `underlay`, si se aprueba) |
| Crear (render) | `public/videos/ismael-011-ebenezer-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md`, `docs/ASSET-CATALOG.md` |
| Ya hecho al planear | Previa visual: `src/app/historias/[code]/storyboards.ts` (escenas de HIST-011) |
| Ya procesado (tarea 10, arte) | `public/assets/characters/hist-011/avaro-v2/` (base y `s1/`); falta activar las rutas en `avaro.ts` al implementar el plan |
| Sin cambios | `src/video/stage/sprites.ts` y `camera.ts`, `IsmaelSting.tsx`, las composiciones de otras historias, los MP3 y los artes |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 1365 cuadros (45,5 s).
- Ningún plano muestra bordes del fondo ni de sus capas, ni en paneos, ni en push-in, ni en la sacudida del relámpago.
- Subtítulos, cita y frase remate iguales palabra por palabra al guion v1 («veinte», «Eben-ezer», «ayudó»). La cita se distingue con « », otro estilo y su referencia (1 S 7:12).
- Los cortes de sprite caen en su palabra con ±2 cuadros: «llamaba» (52), «Ebenezer» (64), «corazón» (470, antes de 472), «miedo» (626, antes de 634), «clamó» (670), «piedra» (894), «llamó» (928), «Hasta» (1012, antes de 1016), «pedirle» (1207), «algo» (1219).
- Gancho: el primer fotograma se entiende sin sonido (el avaro con monedas a la luz de la vela y el título «¿Ebenezer?»).
- La vela se apaga en 146–152 y el reloj se corta en 152; la piedra aparece con la luz en 164–200.
- Un solo destello blanco en todo el video, en 718, con el trueno y sin parpadeos repetidos; tambores y música callan en 718; la salida de E5 es un barrido cálido, no otro destello.
- La galería se ve dentro del hueco de la pantalla en E7 y sobre la pantalla del celular en E8, sin marca ni interfaz de ninguna app; la piedra pequeña queda junto al celular.
- Ningún tramo pasa más de ~2,2 s sin un evento visual, salvo E8 1233–1335 (buscado, para leer la frase remate).
- Nada de texto en las franjas de seguridad y ningún subtítulo tapa una cara.
- El sting no pasa por negro y el bucle vuelve a E1.
- La etiqueta de animatic se ve en `Ebenezer` y no existe en `EbenezerPublicacion`; esta muestra «AVARO V1 · NO PUBLICAR» mientras `AVARO` sea la v1.
- **El render de publicación usa AV v2:** `EbenezerPublicacion` no se renderiza hasta que AV v2 esté procesado (`key` sobre `base-v2.png` y `sprites` sobre `sprite-s1-v2b.png`), aprobado por la persona y activado en `avaro.ts`.
- El MP4 existe en la ruta indicada. Las demás composiciones no cambian.

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de 45,5 s y el bucle;
- la vela que se apaga, el barrido que revela la piedra, el relámpago único y el barrido cálido;
- que los gestos (E1, E5a, E6, E7, E8) se lean sin saltos que distraigan;
- el parallax de los fondos (lo nuevo frente a HIST-008);
- el placeholder de CANT y los rectángulos de la galería (piezas B);
- los efectos, que todavía nadie ha escuchado, y el volumen del trueno;
- la lectura de textos y de la cita.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-011?vista=storyboard`) permite anotar ajustes por escena antes de ejecutar.

## Desvíos respecto de la hoja

- **E1, encuadre:** la hoja pide la ventana centrada en x ≈ 990 a `z` 1,00, pero a ese zoom el centro no pasa de x 954 (tabla de holgura). Se empieza en 954 (el avaro y la vela entran igual) y el push-in lleva el centro a 1020 cuando ya hay zoom.
- **E1, profundidad del escritorio:** `l1` va con p 1,0 en lugar de 1,3. Con 1,3 la capa asomaría su borde derecho y la llama (que sigue al plano p 1,0) se separaría de la mecha durante el push-in. El parallax de E1 queda entre la pared (0,6) y el escritorio (1,0).
- **Profundidad de figuras:** el escenario no da profundidad a las figuras. FIL (0,3) y PUEL (0,7) se emulan en coordenadas de pantalla; PUEC (1,3) va con 1,0.
- **E3a–E4a, paneo:** el «−600» de la hoja no cabe en F2 (el recorrido total a `z` 1,00 es 546 px del lienzo). E3a y E3c se encuadran en el lado derecho (centro x 1190) y E4a recorre hasta x 647: **−543 px**, todo el recorrido posible. E3a sube a `z` 1,02 → 1,08 (el ×1,06 de la hoja) para que quepa la deriva vertical de +40.
- **E5a, cámara:** la hoja no fija la cámara; el plan la deja quieta con `z` 1,10 y el centro hacia el cielo, sin la capa `l2`.
- **E5a → E5b, destello:** la cola del destello sigue 6 cuadros en E5b (de 0,3 a 0), para que el corte de 730 caiga dentro del destello, como pide la hoja. Sigue siendo un solo destello.
- **E6, paneo:** de −150 a +150 alrededor del centro; a `z` 1,00 el lado izquierdo no pasa de −117, así que empieza en x 633.
- **E8:** sigue debajo del sting hasta 1364 (lección de HIST-008: el sting no cae sobre negro).
- **Viento con `loop`:** el ambiente dura 11 s y debe cubrir 30 s; el `Cue` de esta historia agrega `loop` (en HIST-008 no hacía falta).

## Riesgos, supuestos y puntos de parada

- **Cambio en `layered.tsx`:** la propiedad `underlay` es opcional y ningún plano existente la usa, pero toca el escenario común. Si la persona no la aprueba, la alternativa es dibujar la galería **encima** del plano: en E7 taparía los pulgares y en E8 la mano cuando pase sobre el celular. Detenerse a preguntar si aparece otro motivo para tocar el escenario.
- **Avaro:** el animatic lleva el AV v1, que se parece al Scrooge de cine. Es solo para revisar ritmo; no se publica con él. Si AV v2 llega con otras proporciones (más ancho), puede necesitar otro `k` o mover el centro de E1; se revisa en la tarea 10.
- **Duración:** 45,5 s, apenas por encima de la guía de 30–45 s; aprobado por la persona sin recortes.
- **Subtítulos de E1:** la banda baja queda cerca de la llama (x ≈ 910–930, y ≈ 1190–1240 en pantalla). Si la tapa, el subtítulo se corre a la izquierda o la banda baja un poco, sin entrar en la franja de 670 px.
- **Resolución:** hojas y fondos se verán blandos (límite aceptado del animatic). Si una cara se rompe en móvil, se baja ese acercamiento un 10–15 %; no se interpola.
- **SAM-S1 `alza` y `clama`:** redibujados y sin registrar; el cambio cae en el oscurecimiento del cielo. Si salta, `alza` dura 6 cuadros.
- **Esquinas de la pantalla de F4:** aproximadas; la galería puede dejar un filo. Se ajusta a ojo en la revisión de fotogramas, sin tocar el arte.
- **Efectos sin escuchar:** el trueno y la pirotecnia traen picos sobre 0 dBFS; el viento en bucle puede notar la costura. Se dejan con el nivel medido y se marcan para la revisión.
- **Música:** M15 también suena en HIST-008 (y quizá en HIST-009 y HIST-010). Está aprobada; si la persona quiere variedad, la alternativa ya registrada es M06 (hecha con IA, se declara).
- **Render local:** los efectos y la música están fuera de git; el render solo funciona en esta máquina.
- **Video final:** este plan no lo cubre. Faltan AV v2, CANT y FOTOS (B), las hojas y los fondos ampliados ×2 y la portada (C). Si HIST-011 se publica con el arte del animatic (como HIST-008), lo decide la persona, pero **siempre con AV v2**.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte, cambiar la voz o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-11-28, la persona: «Apruebo los tres planes, ejecútalos», con el cambio opcional de `layered.tsx`). Ejecutado el mismo día (ver «Registro de ejecución»). El episodio **no** está aprobado: el animatic espera la revisión de la persona.

## Avaro elegido (2026-11-28)

La persona comparó las versiones y eligió el **avaro v3**, sacado del libro de Dickens: «v3 ese me gusta más, sí da una sensación de Scrooge». Ya está procesado en `public/assets/characters/hist-011/avaro-v3/` (`base-v3.png` y la hoja `s1/`, con cuadros de 512 × 768 y registro estable: 3 %, 17 % y 1 %). En la ejecución, `avaro.ts` apunta a la v3 desde el principio. El aviso «AVARO V1 · NO PUBLICAR» se quita, y la tarea 10 (AV v2) se reemplaza por esta.

## Registro de ejecución (2026-11-28, `ismv-ejecute HIST-011`)

**Resultado:** animatic `review-01` renderizado: `public/videos/ismael-011-ebenezer-review-01.mp4` (1080 × 1920, 30 fps, H.264 + AAC, **1365 cuadros, 45,5 s, 38,9 MB**). Hoja de contacto de 16 cuadros en `art-inbox/hist-011/_review/review-01-contacto.png` (fuera de git).

**Tareas:**

1. `AUDIO`: los 14 clips, M15, los 12 efectos usados y el sting existen; las transcripciones ya coincidían con el guion (preproducción §6). No se regeneró nada. No se usa `s06-viento-vento-na-vela`.
2. `HISTORY`: `src/video/episodes/ebenezer/story.ts` (14 clips, 1335 + 30 = 1365 cuadros, 9 beats con narración y referencia, 19 subtítulos, la cita 1 S 7:12, título, significado, «1 Samuel 7», placeholder de CANT y frase remate, del guion v1).
3. `CODE`: `avaro.ts` con `AVARO_V1`, `AVARO_V2` y **`AVARO_V3`**, y `export const AVARO = AVARO_V3` (avaro elegido; ver «Avaro elegido»). Cada versión lleva carpeta, ancla, `figureHeight` (alto del `bbox`) y `deskRow` (fila de celda que queda en el borde del escritorio, bajo las manos). Sin guardia «AVARO V1 · NO PUBLICAR» y sin tarea 10.
4. `CODE`: `shots.ts` con los 12 planos con fondo (E3b es el placeholder) y fondos multiplano. Sets copiados de los `*.set.json`. FIL y PUEL con profundidad emulada (`onPlane()`: `planeCamera()` muestreada cada 3 cuadros).
   - **Cambio en `src/video/stage/layered.tsx` (el único en `stage/`):** propiedad opcional `underlay?: (frame, camera, viewport) => ReactNode` en `LayeredShot`, que `LayeredShotView` dibuja después de las capas de fondo (p ≤ 1) y del haz, antes de las figuras, fuera del desenfoque del fondo. Sin `underlay` no se dibuja nada. Convive con el `clip` de `FigureArt` de HIST-010 sin tocarlo. Comprobado con cuadros de `Zaqueo` (420 y 1300) y `Jose` (300 y 1300) frente a sus `review-01`: iguales salvo la compresión (PSNR 36,0–38,2 dB, los mismos valores que la comprobación de HIST-010).
5. `CODE`: `sound.ts` con 16 pistas (`loop` nuevo para el viento) y `perspective.ts` (homografía de la galería en E8).
6. `CODE`: `Composition.tsx` (composición `Ebenezer`: `Sweep`, `Gallery`, `Placeholder`, sombra de la piedra y galería por `underlay`, etiqueta «ANIMATIC DE REVISIÓN», `IsmaelSting` sobre E8); `Root.tsx` con `Ebenezer` y `EbenezerPublicacion` en `Folder "Instagram"` (después de HIST-010); `package.json` con `render:ebenezer` y `render:ebenezer-publicacion` (este no se ejecutó). `tsc --noEmit` y `eslint` limpios.
7. `DOCS`: cuatro filas de HIST-011 en `docs/ASSET-CATALOG.md` (avaro v3, piezas, narración, música y efectos), en `animatic`.
8. `RENDER`: `npm run render:ebenezer`, dos pasadas (la segunda es la entregada), más una previa a media resolución. 1365 cuadros comprobados con `ffprobe`.
9. `REVIEW`: se extrajeron (con `trim` por número de cuadro, exactos) y miraron los 57 cuadros de la lista y los pares 163/164, 729/730, 850/851, 1186/1187 y 1364/0, más 0, 560, 1233 y 1295 a tamaño completo. Se midió la mezcla por tramos.

**Arreglos hechos tras mirar los cuadros y medir:**

- **E3a:** Samuel quedaba tapado por el grupo PUEC. Samuel va a la izquierda (x 330, k 1,7) y el grupo a la derecha (x 900); la multitud lejana queda entre los dos, sobre el altar.
- **FIL flotaba** como una franja sobre el horizonte. Ahora va en el valle, detrás del terreno cercano (`l2`), que le tapa el borde inferior recto (base en (790, 1258) de `l1`, k 0,9).
- **Sombra de la piedra (E2)** casi invisible: opacidad 0,45 → 0,6.
- **Relámpago:** el degradado de la banda de subtítulos dejaba una franja oscura sobre el blanco; se retira durante el destello (717–736).
- **Galería de E8:** asomaba un filo celeste de la pantalla pintada; el cuadrilátero se agranda un 6 % (no un 3 %).
- **Niveles:** trueno 0,25 → 0,18 (quedaba por encima de la voz); M15 en E2 0,22 → 0,3 y en E7–E8 0,2 → 0,3.

**Medición de la mezcla (review-01 entregado):** pico −1,8 dBFS (ninguna muestra cerca de 0: el trueno y la pirotecnia no saturan); voz −22/−27 dBFS de RMS por tramo; cama de M15 en las pausas −38/−44 y −49/−51 en sus valles (E2 y E7–E8); trueno −20,6 en 716–730 con picos de −18,5 (al nivel de la voz, no encima); cola del trueno −41; viento solo en E5c −48; M15 al abrir con la cita, bajo la voz (−22 juntas); silencio de ~0,5 s (1320–1335) antes del sting (−18).

**Desvíos respecto del plan:**

- **Avaro v3 en lugar de v1/v2** (decisión de la persona). `k` sale de `figureHeight` (1290 px de alto en el lienzo; ≈ 1,5 px de pantalla por px de celda) y el ancla de `deskRow` (fila 560), puesta en el borde del escritorio. **Ese borde está en y ≈ 1700 del lienzo, no en 1363** (1363 es la punta de la mecha; medido en el alfa de `l1`). El v3 cabe: hombros entre x ≈ 450 y 1350 del lienzo, la vela a su derecha, la cintura tapada y las monedas a la vista.
- **E1, cámara:** el push-in termina con el centro en x 980 (no 1020) porque el avaro está en x 900: así la cara no se va hacia el borde izquierdo.
- **E1, subtítulos en la banda media** (y ≈ 540), entre el título y la cabeza: abajo tapaban la llama y las monedas (el riesgo que preveía el plan).
- **E6, subtítulos y cita arriba** (sobre el cielo), no abajo ni en el tercio medio-bajo: con Samuel a medio cuerpo su cara cae en y ≈ 650–1280 y la banda baja la tapaba en `empuja`.
- **E5a:** sin desaturación del cielo; solo `bg.dim` 0 → 0,45 (el `grade` del plano desaturaría también a Samuel).
- **MAN-S2 inclinada 14°** (rotación sobre la base de la piedra) para que la manga salga por el borde derecho y su corte recto no se vea; la piedra queda apenas ladeada.
- **FIL en E4a** aparece con un fundido (511–551) durante el paneo: en p 0,3 el paneo solo descubre 163 px de su capa.
- **Barrido E5c → E6** de 838 a 861 (banda ámbar con pico 0,75), no un destello.
- **Galería:** fondo oscuro con una foto de color y la palabra «foto», sin marca ni interfaz; pasa una foto en 1102, 1160 y 1290.

**Comprobado en los cuadros:** sin bordes de fondo ni de capas (paneos, push-in y sacudida); la cintura del avaro tapada por el escritorio; la llama sobre la mecha; sin cortes de cadera ni de mangas a la vista (MAN-S1 y MAN-S2); la galería dentro del hueco de la pantalla en E7 y sobre la pantalla del celular en E8; un solo destello (718–720, 0,85), con el corte de 729/730 dentro de la cola; textos fuera de las franjas de seguridad; ningún subtítulo ni la cita tapan una cara; la cita con «», cursiva y referencia «1 S 7:12»; frase remate escrita 1193–1334 antes del sting; sting sobre E8 sin negro; etiqueta de animatic solo en `Ebenezer`. Los cortes de sprite caen en los cuadros de la hoja (52, 64, 470, 626, 670, 894, 928, 1012, 1207, 1219).

**No verificado / problemas conocidos:**

- **Nadie ha escuchado el render.** Los niveles salen de medir; los efectos nunca se habían escuchado (sobre todo el trueno, el bucle del viento, que puede notar la costura, y la pirotecnia).
- **AV-S1 v3 `cuenta` → `mira` → `levanta`:** el cambio es sutil (ojos, luego la cabeza sube un poco); se lee con el push-in.
- **FIL** se lee como una franja de polvo con estandartes en el valle, con los bordes laterales algo rectos.
- **E7:** la foto ocupa el centro de la pantalla con bordes oscuros; FOTOS y CANT siguen como piezas B pendientes.
- **E8:** los rectángulos de la galería en perspectiva se ven pequeños y la palabra «foto» casi no se lee (es un marcador).
- **Bucle:** 1364 → 0 es un corte (el brillo del celular → la llama), no un match cut exacto, como prevé el plan.
- Fondos y hojas blandos (límite aceptado del animatic). El render solo funciona en esta máquina (música y efectos fuera de git).

**Siguiente paso:** que la persona vea el MP4 con sonido, a tamaño de móvil → `ismv-revision HIST-011`. No se renderizó `EbenezerPublicacion`. Publicación prevista: viernes 1 de enero de 2027.

### Integración de CANT y FOTOS → `review-02` (2026-11-29)

La persona generó las dos piezas B (CANT y FOTOS), ya procesadas con `tools/ismv_prep.py` en `public/assets/props/hist-011/cantaro/` (cuatro celdas de 512 × 768; el aviso de más del 30 % de cambio entre celdas es esperado, porque cambia el agua; QA en `art-inbox/hist-011/PROPS/_qa/cantaro-qa.png`) y `public/assets/props/hist-011/fotos/` (seis PNG de 503 × 500, recorte magenta).

- **E3b (441–464):** el placeholder se quita (`onScreen.placeholder` sale de `story.ts`; `Placeholder` y su `Sequence` salen de `Composition.tsx`). Ahora es un plano `water` en `shots.ts`: F2 (Mizpa) con desenfoque 22 y oscurecido al 50 %, luz cálida suave detrás del cántaro y CANT a pantalla (`k` 2,05 → 2,13, push-in del 4 %), la celda pegada al borde izquierdo para que la manga salga de cuadro; el cántaro queda debajo del subtítulo (banda alta) y el chorro baja hasta y ≈ 1860. Cortes de la hoja: `recto` 441 · `inclina` 447 · `chorro` 453 · `gotas` 461. Corte por acción a E3c en 465, sin cambios.
- **Fundido entre celdas:** solo en `chorro` → `gotas` (461–465, 4 cuadros: el chorro se apaga sobre `gotas`). En `recto` → `inclina` y `inclina` → `chorro` va al corte (12 fps): el fundido duplicaba el cántaro y las manos, porque las celdas no se registraron entre sí.
- **Galería (E7 y E8):** los rectángulos con «foto» se cambian por las seis fotos en el orden de la hoja (cena, lluvia, abrazo, café, carretera, cumpleaños), cuadradas, a lo ancho de la pantalla (96 %) y centradas, recortadas 2 px dentro de la ilustración. Mismos pasos de foto (1102, 1160 y 1290, 10 cuadros cada uno). Con tres pasos se ven cuatro fotos: cena (E7), lluvia (1102), abrazo (1160, cerca de «mal») y café (1290, «trajo», en E8). Carretera y cumpleaños no llegan a verse.
- `package.json`: `render:ebenezer` apunta a `review-02`. `review-01` se conserva.

**Render:** `public/videos/ismael-011-ebenezer-review-02.mp4` (1080 × 1920, 30 fps, 1365 cuadros, 45,5 s). `tsc --noEmit` y `eslint` limpios. Hoja de contacto de 16 cuadros en `art-inbox/hist-011/_review/review-02-contacto.png`.

**Comprobado en los cuadros (438–465 y 1086–1334):** el cántaro y el agua se leen a tamaño de móvil; sin bordes de celda ni del fondo; el subtítulo no toca el cántaro; la galería dentro del hueco de la pantalla en E7 (el pulgar por delante) y en perspectiva sobre el celular en E8; sin la palabra «foto» ni interfaz de ninguna app.

**Para revisar:** el salto `recto` → `inclina` (las manos cambian de sitio entre celdas, es el dibujo); si en E8 conviene terminar en otra foto (p. ej. el cumpleaños en «trajo») en lugar de seguir el orden de la hoja; las celdas de CANT (512 × 768) se ven algo blandas a 2× (límite del animatic). Siguiente: `ismv-revision HIST-011` sobre `review-02`.

## Aprobación (2026-11-29)

La persona aprobó el animatic `review-02` («Apruebo, sigue»), con el avaro v3, CANT y FOTOS. Se publica con el arte del animatic. Versión de publicación: `npm run render:ebenezer-publicacion` → `public/videos/ismael-011-ebenezer-publicacion.mp4`. Publicación: viernes 1 de enero de 2027, 5:00 p. m.
