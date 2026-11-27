# HIST-006 · Preproducción (versión larga)

**Historia:** [`lucia-dios-no-me-solto.md`](lucia-dios-no-me-solto.md) · **Recursos:** [`lucia-dios-no-me-solto-recursos.md`](lucia-dios-no-me-solto-recursos.md) · **Prompts:** [`lucia-dios-no-me-solto-prompts.md`](lucia-dios-no-me-solto-prompts.md) · **Voz:** [`lucia-dios-no-me-solto-voz.md`](lucia-dios-no-me-solto-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md)

**Estado (2026-11-25):** las 54 imágenes y los 18 audios llegaron y están procesados. La voz está medida (§5) y la hoja de animación armada (§6): el video dura **2:51,9 (5158 cuadros)**, de los cuales unos 25 s (14 %) son de Lucía a cámara. **La persona usuaria aprobó todas las piezas para el animatic (2026-11-25)** después de ver el resumen de §3 y §4, con sus avisos. Las piezas quedan en `animatic`, no en `final`. Gate `ready-for-plan` para el animatic el mismo día (ver el brief en [`la historia`](lucia-dios-no-me-solto.md)); el siguiente paso es `$ismv-plan`.

---

## 1. Inventario

Llegaron todas las piezas de la tabla de entrega de [`prompts`](lucia-dios-no-me-solto-prompts.md) (Fases 1 a 7). Están en `art-inbox/hist-006/` con sus nombres. Sobran, sin procesar y a propósito: `PROPS/el-j-v2.png` (alternativa del novio) y las bocas originales de la «a» y la «e» (`LAH/mouth-a.png`, `mouth-e.png`; viven en `LAH/_v1/`).

| Recibido | Detalle |
|---|---|
| Escenarios | F1 cuadra de la ciudad y F2 iglesia muy grande (`full` + 3 capas); F3 cuarto, F4 fiesta, F5 hogar, F6 pueblo y F7 misa (`full` + 2 capas) |
| Bases de diseño | LJ Lucía joven, LJK Lucía joven arrodillada, LA Lucía adulta |
| Hojas de sprites | LJ-S1 a LJ-S6, LJK-S1, LA-S1 a LA-S3 (10) |
| Lucía a cámara | LAH: base, parpadeo, 5 bocas (A y E en versión sobria) y sonrisa serena (8) |
| Props y personajes en pieza | CART, CARTILLA, BOLSO, TIA, EL-J, EL-M, PUERTA (hoja de 4), BODA (ilustración) |
| Publicación | COVER (guía de portada) |
| App | Pantalla recreada en código, aprobada: lectura de Ezequiel 36:25-27 (`APP/lectura-ezequiel-36.png`, componentes en `src/video/brand/app/`) |
| Voz | 18 audios de Fish, voz «Colombiana-IA», generados el 2026-11-25 entre las 14:59 y las 15:24 |
| Música y sonidos | Registrados en `docs/youtube/MUSICA.md` (§6 y §9): M07, M10, M06, M15 y M16; S07, S08, S09, S10, S13 y S14 |

## 2. Registro de procesamiento

Todo se procesó con `python tools/ismv_prep.py`. La salida completa de cada comando está en `art-inbox/hist-006/_preproduccion-log.txt` y la auditoría de las 46 imágenes de entrada en `_audit-preproduccion.txt`. Las hojas de QA quedan en `art-inbox/hist-006/<ID>/_qa/` y los videos de revisión en `art-inbox/hist-006/_previews/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| F1 | `layers F1 … --size 1590x2120 --depths 0.3,1,1.3` | `backgrounds/hist-006-ciudad/` | 3 capas. Apiladas igual a la escena (diferencia 0,023). Arte 3:4, por eso `--size` 3:4 |
| F2 | `layers F2 … --size 1254x3135 --depths 0.3,1,1.3` | `backgrounds/hist-006-iglesia-grande/` | 3 capas (0,026). Arte 2:5: lienzo alto para el tilt de 200 px |
| F3 | `layers F3 … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-006-cuarto/` | 2 capas (0,029) |
| F4 | `layers F4 … --size 1440x2560 --depths 0.3,1` | `backgrounds/hist-006-fiesta/` | 2 capas (0,028) |
| F5 | `layers F5 … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-006-hogar/` | 2 capas (0,027) |
| F6 | `layers F6 … --size 1440x2560 --depths 0.3,1` | `backgrounds/hist-006-pueblo/` | 2 capas (0,039) |
| F7 | `layers F7 … --size 1440x2560 --depths 0.5,1` | `backgrounds/hist-006-misa/` | 2 capas (0,035) |
| Bases LJ, LJK, LA | `key` | `characters/hist-006/lucia-joven/`, `lucia-joven-k/`, `lucia-adulta/` (`<personaje>-base.png`) | 3 bases de 1024 × 1536 con alfa (verde recortado limpio) |
| LJ-S1, S2, S3, S4, S5 | `sprites --grid 2x2 --prefix lucia-joven-s#` | `characters/hist-006/lucia-joven/s#/` | 4 cuadros de 512 × 768 cada una |
| LJ-S6 | `sprites --grid 3x2 --prefix lucia-joven-s6` | `characters/hist-006/lucia-joven/s6/` | 6 cuadros de 418 × 627 |
| LJK-S1 | `sprites --grid 2x2 --prefix lucia-joven-k-s1` | `characters/hist-006/lucia-joven-k/s1/` | 4 cuadros de 512 × 768 |
| LA-S1, S2, S3 | `sprites --grid 2x2 --prefix lucia-adulta-s#` | `characters/hist-006/lucia-adulta/s#/` | 4 cuadros de 512 × 768 cada una |
| LAH y sus ediciones | `set art-inbox/hist-006/LAH/_set … --prefix lucia-narradora` | `characters/hist-006/lucia-narradora/` | Base de 1024 × 1536 y 7 parches (parpadeo 1,8 %, bocas 0,4–2,0 %, sonrisa serena 3,9 %); registro a menos de 1 px. «A» y «E» son las versiones sobrias (v2) |
| CART, CARTILLA, BOLSO, TIA, EL-J, EL-M | `key` | `props/hist-006/<nombre>.png` | 1024 × 1536 con alfa. TIA, EL-J y EL-M son personajes de cuerpo entero guardados como pieza, como pide la tabla de entrega |
| PUERTA | `sprites --grid 2x2 --prefix puerta` | `props/hist-006/puerta/` | 4 cuadros de 512 × 768: `cerrada`, `rendija`, `medio`, `abierta` |
| BODA | `key --mode opaque` | `props/hist-006/boda.png` | 941 × 1672, opaca (ilustración a pantalla completa) |
| COVER | — | queda en `art-inbox/hist-006/COVER/` | Guía de portada; se compone en Remotion al cerrar (`$ismv-cerrar`) |
| APP-1 | — | `brand/app-screens/lectura-ezequiel-36.png` | Sin procesar: imagen fija; en el video se usan los componentes en vivo |
| Voz | `voz` | `audio/narration/06-lucia-L##-*.mp3` + `.words.json` | 18 audios medidos (§5) |

