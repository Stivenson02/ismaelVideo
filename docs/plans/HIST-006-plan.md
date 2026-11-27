# Plan de producción — HIST-006

**Historia:** Testimonio — Lucía: Dios no me soltó
**Documento fuente:** `docs/hilos/lucia-dios-no-me-solto.md`. Brief «Preparación para plan — HIST-006 (animatic)» (2026-11-25).
**Estado:** `plan-approved` (2026-11-25). La persona aprobó el plan («Sí, ejecútalo») y se ejecuta con `ismv-ejecute HIST-006`. **`review-02` aprobado por la persona usuaria y pasado a producción final (2026-11-27)**: video final, miniatura y copy de YouTube al final de este documento; se publica el martes 2026-12-01. **Ajustes del `review-01`: `plan-approved` y ejecutados (2026-11-27)**: la persona usuaria dio el visto bueno en el chat («analiza, mira y realiza el ajuste, avísame cuando tengas el review 2»); ver al final de este documento, con su registro de ejecución (`review-02`).
**Objetivo:** `animatic` de revisión de la **versión larga (YouTube)**, con las piezas por capas y sprites aprobadas para animatic, los 18 audios de Fish como voz de referencia y la música y los efectos ya registrados. No es video final ni publicable.
**Formato:** 1080 × 1920, 30 fps, H.264. **5158 cuadros (2:51,9)** = 5128 de escenas con voz y remate + 30 del sting integrado.

## Objetivo

Montar el guion aprobado de Lucía en una composición Remotion nueva, `LuciaDiosNoMeSolto`, con la misma arquitectura que HIST-007 (el segundo testimonio, ya aprobado y publicado):

- fondos multiplano con parallax;
- sprites cortados a 12 fps y anclados a la voz medida;
- efectos de luz en Remotion;
- el inserto de la app de Ismael, animado en vivo con `AppInsert`;
- **Lucía de hoy a cámara con la boca sincronizada** en cinco tramos (N1–N5, unos 25 s), con `aCamara()` y `bocas.json`;
- música y efectos con licencia registrada.

El animatic sirve para revisar el ritmo de menos de tres minutos, la sensibilidad con la fe y con las otras iglesias («aquí no juzgamos»), la sincronía entre voz y gesto, la lectura en móvil, el inserto de la app, el salto del pasado a Lucía de hoy y la frase remate. La fuente de los tiempos es la hoja de animación ([`preproduccion`](../hilos/lucia-dios-no-me-solto-preproduccion.md) §6); este plan la convierte en tareas.

## Fuentes aprobadas y fuera de alcance

- **Aprobado:**
  - Enfoque A y guion v1 de la larga `script-approved` (2026-11-22), con el ajuste de «una iglesia muy grande».
  - Las 54 imágenes (Fases 1 a 7) y la pantalla de la app APP-1. Las bocas «a» y «e» son las versiones sobrias (v2).
  - Piezas de preproducción aprobadas para el animatic (2026-11-25), con los avisos de la preproducción §3 y las decisiones de §4.
  - Hoja de animación y voz medida (18 `*.words.json`).
  - Música y efectos registrados en `docs/youtube/MUSICA.md` §6 y §9; símbolo oficial y sting corto (`IsmaelSting`).
- **Reglas:** `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md` (zonas seguras de ~250 px arriba, ~670 px abajo y ~120 px a la derecha, y la línea de testimonios), `docs/testimonios/README.md` (la app solo en el presente de quien narra; el narrador a cámara) y `docs/technical/ANIMACION-POR-CAPAS.md` §6.
- **No se hace en este animatic:**
  - ampliar las hojas ×2;
  - portada, miniatura y copy de YouTube;
  - cambios al guion, a la voz o a las piezas aprobadas;
  - los Ecos (se sacan de la larga ya aprobada);
  - publicación.

  No se cambia nada visible de HIST-001, HIST-002, HIST-004 ni HIST-007: los cambios de `src/` son aditivos y opcionales.

## Estado de assets y límites que el plan respeta

- **Fondos por capas** (`*.layers.json`), con las profundidades de la preproducción (el manifiesto trae `depth: null`):

  | Fondo | Ruta | Lienzo | Capas y profundidad `p` | Cobertura (zoom a `zr` 1,00) |
  |---|---|---|---|---|
  | F1 cuadra | `backgrounds/hist-006-ciudad/` | 1590 × 2120 | l0 0,3 · l1 1,0 · l2 1,3 | 0,906: sobran 180 px a cada lado, nada arriba ni abajo |
  | F2 iglesia muy grande | `backgrounds/hist-006-iglesia-grande/` | 1254 × 3135 | l0 0,3 · l1 1,0 · l2 1,3 | 0,861: sobran 390 px arriba y abajo (tilt), nada a los lados |
  | F3 cuarto | `backgrounds/hist-006-cuarto/` | 1440 × 2560 | l0 0,4 · l1 1,0 | 0,75: sin holgura |
  | F4 fiesta | `backgrounds/hist-006-fiesta/` | 1440 × 2560 | l0 0,3 · l1 1,0 | 0,75: sin holgura |
  | F5 hogar | `backgrounds/hist-006-hogar/` | 1440 × 2560 | l0 0,4 · l1 1,0 | 0,75: sin holgura (poco parallax) |
  | F6 pueblo | `backgrounds/hist-006-pueblo/` | 1440 × 2560 | l0 0,3 · l1 1,0 | 0,75: sin holgura |
  | F7 misa | `backgrounds/hist-006-misa/` | 1440 × 2560 | l0 0,5 · l1 1,0 | 0,75: sin holgura |

  - Como en HIST-007, `zr` es el zoom relativo a la cobertura: **con `zr` 1,0 no hay holgura para paneos** en F3 a F7 (y en F2 a los lados). Cada plano con paneo o parallax lateral arranca en `zr` ≥ 1,08, que da unos ±65 px. La hoja escribe `z 1,00` para el encuadre base; aquí se lee como `zr` 1,00 y, si el plano pide paneo, se sube al mínimo necesario.
  - F1 deja 180 px a cada lado: el parallax lateral de P3 y P8a cabe sin subir el zoom. F2 deja 390 px arriba y abajo: el tilt de P1 (200 px) y el de P8b (120 px) caben sin subir el zoom.
  - F3: la ventana de `l1` deja ver el cielo de `l0`, no los edificios de la referencia. F6: detrás de la iglesia queda cielo, no las montañas de la referencia. Ambos aceptados.
- **Sprites** (`*.set.json`; el ancla es el centro inferior de la figura; `h` = alto del `bbox`):

  | Set | Ruta | Lienzo | Ancla | `h` | Cuadros |
  |---|---|---|---|---|---|
  | LJ-S1 | `characters/hist-006/lucia-joven/s1` | 512 × 768 | (256, 760) | 744 | mira, parpadeo, baja, triste |
  | LJ-S2 | `characters/hist-006/lucia-joven/s2` | 512 × 768 | (259, 760) | 736 | escucha, ojos, brazos, sonrisa |
  | LJ-S3 | `characters/hist-006/lucia-joven/s3` | 512 × 768 | (254, 751) | 733 | fuerza, mira, apaga, vacia |
  | LJ-S4 | `characters/hist-006/lucia-joven/s4` | 512 × 768 | (236, 761) | 741 | maleta, mira, aprieta, respira |
  | LJ-S5 | `characters/hist-006/lucia-joven/s5` | 512 × 768 | (252, 759) | 742 | camina, extiende, guarda, sigue |
  | LJ-S6 | `characters/hist-006/lucia-joven/s6` | 418 × 627 | (205, 621) | 607 | abre, lee, humedece, llora, cabeza, cierra |
  | LJK-S1 | `characters/hist-006/lucia-joven-k/s1` | 512 × 768 | (256, 740) | 718 | ruega, llora, mira, paz |
  | LA-S1 | `characters/hist-006/lucia-adulta/s1` | 512 × 768 | (256, 761) | 743 | serena, parpadeo, asiente, abierta |
  | LA-S2 | `characters/hist-006/lucia-adulta/s2` | 512 × 768 | (256, 767) | 751 | pensativa, parpadeo, pecho, calma |
  | LA-S3 | `characters/hist-006/lucia-adulta/s3` | 512 × 768 | (256, 756) | 738 | lee, parpadeo, sonrie, ajusta |
  | PUERTA | `assets/props/hist-006/puerta` | 512 × 768 | (256, 698) | 630 | cerrada, rendija, medio, abierta |
  | LAH (Lucía a cámara) | `characters/hist-006/lucia-narradora/` | 1024 × 1536 | (512, 1536) | 1392 | base, blink, face-sereno, mouth-entre, mouth-a, mouth-e, mouth-o, mouth-f |

  - Un medio cuerpo de ~1150–1250 px en pantalla equivale a `k` ≈ 1,6 en las hojas de 512 (figura de ~740 px de alto) y ≈ 2,0 en la S6 (~607 px). **Para que Lucía joven tenga el mismo tamaño en todos sus sets, `k` se calcula con la altura del `bbox` de cada uno.** Lo mismo para Lucía adulta entre S1, S2 y S3.
  - En LJ-S1, S2, S4 y S5 el medio cuerpo se corta en el borde inferior del lienzo: el ancla se pone 40 px por debajo del borde de pantalla, como en HIST-007.
