# Plan de producción — HIST-013

**Historia:** Dios oye · Cap 1 — «Siento que nadie me ve» (Agar, Gn 16 y 21).
**Documento fuente:** `docs/dios-oye/nadie-me-ve.md`, brief «Preparación para plan» (gate, 2026-11-30). Hoja de animación: `docs/dios-oye/nadie-me-ve-preproduccion.md` §3.
**Estado:** `plan-approved` (2026-11-30), por la persona: «Apruebo, ejecútalo», con D1 (respiros), D2 (pantalla final) y los tres bucles de viento.
**Objetivo:** `animatic` de revisión, con las piezas aprobadas para animatic, la voz de la persona y la música y los efectos registrados. No es video final.
**Formato:** **1920 × 1080 (16:9)**, 30 fps, H.264. **10663 cuadros (5:55.4)** = 10183 de escenas + 30 de sting + 450 de pantalla final (ver D1 y D2).

## Objetivo

Es el primer episodio de Dios oye y el **primer video horizontal** del estudio. El animatic sirve para revisar:
- el ritmo de seis minutos con la voz de la persona;
- el paso del presente (Iris) a las dos historias de Agar, y la vuelta;
- que las citas se lean;
- que la firma «Dios oye» funcione como identidad.

Además deja lista la base 16:9 (subtítulos, cierre de marca y pantalla final) para los próximos capítulos, sin tocar los Reels.

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - enfoque A y guion v1 (`script-approved`, 2026-11-27);
  - artes del lote de Codex (2026-11-28) y piezas procesadas;
  - voz de la persona, toma por toma (2026-11-30);
  - citas confirmadas en RVR1960 (2026-11-30);
  - efectos S32–S38 y música M15/M06, registrados.
- **Nuevo desde el gate (2026-11-30):** tres bucles de viento de Codex (§8.3 de `ANIMACION-POR-CAPAS.md`), procesados para el animatic. Se aprueban con este plan.
  - `agar/v1` (AG-V1, B1);
  - `agar/v2` (AG-V2, B10);
  - `agar-21/v1` (AG2-V1, C3). Se eligió `viento-s1.png` sobre `viento-s1-v2.png` porque cambia menos entre cuadros.
- **Fuera de alcance:**
  - el Eco vertical;
  - las portadas (miniatura y portada de la app);
  - las hojas ampliadas ×2;
  - la mezcla final y el MP4 de publicación.

  No se toca el guion ni la voz, y no se genera arte.

## Estado de assets y límites que el plan respeta

| Pieza | Ruta | Estado | Límite |
|---|---|---|---|
| Fondos | `backgrounds/{dios-oye-cuarto-iris, hist-013-shur, hist-013-campamento, hist-013-beerseba}/*-l0.png`, `-l1.png` | animatic | 2400 × 1600 (cuarto), 2880 × 1920 (Shur) y 3072 × 2048 (campamento, Beerseba). En 1920 × 1080 hay holgura para paneos, y en el cuarto para push-in hasta ~1,25. La l0 de campamento y Beerseba es la original opaca |
| Iris | `characters/dios-oye/iris/` base, `s1/`, `s2/` | animatic | 512 × 768 |
| Agar (AG, AG2), Ismael, Abraham, despedida, Agar con Ismael | `characters/hist-013/*/` | animatic | 512 × 768 y 418 × 627 (AG-S3, AG2-S3): se ven blandos en primer plano. B7 y B9 van con encuadre más abierto |
| Bucles de viento | `characters/hist-013/agar/v1`, `agar/v2`, `agar-21/v1` | animatic (nuevo) | Cambian entre 18 y 32 % de un cuadro a otro: van con `dissolve` de 2 cuadros. Si la cara titila, ver riesgos |
| Ángel | `characters/angel/angel-warm-backlit-silhouette.png` | animatic (HIST-001) | Silueta tal cual. En Gn 21 solo hay luz |
| Props | `props/dios-oye/iris-manos-celular.png`, `props/hist-013/foto-grupo.png` | animatic | — |
| App | `brand/app-screens/lectura-genesis-16.png` y `AppInsert` | animatic | Lectura de Gn 16 con los vv. 11 y 13 resaltados. Solo en el presente (A1, T3) |
| Voz | `audio/narration/13-nadie-me-ve-L01…L50.mp3` + `.words.json` | aprobada | −20,7 LUFS. L22 y L33 suenan dos veces |
| Música | `audio/music/m15-…`, `m06-…` | registrada | Sin escuchar en la mezcla |
| Efectos | `audio/sfx/terceros/s06, s13, s14, s32–s38` | registrados | Sin escuchar. El odre es S36 con los agudos bajos |
| Sting | `audio/sfx/ismael-outro-sting-short.wav`, `IsmaelSting` | final | Hoy está dibujado para 1080 × 1920, con posiciones fijas |

## Decisiones que el plan pide aprobar

- **D1 · Respiros (+360 cuadros, 12 s).** La hoja con la voz da 5:29. Se suman pausas con música, sin texto nuevo:
  - **H1, +90:** el chat corre 3 s antes de la primera palabra.
  - **H2, +45:** el título se sostiene.
  - **B10, +60:** Agar serena con el viento, después de «él la veía».
  - **C9, +45:** la fuente se queda en cuadro después de «Ella no podía verla».
  - **T1, +90:** un puente de música antes de «Mira lo que pasó».
  - **A1, +30:** la lectura en pantalla antes de la voz.