## 3. QA: qué revisar antes de aprobar

**Videos de revisión:** `art-inbox/hist-006/_previews/HIST-006-gestos.mp4` (21,6 s: los 9 gestos de 4 cuadros, en el orden lucia-joven-s1 a s5, lucia-joven-k-s1 y lucia-adulta-s1 a s3, con 0,6 s por pose y respiración) y `HIST-006-gestos-s6.mp4` (3,6 s, la hoja de 6 cuadros, que tiene otro tamaño). Las hojas de QA marcan en magenta lo que cambió entre cuadros.

### Avisos generales

- **Resolución (afecta a todas las hojas).** Cada cuadro mide 512 × 768 (hojas 2 × 2) o 418 × 627 (S6). Un medio cuerpo ocupa unos 1200–1300 px de alto en pantalla, así que se amplía entre 1,6 y 2 veces y se verá blando. **Sirve para el animatic.** Para el video final hay que ampliar ×2 cada hoja con un ampliador de IA y volver a correr el mismo comando. Los fondos se amplían entre 1,5 y 1,8 veces.
- **«No se pudo registrar l0 contra full»** en los siete fondos (y `l2` de F2): es lo esperado. `l0` es la capa lejana pintada de nuevo y `l2` de F2 es la escalera aislada. Las capas apiladas reproducen la escena (diferencia de 0,023 a 0,039).
- **Parallax:** la prueba mueve la cámara 300 px y en el borde se ve el magenta de F3 a F7; F1 y F2 no muestran huecos. El plan mueve como mucho 60 px lateralmente (y 200 px de tilt solo en F2), así que no habrá huecos.
- **Aviso de color de croma en F1 `l1`/`l2`, F5 `l1` y F6 `l1`** (rosas y naranjas cercanos al magenta): el resultado no tiene daño visible. En F6 las flores del balcón se conservan; en F5 la ventana queda recortada y deja ver el jardín de `l0`.
- **«Cambio > 30 %» y «registro fallido»** en varias hojas: casi siempre es el gesto mismo (bajar la cabeza, cruzar los brazos, guardar la cartilla, abrir la puerta). Con poses tan distintas el registro no puede alinear y deja la imagen sin mover; el cambio entre cuadros se ve como un corte, no como un movimiento continuo. El plan los trata como cortes cortos o fundidos de 3 cuadros.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| LJ-S1 | `baja` cambia 40 % y `triste` 80 % (la cabeza baja y el cuerpo se desplaza 29 px). Es el gesto del gancho | Se queda: corte de 3 cuadros entre `mira` y `baja` |
| LJ-S2 | Los tres cuadros cambian entre 49 y 69 %; `brazos` no registra (cruza los brazos). No tiene cuadro de parpadeo | Cortes secos entre poses; no se pide nada más |
| LJ-S3 | `fuerza`, `mira` y `apaga` son una misma cara con pequeños cambios (4–8 %); `vacia` baja la cabeza (65 %) | Bien para la fiesta: la sonrisa se apaga |
| LJ-S4 | **La maleta solo aparece en el primer cuadro (`maleta`)**; en `mira`, `aprieta` y `respira` ya no está | Mostrar `maleta` solo al inicio de P3 («Me fui a estudiar») y cortar con el parallax; si molesta, regenerar la hoja con la maleta en los 4 cuadros |
| LJ-S5 | `extiende` 54 %, `guarda` 75 % (no registra, la cabeza baja y la cartilla entra al bolso) | Gesto central de P8b: se monta con cortes y el inserto de CARTILLA |
| LJ-S6 | Solo 5 cuadros útiles en la práctica: `cabeza` y `cierra` no registran (llora con la cabeza baja) | Cortes de 3 cuadros; la cara con las manos cubre el cambio |
| LJK y LJK-S1 | `paz` (manos abiertas) no registra. En la hoja LJK-S1 **lleva el bolso** y la base LJK no | La hoja se usa sola; el paso de LJK a LJK-S1 cae en un corte |
| LA-S1, S2, S3 | Registro limpio (1,5–22 %), salvo `ajusta` (39 %, la mano toca el celular) | Sin cambios |
| LAH | Base y parches registrados a menos de 1 px. Las comisuras de «a» y «e» quedan rectas y las de «entre», «o» y «f» algo sonrientes | Casi no se nota a 7–9 cambios por segundo |
| PUERTA | `medio` y `abierta` no registran (la hoja de la puerta cambia de forma) | Cambio por fundido de 3 cuadros; el marco no se mueve |
| F3 | La ventana de `l1` queda recortada y deja ver el cielo de `l0`, pero no los edificios de la referencia | Se acepta; el cielo del atardecer basta |
| F6 | `l0` (cielo y montañas) se pintó de nuevo: detrás de la iglesia queda cielo, no las montañas de la referencia | Se acepta |

