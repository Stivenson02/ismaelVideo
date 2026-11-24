# HIST-007 · Preproducción (versión larga)

**Historia:** [`esteban-dejar-de-senalar.md`](esteban-dejar-de-senalar.md) · **Recursos:** [`esteban-dejar-de-senalar-recursos.md`](esteban-dejar-de-senalar-recursos.md) · **Prompts:** [`esteban-dejar-de-senalar-prompts.md`](esteban-dejar-de-senalar-prompts.md) · **Voz:** [`esteban-dejar-de-senalar-voz.md`](esteban-dejar-de-senalar-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-11-23):** las 48 imágenes y los 24 audios llegaron y están procesados. La voz está medida (§5) y la hoja de animación armada (§6): el video dura **5:51,1 (10 534 cuadros)**. **La persona usuaria aprobó todas las piezas para el animatic** (2026-11-23) con el video de gestos, y aceptó las observaciones de §3 y las decisiones de §4. Las piezas quedan en `animatic`, no en `final`. **E20 se rehízo** el mismo día porque el primero decía el nombre real del esposo (§5). El gate quedó en la [ficha](esteban-dejar-de-senalar.md#preparación-para-plan--hist-007-animatic).

---

## 1. Inventario

Llegaron todas las piezas de la tabla de entrega de [`prompts`](esteban-dejar-de-senalar-prompts.md) y las de la Fase 5. Están en `art-inbox/hist-007/` con sus nombres. No hay versiones alternativas ni piezas de más.

| Recibido | Detalle |
|---|---|
| Escenarios | F1 iglesia pequeña, F2 despacho, F3 sala del pastor, F4 sala de la hija, F5 patio de hoy (cada uno: `full` + `l0` + `l1`) |
| Bases de diseño | EP Esteban, EJ Esteban joven, HJ hija joven, HA hija adulta, ES esposa, PAREJA, FAM familia de hoy, NN nieto de niño |
| Hojas de sprites | EP-S1 a EP-S9, HJ-S1 y S2, HA-S1 y S2, PAREJA-S1 y S2, FAM-S1, EJ-S1, ES-S1, NN-S1 (19) |
| Props | ALFOMBRA, BIBLIA, CONG (hoja de 4), PIANO (hoja de 4), BODA (ilustración) |
| Publicación | COVER (guía de portada) |
| App | Pantallas recreadas en código (`src/video/brand/app/`), aprobadas: ver [`recursos`](esteban-dejar-de-senalar-recursos.md) |
| Voz | 24 audios de Fish: 23 el 2026-11-23 a las 16:35–17:21 y E12 a las 17:30 |

## 2. Registro de procesamiento

Todo se procesó con `python tools/ismv_prep.py` y los comandos de la tabla de entrega. Las hojas de QA quedan en `art-inbox/hist-007/<ID>/_qa/` y los videos de revisión en `art-inbox/hist-007/_previews/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| F1 | `layers F1 … --size 1440x2560 --depths 0.3,1` | `backgrounds/hist-007-iglesia-pequena/` | 2 capas. Apiladas igual a la escena (diferencia 0,020) |
| F2 | `layers F2 … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-007-despacho/` | 2 capas (0,018) |
| F3 | `layers F3 … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-007-sala-pastor/` | 2 capas (0,021) |
| F4 | `layers F4 … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-007-sala-hija/` | 2 capas (0,022) |
| F5 | `layers F5 … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-007-patio-hoy/` | 2 capas (0,035) |
| Bases | `key` | `characters/hist-007/<personaje>/<personaje>-base.png` | 8 bases de 1024 × 1536 con alfa (verde recortado limpio) |
| EP-S1, S2, S4 a S9 | `sprites --grid 2x2 --prefix esteban-s#` | `characters/hist-007/esteban/s#/` | 4 cuadros de 512 × 768 cada una |
| EP-S3 | `sprites --grid 3x2 --prefix esteban-s3` | `characters/hist-007/esteban/s3/` | 6 cuadros de 418 × 627 |
| HJ-S1 | `sprites --grid 3x2 --prefix hija-joven-s1` | `characters/hist-007/hija-joven/s1/` | 6 cuadros de 418 × 627 |
| HJ-S2, HA-S1, HA-S2, PAREJA-S1, PAREJA-S2, FAM-S1, EJ-S1, ES-S1, NN-S1 | `sprites --grid 2x2 --prefix <personaje>-s#` | `characters/hist-007/<personaje>/s#/` | 4 cuadros de 512 × 768 cada una |
| ALFOMBRA, BIBLIA | `key` | `props/hist-007/alfombra.png`, `biblia.png` | 1024 × 1536 con alfa |
| CONG | `sprites --grid 2x2` | `props/hist-007/cong/` | 4 grupos: `cuatro`, `nueve`, `quince`, `veinticinco` |
| PIANO | `sprites --grid 2x2` | `props/hist-007/piano/` | 4 cuadros de las manos |
| BODA | `key --mode opaque` | `props/hist-007/boda.png` | 941 × 1672, opaca (ilustración a pantalla completa) |
| COVER | — | queda en `art-inbox/hist-007/COVER/` | Guía de portada; se compone en Remotion al cerrar (`$ismv-cerrar`) |
| Voz | `voz public/assets/audio/narration/07-esteban-E*.mp3` | `audio/narration/07-esteban-E##-*.mp3` + `.words.json` | 24 audios medidos (§5) |

## 3. QA: qué revisar antes de aprobar

**Video de revisión:** `art-inbox/hist-007/_previews/HIST-007-gestos.mp4` (54 s). Son los 21 gestos en el orden en que salen en el video: esteban-s1, pareja-s1, esteban-joven-s1, cong, esteban-s2, hija-joven-s2, piano, hija-joven-s1, esposa-s1, esteban-s3, esteban-s4, esteban-s5, esteban-s6, nieto-nino-s1, hija-adulta-s1, esteban-s7, hija-adulta-s2, familia-hoy-s1, esteban-s8, esteban-s9 y pareja-s2. Cada uno está también por separado en la misma carpeta. Las pruebas de parallax están en `art-inbox/hist-007/F*/_qa/*-parallax.mp4`.

### Avisos generales

- **Resolución (afecta a todas las hojas).** Cada cuadro mide 512 × 768 (hojas 2 × 2) o 418 × 627 (hojas 3 × 2). Un medio cuerpo ocupa unos 1200–1300 px de alto en pantalla, así que se amplía entre 1,6 y 2 veces y se verá blando. **Sirve para el animatic.** Para el video final hay que ampliar ×2 cada hoja con un ampliador de IA y volver a correr el mismo comando. Los fondos se amplían 1,5 veces; se nota menos.
- **«No se pudo registrar l0 contra full»** en los cinco fondos: es lo esperado, porque `l0` es la capa lejana (cielo, ciudad, lejanía) y no una edición de la escena. Las dos capas apiladas reproducen la escena (diferencia de 0,018 a 0,035).
- **Parallax:** la prueba mueve la cámara 300 px y en el borde se ve el magenta y la capa lejana. El plan mueve como mucho 60 px, así que no habrá huecos.
- **«Cambio > 30 %»** en varias hojas: casi siempre es el gesto mismo (juntar las manos, bajar la cabeza, cruzar los brazos). El registro es fino (la figura se mueve 1–2 px) salvo donde se indica abajo.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| F1–F5 | Capas limpias. F5 `l1` tiene poco magenta (solo una esquina del cielo), así que su parallax es suave | Aprobar. Opcional: regenerar F5c si se quiere más profundidad |
| PAREJA-S1 | En `bajan` y `aprietan` el generador redibujó toda la figura (cambio del 81 %): la pose es la misma, pero cambian el pelo y las sombras. Al pasar de `atienden` a `bajan` se notará un salto | Aprobar para el animatic y hacer el cambio con un fundido de 3–4 cuadros o justo en un reencuadre de cámara (así está en la hoja) |
| EP-S3 (llanto) | `baja` y `cierra` se corren 11 px y la cara se ablanda (sonrisa triste). Ese cambio es la reacción buscada: «la comprendí» | Aprobar; fundido de 3 cuadros entre `humedece` y `baja` |
| EP-S5 (brazos cruzados) | Cambio del 68 % en `aparta` y `tenso`, pero la figura es la misma y el registro la ajusta (24 px en vertical) | Aprobar; revisar en el video que no salte |
| EP-S7 (le abre los ojos) | `levanta` y `abre` suben la cabeza 12 px: es el gesto | Aprobar |
| EP-S8 (hoy) | `ora` (manos juntas) se corre 15 px; es el gesto más grande | Aprobar; anticipación de 2 cuadros con `asiente` |
| EP-S9 (celular) | El celular se ve por detrás (la pantalla mira a Esteban), así que no hay nada que tapar; la app va en el inserto | Aprobar |
| FAM-S1 | El `parpadeo` cambia un 20 % (el generador redibujó vestidos y manos) y temblará un poco | Usar `serenos`, `sonrien` y `rien`, y casi nunca `parpadeo` |
| CONG | «Registro fallido» en los tres grupos: es lo esperado, porque cada grupo es más grande. Las cuatro personas del principio siguen en el centro | Aprobar; cambiar de grupo con un fundido de 6 cuadros |
| PIANO | Las manos cambian de posición en cada cuadro (es tocar) | Aprobar |
| HJ-S1 | La progresión `luz` → `llora` se lee clara: cada cuadro con menos alegría | Aprobar |
| NN (nieto) | Pelo liso en la base NN y rizado en FAM (el nieto ya adolescente). No se ven juntos | Aceptar o regenerar NN y NN-S1 con rizos |
| BODA | Novios de espaldas, sin caras reconocibles | Aprobar |

## 4. Decisiones tomadas en la preproducción

Se pueden cambiar.

1. **Nombres con prefijo de personaje.** Las hojas se procesaron con `--prefix <personaje>-s#` (por ejemplo, `esteban-s1-senala.png`) y las bases se llaman `<personaje>-base.png`, como pide `docs/ASSET-CATALOG.md`. La tabla de entrega no daba prefijo y habría dejado cinco sets llamados `s1`.
2. **BODA** se procesó como imagen opaca en `props/hist-007/boda.png` (no tiene croma). Se usa a pantalla completa en P6 y P11.
3. **COVER** no se procesa: queda en la bandeja hasta el cierre.
4. **Silencios entre audios:** 10–20 cuadros dentro de una escena, 36 tras «les hice daño», 30 antes de «Pasó mucho tiempo» y 30 antes de la frase remate.

## 5. Voz medida

Llegaron los 24 audios el 2026-11-23 (Descargas → `public/assets/audio/narration/07-esteban-E##-*.mp3`, renombrados con los nombres del guion de voz). Se midieron con:

```bash
python tools/ismv_prep.py voz public/assets/audio/narration/07-esteban-E*.mp3
```

Cada audio tiene su `.words.json` al lado. Todos son MP3 de 44,1 kHz y 128 kb/s, con un volumen parejo (media entre −17,8 y −19,9 dB). La voz es la misma en todos: «voz de locutor K» de Fish, según el nombre de los archivos.

**E20 se rehízo.** El primer audio decía el nombre real del esposo, que está protegido en «Datos protegidos» de la ficha, en lugar de «con un hombre que se llama como un rey de la Biblia». Ese audio y su `.words.json` quedan en `art-inbox/hist-007/_voz-descartada/` (fuera de git) y no se usan. El nuevo (2026-11-23, 20:48) dice el texto exacto del guion, con la misma voz y un volumen parejo con el resto (media de −18,7 dB). La hoja ya usa sus tiempos.

Las otras 23 transcripciones dicen el texto del guion. Los errores de la transcripción automática («aparejas», «conocía mi esposa», «secasen», «pidiendo me») no están en el audio. El texto de los subtítulos sale del guion, no de la transcripción.

| Audio | Duración | Habla | Pausas largas (≥ 0,8 s) | Plano |
|---|---|---|---|---|
| E01 gancho | 5,04 s | 0–4,36 s | — (la pausa de «…» dura 0,34 s) | P1 |
| E02 antes: iglesia | 15,20 s | 0–14,46 s | tras «pequeña», «menos», «personas» | P2 |
| E03 antes: familia | 14,00 s | 0–13,38 s | tras «casé», «hija» | P3 |
| E04 condenaba | 16,35 s | 0–15,78 s | — | P4 |
| E05 el daño | 6,24 s | 0–5,54 s | — | P4 |
| E06 la hija | 22,07 s | 0–21,56 s | tras «iglesia», «amor» | P5 |
| E07 ciego | 14,05 s | 0–13,36 s | tras «amiga» | P6 |
| E08 rostro apagado | 16,82 s | 0–16,18 s | tras «cuenta», «apagando» | P7 |
| E09 llanto | 18,31 s | 0–17,86 s | tras «entendiera» (1,08 s) | P8 |
| E10 apoyo | 6,37 s | 0–5,82 s | — | P8 |
| E11 lo tapé | 16,56 s | 0–15,48 s | tras «desacuerdo», «pasar» | P9 |
| E12 consejerías | 10,50 s | 0–9,96 s | — | P9 |
| E13 el joven | 18,68 s | 0–18,02 s | tras «Dios» (1,06 s) | P10 |
| E14 no pasó | 19,33 s | 0–18,78 s | tras «pasó» | P11 |
| E15 el nieto | 9,90 s | 0–9,26 s | — | P12 |
| E16 la casa | 15,39 s | 0–14,72 s | — | P13 |
| E17 perdón | 15,80 s | 0–14,90 s | — | P13 |
| E18 la decisión | 21,24 s | 0–20,56 s | tras «comprendí», «vulnerable» | P14 |
| E19 los ojos | 18,44 s | 0–17,84 s | tras «ojos», «dolor» (1,00 s) | P15 |
| E20 hoy (nuevo) | 15,99 s | 0–15,52 s | tras «tiempo» | P16 |
| E21 consulto | 23,85 s | 0–23,24 s | tras «Dios» (1,04 s) | P17 |
| E22 mis mañanas | 17,61 s | 0–17,00 s | tras «guiar» | P18 |
| E23 camino | 4,39 s | 0–3,80 s | — | P19 |
| E24 remate | 3,79 s | 0–3,24 s | — | P20 |

Hay **345,9 s de audio** (330,6 s de habla, a 2,76 palabras por segundo). Con los silencios entre audios, la voz termina en 349,1 s y el video dura **5:51,1 (10 534 cuadros)** con el remate en pantalla y el sting.

## 6. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en múltiplos de 2–3 cuadros (12 fps en doses), con anticipación y asentamiento de 2–4 cuadros en los gestos grandes.
- Cámara: `z` es el zoom sobre el lienzo de la capa a p 1,0 y `x` el desplazamiento horizontal en px. Push-in de 1,00 a 1,15 como máximo y parallax lateral de hasta 60 px en la capa cercana; sin tilt.
- **Parpadeos:** el cuadro `parpadeo` de cada hoja, 2–3 cuadros cada 3–5 s en los planos sostenidos. No se listan uno por uno.
- **Nadie mueve la boca:** Esteban narra en off. Ningún personaje habla en cuadro.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Rostros y acción en el tercio central; subtítulos por encima del tercio inferior.
- **Subtítulos** con el texto del guion de voz, una frase (o media, si es larga) por bloque, entrando en la primera palabra de cada frase según su `.words.json`.

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra.

| Audio | Entra | Última palabra | Corta en |
|---|---|---|---|
| E01 | 6 | 137 | 143 |
| E02 | 163 | 597 | 603 |
| E03 | 615 | 1016 | 1022 |
| E04 | 1037 | 1510 | 1516 |
| E05 | 1526 | 1692 | 1698 |
| E06 | 1734 | 2381 | 2387 |
| E07 | 2402 | 2803 | 2809 |
| E08 | 2824 | 3309 | 3315 |
| E09 | 3330 | 3866 | 3872 |
| E10 | 3884 | 4059 | 4065 |
| E11 | 4083 | 4547 | 4553 |
| E12 | 4563 | 4862 | 4868 |
| E13 | 4886 | 5427 | 5433 |
| E14 | 5448 | 6011 | 6017 |
| E15 | 6032 | 6310 | 6316 |
| E16 | 6331 | 6773 | 6779 |
| E17 | 6797 | 7244 | 7250 |
| E18 | 7265 | 7882 | 7888 |
| E19 | 7908 | 8443 | 8449 |
| E20 | 8479 | 8945 | 8951 |
| E21 | 8969 | 9666 | 9672 |
| E22 | 9687 | 10197 | 10203 |
| E23 | 10221 | 10335 | 10341 |
| E24 | 10371 | 10468 | 10474 |

**Con el nuevo E20 (2026-11-23),** P16 se rehízo con sus palabras y todo lo que viene después se adelantó 2 cuadros. El plan puede leer los cuadros directamente de los `.words.json`.

### Planos

**P1 · gancho · 0–158** · E01
- **Fondo:** F2 despacho (l0 p 0,4 · l1 p 1,0), luz de día.
- **Personajes:** `esteban-s1` de frente, con la Biblia, y `pareja-s1` en primer término.
- **Cámara:** push-in `z` 1,00 → 1,08 (0–150).
- **Sprites:** Esteban `sostiene` 0 · `senala` 58 («Biblia») · `firme` 103 («sin consultar»). La pareja `atienden` 0 · `bajan` 75 («mano», fundido de 3 cuadros) · `aprietan` 109 («consultar»).
- **Textos:** el título **«Dejé de señalar»** de 0 a 90. «Testimonio real · nombre cambiado · voz recreada», pequeño, de 12 a 150.
- **Sonido:** entra el piano solo en 0.
- **Salida:** corte al pasado en 159.

**P2 · antes: la iglesia · 159–610** · E02
- **Fondo:** F1 iglesia pequeña (l0 p 0,3 · l1 p 1,0), de día.
- **Personaje:** `esteban-joven-s1` ante la puerta.
- **Cámara:** push-in lento hacia la puerta `z` 1,00 → 1,10 (159–600), con un parallax lateral de +40 px entre 360 y 520.
- **Sprites:** `ilusion` 159 · `parpadeo` 215 · `sonrie` 265 («joven») · `asiente` 418 («llamado») · `ilusion` 470.
- **Congregación:** `cong-cuatro` entra con un fundido en 497 («pocas personas»).
- **Luz:** un rayo cálido crece desde 548 («El Señor fue armando el camino»).
- **Sonido:** S09 puerta de madera suave en 165.
- **Salida:** salto de tiempo (fundido cruzado de 10 cuadros) en 611.

**P3 · antes: la familia · 611–1032** · E03
- **Fondo:** F1 iglesia pequeña, luz de mañana más cálida que en P2.
- **Personajes:** `esposa-s1` (`tranquila`) entra en 694 («conocí a mi esposa»), junto a `esteban-joven-s1` (`sonrie`).
- **Cámara:** parallax lateral lento `x` −60 → +60 en todo el plano.
- **Congregación que crece (CONG):** `cong-nueve` 776 («Tiempo después») · `cong-quince` 880 («bien puesta») · `cong-veinticinco` 979 («crecía mi congregación»). Cada cambio, con un fundido de 6 cuadros.
- **Hija:** «nació mi hija» (799–815) se marca con un cambio de luz cálida y el `sonrie` de Esteban joven. No se dibuja una bebé.
- **Salida:** corte en 1033.

**P4 · condenaba y el daño · 1033–1729** · E04 y E05 · **sin app**
- **Fondo:** F2 despacho, luz más fría que en P1.
- **Personajes:** `esteban-s1` y `pareja-s1`, como en el gancho.
- **Cámara:** dos tiempos. La sentencia (1033–1515): plano medio con push-in `z` 1,00 → 1,08 y un reencuadre a la pareja en 1147 («Cuando llegaban parejas»). El silencio (1526–1729): plano más cerrado sobre Esteban, fijo.
- **Sprites:** Esteban `firme` 1033 · `sostiene` 1291 («Estaba firme») · `senala` 1471 («señalaba») · `firme` 1497 («juzgaba») · `sostiene` 1526 («No sé»). La pareja `atienden` 1147 · `bajan` 1237 («consultaba») · `aprietan` 1471.
- **Silencio:** de 1698 a 1729 (1 s) tras «sin consultar a Dios». La música baja.
- **Salida:** corte seco en 1730.

**P5 · la hija y su piano · 1730–2397** · E06
- **Fondo:** F3 sala del pastor, con piano, de tarde (l0 p 0,4 · l1 p 1,0).
- **Personajes:** `hija-joven-s2` al piano: `sonrie` 1730 · `escucha` 1860 · `disfruta` 1898 («piano»). Desde 1968 («Muy joven encontró el amor»), `hija-joven-s1` `luz`.
- **Inserto del piano:** `piano` de 1887 a 1966 («toca el piano de una manera hermosa»): `reposan` 1887 · `grave` 1898 · `agudo` 1913 · `acorde` 1928, en primer plano.
- **Cámara:** push-in suave `z` 1,00 → 1,08 (1730–1880); el inserto, fijo; vuelve a la sala en 1968 con `z` 1,05.
- **Error y soltería:** en «cometí un error» (2051–2069) la luz baja un poco; en «no la dejé vivir su soltería» (2315–2381) la cámara se acerca a la hija (`z` 1,05 → 1,12).
- **Sonido:** el piano de la música pasa a primer plano durante el inserto.
- **Salida:** corte seco en 2398.

**P6 · casada, «ciego» · 2398–2819** · E07
- **Boda:** `boda` a pantalla completa, con un Ken Burns lento `z` 1,00 → 1,06, de 2398 a 2496 («Se casó con un joven de una iglesia amiga»).
- **Fondo y personaje:** F3 sala del pastor y `esteban-s2` desde 2497: `contento` 2497 · `asiente` 2537 («estábamos») · `mira` 2559 («contentos») · `contento` 2598.
- **Ciego:** en 2598 («Pero yo estaba ciego») la luz baja a gris en 20 cuadros, la cámara se acerca a su rostro `z` 1,00 → 1,12 y él mira a otro lado (`mira`), sin mirar a su hija.
- **Salida:** corte en 2820.

**P7 · el rostro apagado · 2820–3325** · E08
- **Fondo:** F3 sala del pastor.
- **Personaje:** `hija-joven-s1`: `luz` 2820 · `pequena` 2909 («la cara apagada») · `seria` 3015 («Día a día») · `apagada` 3053 («su rostro»).
- **Efecto:** desaturación progresiva de la hija, de 0 a −60 % (2909–3080). Una sombra crece en la pared desde 3127 («Su esposo la maltrataba»): es una mancha de luz, sin figura ni acción violenta.
- **Cámara:** push-in lento `z` 1,00 → 1,10, más cerrado sobre ella desde 3188 («lo escondió siempre»).
- **Sonido:** el piano se calla en 3127.
- **Salida:** corte en 3326.

**P8 · llanto y apoyo · 3326–4078** · E09 y E10 · **clímax 1**
- **Fondo:** F3 sala del pastor, luz fría.
- **Personajes:** `esposa-s1` (`llora` 3416 «mi esposa» · `consuela` 3500) junto a la hija (`hija-joven-s1` `humedece` 3454 · `llora` 3480 «rota en llanto»). Esteban entra en cuadro en 3356 («llegué»): `esteban-s3` `neutro` 3356 · `sorpresa` 3401 («encontré») · `angustia` 3500 («llanto»).
- **Primer plano de Esteban:** 3601–3720 («Yo no podía dejar de mirar su rostro»): `humedece` 3634 · `baja` 3679 («la comprendí», fundido de 3 cuadros). Primer plano de ella en 3722 («No la condené»).
- **Luz:** pasa de fría a cálida entre 3722 y 3846 («vi en sus ojos el error»), cuando él se sienta a su lado. `cierra` 3813 («el error»).
- **E10:** los tres juntos con luz cálida; `esposa-s1` `consuela`; push-in `z` 1,00 → 1,06 (3884–4065).
- **Salida:** corte en 4079.

**P9 · lo que tapé y las consejerías · 4079–4881** · E11 y E12 · **re-gancho, sin app**
- **Fondo:** F2 despacho.
- **Personaje:** `esteban-s4`: `pensativo` 4083 · `culpa` 4219 («esto está mal») · `suspira` 4337 («lo dejé pasar»).
- **Alfombra:** inserto de `alfombra` en 4384 («Lo tapé debajo de la alfombra»), cerrado y con un leve empujón de cámara; vuelve a Esteban en 4453.
- **Consejerías (E12):** corte seco en 4563 («En las consejerías») a `esteban-s1` y `pareja-s1`, como en el gancho. Esteban `sostiene` 4563 · `senala` 4703 («Seguí juzgando») · `firme` 4842 («que lucharan»). La pareja `atienden` 4563 · `bajan` 4747 («exigiéndoles») · `aprietan` 4842.
- **Cámara:** cortes secos y planos más cerrados que en P4.
- **Salida:** corte en 4882.

**P10 · el joven universitario · 4882–5443** · E13
- **Fondo:** F3 sala del pastor.
- **Personaje:** `esteban-s4`: `pensativo` 4886 · `parpadeo` 5040 · `culpa` 5165 («Cuando lo hice, mi hija sufrió») · `pensativo` 5244 («Y pensé»). El joven **no se dibuja**.
- **Cámara:** push-in lento `z` 1,00 → 1,12 (4886–5430), con un reencuadre lateral de +40 px en 5071 («Yo lo vi bien»).
- **Texto:** el pensamiento «cuando entre en la familia, lo convertiré…» va como subtítulo en cursiva (5273–5430).
- **Salida:** corte en 5444.

**P11 · «no pasó» y la boda sin él · 5444–6027** · E14
- **Fondo:** F3 sala del pastor.
- **Personaje:** `esteban-s5`: `tenso` 5448 («No pasó») · `aparta` 5576 («llevó una vida de fiestas») · `cruza` 5814 («se casó otra vez») · `tenso` 5872 («Yo no estaba de acuerdo»).
- **Boda:** `boda` de nuevo, desaturada y con la cámara alejándose `z` 1,06 → 1,00, de 5792 a 5870 («y al poco tiempo se casó otra vez»).
- **Cierre del plano:** «y no fui a su boda» (5979–6011): Esteban en un plano más abierto y quieto.
- **Sonido:** el piano suena lejos (filtro de paso bajo) desde 5792.
- **Salida:** corte en 6028.

**P12 · el nieto · 6028–6326** · E15
- **Fondo:** F3 sala del pastor.
- **Personaje:** `esteban-s6`: `sonrie` 6098 («me hice abuelo») · `lejos` 6195 («también tristeza») · `apaga` 6255 («veía ese mundo»).
- **Cámara:** micro push-in `z` 1,00 → 1,05.
- **Salida:** corte en 6327.

**P13 · la casa en desorden · 6327–7260** · E16 y E17
- **Fondo:** F4 sala desordenada de la hija, de noche (l0 p 0,4 · l1 p 1,0), luz fría.
- **Personajes:** `nieto-nino-s1` en 6331 («El niño creció»): `timido` · `sonrie` 6421 («lo trajo a la casa») · `triste` 6528 («lo llevé de vuelta»). Desde 6573 («al entrar»), la sala y `hija-adulta-s1`: `cansada` 6600 («una escena triste») · `llora` 6721 («los ojos rojos»).
- **E17:** `verguenza` 6828 («perdón») · `llora` 6894 («su esposo se iba») · `rota` 7181 («aquí, al menos, tenía comida»). Esteban (`esteban-s3` `angustia`) en contraplano desde 7098.
- **Cámara:** entrada por la puerta: push-in `z` 1,00 → 1,10 (6573–6690); después, plano y contraplano.
- **Sonido:** S09 puerta en 6573. Silencio breve de 6779 a 6796.
- **Salida:** corte en 7261.

**P14 · «no la condené: la comprendí» · 7261–7903** · E18
- **Fondo:** F4 sala de la hija.
- **Personajes:** `esteban-s3` `baja` 7344 («No la condené») · `cierra` 7389 («la comprendí») · `humedece` 7570 («el corazón se me partía») · `baja` 7692 («Quizás no fui el líder»). `hija-adulta-s1` `rota`, y `llora` 7623 («vulnerable»).
- **Luz:** se enciende la lámpara cálida en 7780 («La apoyé») y la luz cálida crece hasta el final.
- **Cámara:** los dos en plano medio y un primer plano de Esteban de 7435 a 7650.
- **Salida:** corte en 7904.

**P15 · Dios le abre los ojos · 7904–8474** · E19 · **sin app**
- **Fondo:** F3 sala del pastor.
- **Personaje:** `esteban-s7`: `baja` 7908 · `levanta` 7991 («ahí») · `abre` 8021 («me abrió los ojos») · `serena` 8077.
- **Luz:** una luz cálida entra por la ventana desde 7991, con una gradación de fría a cálida hasta 8050.
- **Letanía:** las tres frases «A dejar de juzgar…», «A dejar de ver…» y «Y a aconsejar…» (8077, 8284, 8371), cada una con un leve push-in `z` +0,03 que se asienta.
- **Sonido:** vuelve el piano en 8021.
- **Salida:** salto de tiempo en 8475 (fundido a luz dorada de 15 cuadros).

**P16 · hoy: la familia · 8475–8964** · E20
- **Fondo:** F5 patio familiar de hoy, al mediodía (l0 p 0,4 · l1 p 1,0), luz dorada.
- **Personajes:** `familia-hoy-s1` (esposo, nieto adolescente y nieta) y `hija-adulta-s2`. Hija `serena` 8539 («Hoy mi hija») · `carino` 8706 («Mi nieto») · `rie` 8832 («una princesa hermosa»); familia `serenos` 8539 · `sonrien` 8711 («nieto») · `rien` 8837 («princesa»).
- **«Un hombre que se llama como un rey de la Biblia»** (8611–8690): reencuadre suave al esposo de hoy, dentro de `familia-hoy-s1`. No se escribe ningún nombre.
- **Esteban:** `esteban-s8` `serena` 8896 · `ora` 8901 («Yo oro por ese matrimonio»), con anticipación de 2 cuadros.
- **Cámara:** push-in `z` 1,00 → 1,08 y un paneo de la familia a Esteban (8875–8895).
- **Sonido:** S10 pájaros de mañana.
- **Salida:** corte en 8965.

**P17 · cómo aconseja hoy · 8965–9682** · E21
- **Fondo:** F2 despacho con luz de mañana (gradación cálida sobre el mismo F2).
- **Personaje:** `esteban-s8`: `serena` 8969 · `asiente` 9169 («consulto a Dios») · `serena` 9226 · `asiente` 9492 («entender a las personas») · `serena` 9586.
- **Biblia:** `biblia` abierta en el escritorio, en un inserto cerrado de 9226 a 9288 («Cada día me armo con sus enseñanzas»).
- **Cámara:** push-in lento `z` 1,00 → 1,10; corte suave al inserto y vuelta.
- **Salida:** corte suave en 9683.

**P18 · mis mañanas y la app · 9683–10216** · E22
- **Fondo:** F2 despacho de mañana.
- **Personaje:** `esteban-s9` `lee` 9687 · `sonrie` 9695 («Es curioso») · `ajusta` 9730 («leo en mis mañanas»).
- **Inserto de la app (~6 s):** push-in «pum» al celular en 9730; pantalla recreada APP-1 (lectura de Santiago 1:5-8) de 9738 a 9868 y APP-2 (guía) de 9868 a 9918 («Dios ya habló»); regreso en 9919. Texto pequeño «Pantallas de la app de Ismael» durante el inserto. Se anima en vivo con `src/video/brand/app/`.
- **La pareja del gancho, ahora escuchada:** desde 9971 («Y cuando son programadas»), `pareja-s2` (`calma` · `asiente` 10064 · `respira` 10133) y Esteban `esteban-s8` `asiente` (escucha), en el mismo encuadre de P1 para el bucle visual.
- **Sonido:** S13 toque de celular en 9730 y S14 entrada a la app en 9738.
- **Salida:** corte en 10217.

**P19 · el camino · 10217–10366** · E23
- **Fondo y personaje:** F2 despacho de mañana; `esteban-s8` `serena` · `parpadeo` 10288. La Biblia, en el escritorio.
- **Cámara:** push-in suave `z` 1,00 → 1,05.
- **Silencio:** de 10341 a 10370 (1 s) antes de la frase remate.

**P20 · remate y cierre · 10367–10533** · E24
- **Fondo y personaje:** F2 despacho de mañana; `esteban-s8` `serena`, con un `parpadeo` en 10428.
- **Texto:** la frase remate escrita **«Ser comprensivo es algo que Dios formó en mí.»** de 10371 a 10497. «Testimonio real · nombre cambiado · voz recreada», pequeño, de 10428 a 10497.
- **Cámara:** fija, con una deriva leve.
- **Música:** el piano resuelve en la frase.
- **Cierre de marca:** sting de ~1 s (`ismael-outro-sting-short.wav`) con el símbolo oficial, de 10498 a 10533, integrado sobre el último plano y sin fundido a negro.

**Eventos visuales:** cada 2–3 s hay un cambio de sprite, un parpadeo, un movimiento o reencuadre de cámara, un inserto, un cambio de luz o un corte. Los tramos que más se acercan al límite son la primera mitad de P2 (159–265) y los primeros planos de P8. El plan debe llenarlos con un parpadeo o un reencuadre si pasan de 3 s.

**Sonido pendiente de licencia:** la cama de piano (M07, M15, M10, M05, M06), S09 puerta, S10 pájaros, S13 toque de celular y S14 entrada a la app. Todo se registra en `docs/youtube/MUSICA.md` antes de usarse.

## 7. Pendientes y riesgos

- **Aprobación de las piezas:** hecha para el animatic el 2026-11-23, con `art-inbox/hist-007/_previews/HIST-007-gestos.mp4` y las hojas de QA. Para el video final se vuelven a revisar las hojas ampliadas.
- **E20:** ~~regenerarlo~~ Hecho (2026-11-23): el nuevo está medido y la línea de tiempo recalculada desde P16. La voz está completa.
- **Voz:** «voz de locutor K» de Fish. Falta anotar el enlace o ID de la voz y el plan de la cuenta en el registro de [`la voz`](esteban-dejar-de-senalar-voz.md). La persona usuaria da por resuelto el permiso de las voces públicas (decisión del 2026-11-20). En pantalla y en el copy: «voz recreada».
- **Video final:** ampliar las hojas ×2 con un ampliador de IA y volver a procesarlas. El animatic no lo necesita.
- **Música y efectos** con licencia: siguen pendientes. El animatic va sin música ni efectos, solo con la voz y el sting (decisión del gate, como en HIST-004).
- **Opcionales:** regenerar F5c (más parallax) y NN y NN-S1 (pelo rizado).
- **Siguiente paso:** gate, plan y ejecución hechos (2026-11-23). El animatic `review-01` sigue la hoja; los desvíos están en el registro de ejecución de [`HIST-007-plan.md`](../plans/HIST-007-plan.md). Los ajustes del review-01 (Fase 7, §8) ya están en `review-02` (2026-11-24). Sigue `$ismv-revision HIST-007`.

## 8. Fase 7 · Ajustes del review-01 (2026-11-24)

Las 12 imágenes de la Fase 7 de [`prompts`](esteban-dejar-de-senalar-prompts.md) las generó el agente de la persona (registro en `art-inbox/hist-007/_artes-log.md`). La persona las aprobó el 2026-11-24 («ya los miré, aprobados»).

| Pieza | Comando | Salida en `public/assets/characters/hist-007/` | Resultado |
|---|---|---|---|
| ESJ | `key art-inbox/hist-007/ESJ/base.png --out …/esposa-joven` (renombrada a `esposa-joven-base.png`) | `esposa-joven/` | Solo referencia: de ella salen PJ-S1 y PJ-S2 |
| PJ-S1 | `sprites art-inbox/hist-007/PJ/sprite-s1.png …/pareja-joven/s1 --grid 2x2 --names juntos,parpadeo,se-miran,abrazo --prefix pareja-joven-s1` | `pareja-joven/s1/` | Parpadeo 4,6 %; se miran 62 % y abrazo 84 %: son poses nuevas, van con fundido de 5 cuadros. **El novio toca el borde derecho de la celda**: la pareja va a la derecha del cuadro |
| PJ-S2 | `sprites … PJ/sprite-s2.png …/pareja-joven/s2 --grid 2x2 --names vientre,parpadeo,se-miran,manos --prefix pareja-joven-s2` | `pareja-joven/s2/` | Parpadeo 6,7 %, se miran 23 %, manos 67 % (fundido) |
| PM-S1 | `sprites … PM/sprite-s1.png …/pareja-mayor/s1 --grid 2x2 --names juntos,parpadeo,hombro,se-miran --prefix pareja-mayor-s1` | `pareja-mayor/s1/` | Parpadeo 1,9 %, hombro 29 %, se miran 37 % (fundido de 6) |
| EPH y sus ediciones | `set art-inbox/hist-007/EPH/_set …/esteban-narrador --prefix esteban-narrador --qa art-inbox/hist-007/EPH/_qa` | `esteban-narrador/` | Base de 1024 × 1536 y 7 parches: parpadeo 1,8 %, bocas 1,1–3,7 %, sonrisa serena 7,2 % |

- **`EPH/_set/`** tiene copias de las 8 piezas elegidas (sin los intentos `mouth-f-v1`/`v3`) y un `config.json` con `regions`: las bocas solo cambian la zona de la boca y la mandíbula, el parpadeo solo los ojos, y la sonrisa serena, la cara. El generador había movido un poco las cejas en las bocas; con las regiones manda la base y la cara no salta entre bocas.
- **QA:** `art-inbox/hist-007/PJ/_qa/`, `PM/_qa/` y `EPH/_qa/esteban-narrador-qa.png`. Las bocas, compuestas sobre la base, coinciden: solo cambia la boca.
- **Aviso de la herramienta:** las hojas de la pareja miden 512 × 768 por cuadro y se ven blandas a pantalla completa, como las demás. Para el video final hay que ampliarlas ×2.
- **Bocas:** `python tools/ismv_prep.py boca public/assets/audio/narration/07-esteban-E11-tape.words.json …E13-joven… …E21-consulto… …E24-remate… --out src/video/testimonios/esteban-dejar-de-senalar/bocas.json`. Sale con 7–8 cambios por segundo; la «f» aparece 4 veces en total.
- **Uso:** el montaje está en el plan («Ejecución de los ajustes del review-01»).