- **D2 · Pantalla final de Dios oye (450 cuadros, 15 s).** Va después del sting:
  - el fondo de la plantilla de portadas (`#0d1024` y el haz cálido);
  - la firma «Dios oye» y «Cap 2 — próximamente»;
  - espacio libre para las tarjetas finales de YouTube.

  Es el equivalente de `HilosEndScreen` y queda fija para el programa.
- **Resultado:** con D1 y D2, el episodio dura **5:55.4**; sin ellas, 5:29. Si la persona prefiere no alargar, se quitan y no cambia nada más.

## Desglose temporal y visual

A 30 fps, con D1. Los huecos entre filas los cubre el plano anterior, que se sostiene hasta que empieza el siguiente: ahí caen los respiros de D1. Inicio de cada audio, en cuadros: L01 110; L02 401; L03 462; L04 687; L05 888; L06 1245; L07 1456; L08 1716; L09 1900; L10 2116; L11 2386; L12 2740; L13 2888; L14 3151; L15 3331; L16 3608; L17 3669; L18 3785; L19 3912; L20 4072; L21 4201; L22 4353; L23 4423; L24 4771; L25 4934; L26 5301; L27 5578; L28 5849; L29 5949; L30 6242; L31 6324; L32 6493; L33 6558; L34 6706; L35 6979; L36 7188; L37 7301; L38 7441; L39 7680; L40 7892; L41 8133; L42 8220; L22 8312; L43 8382; L33 8458; L44 8606; L45 8706; L46 9029; L47 9121; L48 9304; L49 9609; L50 10019.