## 4. Decisiones tomadas en la preproducción

1. **Lienzos propios para F1 y F2.** F1 es 3:4 y F2 es 2:5, así que no se recortan a 9:16: F1 a 1590 × 2120 (permite el parallax lateral de P3) y F2 a 1254 × 3135 (permite el tilt de P1). Las otras cinco, a 1440 × 2560.
2. **TIA, EL-J y EL-M** se guardan en `props/hist-006/`, como indica la tabla de entrega, aunque son personajes de cuerpo entero con una sola pose.
3. **BODA** se procesó con `key --mode opaque` (como en HIST-007): queda lista para entrar a pantalla completa.
4. **Voz y textos.** Los subtítulos y las citas salen del guion de voz aprobado, no de la transcripción: «debotos», «de bota», «arrumbas», «separó» y «17» son errores de escritura de la transcripción. Los **tiempos** son fiables. En L15 la transcripción dice «17» y la voz dice «diecisiete»; `ismv_prep.py boca` lo trata como una palabra de cuatro sílabas.
5. **Música de P6:** M16 «A Little Peril» entra como fiesta lejana, con filtro de paso bajo y volumen muy bajo, y se apaga con las luces. No se usa la letra.
6. **Sin M04 ni M17 en el plan.** M04 (antigüedad) no aplica; M17 (angustia) queda en reserva.
7. **Lucía a cámara (N1–N5)** usa el set `lucia-narradora` sobre F5, con el cuerpo en la base de boca cerrada, la boca, el parpadeo y la sonrisa serena apilados (`aCamara()` de HIST-007 como modelo). Los subtítulos de esos tramos van **arriba (y ≈ 300)**, con la cabeza más baja en el encuadre (y ≈ 540), nunca sobre la cara (regla de HIST-007).
8. **La pantalla de la app** se arma en la ejecución con los componentes en vivo (`ReadingScreen` en `PhoneFrame`), no con la imagen fija.

## 5. Voz medida

Voz «Colombiana-IA» de Fish, medida con `ismv_prep.py voz` (modelo `small`, 30 fps). Cada audio empieza en 0,00 s, sin silencio inicial, y termina con 0,4 a 0,9 s de silencio. El volumen es parejo (RMS activo de −17 a −15 dBFS) y sin recorte.

| Audio | Duración | Voz (s) | Palabras | Pausas ≥ 0,3 s | Nota |
|---|---|---|---|---|---|
| L01 | 4,34 s (131 cuadros) | 0,00–3,64 | 12 | 0 |  |
| L02 | 10,92 s (328 cuadros) | 0,00–10,18 | 34 | 1 | «debotos» (devotos) |
| L03 | 11,13 s (334 cuadros) | 0,00–10,54 | 39 | 0 | «de bota» (devota) |
| L04 | 9,06 s (272 cuadros) | 0,00–8,54 | 26 | 0 | «de bota» (devota) |
| L05 | 7,86 s (236 cuadros) | 0,00–7,36 | 26 | 0 |  |
| L06 | 8,57 s (258 cuadros) | 0,00–7,98 | 26 | 1 | «arrumbas» (a rumbas) |
| L07 | 12,64 s (380 cuadros) | 0,00–12,18 | 44 | 1 |  |
| L08 | 7,16 s (215 cuadros) | 0,00–6,70 | 24 | 2 |  |
| L09 | 7,58 s (228 cuadros) | 0,00–6,88 | 27 | 0 |  |
| L10 | 16,22 s (487 cuadros) | 0,00–15,60 | 52 | 0 | oír «salí» (la transcripción entendió «salía») |
| L11 | 5,83 s (175 cuadros) | 0,00–5,30 | 18 | 0 |  |
| L12 | 5,17 s (156 cuadros) | 0,00–4,42 | 16 | 0 |  |
| L13 | 16,59 s (498 cuadros) | 0,00–15,72 | 43 | 7 |  |
| L14 | 10,50 s (316 cuadros) | 0,00–10,06 | 28 | 1 | «separó» (se paró) |
| L15 | 14,92 s (448 cuadros) | 0,00–14,04 | 41 | 2 | «17» (diecisiete) |
| L16 | 4,47 s (135 cuadros) | 0,00–3,62 | 11 | 0 |  |
| L17 | 9,17 s (276 cuadros) | 0,00–8,68 | 28 | 0 |  |
| L18 | 4,70 s (142 cuadros) | 0,00–4,16 | 13 | 1 |  |
| **Total** | **166,8 s (2:46,8)** | | 508 | | |