- **Props y personajes en pieza** (1024 × 1536 con alfa): `tia.png` (medio cuerpo), `el-j.png` y `el-m.png` (hasta el muslo), `cart.png`, `bolso.png` y `cartilla.png` (objetos). Las personas se declaran como un set de un solo cuadro con ancla (512, 1536). `boda.png` es opaca, de 941 × 1672, y se usa a pantalla completa.
- **Límites aceptados por la persona** (preproducción §3):
  - Las hojas se ven blandas: se amplían de 1,6 a 2 veces.
  - Varias hojas no registran entre poses (LJ-S2, LJ-S5, LJ-S6, LJK-S1 y la puerta): el cambio se monta como corte seco o fundido de 3 cuadros.
  - **La maleta de LJ-S4 solo está en `maleta`:** se muestra solo al inicio de P3 y se corta con el parallax.
  - LJ-S2 no tiene parpadeo: los planos con ella se llenan con cámara y color.
  - Las comisuras de la boca «a» y «e» quedan rectas y las de «entre», «o» y «f» algo sonrientes, como la base: a 7–9 cambios por segundo casi no se nota.
- **Audio:**
  - 18 MP3 de Fish (voz «Colombiana-IA») como voz de referencia. El permiso de las voces públicas de Fish lo dio por resuelto la persona (2026-11-20); falta anotar el enlace o ID de la voz y el plan.
  - El sting corto (`ismael-outro-sting-short.wav`) ya existe.
  - **Música y efectos registrados** (fuera de git): M07, M10, M06, M15 y M16; S07, S08, S09, S10, S13 y S14. De S09 y S13 ya existen los recortes derivados de HIST-007 (`s09-puerta-crujido.wav`, `s13-toque.wav`).
  - La composición lleva la etiqueta «ANIMATIC DE REVISIÓN».

## Medición de la voz (hecha en la preproducción)

Cada audio entra en su propia `Sequence` y se recorta 6 cuadros después de su última palabra. Los cuadros se copian como constantes TypeScript (`story.ts`), como en HIST-007. Entre un audio y el siguiente hay una pausa de 12 a 30 cuadros (45 antes de la frase remate).

| Clip | Archivo `06-lucia-…` | Entra | Última palabra | Duración de la Sequence |
|---|---|---:|---:|---:|
| L01 | `L01-gancho.mp3` | 6 | 115 | 115 |
| L02 | `L02-antes.mp3` | 143 | 448 | 311 |
| L03 | `L03-ciudad.mp3` | 468 | 784 | 322 |
| L04 | `L04-vacios.mp3` | 804 | 1060 | 262 |
| L05 | `L05-tia.mp3` | 1080 | 1301 | 227 |
| L06 | `L06-novio.mp3` | 1323 | 1562 | 245 |
| L07 | `L07-lejania.mp3` | 1582 | 1947 | 371 |
| L08 | `L08-hambre.mp3` | 1971 | 2172 | 207 |
| L09 | `L09-carrito.mp3` | 2196 | 2402 | 212 |
| L10 | `L10-otra-iglesia.mp3` | 2422 | 2890 | 474 |
| L11 | `L11-gozo.mp3` | 2910 | 3069 | 165 |
| L12 | `L12-cuarto.mp3` | 3091 | 3224 | 139 |
| L13 | `L13-encuentro.mp3` | 3252 | 3724 | 478 |
| L14 | `L14-puerta.mp3` | 3742 | 4044 | 308 |
| L15 | `L15-despues.mp3` | 4080 | 4501 | 427 |
| L16 | `L16-hogar.mp3` | 4521 | 4630 | 115 |
| L17 | `L17-mensaje.mp3` | 4656 | 4916 | 266 |
| L18 | `L18-remate.mp3` | 4967 | 5092 | 131 |