| Plano | Cuadros | Inicio | Audio | Fondo y cámara | Figuras | Ambiente | Texto en pantalla | Salida |
|---|---|---|---|---|---|---|---|---|
| H1 | 110–447 | 0:03.7 | L01, L02 | Cuarto de Iris, push-in 1,0 → 1,12 al hombro; inserto PRM con el chat | Iris S1: mira (sostiene), parpadeo de cámara por respiración | luz del celular titilando · `dust` en el haz · `handheld` 3 | Burbujas del grupo; el mensaje de Iris sin respuesta, «visto» | Corte |
| H2 | 462–602 | 0:15.4 | L03 | Cuarto, plano abierto fijo | S1: regazo | luz del celular titilando · `dust` en el haz · `handheld` 3 | «Siento que nadie me ve» | Negro breve (10 cuadros) con el título |
| H3 | 687–1034 | 0:22.9 | L04, L05 (inicio) | Cuarto, paneo ~300 px por la pared (l0 a 0,5, l1 a 1) | — | luz del celular titilando · `dust` en el haz · `handheld` 3 | Subtítulos | Corte |
| H4 | 1034–1230 | 0:34.5 | L05 (resto) | PRM con FOTO en la pantalla; push-in a la orilla | — | luz del celular titilando · `dust` en el haz · `handheld` 3 | Subtítulos | Corte |
| H5 | 1245–1556 | 0:41.5 | L06, L07 (inicio) | Cuarto, push-in muy lento | S1: ventana | luz del celular titilando · `dust` en el haz · `handheld` 3 | Subtítulos | Disolvencia de luz (12–15 cuadros) al cielo de Shur |
| B1 | 1556–1686 | 0:51.9 | L07 (resto) | Shur general, deriva lateral | AG base, pequeña, con deriva; **AG-V1** (`agar/v1`) en bucle, hold 4, `dissolve` 2 | `haze` heat · `sand` en la franja baja · B10: foco del fondo a la cara | — | Corte |
| B2 | 1716–2101 | 0:57.2 | L08, L09 | Campamento, paneo de la tienda a Agar | AG-S1: abajo → parpadeo | `sway` en la tela de la tienda · `handheld` 3 · `dust` leve | — | Corte |
| B3 | 2116–2371 | 1:10.5 | L10 | Campamento, plano medio fijo | AG-S1: reojo (en «desprecio») → herida | `sway` en la tela de la tienda · `handheld` 3 · `dust` leve | — | Corte |
| B4 | 2386–2710 | 1:19.5 | L11 | Campamento, push-in lento | AG-S1: herida (sostiene) | `sway` en la tela de la tienda · `handheld` 3 · `dust` leve | «mi sierva», «tu sierva» alrededor de Agar | Corte por acción |
| B5 | 2740–2873 | 1:31.3 | L12 | Shur, paneo con ella (~600 px) | AG-S2: camina → mira-atrás → vientre → sigue (cada uno ≥ 1 s) | `haze` heat · `sand` en la franja baja · B10: foco del fondo a la cara | — | Corte |
| B6 | 2888–3133 | 1:36.3 | L13 | Shur, plano medio; tilt suave a la silueta | AG-S3: rendida → parpadeo; ángel (HIST-001) entra con su sombra | `haze` water · `sparkle` en el agua · luz del ángel con `radius` animado; B7–B9 sin cámara en mano | — | Contraplano |
| B7 | 3151–3307 | 1:45.0 | L14 | Primer plano (encuadre abierto si la hoja no se amplía) | AG-S3: levanta → sorpresa | `haze` water · `sparkle` en el agua · luz del ángel con `radius` animado; B7–B9 sin cámara en mano | Gn 16:8 | Contraplano |
| B8 | 3331–3755 | 1:51.0 | L15, L16, L17 | Plano/contraplano con el ángel | AG-S3: escucha → responde | `haze` water · `sparkle` en el agua · luz del ángel con `radius` animado; B7–B9 sin cámara en mano | «Huyo de delante de Sarai mi señora» (Gn 16:8) | Corte |
| B9 | 3785–4177 | 2:06.2 | L18, L19, L20 | Push-in muy lento a su cara | AG-S4: alivio → parpadeo | `haze` water · `sparkle` en el agua · luz del ángel con `radius` animado; B7–B9 sin cámara en mano | Gn 16:11; «Ismael = Dios oye» | Corte |
| B10 | 4201–4651 | 2:20.0 | L21, L22, L23 | Shur abierto; luz cálida que crece | AG-S4: mira-arriba → serena; **AG-V2** (`agar/v2`) en bucle desde «serena», hold 5, `dissolve` 2 | `haze` heat · `sand` en la franja baja · B10: foco del fondo a la cara | «Tú eres Dios que ve» (Gn 16:13), grande | Elipsis por luz (14–18 cuadros) |
| C1 | 4771–5286 | 2:39.0 | L24, L25 | Campamento con otra luz, paneo de Ismael a Abraham | IS base; AB-S1: preocupado → cierra → baja | `sway` en la tela de la tienda · `handheld` 3 · `dust` leve | — | Corte |
| C2 | 5301–5542 | 2:56.7 | L26 | Campamento de madrugada (luz en Remotion) | DESP-S1: sostiene → hombro (en «le dio») → miran → se-va (en «la despidió») | `sway` en la tela de la tienda · `handheld` 3 · `dust` leve | — | Corte por acción |
| C3 | 5578–5934 | 3:05.9 | L27, L28 | Beerseba general, luego plano medio | AG2-S1: camina → sacude (en «se acabó el agua») → baja → mira; IS base pequeño; **AG2-V1** (`agar-21/v1`) en bucle mientras camina, antes de «sacude» | `haze` heat fuerte · `sand` · C4 y C5 `handheld` 6–8 | — | Corte |
| C4 | 5949–6212 | 3:18.3 | L29 | Beerseba, plano que los separa | IS-S1: débil → parpadeo; AG2-S2: abatida | `haze` heat fuerte · `sand` · C4 y C5 `handheld` 6–8 | — | Corte |
| C5 | 6242–6279 | 3:28.1 | L30 | Plano medio fijo | AG2-S2: cubre → llora | `haze` heat fuerte · `sand` · C4 y C5 `handheld` 6–8 | — | Corte al presente |
| C6 | 6324–6448 | 3:30.8 | L31 | Cuarto de Iris, fijo | Iris S1: cabeza-baja | luz del celular titilando · `dust` en el haz · `handheld` 3 | — | Corte |
| C7 | 6493–6955 | 3:36.4 | L32, L33, L34 | Beerseba, push-in a Ismael | IS-S1: levanta → mira-arriba | `sparkle` leve · luz que baja (C7–C8) | Gn 21:17 | Corte |
| C8 | 6979–7271 | 3:52.6 | L35, L36 | Tilt de la luz hacia Agar (luz en Remotion) | AG2-S3: manos → alza → escucha | `sparkle` leve · luz que baja (C7–C8) | «¿Qué tienes, Agar? No temas» (Gn 21:17) | Corte por mirada |
| C9 | 7301–7620 | 4:03.4 | L37, L38 | **Paneo de revelación** (~900 px) de Agar a la fuente | AG2-S3: parpadeo → gira → asombro | `sparkle` en la fuente · foco de Agar a la fuente | — | Corte |
| C10 | 7680–7983 | 4:16.0 | L39, L40 | Plano medio, push-in muy lento | AGIS-S1: acerca → bebe → mano → alivio | `sparkle` leve · luz que baja (C7–C8) | Gn 21:20 | Disolvencia lenta (agua → piedra) |
| T1 | 8133–8682 | 4:31.1 | L41, L42, L22 (reutilizado), L43, L33 (reutilizado), L44 | Shur sereno, deriva | — | `haze` heat · `sand` en la franja baja · B10: foco del fondo a la cara | Gn 16:13, Gn 21:17 y Gn 21:19, uno a uno | Corte |
| T2 | 8706–9085 | 4:50.2 | L45, L46 | Beerseba general, deriva | AG2 e IS, pequeños | `haze` heat fuerte · `sand` · C4 y C5 `handheld` 6–8 | — | Disolvencia de luz al cuarto |
| T3 | 9121–9534 | 5:04.0 | L47, L48 | Cuarto, push-in lento | Iris S2: regazo → levanta → mira | luz del celular titilando · `dust` en el haz · `handheld` 3 | — | Corte |
| A1 | 9609–9959 | 5:20.3 | L49 | Composición «Para estos días» | — | sin ambiente (composición gráfica) | APP-1 en el celular; «Para estos días: Génesis 16 · Génesis 21» | Corte |
| R1 | 10019–10163 | 5:34.0 | L50 | Cuarto con la luz más cálida y el arcoíris pequeño del cristal en la pared (Remotion) | Iris S2: relaja | `dust` lento · luz cálida que crece · sin cámara en mano | Frase remate; «Dios oye»; sting de ~1 s | Sting sobre el último plano |
| STING | 10183–10212 | 5:39.4 | — | Sobre el último plano de R1 | — | — | Símbolo de Ismael | Sin negro |
| FIN | 10213–10662 | 5:40.4 | — | Pantalla final de Dios oye (D2) | — | `dust` muy lento en el haz | «Dios oye» · «Cap 2 — próximamente» | Fin |