La voz va a unas 183 palabras por minuto (el documento calculaba 156), por eso el video dura menos que los 3 min 15 s previstos. El ritmo es corrido: las pausas de «…» casi no se marcan (L01 no tiene ninguna y L13, la oración, es la que más tiene). Los 18 audios están en `public/assets/audio/narration/` con su `.words.json` (el campo `audio` de cada uno lleva la ruta del proyecto).

## 6. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición; `0:00` marca el tiempo en minutos y segundos.
- Los cuadros del sprite cambian en múltiplos de 2–3 cuadros (12 fps en doses), con anticipación y asentamiento de 2–4 cuadros en los gestos grandes. Entre poses que no registran, un corte seco o un fundido de 3 cuadros.
- Cámara: `z` es el zoom sobre el lienzo de la capa a p 1,0 y `x` el desplazamiento horizontal en px. Push-in de 1,00 a 1,15 como máximo; parallax lateral de hasta 60 px en la capa cercana; tilt de hasta 200 px solo en F2.
- **Parpadeos:** el cuadro `parpadeo` de cada hoja que lo tiene (LJ-S1, LA-S1, LA-S2, LA-S3, LAH), 2–3 cuadros cada 3–5 s en los planos sostenidos. No se listan uno por uno.
- **Boca:** solo en los tramos a cámara N1–N5. En las escenas dramatizadas ningún personaje mueve la boca.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Rostros y acción en el tercio central.
- **Subtítulos** con el texto del guion de voz, una frase (o media, si es larga) por bloque, entrando en la primera palabra de cada frase según su `.words.json`. Van arriba (y ≈ 300) en los planos de medio cuerpo y también en los tramos a cámara (con la cabeza más baja); abajo solo en los insertos de objetos que ocupan la parte alta y sobre la app; nunca sobre una cara ni sobre un objeto clave. El degradado oscuro que los sostiene cambia con rampas suaves, sin encenderse y apagarse entre frases.
- **Un evento visual cada 2–3 s** (cambio de pose, de plano, de luz, de cámara o de texto).
- **Cierre de marca:** sting de ~1 s (`ismael-outro-sting-short.wav`) y símbolo oficial sobre el último plano; se reservan los últimos 60 cuadros.

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra. La pausa antes de cada audio (la que hay entre el corte del anterior y su entrada) es de 12 a 30 cuadros, y de 45 antes de la frase remate.

| Audio | Entra | Última palabra | Corta en | Pausa antes |
|---|---|---|---|---|
| L01 | 6 | 115 | 121 | — |
| L02 | 143 | 448 | 454 | 22 |
| L03 | 468 | 784 | 790 | 14 |
| L04 | 804 | 1060 | 1066 | 14 |
| L05 | 1080 | 1301 | 1307 | 14 |
| L06 | 1323 | 1562 | 1568 | 16 |
| L07 | 1582 | 1947 | 1953 | 14 |
| L08 | 1971 | 2172 | 2178 | 18 |
| L09 | 2196 | 2402 | 2408 | 18 |
| L10 | 2422 | 2890 | 2896 | 14 |
| L11 | 2910 | 3069 | 3075 | 14 |
| L12 | 3091 | 3224 | 3230 | 16 |
| L13 | 3252 | 3724 | 3730 | 22 |
| L14 | 3742 | 4044 | 4050 | 12 |
| L15 | 4080 | 4501 | 4507 | 30 |
| L16 | 4521 | 4630 | 4636 | 14 |
| L17 | 4656 | 4916 | 4922 | 20 |
| L18 | 4967 | 5092 | 5098 | 45 |

### Planos

**P1 · gancho · 0–142** · L01
- **Fondo:** F2 iglesia muy grande (`l0` p 0,3 · `l1` p 1,0 · `l2` p 1,3), de día.
- **Personaje:** `lucia-joven-s1`, medio cuerpo en el tercio bajo, mirando hacia el edificio.
- **Cámara:** tilt lento hacia arriba, hasta 200 px, en todo el plano; push-in `z` 1,00 → 1,06.
- **Sprites:** `mira` 6 · `parpadeo` 46 · `baja` 92 («y Dios») · `triste` 107 («estaba»).
- **Textos:** el título **«Una puerta que se abrió»** de 0 a 90. «Testimonio real · nombre cambiado · voz recreada», pequeño, de 12 al final del plano. Subtítulos: «Fui de iglesia en iglesia, buscando a Dios…» 6 · «y Dios no estaba.» 79.
- **Sonido:** entra M07 (piano solo, muy bajo) en 0.
- **Salida:** corte seco al pasado en 143.

**P2 · antes: el pueblo · 143–467** · L02
- **Fondo:** F6 pueblo (`l0` p 0,3 · `l1` p 1,0), de mañana. Los padres y la niña, de espaldas, están dentro del arte.
- **Cámara:** push-in suave `z` 1,00 → 1,12 en todo el plano; parallax lateral `x` 0 → +40 entre «papás» (227) y «iglesia» (304).
- **Eventos:** el plano arranca en 143; en «religioso» (173) la luz se calienta; en «pueblo» (205) la cámara reencuadra a los tres; en «papás» (227) comienza el parallax; en «adolescencia» (349) el color baja un 10 % de saturación y la cámara deja de avanzar; en «dejaron de interesarme» (406) hace un leve retroceso.
- **Sonido:** entra M15 (nostalgia) con el plano; opcional, S10 pájaros muy bajo.
- **Salida:** corte en 468.