`SCENE_FRAMES` = 5128 (el remate se sostiene hasta 5127), `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 5158.

## Desglose temporal y visual

Cuadros globales a 30 fps. Los cortes de sprite, las claves de cámara, la luz y los textos de cada plano están en la hoja (§6 de la preproducción) y se copian tal cual a `shots.ts`. Los planos de la hoja se parten en **sub-planos** (una `Sequence` cada uno) donde hay insertos, cortes o cambios de encuadre. La suma es continua, sin huecos ni solapes, de 0 a 5157.

| Sub-plano | Cuadros | Voz | Fondo | Recursos y eventos | Cámara / transición |
|---|---|---|---|---|---|
| `p01-gancho` | 0–142 | L01 | F2 iglesia muy grande (3 capas), de día | `lucia-joven-s1`: `mira` 6 · `parpadeo` 46 · `baja` 92 · `triste` 107. Título y aviso | Tilt hacia arriba hasta 200 px y push-in `zr` 1,00 → 1,06. Corte seco al pasado |
| `p02-pueblo` | 143–467 | L02 | F6 pueblo (2 capas), de mañana; los padres y la niña, de espaldas, van dentro del arte | Sin sprite. Luz que se calienta en «religioso» (173); reencuadre en «pueblo» (205); parallax en «papás» (227); −10 % de saturación en «adolescencia» (349); retroceso leve en «dejaron» (406) | Push-in 1,00 → 1,12; parallax lateral 0 → +40 px. Corte |
| `p03-ciudad` | 468–803 | L03 | F1 cuadra (3 capas; el farol `l2` pasa por delante), de día | `lucia-joven-s4`: `maleta` 468 · `mira` 500 · `aprieta` 536 · `respira` 670. Reencuadres en «prima» (605) y «condición» (712) | Parallax lateral −60 → +60 px. Corte |
| `p04-vacios` | 804–1079 | L04 | F7 misa (2 capas), de mañana | `lucia-joven-s2`: `escucha` 804 · `ojos` 971 · `brazos` 994 · `sonrisa` 1036. Desaturación del plano de 905 a 965 en «vacíos» (grade 0 → 0,3; vuelve en 1036) | Push-in 1,00 → 1,10. Corte seco |
| `p05a-tia` | 1080–1183 | L05 | F7 misa, reencuadrada | `tia` (pieza de un cuadro, medio cuerpo): entra en 1080; reencuadre en «novio» (1130) | Fija con push-in leve a `zr` 1,05. Corte seco |
| `p05b-respuesta` | 1184–1322 | L05 | F7 misa | `lucia-joven-s2`: `brazos` 1184 · `sonrisa` 1211 · `brazos` 1262 | `zr` 1,05. Corte seco |
| `p06a-fiesta` | 1323–1768 | L06 + L07 | F4 fiesta (2 capas), de noche | `lucia-joven-s3`: `fuerza` 1323 · `mira` 1481 · `apaga` 1698 · `vacia` 1727; `el-j` entra en 1343. Pulsos de luz de la fiesta en 1408 y 1488; las luces se apagan en «dejé de sentir» (1698) | Parallax lateral −40 → +40 px. Corte seco |
| `p06b-n1` | 1769–1970 | L07 | F5 hogar (2 capas), de mañana, con 4 px de desenfoque | **N1 a cámara:** `lucia-narradora` (base + boca + parpadeo) | Push-in `zr` 1,05 → 1,08. Corte seco |
| `p07a-puertas` | 1971–2058 | L08 | F2 iglesia muy grande | `lucia-joven-s1`: `mira` 1971, `parpadeo` 2011 | Push-in 1,00 → 1,05 |
| `p07b-puertas` | 2059–2101 | L08 | F7 misa | `lucia-joven-s1` (`mira`) | Corte seco |
| `p07c-puertas` | 2102–2124 | L08 | F2 iglesia muy grande | `lucia-joven-s1` (`parpadeo` → `mira`) | Corte seco |
| `p07d-puertas` | 2125–2145 | L08 | F7 misa | `lucia-joven-s1` (`mira`) | Corte seco |
| `p07e-no-estaba` | 2146–2195 | L08 | F2 iglesia muy grande | `lucia-joven-s1`: `baja` 2146 · `triste` 2162. La música casi se calla un segundo (re-gancho) | Push-in 1,00 → 1,06. Corte |
| `p08a1-carrito` | 2196–2352 | L09 | F1 cuadra, luz de tarde más baja | `cart` a la derecha en «carrito» (2267); `lucia-joven-s5` (`camina`) desde «Yo pasaba» (2311) | Parallax lateral +40 → 0. Corte seco |
| `p08a2-carrito` | 2353–2371 | L09 | F1 cuadra | `cart` a la izquierda; `camina` | Parallax 0 → −20. Corte seco |
| `p08a3-carrito` | 2372–2421 | L09 | F1 cuadra | `cart` al fondo; `camina` de espaldas al encuadre | Parallax −20 → −40. Corte |
| `p08b1-camina` | 2422–2793 | L10 | F2 iglesia muy grande (3 capas) | `lucia-joven-s5`: `camina` 2422 · `extiende` 2742 («Pasé») | Tilt hasta 120 px en «una iglesia muy grande» (2491–2545); push-in 1,00 → 1,15 desde 2742 |
| `p08b2-cartilla` | 2794–2819 | L10 | Inserto de `cartilla` en primer plano sobre F2 desenfocado | `cartilla`; el señor del carrito no se dibuja | Fijo. Corte |
| `p08b3-guarda` | 2820–2909 | L10 | F2 iglesia muy grande | `lucia-joven-s5`: `guarda` 2820 · `sigue` 2878 | `zr` 1,10 → 1,05. Corte |
| `p08c-gozo` | 2910–3090 | L11 | F7 misa (interior) | `lucia-joven-s1`: `mira` 2948 · `parpadeo` 2968 · `baja` 3014 · `triste` 3039. Destello cálido en «algo se alegró» (2979) que se apaga en «pero el vacío» (3006) | Push-in 1,00 → 1,06. Corte |
| `p08d1-cuarto` | 3091–3124 | L12 | F3 cuarto (2 capas), atardecer | Plano de establecimiento | Fijo |
| `p08d2-bolso` | 3125–3188 | L12 | Primer plano del `bolso` con la cartilla asomando, sobre F3 desenfocado | `bolso` | Push-in 1,00 → 1,10. Corte |
| `p08d3-abre` | 3189–3251 | L12 | F3 cuarto | `lucia-joven-s6`: `abre` 3189 | Fijo. Corte |
| `p09a-lee` | 3252–3402 | L13 | F3 cuarto | `lucia-joven-s6`: `lee` 3252 · `humedece` 3309 · `llora` 3364 · `cabeza` 3377 | Fija. Corte a las rodillas |
| `p09b-rodillas` | 3403–3741 | L13 | F3 cuarto | `lucia-joven-k` (base) 3403; `lucia-joven-k-s1`: `ruega` 3439 · `llora` 3504 · `mira` 3622 · `paz` 3715. Reencuadre en «si tú vuelves» (3551) | Push-in 1,00 → 1,08. Corte |
| `p09c1-silencio` | 3742–3828 | L14 | F3 cuarto; la luz cálida entra con una gradación desde «Dios» (3759) | `puerta`: `cerrada` 3742 · `rendija` 3803 · `medio` 3812 (fundidos de 3). `lucia-joven-k-s1` `llora`. La música casi se calla de 3767 a 3812 | Push-in continuo |
| `p09c2-se-abre` | 3829–4079 | L14 | F3 cuarto, luz dorada | `puerta` `abierta` 3829; `lucia-joven-k-s1`: `mira` 3859 · `paz` 3975. S09 en 3812 | `zr` 1,05 → 1,08. Salto de tiempo: fundido a luz dorada de 12 cuadros |
| `p10a-n2` | 4080–4294 | L15 | F5 hogar, luz fría → dorada | **N2 a cámara:** `lucia-narradora` | Push-in 1,05 → 1,10 |
| `p10b-esposo` | 4295–4483 | L15 | F5 hogar, dorado | `lucia-adulta-s1` (`serena`) 4295; `el-m` entra en «mi esposo» (4333); `asiente` en 4413 | Fija |
| `p10b2-boda` | 4484–4520 | L15 | `boda` (ilustración) a pantalla completa | Fundido de 6 cuadros en «nos casamos» | Ken Burns 1,00 → 1,06 |
| `p10c-n3` | 4521–4655 | L16 | F5 hogar, dorado | **N3 a cámara:** `lucia-narradora`; la sonrisa se abre en «maravilloso» (4607) | Push-in 1,08 → 1,12. Corte |
| `p11a-n4` | 4656–4745 | L17 | F5 hogar oscurecida | **N4 a cámara:** `lucia-narradora` | Fija |
| `p11b-app` | 4746–4866 | L17 | F5 oscurecida y desenfocada detrás | `lucia-adulta-s3` (`lee`); **inserto de la app** (Ezequiel 36:25-27, v. 26 resaltado). S13 en 4750 y S14 en 4756 | «Pum» al celular en «Tengo que ablandar mi corazón» (4756) y regreso en 4867 |
| `p11c-puerta` | 4867–4966 | L17 | F5 oscurecida | `lucia-adulta-s2` (`pecho`) junto a la `puerta` en `abierta`. Silencio de 45 cuadros antes de la frase remate | Fija. Corte |
| `p11d-remate` | 4967–5127 | L18 | F5 hogar oscurecida, con 4 px de desenfoque | **N5 a cámara:** `lucia-narradora`; la frase remate escrita desde 4967; `face-sereno` desde 5075 (fundido de 10) | Fija con deriva leve |
| `sting` | 5128–5157 | — | Símbolo claro y sting corto sobre el último cuadro del remate, sin negro | — | Fin |

**Nadie mueve la boca en la dramatización:** Lucía narra en off. **Solo en N1–N5** la Lucía de hoy habla mirándonos, con la boca sincronizada. El señor del carrito no se dibuja; la iglesia grande y el grupo de la cartilla no se nombran ni llevan símbolos.

**Tramos a cámara** (`p06b-n1`, `p10a-n2`, `p10c-n3`, `p11a-n4` y `p11d-remate`):

| Tramo | Cuadros | Duración | Lo que dice |
|---|---|---|---|
| N1 | 1769–1953 | 6,1 s | «Cuando uno crece en un hogar cristiano, aprende a sentir a Dios con los sentidos. Y yo ya no lo sentía.» |
| N2 | 4080–4295 | 7,2 s | «De eso hace diecisiete años. Desde ese día, Dios ha restaurado todas las locuras que hice, y transformó mi hogar.» |
| N3 | 4521–4636 | 3,8 s | «Hoy miro atrás y puedo decir que tengo un hogar maravilloso.» |
| N4 | 4656–4746 | 3,0 s | «Pero le pedí a Dios que siguiera conmigo, y entendí algo:» |
| N5 | 4967–5128 | 5,4 s | La frase remate |

- **Encuadre:** plano medio corto, de frente, con el ancla bajo el borde (y ≈ 2200) y 1550–1650 px de alto. La cabeza queda bajo y ≈ 540 y el subtítulo va **arriba** (y 300), sin tapar la cara (regla de HIST-007). Se ajusta al ver la cara de Lucía en el render.
- **Fondo:** F5 hogar de la mañana, con 4 px de desenfoque, el tinte de la mañana y la luz de la ventana: marca «hoy, en entrevista» frente a la dramatización. En P11 va oscurecido.
- **Capas:** cuerpo (`base`), sonrisa serena (solo N5), boca y parpadeo, con el mismo ancla y escala, así que los parches caen exactos. El parpadeo cae cada 3–5 s, de forma determinista por tramo.
- **Sincronía:** `ismv_prep.py boca` lee los `*.words.json` de L07, L15, L16, L17 y L18 y escribe `src/video/testimonios/lucia-dios-no-me-solto/bocas.json` (prueba hecha en la preproducción: 7,1 a 9,0 cambios por segundo).

## Textos en pantalla (para `story.ts`)

El texto sale del guion de voz (`docs/hilos/lucia-dios-no-me-solto-voz.md`), nunca de la transcripción.

- **Subtítulos:** una frase por bloque, o media si es larga, entrando en la primera palabra de cada frase según su `.words.json`. Cada bloque dura hasta el siguiente, con un máximo de 200 cuadros, y se apaga en los silencios.
  - Se generan con un script local de un solo uso, que no se agrega al repositorio: alinea las frases del guion con las palabras medidas y el resultado se copia como constantes.
  - Lo que **ella o su tía dijeron** y su **pensamiento** entre « » van **en cursiva**, como los pensamientos de HIST-007: «Ahora el novio lo buscas en la iglesia» y «Obvio que no. El novio lo busco donde yo quiera» (L05), «toma el libro que te den» (L10), la oración «He hecho locuras…» (L13) y «Señor, obediente… obediente» (L14). Si no gusta, se quita en la revisión.
- **Textos sin voz:**
  - Título **«Una puerta que se abrió»** de 0 a 90, en la franja alta, por debajo de los 250 px.
  - **«Testimonio real · nombre cambiado · voz recreada»**, pequeño, de 12 a 142 y de 5058 a 5127.
  - **«Pantallas de la app de Ismael»**, pequeño, de 4750 a 4866.
  - **La frase remate escrita**, «Dios, al que escoge, no lo suelta hasta que termina lo que comenzó.», de 4967 a 5127, en la franja alta. Mientras está en pantalla no hay subtítulo, para que no se repita.
- **Colocación:**
  - Los subtítulos van **arriba (y ≈ 300)** por defecto: es lo que no tapa caras en los planos de medio cuerpo y en los tramos a cámara. Bajan a y ≈ 470 si arriba hay título o aviso, y van **abajo** (por encima de y ≈ 1250) en los insertos de objetos que ocupan la parte alta (`cartilla`, `bolso`) y sobre la app, con una caja oscura para que se lean. Las excepciones están en `captionAt`, en `shots.ts`.
  - El degradado oscuro de fondo se calcula con rampas suaves de 12 cuadros, para que no se encienda y apague entre frases (el «destello» de HIST-007).
  - Nada entra en las franjas de 250 px arriba ni de 120 px a la derecha.

## Música y efectos (hoja de entradas, para `sound.ts`)

Licencias y pruebas en `docs/youtube/MUSICA.md` §6 y §9. Los archivos viven fuera de git (`public/assets/audio/music/` y `public/assets/audio/sfx/terceros/`). **M07 es de Bensound: solo cortes, fundidos y volumen** (sin filtros ni cambios de velocidad). La música baja a 0,45 mientras suena la voz, con rampas de 8 cuadros al entrar y 12 al salir (`duckAt`, como en HIST-007).

| Entrada | Pista | Cuadros | Nivel | Nota |
|---|---|---|---|---|
| M07 gancho | `m07-hilo-piano-echo-of-sadness.mp3` | 0–153 | 0 → 0,22 → 0 | Piano solo, muy bajo; sale antes del corte al pasado |
| M15 el pasado | `m15-nostalgia-autumn-memory-165948.mp3` | 143–1343 | 0 → 0,24 | P2–P5 (infancia, ciudad, tía). Dura 1:28: cubre los 39 s |
| M16 fiesta lejana | `m16-fiesta-apagada.wav` (derivado) | 1323–1710 | 0 → 0,14 → 0 | **Derivado con ffmpeg:** paso bajo ~1000 Hz, sin el primer segundo de silencio. Se apaga en «dejé de sentir» (1698). La letra no debe entenderse |
| M10 lejanía | `m10-tristeza-bible-soundtrack-17.mp3` | 1739–3214 | 0 → 0,12; casi 0 en 2140–2170 | Muy baja; el re-gancho en «Dios no estaba» la deja casi en silencio un segundo |
| M07 la cartilla | M07 | 3200–3767 | 0 → 0,2 → 0 | Sube en «y la leí» (3214); se calla antes de «una puerta se abrió» |
| **Silencio** | — | 3767–3829 | — | La puerta: solo la voz y S09 |
| M06 la puerta y el hogar | `m06-esperanza-melodic-piano.mp3` | 3829–4867 | 0 → 0,26 → 0,12 | Entra desde su segundo 12,4 (`trimBefore` 372), como en HIST-007; sostiene P10 y baja en P11 |
| M07 el regreso | M07 | 4875–4937 | 0 → 0,2 → 0 | Vuelve con el regreso a Lucía y se apaga antes del silencio previo al remate |
| **Silencio** | — | 4922–4967 | — | Silencio previo a la frase remate; la frase va sola y el sting cierra |
| S08 ciudad (calle) | `s08-calle-baja-fidelidad-68169.mp3` | 468–804 | 0,12 | P3. Trae voces y anuncios de fondo: se oye antes de mezclar |
| S07 pasos (02) | `s07-pasos-suaves-02-68341.mp3` | 468–568 | 0,18 | P3, al llegar |
| S08 murmullo (ferry) | `s08-murmullo-ferry-72366.mp3` | 1323–1698 y 2196–2422 | 0,10 | P6 (fiesta) y P8a (carrito). Se oye antes de mezclar |
| S07 pasos (loseta) | `s07-pasos-suaves-loseta-68342.mp3` | 2196–2422 | 0,16 | P8a |
| S08 multitud (7 s) | `s08-multitud-preocupada-90368.mp3` | 2442–2657 | 0,08 | P8b |
| S09 puerta | `s09-puerta-crujido.wav` | 3812–3853 | 0,45 | La apertura, en «una puerta» |
| S10 pájaros | `s10-pajaros-birdsong-3.mp3` | 4080–4636 | 0 → 0,12 → 0 | P10. `trimBefore` 120 |
| S13 toque | `s13-toque.wav` | 4750–4756 | 0,7 | Antes del inserto de la app |
| S14 entrada a la app | `s14-entrada-app-notification.mp3` | 4756–4776 | 0,3 | Con el «pum» |

**Créditos para la descripción** (los prepara `$ismv-cerrar`): el texto de Bensound con su código de HIST-006 (`art-inbox/youtube/musica-licencias/M07.txt`) y la declaración de IA de M06, M10 y M16.

## Tareas, en orden

### 1. `AUDIO`: comprobación y derivados
- Confirmar que los 18 `*.words.json` coinciden con el guion de voz, salvo los errores ya conocidos de la transcripción («debotos», «de bota», «arrumbas», «separó», «17»).
- **Detenerse** si L10 dice «salía» y no «salí» (la persona debe oírlo): se marca `needs-review`; no se regenera la voz.
- Crear `public/assets/audio/music/m16-fiesta-apagada.wav` (fuera de git): `lowpass` ~1000 Hz sobre M16, sin el primer segundo de silencio, nivel normalizado. Es la única derivada nueva; S09 y S13 ya existen.
- Oír la calle de baja fidelidad (S08) y el ferry: si se entienden palabras, se bajan o se cambian por la multitud de 7 s.

### 2. `HISTORY`: crear `story.ts`
- Crear `src/video/testimonios/lucia-dios-no-me-solto/story.ts`. Los testimonios tienen su propia carpeta y no se mezclan con los episodios bíblicos.
- Contenido:
  - `clips`, con archivo, inicio y duración según la tabla de medición;
  - `SCENE_FRAMES` = 5128, `STING_FRAMES` = 30 y `TOTAL_FRAMES` = 5158;
  - los beats `hook`, `before-village`, `city`, `emptiness`, `aunt`, `boyfriend`, `distance`, `hunger`, `cart`, `booklet`, `joy`, `room`, `encounter`, `door`, `after`, `home`, `message`, `closing` y `sting`, con su narración literal y su audio;
  - `captions`, con la marca de cursiva para las citas y los pensamientos;
  - `onScreen`: título, aviso, letrero de la app y frase remate.
- Solo texto, tiempos y referencias; ninguna decisión visual.

### 3. `CODE`: bocas (`ismv_prep.py boca`)
- Generar `src/video/testimonios/lucia-dios-no-me-solto/bocas.json` con los `*.words.json` de L07, L15, L16, L17 y L18. Es un comando local; no cambia el código de la herramienta.

### 4. `CODE`: planos (`shots.ts`)
- Crear `src/video/testimonios/lucia-dios-no-me-solto/shots.ts` con los sub-planos de la tabla, según la hoja de §6.
  - Los sets se declaran como `SpriteSet` copiando el lienzo, el ancla y los nombres de cada `*.set.json`, con `spriteArts`. `k` se calcula con el `bbox` de cada set. TIA, EL-J y EL-M, como sets de un solo cuadro.
  - Los fondos usan `LIENZO` propio por escena: F1 1590 × 2120 y F2 1254 × 3135 (3 capas); F3 a F7 1440 × 2560 (2 capas). Las claves de cámara usan `coverZoom` de cada lienzo.
  - Las figuras van en `space: 'world'` cuando la cámara se mueve sobre ellas.
  - **Los parpadeos** (LJ-S1, LA-S1, LA-S2, LA-S3 y LAH) son cortes de 3 cuadros cada 3–5 s. LJ-S2, S3, S4 y S5 no tienen parpadeo: se llenan con cámara y color.
  - **Ningún tramo pasa más de 3 s sin un evento visual.** Rellenos ya previstos: reencuadres en «prima» y «condición» (P3), desaturación de «vacíos» (P4), reencuadre en «novio» (P5a), pulsos de luz de la fiesta (P6a) y reencuadre en «si tú vuelves» (P9b).
  - **Lucía a cámara:** copiar el patrón de `aCamara()`, `mouthCuts()` y `blinkCuts()` de HIST-007 (cuerpo, sonrisa serena en N5, boca y parpadeo apilados con el mismo ancla y escala). No se refactoriza el código de HIST-007; si después se quiere compartir, es un cambio aparte.
  - **Efectos de luz y color** (Remotion, no arte): las luces de la fiesta que se apagan (P6a), el destello cálido de P8c, la gradación fría → cálida con la puerta (P9), la luz dorada del hogar (P10), la desaturación de «vacíos» (P4) y el tinte de la mañana y la oscuridad de P11. Salen de los `Tint`, `Light`, `grade`, `dim` y `blur` que ya existen.
  - Transiciones con `crossfadeIn`: 12 cuadros en el salto de tiempo de P9 a P10 y 6 en la boda. Los cortes secos son cortes (sin `dissolve`) salvo donde la hoja pide fundido de 3 cuadros (LJ-S6, LJK-S1, PUERTA).
  - Los cambios de música y efectos quedan en `sound.ts`, no en `shots.ts`.

### 5. `CODE`: inserto de la app (`src/video/brand/app/AppInsert.tsx`)
- Reutilizar el componente de HIST-007. **Cambio aditivo:** hoy exige una `guide`; para Lucía solo se muestra la lectura, así que `guide` pasa a ser opcional (sin ella no hay paso a la guía y el celular se queda en la lectura). HIST-007 se dibuja igual.
  - **Pantalla:** `PhoneFrame` con `ReadingScreen` (`EZEQUIEL_36_25_27`, RV1960, v. 26 resaltado), `fecha` «Lunes, 23 de noviembre» y `hora` «7:05», como la imagen aprobada.
  - **«Pum» (4756–4764):** la cámara da un empujón rápido al celular de `lucia-adulta-s3`; el celular crece desde la mano hasta el centro y el fondo se desenfoca y oscurece.
  - **Lectura (4764–4859):** el v. 26 queda resaltado y entero por encima de y ≈ 1100, con un desplazamiento suave.
  - **Regreso (4867):** el celular se encoge de vuelta a la mano y el desenfoque desaparece. Dura 4,0 s con la voz; si se quiere llegar a los 6 s del guion, la pantalla se sostiene hasta 4932 y el regreso pasa a la pausa.
- **Letrero** «Pantallas de la app de Ismael» durante todo el inserto. **Solo en `p11b-app`**, en el presente de Lucía.
- **Sin cambios** en `IsmaelApp.tsx`, `content.ts` ni `Stills.tsx`.

### 6. `CODE`: composición, sonido y registro
- Crear `src/video/testimonios/lucia-dios-no-me-solto/Composition.tsx`, con la estructura de `EstebanDejeDeSenalar`:
  - las `Sequence` visuales, con `crossfadeIn` cuando lo indique el plano, y 18 `Audio` recortados con `durationInFrames`;
  - el inserto de la app sobre `p11b-app`;
  - la capa de textos: subtítulos (con cursiva), título, aviso, letrero de la app y frase remate, dentro de las zonas seguras;
  - la etiqueta «ANIMATIC DE REVISIÓN» con la prop `review`;
  - el sting en 5128–5157.
- Crear `sound.ts` con la hoja de música y efectos de arriba (`cues`, `cueVolume`, `duckAt`).
- Modificar `src/video/Root.tsx`: agregar `Composition id="LuciaDiosNoMeSolto"` (5158 cuadros, 30 fps, 1080 × 1920, `defaultProps={{ review: true }}`) en la carpeta «Testimonios».
- Modificar `package.json`: agregar `render:lucia`, con salida en `public/videos/ismael-006-lucia-dios-no-me-solto-review-01.mp4`. El nombre empieza por `ismael-006-` para que el panel lo encuentre.
- Sin dependencias nuevas.

### 7. `CODE` (panel, opcional)
Antes de tocarlo, leer la guía aplicable de `node_modules/next/dist/docs/`.
- `src/app/documento/[tipo]/[code]/page.tsx`: agregar HIST-006 (`docs/hilos/lucia-dios-no-me-solto.md` y este plan), para que «Abrir plan completo» funcione.
- La previa del storyboard ya está en `src/app/historias/[code]/storyboards.ts` (HIST-006, 15 escenas). Pasa a «REVIEW-01» al ejecutar.

### 8. `RENDER`
- Renderizar con `npm run render:lucia`, en segundo plano. Confirmar que el MP4 existe y dura 5158 cuadros.
- No arrancar Studio, Next ni `npm run dev`. No hacer commits ni publicar.

### 9. `REVIEW`
- Revisar fotogramas de cada sub-plano, entre otros: 0, 46, 92, 143, 227, 349, 468, 500, 670, 804, 971, 1080, 1184, 1323, 1698, 1769, 1971, 2146, 2196, 2353, 2422, 2794, 2910, 3125, 3189, 3252, 3403, 3551, 3742, 3812, 3829, 4080, 4295, 4484, 4521, 4656, 4750, 4800, 4867, 4967, 5075, 5128 y 5157.
- En cada uno se revisa: bordes y huecos del parallax, saltos de sprite, corte de cadera, legibilidad de los textos y zonas seguras.
- En los tramos a cámara, la sincronía de la boca con «sentidos», «diecisiete», «maravilloso», «ablandar» y «comenzó».
- Comprobar de oído los cortes con «Dios no estaba», «una puerta se abrió», «nos casamos» y «Tengo que ablandar mi corazón», y el equilibrio entre voz y música.
- Dejar como siguiente paso `ismv-revision HIST-006`. No marcar `approved`.

## Archivos

| Acción | Ruta |
|---|---|
| Crear | `src/video/testimonios/lucia-dios-no-me-solto/story.ts`, `shots.ts`, `sound.ts`, `Composition.tsx`, `bocas.json` |
| Modificar | `src/video/brand/app/AppInsert.tsx` (`guide` opcional), `src/video/Root.tsx`, `package.json` |
| Modificar (opcional, panel) | `src/app/documento/[tipo]/[code]/page.tsx` |
| Crear (fuera de git) | `public/assets/audio/music/m16-fiesta-apagada.wav` |
| Crear (render) | `public/videos/ismael-006-lucia-dios-no-me-solto-review-01.mp4` |
| Documentar | este plan (registro de ejecución), `docs/episodes/INDEX.md` y la ficha del testimonio |
| Ya hecho al planear | Previa visual: HIST-006 en `src/app/historias/[code]/storyboards.ts` |
| Sin cambios | HIST-001, HIST-002, HIST-004 y HIST-007 en `src/video/`, `src/video/stage/` (`layered.tsx`, `camera.ts`, `sprites.ts`), `IsmaelSting.tsx`, `IsmaelApp.tsx`, `content.ts`, `Stills.tsx`, los MP3 y los artes |

## Criterios de aceptación

- 1080 × 1920, 30 fps y 5158 cuadros.
- Los 18 audios entran en sus cuadros y no se usa ningún otro audio de voz.
- Ningún plano muestra bordes ni huecos del fondo, ni siquiera en paneos y zooms con parallax (F1 y F2 con sus lienzos propios).
- Los subtítulos son iguales, palabra por palabra, al guion de voz, y las citas y los pensamientos van en cursiva.
- Los cortes de sprite caen en sus palabras con ±2 cuadros: «Dios no estaba» (2146), «Me arrodillé» (3403), «una puerta» (3812), «se abrió» (3829), «nos casamos» (4484) y «Tengo que ablandar mi corazón» (4756).
- Gancho:
  - el primer fotograma se entiende sin sonido: el título y Lucía joven frente a la iglesia inmensa;
  - el aviso «Testimonio real · nombre cambiado · voz recreada» se ve al inicio y al final.
- La app:
  - aparece **solo en `p11b-app`**, en el presente de Lucía;
  - se ve la lectura de Ezequiel 36:25-27 (RV1960), con el v. 26 resaltado y legible;
  - el letrero se ve durante todo el inserto;
  - no aparece en el encuentro ni en ninguna escena del pasado.
- **Lucía a cámara:** boca y voz sincronizadas en los cinco tramos (±2 cuadros en las palabras señaladas); el subtítulo no tapa la cara; la base cae exacta con sus parches.
- Tono:
  - la iglesia inmensa y el grupo de la cartilla no se nombran ni llevan símbolos;
  - nadie es el villano: ni la tía, ni el novio, ni las otras iglesias;
  - el señor del carrito no se dibuja.
- Ningún tramo pasa más de 3 s sin un evento visual.
- Lucía joven tiene la misma escala en todos sus sets dentro de un mismo encuadre tipo; lo mismo la adulta.
- La maleta solo se ve al inicio de P3.
- El sting no pasa por negro y el remate se sostiene hasta el cuadro 5127.
- Nada de texto en las franjas de 250 px arriba, 670 px abajo (salvo los subtítulos de insertos) y 120 px a la derecha.
- La etiqueta de animatic se ve. Hay música y efectos, siempre por debajo de la voz; M16 no deja entender su letra.
- El MP4 existe en la ruta indicada. HIST-007 y HIST-004 se ven igual que antes, porque los cambios son aditivos.

## Cómo se revisará

La persona ve el MP4 con sonido, a tamaño de móvil, y revisa:

- el ritmo de menos de tres minutos y la entrada de la música;
- la sensibilidad con la fe: que el testimonio se lea sincero y sin juzgar a nadie;
- los cinco tramos a cámara: que la boca no distraiga y que se sienta una entrevista, no un truco;
- que los gestos se lean sin saltos que distraigan (LJ-S2, S5, S6, LJK-S1 y la puerta);
- el inserto de la app: que se lea, que no se sienta como publicidad y que quede claro que son pantallas del equipo;
- la legibilidad de subtítulos y textos y el equilibrio entre voz y música.

Los cambios de arte vuelven a preproducción. La previa del panel (`/historias/HIST-006?vista=storyboard`) permite anotar ajustes por escena antes de ejecutar. Conviene que quien dio el testimonio lo vea antes del video final.

## Riesgos, supuestos y puntos de parada

- **Resolución:** las figuras se ven blandas (×1,6–2). Si una cara se rompe en un primer plano, se baja ese acercamiento un 10–15 %; no se interpola. Para el video final, ampliar las hojas ×2.
- **Holgura de los fondos:** con `zr` 1,0 no hay margen para paneos en F3 a F7. Si un recorrido no cabe, se acorta el paneo o se sube el zoom; no se agrega arte.
- **Poses que no registran:** LJ-S2, LJ-S5, LJ-S6, LJK-S1 y la puerta cambian entre cuadros como cortes. Si un salto distrae, se resuelve con un fundido de 3 cuadros o un reencuadre; no se regenera la hoja en esta etapa.
- **Maleta de LJ-S4:** si el primer cuadro se nota solo, se acorta `maleta` a 20 cuadros.
- **P2 sin personaje:** diez segundos de F6 con cámara y luz. Si se siente largo, se resuelve con encuadre; no se agrega a Lucía a la escena sin que la persona lo pida.
- **Boca de Lucía:** la sincronía se juzga al verla; si la boca se ve adelantada o atrasada, se ajusta `--adelanto` y se vuelve a correr `boca` sin tocar el arte. La base sonríe apenas, también en las frases tristes; si choca, se pide una base más seria.
- **M16 con voz cantada:** se usa derivada (paso bajo) y muy baja; si la letra se entiende, se baja más o se corta antes. Se declara como IA, igual que M06 y M10.
- **M07 (Bensound):** solo cortes, fundidos y volumen; su código va en la descripción de la versión larga, y cada Eco necesitará uno nuevo.
- **Voces de fondo de S08** (calle y ferry): se oyen antes de mezclar.
- **Audio L10:** «salí» frente a «salía» sin oír. Es un punto de parada (tarea 1).
- **Render:** 5158 cuadros rinden en menos tiempo que HIST-007; el MP4 pesará unos cientos de MB (`public/videos/` no se versiona). Se renderiza en segundo plano. Si falla por memoria, se baja la concurrencia; no se parte el video.
- **Sting de 30 cuadros:** el remate se sostiene 30 cuadros tras el corte de L18 y el sting va de 5128 a 5157, como en HIST-007.
- **Pendientes de contenido que no bloquean el animatic:** la confirmación de quien dio el testimonio, Filipenses 1:6 en RVR1960, «hace diecisiete años» si se publica tarde, el enlace de la app y el ID y plan de la voz de Fish.
- **Detenerse y devolver a revisión** si una tarea obliga a reescribir el guion, regenerar arte o voz, mostrar la app fuera de `p11b-app` o agregar recursos no aprobados.

## Estado de aprobación

`plan-approved` (2026-11-25): la persona aprobó el plan en el chat («Sí, ejecútalo»). Ejecutado el mismo día (ver «Registro de ejecución» al final): `review-01` renderizado. Siguiente paso: `ismv-revision HIST-006`; no se marca `approved`.

## Registro de ejecución (2026-11-25)

`ismv-ejecute HIST-006`, plan `plan-approved`. Alcance: todas las tareas (`AUDIO`, `HISTORY`, `CODE`, `RENDER`, `REVIEW`). **No se hicieron commits ni se arrancó ningún servidor** (`npm run dev`, Studio o Next).

**Tarea 1 · `AUDIO`**
- Los 18 `*.words.json` coinciden con el guion de voz. Las únicas diferencias de conteo son las ya conocidas de la transcripción: «de bota» por «devota» (L03 y L04), «a rumbas» como una palabra (L06) y «se paró» como una (L14). Las entradas y los cortes calculados desde las palabras medidas son idénticos a la tabla de este plan (6, 143, 468 … 4967; corte de L18 en 5098).
- **L10 «salí»/«salía»: sin resolver.** No hay forma de oírlo desde aquí (solo está en caché el modelo `small` de Whisper, que entendió «salía»; la palabra dura 0,4 s, algo larga para «salí»). El animatic no se detiene: el subtítulo lleva «salí», como en el guion, y L10 queda **`needs-review`** hasta que la persona lo oiga. Si la voz dice «salía», hay que regenerar L10 en Fish (no se hizo).
- **Derivado nuevo (fuera de git):** `public/assets/audio/music/m16-fiesta-apagada.wav` (30 s, paso bajo a 1000 Hz, −20 LUFS). Detalle en `docs/youtube/MUSICA.md` §9.
- **Pendiente de oído (no se puede desde aquí):** la calle de baja fidelidad y el murmullo del ferry (S08), por las voces de fondo. Entran a 0,12 y 0,10 y bajan con la voz.

**Tarea 2 · `HISTORY`:** `src/video/testimonios/lucia-dios-no-me-solto/story.ts`, generado con un script local de un solo uso (no está en el repositorio) que alinea las frases del guion con las palabras medidas.
- 18 clips, 18 beats y 74 subtítulos (las citas y los pensamientos entre « » en cursiva), más `onScreen` (título, aviso, letrero de la app y frase remate).
- `SCENE_FRAMES` 5128, `STING_FRAMES` 30, `TOTAL_FRAMES` 5158.

**Tarea 3 · `CODE`, bocas:** `bocas.json` con L07, L15, L16, L17 y L18 (`ismv_prep.py boca`): de 7,1 a 9,0 cambios por segundo; la «f» casi no aparece.

**Tarea 4 · `CODE`, planos:** `shots.ts` con 35 planos visuales continuos, sin huecos ni solapes, de 0 a 5158 (los sub-planos del plan sin el sting, que es la capa de marca; el remate se extiende hasta 5158 para que el sting entre encima, sin pasar por negro).

**Tarea 5 · inserto de la app:** `AppInsert.tsx` con `guide` opcional (sin guía, la lectura se desplaza sola). HIST-007 sigue pasando su `guide`, así que se dibuja igual. `Composition.tsx` lo monta de 4756 a 4867 con Ezequiel 36:25-27 (RV1960), v. 26 resaltado, «Lunes, 23 de noviembre» y «7:05».

**Tarea 6 · composición, sonido y registro:** `Composition.tsx` (`LuciaDiosNoMeSolto`), `sound.ts` (hoja de música y efectos del plan), `Root.tsx` (carpeta «Testimonios», 5158 cuadros) y `package.json` (`render:lucia`).

**Tarea 7 · panel:** `src/app/documento/[tipo]/[code]/page.tsx` ahora lista HIST-006 (historia y plan). Solo se agregaron dos entradas a un mapa de datos; no se tocó ninguna API de Next. La previa del storyboard ya existía.

### Desvíos y ajustes frente al plan

- **F2 sin su tercera capa (`l2`, la escalera aislada, p 1,3).** Se dibuja delante de las figuras y tapaba el cuello de Lucía de pie en la plaza. `l1` ya trae las escaleras. F1 conserva sus tres capas (el farol pasa por delante, como se pidió).
- **Lucía a cámara se encuadró con `h` ≈ 1350 y el ancla en y ≈ 1950** (en el remate, `h` 1300 y ancla 2260), no con 1550–1650 / 2200: su set es un busto más cerrado que el de Esteban. La cabeza queda bajo y ≈ 570–700 y deja libre el subtítulo (y 300).
- **Título «Una puerta que se abrió» a 62 px** (a 72 px se partía en dos líneas y chocaba con el aviso).
- **Subtítulo de la cartilla partido** en «Pasé, y el señor me entregó» (arriba) y «una cartilla.» (abajo, durante el inserto); el de «la cartilla se asomaba.» también va abajo. «La saqué, y la leí.» vuelve arriba.
- **Lectura de la app:** el desplazamiento arranca en 262 px lógicos para que el v. 26 quede entero por encima del subtítulo de la caja oscura.
- **Puertas** (cuarto y hogar) movidas de x 200 a 270–290 para que no queden cortadas por el borde.
- **El inserto de la app termina en 4867** (111 cuadros), no 4870, para que «cierro la puerta que Él abrió» ya vaya arriba, sobre Lucía.
- **Aviso final** a y 610 (la frase remate ocupa tres líneas).

**Tarea 8 · `RENDER` (hecha):** `npm run render:lucia`, en segundo plano. `public/videos/ismael-006-lucia-dios-no-me-solto-review-01.mp4` (fuera de git): 1080 × 1920, 30 fps, H.264 + AAC estéreo, **5158 cuadros, 2:51,95**, 142,9 MB. Volumen medio −20,8 dB y pico −1,8 dB (sin recorte); silencio absoluto de 4922 a 4967, antes de la frase remate.

**Tarea 9 · `REVIEW` (parcial; la revisión creativa es de la persona):**
- Se revisaron un centenar de fotogramas sueltos (renderizados con un script local de un solo uso, a media escala) que cubren todos los planos, entre ellos: 0, 46, 100, 142, 160, 227, 349, 468, 500, 612, 804, 971, 1090, 1130, 1262, 1323–1355, 1408, 1700, 1730, 1800, 1860, 1971, 2059, 2146, 2196–2420, 2430–2830, 2900–3200, 3260–3445, 3560–3835, 3900–4090, 4200–4420, 4484, 4530–4640, 4700–4900, 5000–5140. Cuatro de ellos se compararon con el MP4 final (1800, 3835, 4800 y 5140): coinciden.
- **Visto bien:** sin bordes ni huecos del fondo en los cuadros revisados; el farol de F1 pasa por delante; los subtítulos no tapan caras; la maleta solo sale al inicio de P3; la app aparece solo en 4756–4867 con el v. 26 resaltado y el letrero; el tinte, la desaturación, las luces de la fiesta y la puerta cambian en sus palabras; la sonrisa de «maravilloso» y la del remate; el sting sobre el último cuadro del remate, sin negro.
- **No se pudo comprobar desde aquí, y queda para la revisión de la persona:** el oído (equilibrio entre voz, música y efectos; L10; la calle y el ferry; que la letra de M16 no se entienda), la sincronía de la boca en movimiento (se calculó con las palabras medidas, 7,1–9,0 cambios por segundo, pero no se vio reproducida), los saltos de sprite en LJ-S2, S5, S6, LJK-S1 y la puerta, y el ritmo de P2 (diez segundos sin personaje).
- **Siguiente paso:** `ismv-revision HIST-006`. No se marca `approved`.

## Ajustes pedidos tras `review-01` (2026-11-26) — `plan-approved` (2026-11-27), ejecutados

La persona usuaria vio el `review-01` y pidió cuatro ajustes con arte nuevo ([`review-01`](../hilos/lucia-dios-no-me-solto-review-01.md)). **Este apartado era un borrador hasta que llegaron los artes (`$ismv-artes`, [prompts de la Fase 8](../hilos/lucia-dios-no-me-solto-prompts-ajustes.md)) y pasaron por `$ismv-preproduccion`; la persona usuaria lo aprobó en el chat el 2026-11-27 y se ejecutó como `review-02`.** El plan aprobado de arriba y su render `review-01` quedan como están (el MP4 `review-01` se conserva).

### Cambios de planos (cuadros globales; se afinan con la hoja de animación)

| Plano | Cuadros | Antes | Después |
|---|---|---|---|
| `p02-pueblo` → `p02a…p02d` | 143–467 | F6 con la familia dibujada dentro del fondo, sin sprites (10 s en una escena fija) | `F6V` (calle vacía, con la `l0` de F6) y la familia como sprites. 143–204 calle vacía, empuje lento y luz que se calienta en 173. 205–330 `TN` (la niña de la mano) entra por abajo y camina hacia la iglesia, empequeñeciéndose por la distancia. ~331–348 fundido de ~10 cuadros `TN`→`TA` (la niña pasa a adolescente, un paso atrás). 349–405 `TA`, con la saturación −10 %. ~406–425 `TA`→`PA` (padres con el hueco) + `LJE` (Lucía joven de espaldas); ella frena. ~426–467 `LJE`→`LJF` (8 cuadros): se da la vuelta y camina hacia la cámara mirando al frente, creciendo; los padres siguen hasta la puerta y se funden con la fachada. El último cuadro empalma con el de Lucía de `p03-ciudad` |
| `p07b-puertas` | 2059–2101 | F7 (misa católica) | **F9** (salón de barrio) |
| `p07c-puertas` | 2102–2124 | F2 | **F10** (capilla tradicional) |
| `p07d-puertas` → `p07d1-flash`, `p07d2-flash` | 2125–2145 | F7 | **Destello de Esteban:** ~7 cuadros con la fachada de HIST-007 (`hist-007-iglesia-pequena`, solo para que se reconozca) y ~14 con **F11** (interior) y Esteban predicando (`EP-PR1` y `EP-PR2`, a la distancia del estrado) con Lucía en primer plano |
| `p08c-gozo` | 2910–3090 | F7 (misa católica) | **F8** (auditorio de la mega iglesia); el destello cálido de «algo se alegró» pasa a luz de escenario |
| `p06a-fiesta`, `p10b-esposo` | 1323–1768, 4295–4483 | `el-j.png`, `el-m.png` | `EL-J3` y `EL-M3`, con los mismos nombres de archivo: cambia el arte, no el código |

`p07a` y `p07e` (la fachada de F2) no cambian. F7 queda solo en `p04`, `p05a` y `p05b` (la misa de la tía).

### Tareas

- **`ART` (fuera de código):** `$ismv-artes HIST-006` con el documento de la Fase 8; aprobación de los artes.
- **`PREP`:** `$ismv-preproduccion HIST-006` de las piezas nuevas: `layers` de F6V, F8, F9, F10 y F11; `sprites` de `TN`, `TA`, `PA` (grilla 2×3), `LJE`, `LJF`, `LJP` (3×2) y las hojas de Esteban; `key` de `EL-J3` y `EL-M3`. Cierra con la hoja de animación de los planos cambiados.
- **`CODE`** (en `src/video/testimonios/lucia-dios-no-me-solto/shots.ts`; aditivo): los sets nuevos como `Pose`, el fondo `F6V` y los cuatro fondos de iglesia, los planos de la tabla (los ciclos de caminata con `cycleCuts`, con el fundido `dissolve`), y las capas de Esteban. `story.ts`, `sound.ts` y `Composition.tsx` no cambian; el script `render:lucia` pasa a escribir `review-02`.
- **`PANEL`:** actualizar la previa del storyboard de HIST-006 (`src/app/historias/[code]/storyboards.ts`) con las escenas nuevas.
- **`RENDER` y `REVIEW`:** `review-02` en segundo plano y revisión de fotogramas de los planos cambiados, más la persona.

### Criterios de aceptación de los ajustes

- En P2 **hay un evento visual cada 2–3 s**, sin tramos muertos, y los tres cambios de edad de la niña (niña, adolescente, joven) se leen sin saltos de escala ni de posición de los padres.
- Lucía a los 20 años de P2 es **la misma que la de P3** (jean, bolso ocre, cabello largo ondulado).
- Cada iglesia de P7 se distingue de las demás y de la misa de F7 a simple vista; ninguna se nombra ni lleva letreros o símbolos distintos de la cruz sencilla.
- El destello de Esteban dura ~1 s, se reconoce (fachada de HIST-007 y su cara) y lo muestra enseñando con calidez; el subtítulo «y a otra…» sigue legible.
- El novio y el esposo **no se parecen a Esteban joven** (se comprueba a la vista, uno junto al otro) y se reconocen entre sí como el mismo hombre.
- Nada cambia fuera de los planos de la tabla; HIST-007 y los demás episodios se ven igual.

### Riesgos

- **Caminata con poses que no registran:** si la herramienta no logra alinear los seis cuadros de un ciclo, se deja sin mover y el avance lo da la cámara; con grupos pequeños en pantalla casi no se nota.
- **Hojas de grupo (TN, TA, PA):** el paso de una a otra solo es limpio si los padres caen en las mismas posiciones y escala; si no, se regenera la hoja entera (no se mezclan cuadros).
- **Tono del destello de Esteban** («y Dios no estaba» junto a su iglesia): se dibuja como lo que ella sintió, con calidez y sin juicio; si se siente de otra manera, se quita el destello sin tocar el resto.
- **Retoque de F6:** el generador puede alterar la calle al quitar a los tres; si cambia más que las personas, se regenera `F6V-a` o se aísla la calle con edición por zona.

## Registro de ejecución del `review-02` (2026-11-27)

**Aprobación:** la persona usuaria, en el chat: «parece que ya terminó, analiza, mira y realiza el ajuste, avísame cuando tengas el review 2». Con eso el `plan-draft` de arriba pasó a `plan-approved` y se ejecutó con `$ismv-ejecute HIST-006` (alcance: los cuatro ajustes; nada más cambia).

**Entrada:** las 23 imágenes de prioridad A de la Fase 8 (Codex, 2026-11-26; `LJP` no se generó) y la variante `F10/full-v4` sin la joven que el generador añadía en primer plano. Revisadas a la vista una por una antes de procesar: la calle vacía, las cinco hojas de caminata, las cuatro iglesias, las dos hojas de Esteban y los dos hombres cumplen el prompt. Detalle de lo procesado en [`lucia-dios-no-me-solto-preproduccion.md`](../hilos/lucia-dios-no-me-solto-preproduccion.md) §8 y en `art-inbox/hist-006/_preproduccion-log.txt`.

### Tareas

- **`PREP` (completada y corregida):**
  - Los ciclos de caminata y las hojas de Esteban se procesaron primero con el registro automático de `sprites`, y se rehicieron con la opción nueva **`--no-align --no-stabilize`** de `tools/ismv_prep.py` (cuadros crudos de la hoja, documentada en `docs/technical/ANIMACION-POR-CAPAS.md`): el registro contra el primer cuadro movía los pies 20–25 px entre cuadros de caminata (un brinco visible) y corría el atril de Esteban hasta 8 px en un cuadro. Crudos, el atril cae idéntico a ±1 px y los pies a ±4 px.
  - F10 se procesó con la variante `full-v4`/`l0-v3`/`l1-v3` (la joven se había colado en las tres primeras tomas); se recorta al centro (981 × 1602 → 1440 × 2560).
  - `el-j.png` y `el-m.png` son ahora los diseños nuevos (los anteriores quedan como `-v1`).
- **`CODE`** (solo `src/video/testimonios/lucia-dios-no-me-solto/shots.ts` y el panel; `story.ts`, `sound.ts`, `Composition.tsx` y `AppInsert` no cambian):
  - Fondos `F6V`, `F8`, `F9`, `F10`, `F11` y `F7E` (la fachada de HIST-007, tal cual); sets `TN`, `TA`, `PA`, `LJE`, `LJF`, `EP1`, `EP2`; ayudantes `walkCuts` (ciclo sobre un reloj común, para que los tres grupos caigan en la misma fase de paso) y `mul`.
  - **P2** es ahora un solo plano `p02-pueblo` con cinco capas (cuadros 143–467), construido por `p2()`.
  - **P7:** `p07b` pasa a F9; `p07c` a F10 (2102–2121); `p07d` se divide en `p07d1-flash` (2121–2129, fachada de HIST-007) y `p07d2-flash` (2129–2146, F11 con Esteban predicando y Lucía a la derecha). `p07a` y `p07e` no cambian.
  - **`p08c`** pasa a F8. **`p06a`** y **`p10b`**: el novio y el esposo nuevos, más anchos, entran con otra escala y posición (h 980 / 1000).
  - Ahora son **36 planos visuales** (eran 35).
- **`PANEL`:** escenas 2, 7 y 10 del storyboard de HIST-006 y su cabecera (`STORYBOARD V2`, `REVIEW-02`) en `src/app/historias/[code]/storyboards.ts`.
- **`package.json`:** `render:lucia` escribe `review-02` (el `review-01` se conserva).

### Cómo quedó P2 (cuadros globales)

| Cuadros | Qué se ve | Anclado a |
|---|---|---|
| 143–204 | La calle vacía, con empuje lento de cámara; la luz se calienta en 173 | «Yo nací en un hogar religioso, en un pueblo» |
| 205–330 | `TN`: los papás y la niña de la mano entran por abajo y caminan hacia la iglesia, de espaldas; la cámara los sigue (el empedrado se acerca y la iglesia crece) | «Mis papás eran muy devotos y siempre me llevaban a la iglesia» |
| 331–348 | Fundido `TN` → `TA`: la niña pasa a adolescente (15–16), un paso atrás | «llegué a la adolescencia» |
| 349–384 | `TA`, con −10 % de saturación desde 349 | «adolescencia» |
| 385–402 | `TA` → `PA` (los padres, con el hueco) y entra `LJE`: Lucía joven de espaldas ocupa el hueco | «esas cosas de Dios» |
| 418–432 | Fundido `LJE` → `LJF`: se da la vuelta y mira al frente | «dejaron de interesarme» |
| 432–467 | `LJF` camina hacia la cámara y crece (cabeza en y ≈ 850) corriéndose a la izquierda; los padres siguen de espaldas, pequeños, hacia la puerta de la iglesia | «interesarme» |

Los tres grupos comparten x, y y escala, y están apilados de modo que la hija es lo único que cambia: `PA` abajo, `TA` encima y `TN` arriba, que se desvanece sobre ella.

### Desvíos respecto del borrador

- **La cámara sigue a la familia con las figuras en pantalla** (no en el lienzo del fondo): así se mantienen legibles (de ~600 px a ~350 px de alto) mientras el fondo se acerca; con perspectiva real habrían quedado diminutas y el cambio de edad no se vería.
- **Lucía se corre a la izquierda** (x 592 → 340) mientras crece, en vez de quedar centrada: de otro modo tapaba por completo a los padres, que son parte de lo que se pidió ver.
- **El destello de Esteban** se parte en 8 + 17 cuadros (fachada y luego interior), no en 7 + 14, para que el interior dure algo más de medio segundo. Esteban va a la distancia del estrado y Lucía a la derecha, grande, para no taparlo.
- **`LJP`** (perfil, opcional) no se usó: Lucía se da la vuelta hacia la cámara.
- **F10:** `full-v4` en vez de la toma elegida en la preproducción (`full-v3`).

### Revisión hecha por el agente

Fotogramas sueltos de los planos cambiados, renderizados a media escala: 150, 205, 215, 240, 290, 330, 340, 345, 360, 392, 395, 410, 425, 430, 440, 455, 466 (P2); 1360 y 1500 (novio); 2070, 2090, 2110, 2124, 2133, 2141 (P7); 2930 y 3000 (P8c); 4340 y 4420 (esposo). Vistos bien: la calle vacía, la entrada de la familia, el fundido niña → adolescente → Lucía sin saltos de los padres, la vuelta de Lucía, las cuatro iglesias distintas entre sí y de la misa de F7, Esteban reconocible en su iglesia, y el novio y el esposo (rizado castaño, rostro redondo, franela a cuadros y camisa mostaza) distintos de Esteban joven.

### Render

`npm run render:lucia`, en segundo plano: `public/videos/ismael-006-lucia-dios-no-me-solto-review-02.mp4` (fuera de git): 1080 × 1920, 30 fps, H.264 + AAC estéreo, **5158 cuadros, 2:51,95**, 150,3 MB. El audio no cambió: volumen medio −20,8 dB y pico −1,8 dB, igual que el `review-01`. Se compararon diez fotogramas del MP4 (170, 300, 375, 420, 450, 467, 2105, 2125, 2138 y 2950) con los fotogramas sueltos de la revisión: coinciden.

### Lo que no se pudo comprobar desde aquí (queda para la revisión de la persona)

- **El movimiento:** los ciclos de caminata (paso cada 5 cuadros, 6 fps de dibujo, con un fundido de 2) y la vuelta de Lucía (LJE → LJF) se revisaron en fotogramas sueltos, no reproducidos; si los pasos se sienten entrecortados, se baja a 4 cuadros por dibujo.
- **El destello de Esteban** dura unos 0,6 s (8 cuadros de fachada y 17 de interior): hay que verlo en el ritmo de «y a otra…». El tono («y Dios no estaba» junto a su iglesia) sigue siendo la advertencia del plan: se dibujó enseñando con calidez; si se siente como un juicio, se quita sin tocar el resto.
- **El corte de P2 a P3** (467 → 468): Lucía termina a la izquierda y grande, y P3 la tiene al centro; es un corte seco con cambio de fondo.
- **Siguen por oír:** L10 («salí» o «salía»), la calle y el ferry (S08), que la letra de M16 no se entienda, y la sincronía de la boca en movimiento (sin cambios respecto del `review-01`).
- **Siguiente paso:** `$ismv-revision HIST-006` del `review-02`. No se marca `approved`.

## Producción final y cierre (2026-11-27)

La persona usuaria vio el `review-02`, lo aprobó («quedó bien») y pidió pasarlo a producción, cerrar con los copys y dejarlo listo para el martes 1 de diciembre de 2026 ([`review-02`](../hilos/lucia-dios-no-me-solto-review-02.md)). Como en HIST-007 y HIST-004, el video final es **la misma composición sin la etiqueta de animatic**, con un solo cambio de contenido:

- **Aviso en pantalla:** «Inspirado en historias reales · nombre cambiado · voz recreada» (en dos líneas, al inicio y al final) en vez de «Testimonio real…», porque este capítulo es de Los Hilos de Dios (`docs/hilos/README.md`). Cambia `story.ts` (`onScreen.notice.text`) y la caja del aviso en `Composition.tsx` (`whiteSpace: 'pre-line'`, 372 px arriba al inicio). Cambia también el `review-02` si se vuelve a renderizar; el MP4 `review-02` ya renderizado conserva el aviso anterior.
- **Composición de publicación:** `LuciaDiosNoMeSoltoPublicacion` (`review: false`) en `src/video/Root.tsx`; `npm run render:lucia-publicacion` escribe `public/videos/ismael-006-lucia-dios-no-me-solto-publicacion.mp4`.
- **Miniatura 16:9 (propuesta):** `LuciaDiosNoMeSoltoMiniatura` (`Cover.tsx`); `npm run render:lucia-miniatura` escribe `public/assets/social/hist-006/youtube-miniatura.png`. Usa la portada aprobada en la Fase 4 (copiada a `public/assets/concepts/episodes/hist-006-lucia-dios-no-me-solto/cover-guia.png`).
- **Copy de YouTube** (título, descripción con capítulos y créditos, etiquetas y notas para quien publica): [`docs/deliveries/HIST-006-copy-youtube.md`](../deliveries/HIST-006-copy-youtube.md).

Lo que **no** se hizo: ampliar ×2 las hojas de sprites (igual que en HIST-007, el video final usa las mismas piezas del animatic aprobado) ni producir Ecos (los de Hilos quedan locales y sin publicar). No se sube ni se publica nada: lo hace la persona usuaria.

**Corrección del mismo día — «cargó como Short»:** el primer render final (5158 cuadros, 2:51,95) se subió a YouTube y quedó como **Short**: YouTube clasifica como Short todo video vertical o cuadrado de hasta 3:00 ([ayuda](https://support.google.com/youtube/answer/15424877)), y Lucía es el primer Hilo por debajo de ese tope (Esteban dura 5:51). Se detectó tarde porque la entrega no comprobó la duración contra esa regla (`FLUJO-DE-TRABAJO.md` ya pedía de 3 a 8 min para las largas). Arreglo, sin tocar el relato aprobado: **pantalla final de 12 s** (360 cuadros) tras el sting, con `HilosEndScreen` (`src/video/brand/HilosEndScreen.tsx`: el sting sigue sin salto, símbolo, «LOS HILOS DE DIOS», «Una puerta que se abrió» y «Capítulo 2 · Lucía»; centro y parte baja libres para los elementos de YouTube Studio), el último plano (`p11d-remate`) sostenido hasta el final y una cola de música de M06 (misma pieza de esperanza del hogar, desde su segundo 47, nivel 0,2, sin voz; ya registrada en `MUSICA.md`). `story.ts`: `END_FRAMES = 360`, `TOTAL_FRAMES = 5518`; `sound.ts`: cue `M06 pantalla final`; `Composition.tsx`: `Sequence` «pantalla final». La regla quedó en `docs/hilos/README.md`. Un Short ya subido no se puede convertir: hay que eliminarlo y subir el MP4 nuevo. **Confirmado (2026-11-27):** la persona usuaria subió el MP4 nuevo (3:03,94) y quedó como video normal. La regla se registró en `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/hilos/README.md` (§ Duración), `docs/dios-oye/README.md` (§5) y la skill `ismv-cerrar`.

**Render final v2 (2026-11-27, el que se sube):** `public/videos/ismael-006-lucia-dios-no-me-solto-publicacion.mp4` (fuera de git; reemplaza al v1): 1080 × 1920, 30 fps, H.264 + AAC 48 kHz estéreo, **5518 cuadros, 3:03,94** (más de 3:00), 153,5 MB. Comprobado en fotogramas del MP4 (2 s, 169 s, 171,8 s, 172,2 s, 176 s y 183,85 s): sin la etiqueta, con el aviso de Hilos, la frase remate, el sting y la pantalla final, sin salto entre el sting y la pantalla final; audio: la cola de M06 suena a unos −33 dB (la voz y el cuerpo del video no cambian), pico −4,3 dB.

**Render final v1 (2026-11-27, reemplazado; se cargó como Short):** `public/videos/ismael-006-lucia-dios-no-me-solto-publicacion.mp4` (fuera de git): 1080 × 1920, 30 fps, H.264 + AAC 48 kHz estéreo, **5158 cuadros, 2:51,95**, 150,1 MB; volumen medio −20,8 dB y pico −1,8 dB. Comprobado en fotogramas del MP4 (30, 100, 1971, 2130, 3830, 5075, 5110 y 5150): sin la etiqueta de animatic, con el título, el aviso «Inspirado en historias reales», la frase remate y el sting.