**Tramos:**
- **Gancho:** H1–H2, Iris y el chat.
- **Puente:** de H5 a B1, por disolvencia de luz.
- **Historia:** B1–C10, con un regreso al presente en C6.
- **Enseñanza:** T1–T3.
- **Remate:** R1.
- **Placa:** el sting y la pantalla final.

**Nadie mueve la boca.** La voz es del narrador: Agar «responde» con la boca cerrada (B8) y el ángel no habla en cuadro.

### Cambios anclados a la voz (±2 cuadros)

| Plano | Cuadro | Palabra | Qué pasa |
|---|---|---|---|
| B3 | 2241 | «Agar miró con desprecio» | AG-S1 reojo |
| B3 | 2333 | «la obligó» | AG-S1 herida (en «la afligió») |
| B4 | 2545 | «Dicen mi sierva» | texto «mi sierva» |
| B4 | 2595 | «Tu sierva» | texto «tu sierva» |
| B5 | 2812 | «Embarazada» | AG-S2 vientre |
| B6 | 3001 | «el ángel de Jehová» | entra la sombra del ángel |
| B9 | 3912 | «Llamarás» | cita Gn 16:11 en pantalla |
| B9 | 4113 | «Dios oye» | «Ismael = Dios oye» |
| B10 | 4353 | «Tú eres» | «Tú eres Dios que ve», grande |
| C1 | 4934 | «Sara también» | paneo a Abraham |
| C2 | 5398 | «le dio a Agar» | DESP-S1 hombro |
| C2 | 5491 | «y la despidió» | DESP-S1 se-va |
| C3 | 5888 | «hasta que se acabó» | AG2-S1 sacude |
| C7 | 6558 | «Y oyó Dios» | IS-S1 levanta; Gn 21:17 |
| C8 | 7188 | «Qué tiene» | AG2-S3 alza; cita en pantalla |
| C9 | 7523 | «Ya estaba ahí» | llega el paneo a la fuente |
| C10 | 7892 | «Y Dios estaba» | Gn 21:20 en pantalla |
| T3 | 9465 | «Y sabe cómo» | Iris S2 levanta |
| R1 | 10019 | «Aunque nadie» | frase remate en pantalla |

La columna «Palabra» usa lo que escribió la transcripción automática. La voz dice «la afligió» (B3) y «¿Qué tienes, Agar?» (C8, confirmado al oído).

## Textos en pantalla (para `story.ts`)

- **Título (H2):** «Siento que nadie me ve». **Antetítulo:** `DIOS OYE · CAP 1`.
- **Citas**, en RVR1960, con estilo de cita y su referencia:

  | Plano | Cita |
  |---|---|
  | B7 | Gn 16:8a |
  | B8 | Gn 16:8b |
  | B9 | Gn 16:11, y después «Ismael = Dios oye» |
  | B10 | Gn 16:13, en grande |
  | C7 | Gn 21:17a |
  | C8 | Gn 21:17b |
  | C10 | Gn 21:20 |
  | T1 | Gn 16:13, 21:17 y 21:19, una por una |

- **Palabras frías (B4):** «mi sierva» y «tu sierva».
- **A1:** «Para estos días: Génesis 16 · Génesis 21».
- **R1:** la frase remate y después «Dios oye».
- **Subtítulos** de toda la narración, palabra por palabra igual al guion de voz.
  - Van abajo y centrados, en una franja de 1400 px de ancho con el borde inferior en y ≈ 960.
  - Suben a y ≈ 140 cuando el plano tiene la cara abajo, para no taparla.

## Tareas, en orden

### 1. `AUDIO`: comprobación de la voz
- Confirmar que existen los 50 `.words.json` y que L22 es el de la toma 12.
- La transcripción automática tiene errores conocidos que no son de la voz: «Zarai», «la obligó», «xto» y «¿Qué tiene?».
- Antes del render, la persona escucha **L14** («vienes tú») y **L46** («en él»). Si los regraba en `/grabar/HIST-013`, se recortan y se vuelven a medir solo esos dos. Los tiempos de la tabla se mueven lo que cambie su duración.

### 2. `HISTORY`: crear `story.ts`
- Va en `src/video/dios-oye/nadie-me-ve/story.ts`. Dios oye tiene su propia carpeta, como los testimonios.
- Contenido:
  - `clips`: archivo, inicio y cuadros de cada audio, con L22 y L33 repetidos en T1;
  - `SCENE_FRAMES`, `STING_FRAMES` = 30, `END_FRAMES` = 450 y `TOTAL_FRAMES`;
  - los beats, con su narración literal;
  - `captions`;
  - `onScreen`: título, citas, palabras frías, «Para estos días», remate y firma.