**P3 · la ciudad · 468–803** · L03
- **Fondo:** F1 cuadra de la ciudad (`l0` p 0,3 · `l1` p 1,0 · `l2` p 1,3), de día. El farol (`l2`) pasa por delante.
- **Personaje:** `lucia-joven-s4`, medio cuerpo.
- **Cámara:** parallax lateral lento `x` −60 → +60 en todo el plano.
- **Sprites:** `maleta` 468 · `mira` 500 («ciudad inmensa») · `aprieta` 536 («sola») · `respira` 670 («Para quedarme en su casa»). La maleta solo se ve en el primer cuadro (ver §3).
- **Sonido:** S08 murmullo de ciudad lejana desde el inicio, muy bajo; M15 continúa.
- **Textos:** «la condición» no se escribe; solo subtítulos.
- **Salida:** corte en 804.

**P4 · vacíos y rebeldía · 804–1079** · L04
- **Fondo:** F7 misa (`l0` p 0,5 · `l1` p 1,0), luz de mañana.
- **Personaje:** `lucia-joven-s2`, medio cuerpo sobre las bancas.
- **Cámara:** push-in `z` 1,00 → 1,10.
- **Sprites:** `escucha` 804 · `ojos` 971 («rebelde») · `brazos` 994 («Si me decían blanco») · `sonrisa` 1036 («yo escogía negro»).
- **Sonido:** M15 continúa; sin efectos.
- **Salida:** corte seco en 1080.

**P5 · la tía · 1080–1322** · L05
- **Fondo:** F7 misa, la misma escena que P4 con un reencuadre.
- **Personajes:** `tia` (pieza) y `lucia-joven-s2`. Dos tiempos: la tía y la respuesta.
- **Cámara:** fija en la tía; en «Y yo le contestaba» (1184) corte a Lucía con `z` 1,05.
- **Sprites:** `tia` de 1080 a 1183 («Ahora el novio lo buscas en la iglesia»); Lucía `brazos` 1184 · `sonrisa` 1211 («Obvio que no») · `brazos` 1262 («donde yo quiera»).
- **Sonido:** M15 continúa.
- **Salida:** corte seco en 1323.

**P6 · el novio y la lejanía · 1323–1970** · L06 y L07
- **Fondo:** F4 fiesta (`l0` p 0,3 · `l1` p 1,0), de noche, hasta 1768. **N1** pasa a F5 hogar (`l0` p 0,4 · `l1` p 1,0).
- **Personajes:** `lucia-joven-s3` a la izquierda y `el-j` (el novio) a la derecha, entrando en «novia con un compañero» (1343).
- **Cámara:** parallax lateral lento `x` −40 → +40 hasta 1768. Las luces se apagan con una gradación en «dejé de sentir» (1698) y quedan más frías hasta el final de la fiesta.
- **Sprites (Lucía):** `fuerza` 1323 · `mira` 1481 («fiesta») · `apaga` 1698 («dejé de sentir») · `vacia` 1727 («presencia de Dios»).
- **Silencio breve:** la pausa de la voz (14 cuadros) entre «de Dios» (1747) y «Cuando uno crece» (1769); la música de fiesta ya se apagó.
- **N1 · a cámara · 1769–1953** (6,1 s): Lucía de hoy, en F5, dice «Cuando uno crece en un hogar cristiano, aprende a sentir a Dios con los sentidos. Y yo ya no lo sentía.» Boca sincronizada de L07 desde su cuadro 187 (`boca` L07). Subtítulos arriba (y ≈ 300), sin tapar la cara.
- **Sonido:** M16 (fiesta lejana, filtrada, muy baja) entra con L06 en 1323 y se apaga en 1698; M10 muy baja entra en N1 (1769). S08 muy bajo hasta N1.
- **Salida:** corte seco en 1971.

**P7 · hambre de Dios · 1971–2195** · L08
- **Fondo:** F2 iglesia muy grande y F7 misa, alternados: «cortes rápidos entre puertas».
- **Personaje:** `lucia-joven-s1` reutilizada.
- **Cámara:** fija con un push-in corto `z` 1,00 → 1,05 en cada tramo.
- **Eventos:** F2 de 1971 a 2058 (`mira`, «hambre de volver a Dios») · F7 de 2059 a 2101 («Fui a una iglesia») · F2 de 2102 a 2124 («y a otra») · F7 de 2125 a 2145 («y a otra») · F2 de 2146 a 2195 (`baja` en «y Dios», `triste` en «estaba»: 2146 y 2162).
- **Re-gancho:** en «Dios no estaba» (2146) la música baja a casi silencio un segundo.
- **Sonido:** M10 muy baja.
- **Salida:** corte en 2196.

**P8a · el carrito · 2196–2421** · L09
- **Fondo:** F1 cuadra de la ciudad, con la luz de tarde un poco más baja que en P3.
- **Personajes:** `cart` (el carrito) y `lucia-joven-s5` (`camina`).
- **Cámara:** parallax lateral lento `x` +40 → −40. El carrito aparece de fondo en tres cortes.
- **Eventos:** el carrito entra a la derecha en «carrito» (2267) · corte con el carrito a la izquierda en «todos los días» (2353), con `camina` desde «Yo pasaba» (2311) · tercer corte en «nunca le puse atención» (2372), con el carrito ya en el fondo y `camina` de espaldas al encuadre.
- **Sonido:** S07 pasos y S08 murmullo, muy bajos; M10 continúa.
- **Salida:** corte en 2422.