- Solo lleva texto, tiempos y referencias. Las decisiones visuales van en `shots.ts`.

### 3. `CODE`: base 16:9 (aditiva; los Reels no cambian)
- **`IsmaelSting`:** que lea `useVideoConfig()` y centre el símbolo según el alto, en vez de usar `top: 290` fijo.
  - En 1080 × 1920 debe quedar exactamente igual que hoy.
  - Se comprueba con un still de un Reel antes y después del cambio.
- **Pantalla final (D2):** `src/video/dios-oye/brand/DiosOyeEndScreen.tsx`, con los colores y la tipografía de `docs/dios-oye/PORTADAS.md`.
- **Subtítulos 16:9:** un componente en `src/video/dios-oye/brand/` con las medidas de la sección de textos. Reutiliza el reparto por palabra de los testimonios sin cambiarlo allá.
- `layered.tsx` ya usa el tamaño del video y no necesita cambios. Si algo resulta suponer formato vertical, se arregla con un campo opcional.

### 4. `CODE`: planos (`shots.ts`)
Va en `src/video/dios-oye/nadie-me-ve/shots.ts`, con los 30 planos de la tabla.

- **Sets y figuras:**
  - Los sets se declaran desde cada `*.set.json`, con `spriteArts`.
  - Las figuras van en `space: 'world'` cuando la cámara se mueve.
  - Las poses clave se sostienen de 1 a 3 s y cambian en las palabras de la tabla de anclas.
  - Parpadeos de 2–3 cuadros cada 3–5 s en los planos sostenidos.
- **Bucles de viento:** `loopCuts(frames, desde, hasta, { hold: 4 })` con `dissolve: 2`.
  - **B1:** todo el plano.
  - **B10:** desde «serena». AG-V2 reemplaza a `s4-serena`, que tiene la misma pose.
  - **C3:** mientras Agar camina. En «sacude» vuelve a AG2-S1.
- **Ambiente:** según la columna de la tabla, con los campos `particles`, `haze`, `handheld`, `lights`, `shade` y `shaft`. `FilmGrain` va una sola vez, en la composición, con `opacity` 0,07.
- **Transiciones:**
  - disolvencia de luz de H5 a B1 (12–15 cuadros);
  - elipsis por luz de B10 a C1 (14–18 cuadros);
  - fundido del agua a la piedra de C10 a T1;
  - disolvencia de T2 a T3;
  - el resto, cortes directos.
- **El ángel:**
  - En B6, primero una sombra que crece (una `Light` oscura con `blend: 'normal'`) y después entra la silueta.
  - En Gn 21 (C7–C8) no hay figura: solo luz que baja.
- **El arcoíris pequeño de R1:** un `underlay` con un degradado espectral suave en la pared, que aparece con la luz cálida.
- **Inserto del chat (H1):** burbujas del grupo en la pantalla de PRM y el mensaje de Iris sin respuesta, con «visto». Se dibuja con `underlay`, sin arte nuevo.
- **H4:** la FOTO en la pantalla, con push-in hasta la orilla.
- **A1:** `AppInsert` en 16:9, con el celular a la izquierda y las lecturas a la derecha. Si el inserto no se adapta sin cambiar su contenido, se usa la imagen fija de APP-1.

### 5. `AUDIO`: mezcla del animatic (`sound.ts`)
- **Voz:** a 1,0.
- **Música:**
  - M15 en las historias (B1–C10, T2);
  - piano sobrio o un pad en el presente;
  - sin música en H1–H2;
  - baja casi a cero en «Y lloró» (C5, cuadro 6242) y vuelve cálida en «Y oyó Dios» (C7);
  - se aparta 10 dB (ducking) cuando habla la voz.
- **Efectos**, todos bajos y sin pisar la voz:
  - S37 «night ambience» bajo el cuarto (H1–H5, C6, T3, R1);
  - S14 o S13 en cada mensaje del grupo (H1);
  - S32, el viento (B1, B5, C3, T2);
  - S33, la fuente (B6–B10, T1);
  - S34 y S38 en la madrugada (C2);
  - S36, el odre, en «se acabó el agua»;
  - S35, el agua que llena el odre (C10);
  - el sting.

### 6. `CODE`: composición y registro
- **Composición:** `src/video/dios-oye/nadie-me-ve/Composition.tsx`, con la estructura de los testimonios largos:
  - una `Sequence` por plano y un `Audio` por clip;
  - la capa de textos y `FilmGrain`;
  - el sting y la pantalla final;
  - la etiqueta «ANIMATIC DE REVISIÓN», con la prop `review`.
- **`src/video/Root.tsx`:** `Folder name="DiosOye"` con `Composition id="DiosOyeNadieMeVe"`: 10663 cuadros, 30 fps, **1920 × 1080**, `defaultProps={{ review: true }}`.
- **`package.json`:** script `render:nadie-me-ve`, con salida en `public/videos/ismael-013-nadie-me-ve-review-01.mp4`.
- **Catálogo:** registrar las piezas de HIST-013 y de Iris en `docs/ASSET-CATALOG.md`.
- Sin dependencias nuevas.

### 7. `CODE` (panel): video horizontal
- `src/app/historias/[code]/page.tsx` muestra el video en un marco vertical. Hay que agregar una clase 16:9 para los códigos de Dios oye.
- Antes de tocarlo, leer la guía de `node_modules/next/dist/docs/`.

### 8. `RENDER`
- Se renderiza en segundo plano, porque son casi 11 000 cuadros a 1920 × 1080.
- Confirmar la duración y el tamaño con `ffprobe`.
- No arrancar Studio ni Next, y no hacer commits.

### 9. `REVIEW`
- Revisar un fotograma por plano (el inicio y el cambio anclado), y además:
  - los bucles de viento de B1, B10 y C3, a velocidad real;
  - las transiciones de H5 a B1 y de B10 a C1;
  - «Y lloró» (C5) y el silencio que lo rodea;
  - el sting y la pantalla final.
- En cada fotograma se revisa:
  - bordes del parallax en 16:9;
  - saltos de sprite y titileo del viento;
  - subtítulos que no tapen caras;
  - citas legibles.
- Siguiente paso: `$ismv-revision HIST-013`. No se marca `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/dios-oye/nadie-me-ve/story.ts`, `shots.ts`, `sound.ts`, `Composition.tsx` |
| Crear | `src/video/dios-oye/brand/DiosOyeEndScreen.tsx` y los subtítulos 16:9 |
| Modificar | `src/video/brand/IsmaelSting.tsx` (centrado por tamaño, igual en vertical), `src/video/Root.tsx`, `package.json`, `docs/ASSET-CATALOG.md`, `src/app/historias/[code]/page.tsx` y `globals.css` (marco 16:9) |
| Crear (render) | `public/videos/ismael-013-nadie-me-ve-review-01.mp4` |
| Ya hecho al planear | Previa visual de HIST-013 en `src/app/historias/[code]/storyboards.ts`, con escenario 16:9 |
| Sin cambios | Episodios y testimonios existentes, `layered.tsx` (salvo un campo opcional si hiciera falta), `camera.ts`, `sprites.ts`, `AppInsert` (solo props), los MP3 y los artes |

## Criterios de aceptación

- **Formato:** 1920 × 1080, 30 fps y 10663 cuadros. Sin D2 son 10213 cuadros, y sin D1, 360 menos.
- **Voz:**
  - los 50 audios entran en sus cuadros y ninguno se pisa con otro;
  - L22 y L33 suenan dos veces;
  - los cambios de la tabla de anclas caen en su palabra, con ±2 cuadros.
- **Textos:** los subtítulos y las citas son iguales, palabra por palabra, al guion de voz y a la RVR1960. Cada cita lleva su referencia.
- **Imagen:**
  - ningún plano muestra bordes ni huecos del fondo en 16:9;
  - Iris, Agar y AG2 mantienen su escala dentro de cada tipo de encuadre;
  - los bucles de viento no titilan en la cara.
- **Contenido:**
  - la app solo aparece en el presente (A1, y T3 si se usa);
  - el ángel no tiene rostro, y en Gn 21 no hay figura, solo luz;
  - el primer segundo se entiende sin sonido: el cuarto oscuro, el celular y el chat.
- **Ritmo:** ningún tramo pasa más de 3 s sin un evento visual. Los respiros de D1 son la excepción, y también llevan cámara o ambiente.
- **Cierre:**
  - la frase remate se dice y se lee antes del sting;
  - el sting no pasa por negro;
  - en los Reels, `IsmaelSting` se ve igual que antes (comparado con un still).
- **Entrega:** el MP4 existe en la ruta indicada y el panel lo muestra en horizontal.

## Cómo se revisará

La persona ve el MP4 con sonido, en pantalla de computador (YouTube horizontal), y revisa:
- el ritmo con su voz y los respiros;
- que Iris y Agar se sientan como dos historias de la misma herida;
- las citas;
- los bucles de viento;
- la mezcla de música y efectos;
- la pantalla final.

Los ajustes se anotan en la previa (`/historias/HIST-013?vista=storyboard`) o en la revisión.

## Riesgos, supuestos y puntos de parada

- **Primer 16:9.** Los componentes de marca y los subtítulos asumen 1080 × 1920.
  - Se crean variantes; las verticales no se cambian, salvo `IsmaelSting`, y esa con comparación de still.
  - Si el sting no se puede centrar sin cambiar los Reels, se crea `IsmaelStingWide`.
- **Viento.** Los cuadros cambian hasta un 32 % (AG-V1 `viento-3`).
  - Si la cara o las manos titilan al encadenar, se sube el `dissolve` a 3–4 cuadros.
  - Si sigue titilando, el bucle se usa solo en los planos generales (B1 y C3 son lejanos) y en B10 queda la pose fija.
- **Resolución.** Las figuras de 512 × 768 se ven blandas en 1080 de alto. En los primeros planos se abre el encuadre un 10–15 %; no se interpola.
- **Render largo.** Son ~11 000 cuadros a 1920 × 1080. Se hace en segundo plano; si falla por memoria, se baja la concurrencia.
- **Mezcla sin oír.** La música y los efectos se colocan según la hoja; el ajuste fino llega con la revisión.
- **Detenerse** si una tarea obliga a cambiar el guion o la voz, a generar arte o a mostrar la app en el pasado.

## Estado de aprobación

`plan-approved` (2026-11-30), con D1, D2 y los bucles de viento.

## Registro de ejecución — 2026-11-30