**P8b · otra iglesia y la cartilla · 2422–2909** · L10
- **Fondo:** F2 iglesia muy grande (`l0`, `l1`, `l2`).
- **Personajes:** `lucia-joven-s5` y `cartilla` (inserto).
- **Cámara:** tilt hacia arriba hasta 120 px en «una iglesia muy grande» (2491–2545). Push-in `z` 1,00 → 1,15 desde «Pasé» (2742) hasta «cartilla» (2794).
- **Sprites:** `camina` 2422 · `extiende` 2742 («Pasé… me entregó») · `guarda` 2820 («la guardé en mi bolso») · `sigue` 2878 («y seguí»).
- **Inserto:** `cartilla` en primer plano de 2794 a 2819 («una cartilla»); el señor del carrito no se dibuja.
- **Sonido:** M10 continúa; S08 muy bajo.
- **Salida:** corte en 2910.

**P8c · gozo y vacío · 2910–3090** · L11
- **Fondo:** F7 misa (interior).
- **Personaje:** `lucia-joven-s1`.
- **Cámara:** push-in suave `z` 1,00 → 1,06.
- **Sprites:** `mira` 2948 («gozo») · `parpadeo` 2968 · `baja` 3014 («pero el vacío») · `triste` 3039 («seguía ahí»).
- **Luz:** destello cálido que crece en «algo se alegró» (2979) y se apaga en «pero el vacío de Dios» (3006).
- **Sonido:** M10 baja un instante con el destello.
- **Salida:** corte en 3091.

**P8d · el cuarto · 3091–3251** · L12
- **Fondo:** F3 cuarto (`l0` p 0,4 · `l1` p 1,0), atardecer.
- **Personajes:** `bolso` (primer plano, con la cartilla asomando) y `lucia-joven-s6` (`abre`).
- **Cámara:** plano de establecimiento fijo hasta «bolso» (3125); push-in sobre el bolso `z` 1,00 → 1,10 de 3125 a 3188.
- **Sprites:** `abre` desde «la saqué» (3189): la mano toma la cartilla.
- **Sonido:** M10 muy baja; sube un poco M07 en «y la leí» (3214).
- **Salida:** corte en 3252 (la lectura sigue en P9).

**P9 · el encuentro y la puerta · 3252–4079** · L13 y L14
- **Fondo:** F3 cuarto, atardecer. La luz cálida entra con una gradación en «Sentí que Dios» (3759).
- **Personajes:** `lucia-joven-s6` (lee y llora), `lucia-joven-k` (base) y `lucia-joven-k-s1` (de rodillas), y la `puerta` (`cerrada`, `rendija`, `medio`, `abierta`).
- **Cámara:** fija hasta «Me arrodillé» (3403); desde ahí `z` 1,00 → 1,08 hasta el final de L14.
- **Sprites (L13):** `lee` 3252 («cada palabra») · `humedece` 3309 («ese tiempo lejos de Dios») · `llora` 3364 («Me puse a llorar») · `cabeza` 3377 («llorar») · corte a `lucia-joven-k` en «Me arrodillé» (3403); `ruega` 3439 («entre lágrimas») · `llora` 3504 («He hecho locuras») · `mira` 3622 («seré obediente») · `paz` 3715 («yo lo haré»).
- **Puerta (L14):** `cerrada` desde 3742, al fondo y a un lado de Lucía · `rendija` 3803 («y que») · `medio` 3812 («una puerta») · `abierta` 3829 («se abrió»). Cada cambio, con un fundido de 3 cuadros.
- **Sprites (L14):** `llora` hasta «Sentí tanto calor» (3859); `mira` 3859; `paz` 3975 («Señor, obediente… obediente»).
- **Silencio antes de «una puerta se abrió»:** la música baja a casi nada de 3767 a 3812 y sube M06 en «se abrió» (3829).
- **Sonido:** S09 puerta de madera suave en la apertura (3812). La música pasa de M07/M10 a M06 con la puerta.
- **Salida:** corte con salto de tiempo en 4080 (la luz pasa de fría a dorada).

**P10 · después y hogar · 4080–4655** · L15 y L16
- **Fondo:** F5 hogar (`l0` p 0,4 · `l1` p 1,0). La luz pasa de fría a dorada en todo el plano; la cámara hace un push-in `z` 1,00 → 1,10.
- **N2 · a cámara · 4080–4295** (7,2 s): Lucía de hoy dice «De eso hace diecisiete años. Desde ese día, Dios ha restaurado todas las locuras que hice, y transformó mi hogar.» Subtítulos arriba (y ≈ 300), sin tapar la cara.
- **Dramatización (L15, desde 4295):** `lucia-adulta-s1` (`serena`) y `el-m` (el esposo) entran en «mi esposo» (4333); `asiente` en «también conoció a Dios» (4413). **BODA** (ilustración a pantalla completa) con un fundido de 6 cuadros en «nos casamos» (4484) hasta el final de L15.
- **N3 · a cámara · 4521–4636** (L16, 3,8 s): «Hoy miro atrás y puedo decir que tengo un hogar maravilloso.» La sonrisa se abre en «maravilloso» (4607).
- **Sonido:** M06 sostiene el plano; S10 pájaros de mañana, muy bajo, desde 4080.
- **Salida:** la luz se atenúa en la pausa; corte en 4656.