**Resultado:** `public/videos/ismael-013-nadie-me-ve-review-01.mp4`, renderizado con `npm run render:nadie-me-ve`: 1920 × 1080, 30 fps, 10 663 cuadros (5:55,4). Es un animatic de revisión con la etiqueta «ANIMATIC DE REVISIÓN»; no es el video final.

### Tareas hechas
- **`AUDIO`:** los 50 `.words.json` existen; L22 sale de la toma 12. L14 y L46 siguen sin oír (no bloquean el animatic).
- **`HISTORY`:** `src/video/dios-oye/nadie-me-ve/story.ts`, generado desde la hoja del plan, el guion de voz y los `.words.json`:
  - 52 clips (L22 y L33 dos veces);
  - 92 subtítulos con el texto del guion de voz, no el de la transcripción;
  - 9 citas en tarjeta;
  - los textos en pantalla.
  - `SCENE_FRAMES` = 10 183, `STING_FRAMES` = 30, `END_FRAMES` = 450.
- **`CODE` (base 16:9):**
  - `IsmaelSting` recibe la prop opcional `wide`. Sin ella, el sting vertical queda idéntico: las cadenas y las posiciones de la rama vertical no cambiaron.
  - Nuevos en `src/video/dios-oye/brand/`:
    - `tokens.tsx`: colores de `PORTADAS.md` y la onda;
    - `Textos.tsx`: subtítulo, banda, tarjeta de cita, título y rótulo;
    - `DiosOyeEndScreen.tsx`: la pantalla final (D2).
- **`CODE` (planos):** `shots.ts` con 30 planos. Usa los bucles de viento en B1, B10 y C3, el ambiente de la tabla, la sombra y la silueta del ángel en B6, la luz sin figura en C7–C8 y el arcoíris en R1 (`underlay`). El chat de H1 está en `chat.ts` y se dibuja en la composición.
- **`AUDIO` (mezcla):** `sound.ts`, con M06 y M15, S06, S13, S32–S38 y ducking de −8 dB bajo la voz.
- **`CODE` (registro):**
  - `Root.tsx`: carpeta `DiosOye`, composición `DiosOyeNadieMeVe`;
  - `package.json`: script `render:nadie-me-ve`;
  - `docs/ASSET-CATALOG.md`: filas de HIST-013;
  - el panel muestra el video en un marco 16:9 cuando el documento está en `docs/dios-oye/`.
- **`REVIEW`:** revisé una vista previa a ¼ de resolución, con 47 fotogramas. Corregí lo que no pasaba:
  - Ismael y Agar con Ismael en planos generales mostraban el corte de sus bases de medio cuerpo. En C3 ahora va Ismael sentado (IS-S1) y en T2 los dos juntos en plano medio (AGIS).
  - Las citas sobre la arena de Beerseba se leían poco. Ahora llevan una sombra difusa detrás.
  - «tu sierva» tapaba la cara de Agar. Las dos palabras pasaron a la izquierda.
  - La frase remate y la firma se cruzaban con el símbolo del sting. Ahora salen antes de que entre.
  - Agar sentada (B9–B10) se bajó 80 px para que no se vea el borde de la hoja.
- Lint y tipos sin errores.

### Desvíos respecto del plan
- **A1:** se usa la imagen fija de APP-1 en un marco de celular, con «Para estos días» a la derecha. `AppInsert` no se adaptó a 16:9 sin cambiarlo, y el plan permitía esta alternativa.
- **H4:** la foto del grupo va a pantalla completa, con push-in hasta Iris en la orilla, sin las manos con el celular (PRM). Encajar la foto en la pantalla de PRM pedía calcular su perspectiva.
- **Sway de la tienda** (B2–C2): no se pudo hacer, porque la tela es parte del fondo y no una capa. El campamento lleva polvo y cámara en mano.
- **El sting 16:9** es una prop opcional (`wide`) en vez de leer `useVideoConfig`. Garantiza que los Reels no cambien sin comparar stills.
- **T1:** la referencia de Gn 21:19 aparece en la lista de referencias con L44, porque esa cita no se dice en voz en T1.
- **Música:** M15 dura 88 s y suena dos veces: Gn 16 y, desde el inicio, Gn 21 hasta «Y lloró». M06 es la cama del presente, del clímax de B10 y del final.

### Pendientes y riesgos
- La mezcla no se ha escuchado: volúmenes y entradas se ajustan en la revisión.
- Las hojas siguen sin ampliar: los primeros planos se ven blandos.
- Hay que oír L14 («vienes tú») y L46 («en él»).
- Para el video final faltan: las hojas ×2, las portadas (miniatura y portada de la app), la composición sin etiqueta (`DiosOyeNadieMeVePublicacion`) y la mezcla aprobada.

**Siguiente paso:** la persona ve el MP4 y después `$ismv-revision HIST-013`. No se marca `approved`.

## Ajustes pedidos en review-01 (2026-11-30)

La persona vio `review-01` y pidió:

1. **Ilustrar C1, que hoy solo se oye.** Esto cambia la decisión de no dibujar a Sara aparte. Lo que se pide:
   - Sara con su niño Isaac;
   - Ismael que se burla de Isaac mientras juegan, corriendo;
   - Sara, molesta, que le pide a Abraham que eche a la sierva y a su hijo, señalando, mientras Abraham la escucha con la cabeza baja.

   Los prompts están en la **fase 8** de [`nadie-me-ve-prompts.md`](../dios-oye/nadie-me-ve-prompts.md) (SA, ISA, SAIS, SAIS-S1, JUEGO-S1, DISC, DISC-S1). **Pendiente:** que Codex genere las piezas, la preproducción y el cambio en `shots.ts`. C1 se parte en cuatro planos, anclados a la voz de L24 y L25:
   - **C1a** «Agar volvió… Pasaron los años»: Ismael;
   - **C1b** «Sara también tuvo un hijo» (cuadro 4934): SAIS-S1;
   - **C1c** «Y el día de la fiesta del niño» (5031): JUEGO-S1, con la burla en «Sara vio a Ismael burlándose»;
   - **C1d** «y le pidió a Abraham» (5169): DISC-S1.

   En C2, «A Abraham le dolió mucho» se cubre con AB-S1 antes de la despedida.
2. **Pantalla final sin «Cap 2 — próximamente».** En su lugar van:
   - la palabra del episodio, «**El Roi**», con «el Dios que me ve» (el nombre que Agar le da a Dios en Gn 16:13);
   - una reflexión corta, «Nadie es invisible para Él.»;
   - la invitación «Suscríbete y acompáñanos en el próximo Dios oye».

   **Hecho en el código** (`DiosOyeEndScreen` ahora recibe `word`, `meaning`, `reflection` e `invite`). Se revisó con un still del cuadro 10 500. Todo el texto va en la mitad alta y la baja queda libre para las tarjetas de YouTube.

**Siguiente:** con las piezas de la fase 8 procesadas, se rehace C1 y se renderiza `review-02`.

## Ejecución de los ajustes del review-01 → `review-02` (2026-11-30)

- **Artes de la fase 8:** Codex entregó SA, ISA, SAIS, SAIS-S1, JUEGO-S1, DISC (y dos variantes, `base-v2`, `base-v3`) y DISC-S1. Los validé así:
  - Los diseños son coherentes: Sara con el manto azul de Sarai e Ismael igual a IS.
  - En DISC, Sara señala hacia Abraham y no hacia afuera; se lee como un reclamo y se acepta así.
  - La burla no tiene golpes.
- **Preproducción:**
  - `sara-isaac/s1` (mira, acaricia, orgullo, parpadeo);
  - `juego/s1` (corren, tropieza, burla, triste; `--no-align`, 627 × 627);
  - `discusion/s1` (reclama, senala, escucha, parpadeo).

  Cambian entre cuadros del 28 al 58 %: son poses clave que se sostienen y cambian en su palabra, con un fundido de 3 cuadros. Comandos en `art-inbox/hist-013/_prep-log.txt`.
- **`shots.ts`:** C1 se partió en cuatro planos y C2 en dos:

  | Plano | Cuadros | Qué muestra |
  |---|---|---|
  | C1a | 4740–4926 | Ismael, «Pasaron los años» |
  | C1b | 4927–5024 | Sara e Isaac, con la caricia y el orgullo |
  | C1c | 5025–5162 | El juego: corren, tropieza, burla en 5095, triste |
  | C1d | 5163–5293 | Sara reclama y señala en «que echara», 5236; Abraham escucha |
  | C2a | 5294–5337 | Abraham cierra los ojos en «le dolió mucho» |
  | C2b | 5338–5569 | La despedida |

  En C1c la cámara se cerró (`zr` 1,65): con la cámara más abierta, la Sarai joven pintada en la capa lejana del campamento se asomaba por el borde.
- **Pantalla final:** El Roi, la reflexión y la invitación (hecho antes, ver el ajuste 2).
- **Render:** `public/videos/ismael-013-nadie-me-ve-review-02.mp4`, con el mismo largo (10 663 cuadros, 5:55,4). El script `render:nadie-me-ve` ahora escribe `review-02`, y `review-01` se conserva.

**Siguiente paso:** la persona ve `review-02` y después `$ismv-revision HIST-013`.

## Cierre (2026-12-01)

- **Aprobación:** la persona vio `review-02` y lo aprobó («ya lo vi, quedó bien, pasemos a video final y cerrémoslo»). Sin más cambios de contenido.
- **Video de publicación:** composición `DiosOyeNadieMeVePublicacion` (la misma, con `review: false`), script `render:nadie-me-ve-publicacion` → `public/videos/ismael-013-nadie-me-ve-publicacion.mp4`.
- **Portadas:** se crearon las composiciones fijas del programa `DiosOyeMiniatura` y `DiosOyePortadaApp` (`src/video/dios-oye/brand/Portadas.tsx`), con las dos opciones de arte (Agar e Iris) → `public/assets/social/hist-013/`. La persona eligió **Agar** (2026-12-01) → `youtube-miniatura.png` y `app-portada.png`.
- **Entrega:** [`docs/deliveries/HIST-013-copy-youtube.md`](../deliveries/HIST-013-copy-youtube.md).
- **Quedó para después:** las hojas de sprites ampliadas ×2 (se ven algo blandas en primer plano; no bloquea) y el carrusel de Instagram (`docs/dios-oye/nadie-me-ve-redes.md`). Ya no se hace Eco vertical (2026-12-01).