**P11 · mensaje y remate · 4656–5157** · L17 y L18
- **Fondo:** F5 hogar oscurecida (la luz de la tarde, sin sol directo).
- **N4 · a cámara · 4656–4746** (L17): «Pero le pedí a Dios que siguiera conmigo, y entendí algo:» (3,0 s).
- **Inserto de la app (4746–4867, 4,0 s):** `lucia-adulta-s3` (`lee`) sostiene el celular y la cámara hace un push-in al celular («pum») en «Tengo que ablandar mi corazón» (4756). Entra la pantalla de la app (lectura de **Ezequiel 36:25-27**, versículo 26 resaltado) hasta «cierro la puerta» (4867). Rótulo pequeño: **«Pantallas de la app de Ismael»**. Sonido S13 toque en 4750 y S14 entrada a la app en 4756. Alternativa para llegar a los 6 s del guion: sostener la pantalla hasta 4932 y llevar el regreso a Lucía a la pausa que sigue.
- **Regreso:** `lucia-adulta-s2` (`pecho`) junto a la `puerta` en `abierta` desde «cierro la puerta» (4867) hasta el final de L17 (4922).
- **Silencio antes de la frase remate:** 45 cuadros (1,5 s) sin voz ni música.
- **N5 · a cámara · 4967–5098** (L18, 4,4 s): la frase remate **«Dios, al que escoge, no lo suelta hasta que termina lo que comenzó.»**, dicha a cámara y escrita en pantalla, entrando en «Dios» (4967); después, la sonrisa serena (`face-sereno`) desde 5075.
- **Cierre de marca:** el remate se sostiene hasta 5127 y el sting de ~1 s con el símbolo oficial va de 5128 a 5157, sin pasar por negro.
- **Sonido:** M07 vuelve en el regreso a Lucía y se apaga antes de L18; el sting cierra.

### Tramos a cámara (resumen)

| Tramo | Audio | Cuadros | Duración | Lo que dice |
|---|---|---|---|---|
| N1 | L07 | 1769–1953 | 6,1 s | «Cuando uno crece en un hogar cristiano… Y yo ya no lo sentía» |
| N2 | L15 | 4080–4295 | 7,2 s | «De eso hace diecisiete años… transformó mi hogar» |
| N3 | L16 | 4521–4636 | 3,8 s | «Hoy miro atrás… un hogar maravilloso» |
| N4 | L17 | 4656–4746 | 3,0 s | «Pero le pedí a Dios que siguiera conmigo, y entendí algo:» |
| N5 | L18 | 4967–5098 | 4,4 s | La frase remate |
| **Total** | | | **24,5 s** | |

**Boca:** `python tools/ismv_prep.py boca public/assets/audio/narration/06-lucia-L07-lejania.words.json …L15-despues… …L16-hogar… …L17-mensaje… …L18-remate… --out src/video/testimonios/lucia-dios-no-me-solto/bocas.json`. Prueba hecha el 2026-11-25 (salida en carpeta temporal): 7,1 a 9,0 cambios por segundo; la «f» casi no aparece (1 vez en L15). La ejecución la genera en `src/` y la composición toma el tramo que corresponde de cada audio.

## 7. Pendientes y riesgos

- **Aprobación de la persona (2026-11-25):** aprobó las piezas para el animatic con los avisos de §3 y las decisiones de §4. Quedan en `animatic`; para el video final se necesita `final` (hojas ampliadas ×2, etc.).
- **Resolución:** todas las hojas son de 512 × 768 (o 418 × 627). Para el video final, ampliar ×2 y volver a correr los comandos de §2.
- **Maleta de LJ-S4:** solo el primer cuadro la lleva (§3).
- **Audio L10:** la transcripción entendió «salía» donde el guion dice «salí». La persona debe oírlo; si la voz dice «salía», hay que regenerar L10.
- **Voz:** se registró «Colombiana-IA»; falta anotar el enlace o ID de la voz, el modelo, los ajustes y el plan de Fish en [`la voz`](lucia-dios-no-me-solto-voz.md).
- **Sonidos con voces de fondo:** conviene oír la calle de baja fidelidad y el murmullo del ferry antes de la mezcla.
- **M16 tiene voz cantada** (letra sobre tentación): se usa siempre lejana y filtrada; se declara como IA, igual que M06 y M10. M07 lleva su crédito de Bensound con el código de HIST-006 en la descripción.
- **Confirmación de quien dio el testimonio** («¿así lo contarías tú?»), Filipenses 1:6 en RVR1960 y «hace diecisiete años» si se publica tarde, para el copy.
- **Siguiente paso:** hecho el 2026-11-25. `$ismv-plan` dejó `docs/plans/HIST-006-plan.md`, la persona lo aprobó y `$ismv-ejecute` armó la composición y renderizó `review-01`. Falta la revisión (`$ismv-revision HIST-006`).

## Fase 8 — ajustes de `review-01` (2026-11-26)

La persona usuaria aprobó 23 imágenes de prioridad A. Se procesaron solo esas piezas; la opcional LJP (B) quedó fuera.

| Paquete | Comando | Destino | Resultado |
|---|---|---|---|
| F6V | `python tools/ismv_prep.py layers art-inbox/hist-006/F6V public/assets/backgrounds/hist-006-pueblo-vacio --size 1440x2560 --depths 0.3,1` | `public/assets/backgrounds/hist-006-pueblo-vacio/` | 3 archivos RGBA; diferencia apilada/referencia 0,043 |
| F8 | `python tools/ismv_prep.py layers art-inbox/hist-006/F8 public/assets/backgrounds/hist-006-mega-interior --size 1440x2560 --depths 0.5,1` | `public/assets/backgrounds/hist-006-mega-interior/` | 3 archivos RGBA; diferencia 0,035 |
| F9 | `python tools/ismv_prep.py layers art-inbox/hist-006/F9 public/assets/backgrounds/hist-006-iglesia-barrio --size 1440x2560 --depths 0.5,1` | `public/assets/backgrounds/hist-006-iglesia-barrio/` | 3 archivos RGBA; diferencia 0,030 |
| F10 | `python tools/ismv_prep.py layers art-inbox/hist-006/F10/_selected-v3 public/assets/backgrounds/hist-006-capilla --size 1440x2560 --depths 0.5,1 --prefix hist-006-capilla` | `public/assets/backgrounds/hist-006-capilla/` | 3 archivos RGBA; diferencia 0,033. Fuente seleccionada: `full-v3`, `l0-v2`, `l1-v2` |
| F11 | `python tools/ismv_prep.py layers art-inbox/hist-006/F11 public/assets/backgrounds/hist-006-iglesia-esteban --size 1440x2560 --depths 0.5,1` | `public/assets/backgrounds/hist-006-iglesia-esteban/` | 3 archivos RGBA; diferencia 0,025 |
| TN / TA / PA | `sprites --grid 2x3 --prefix <trio-nina|trio-adolescente|padres> --names paso1,paso2,paso3,paso4,paso5,paso6` | `public/assets/characters/hist-006/p2/<set>/` | 6 PNG por hoja, 627 × 418 por cuadro, con alfa real |
| LJE / LJF | `sprites --grid 3x2 --prefix <lj-espaldas|lj-frente> --names paso1,paso2,paso3,paso4,paso5,paso6` | `public/assets/characters/hist-006/p2/<set>/` | 6 PNG por hoja, 418 × 627 por cuadro, con alfa real |
| EP-PR1 / EP-PR2 | `sprites --grid 3x2 --prefix <esteban-pr1|esteban-pr2> --names <nombres de la tabla de entrega>` | `public/assets/characters/hist-006/esteban-predica/pr1/` y `/pr2/` | 6 PNG por hoja, 418 × 627 por cuadro, con alfa real |
| EL-J3 / EL-M3 | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/<el-j-v3|el-m-v3>.png --out public/assets/props/hist-006` | `public/assets/props/hist-006/el-j.png`, `el-m.png` | 1024 × 1536, alfa real. Originales activos guardados como `el-j-v1.png` y `el-m-v1.png` |

### QA y avisos

- Se abrieron las hojas QA de los sprites y las capas. También se generaron siete previews de caminata/predicación en `art-inbox/hist-006/_previews/fase8-*.mp4` (18 cuadros, 0,60 s cada uno).
- Los cuadros de sprites miden 418 × 627 o 627 × 418; sirven para el animatic, pero se verán blandos en pantalla completa. Para el video final, ampliar ×2 y volver a procesar.
- TA supera el umbral de cambio del 30 % en los cuadros 3 y 6 (30,2 % y 32,3 %). EP-PR1 alcanza 43,9–80,2 % en gestos grandes y EP-PR2 42,1–50,6 %. Los gestos son intencionales y se conservaron como cortes; revisar el ritmo en el plan.
- La capa lejana `l0` no registró contra `full` en los cinco fondos. Las diferencias de apilado son 0,025–0,043. La prueba de parallax con el desplazamiento por defecto deja franjas magenta en bordes de los cinco fondos; el plan debe limitar el movimiento de cámara o ampliar los fondos antes de pedir recorridos grandes. QA de capas: `art-inbox/hist-006/{F6V,F8,F9,F10/_selected-v3,F11}/_qa/`; contacto de parallax: `art-inbox/hist-006/_qa-parallax-fase8.jpg`.
- F10a necesitó tres generaciones. Se aprobó la mejor toma (`full-v3.png`), que aún incluye una joven en primer plano pese a pedir espacio libre. Las capas v2 se extrajeron de esa toma y conservan a esa joven.
- Los procesados quedan en revisión para el animatic; no se modificó la composición de Remotion ni se ejecutó `review-02`. El `plan-draft` de ajustes sigue pendiente de aprobación.

### Variante de F10 sin joven en primer plano (2026-11-26)

A petición de la persona usuaria se generó `art-inbox/hist-006/F10/full-v4.png` (981 × 1602), sin la joven en primer plano, con capas nuevas `l0-v3.png` y `l1-v3.png`. Se conservan las versiones anteriores; esta variante aún no está procesada ni copiada a `public/assets/`, a la espera de aprobación. El prompt de edición y la revisión visual están registrados en `_artes-log.md`.

### Actualización F10 — aprobada y almacenada (2026-11-27)

La persona usuaria aprobó la variante sin joven y pidió guardarla en su destino. `full-v4.png`, `l0-v3.png` y `l1-v3.png` están procesados en `public/assets/backgrounds/hist-006-capilla/` a 1440 × 2560. La fuente 981 × 1602 se ajustó con recorte centrado; `l1` conserva alfa real y el apilado se desvía 0,0273 de la referencia. El conjunto anterior se conservó en `public/assets/backgrounds/hist-006-capilla-v3/`. El aviso anterior de F10a queda resuelto para la versión activa.
