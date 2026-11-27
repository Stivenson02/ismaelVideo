# HIST-006 · Recursos (versión larga)

**Historia:** [`lucia-dios-no-me-solto.md`](lucia-dios-no-me-solto.md) · **Prompts:** [`lucia-dios-no-me-solto-prompts.md`](lucia-dios-no-me-solto-prompts.md) · **Voz:** [`lucia-dios-no-me-solto-voz.md`](lucia-dios-no-me-solto-voz.md)

**Estado:** levantamiento de recursos listo (2026-11-22), a partir del guion de la versión larga `script-approved`. **Objetivo previsto:** animatic de la larga y, después, video final.

**Orden de producción (decisión de la persona, 2026-11-22):** primero se hace la **versión larga** de YouTube y, cuando esté terminada, de ella **se sacan los Ecos**. Por eso aquí solo se piden recursos de la larga: los cortes reutilizan sus audios, sus planos y sus personajes. Lo único propio de un Eco es su cierre (frase remate y sting) y su portada.

## Auditoría de la biblioteca

Comprobado en disco el 2026-11-22: **no hay recursos de HIST-006 en `public/assets/`**. Se puede reutilizar:

| Recurso | Ruta | Estado | Uso |
|---|---|---|---|
| Referencias de estilo de testimonios | `public/assets/concepts/testimonios/estilo/` (4 PNG) | `disponible` | Adjuntar a los prompts |
| Símbolo oficial de Ismael | `public/assets/brand/ismael-symbol.png` | `disponible` | Cierre de marca y portada |
| Sting de marca de ~1 s | `public/assets/audio/sfx/ismael-outro-sting-short.wav` | `disponible` | Cierre; lo usa `src/video/brand/IsmaelSting.tsx` |
| Referencia del carrito | `art-inbox/hist-006/REFERENCIAS/carrito-referencia.png` | Privado, fuera de git | Solo silueta y proporciones del carrito genérico |

Todo lo demás es `idea` hasta que lleguen las imágenes y se revisen.

## Desglose por plano

Tiempos de voz de la versión larga (156 ppm), sin pausas. IDs de recursos en [`prompts`](lucia-dios-no-me-solto-prompts.md).

| Plano | Tiempo | Tramo y audios | Escena | Personaje y props | Cámara y transición |
|---|---|---|---|---|---|
| P1 | 0:00–0:05 | Gancho (L01) | F2 iglesia muy grande | LJ-S1; título en pantalla | Tilt lento hacia arriba, hasta 200 px. Corte al pasado |
| P2 | 0:05–0:19 | Antes (L02) | F6 pueblo (B) | Padres y niña dentro del arte (inventados, de espaldas) | Push-in suave. Corte |
| P3 | 0:19–0:33 | Ciudad (L03) | F1 cuadra | LJ-S4 (B) | Parallax lateral lento. Corte |
| P4 | 0:33–0:43 | Vacíos y rebeldía (L04) | F7 misa (B) | LJ-S2 (B) | Push-in. Corte seco |
| P5 | 0:43–0:53 | La tía (L05) | F7 misa (B) | TIA (B) y LJ-S2 | Dos tiempos: la tía y la respuesta. Corte seco |
| P6 | 0:53–1:20 | Novio y lejanía (L06, L07) | F4 fiesta | LJ-S3 y EL-J (el novio) | Parallax lento. Las luces se apagan con una gradación. Silencio breve |
| P7 | 1:20–1:30 | Hambre (L08) | F2 y F7 alternados | LJ-S1 reutilizada | Cortes rápidos entre puertas. Re-gancho en «Dios no estaba» |
| P8a | 1:30–1:40 | El carrito (L09) | F1 cuadra | CART | El carrito aparece de fondo en varios cortes |
| P8b | 1:40–1:58 | Otra iglesia y la cartilla (L10) | F2 iglesia muy grande | LJ-S5, CARTILLA | Push-in sobre el gesto de recibir la cartilla |
| P8c | 1:58–2:05 | Gozo y vacío (L11) | F7 (interior) | LJ-S1 | Destello cálido que se apaga |
| P8d | 2:05–2:12 | El cuarto (L12) | F3 cuarto | BOLSO | Primer plano del bolso con la cartilla asomando. Corte |
| P9 | 2:12–2:40 | Encuentro y puerta (L13, L14) | F3 cuarto | LJ-S6 (lee y llora), LJK y LJK-S1 (de rodillas), PUERTA | Entra la luz cálida con una gradación. La puerta pasa de cerrada a abierta en «una puerta se abrió». Clímax |
| P10 | 2:40–3:00 | Después y hogar (L15, L16) | F5 hogar | LA-S1, EL-M (el esposo) y BODA (C) | Salto de tiempo: la luz pasa de fría a dorada. Push-in |
| P11 | 3:00–3:16 | Mensaje y remate (L17, L18) | F5 oscurecida | LA-S3 con el celular (inserto de la app, ~6 s, con la captura APP-1) y LA-S2 junto a PUERTA (cuadro abierto) | Push-in al celular («pum») y regreso a Lucía. Silencio antes de la frase remate. Sting de ~1 s sobre el último plano |

## Inventario

| ID | Recurso | Plano | Estado | Prioridad |
|---|---|---|---|---|
| LJ, LA | Bases de Lucía joven y adulta ✋ | Todos | `animatic` (procesada y aprobada, 2026-11-25) | A |
| F2, F1, F3, F4, F5 | Escenas por capas | P1, P3, P6–P11 | `animatic` (procesada y aprobada, 2026-11-25) | A |
| LJ-S1, S3, S5, S6 | Hojas de Lucía joven | P1, P6, P7, P8, P9 | `animatic` (procesada y aprobada, 2026-11-25) | A |
| LJK, LJK-S1 | Lucía joven de rodillas | P9 | `animatic` (procesada y aprobada, 2026-11-25) | A |
| LA-S1, LA-S2, LA-S3 | Hojas de Lucía adulta (la S3 lee en el celular) | P10, P11 | `animatic` (procesada y aprobada, 2026-11-25) | A |
| CART, BOLSO, PUERTA | Props | P8, P9, P11 | `animatic` (procesada y aprobada, 2026-11-25) | A |
| EL-J, EL-M | El novio y el esposo (el mismo hombre, joven y maduro), con cara | P6, P10 | `animatic` (procesada y aprobada, 2026-11-25) | A |
| Voz | 18 audios de Fish | Todos | `animatic` (18 audios medidos, 2026-11-25) | A |
| APP-1 | Pantalla recreada de la app de Ismael: lectura de Ezequiel 36:25-27, RV1960 (cuenta de demostración, versículo 26 resaltado) | P11 | `aprobado` (2026-11-23); `APP/lectura-ezequiel-36.png` | A |
| APP-2 | Guía «Explícame este pasaje» de la app | P11 | No hace falta (el plano solo usa APP-1) | — |
| F6, F7 | Pueblo y misa | P2, P4, P5, P7, P8c | `animatic` (procesada y aprobada, 2026-11-25) | B |
| LJ-S2, LJ-S4 | Hojas de la rebeldía y la maleta | P3, P4, P5 | `animatic` (procesada y aprobada, 2026-11-25) | B |
| TIA, CARTILLA | Props | P5, P8b | `animatic` (procesada y aprobada, 2026-11-25) | B |
| BODA, COVER | Ilustración y portada guía | P10, publicación | `animatic` (procesada y aprobada, 2026-11-25) | C |
| LAH + parpadeo + 5 bocas (+ sonrisa serena, C) | Lucía de hoy narrando a cámara, en plano medio corto y con la boca sincronizada (Fase 7) | Tramos N1–N5: final de L07 (P6), L15 y L16 (P10), inicio de L17 y L18 (P11), unos 25 s con la voz real | `animatic`: arte aprobado y set procesado (2026-11-25) | B |
| Música y efectos | Pistas con licencia | Todos | `registrada` (2026-11-25) | A (por buscar) |

Con la prioridad A y la voz ya se puede armar el **animatic**. Los planos que dependen de la B salen con un placeholder bien visible; no se sustituye nada con imágenes inventadas.

## Cámara y lienzo

- **Lienzo de las escenas:** 1440 × 2560 (9:16), mínimo 1254 × 2120. Cálculo y reglas en el documento de prompts.
- **Movimiento:** push-in lento de 1,0 a 1,15, parallax lateral de hasta 60 px en la capa más cercana y tilt de hasta 200 px solo en F2.
- **Profundidades:** cielo y lejanías 0,3 a 0,5; plano medio 1,0; primer plano 1,3.
- **Zonas seguras (1080 × 1920):** libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Rostros y acción en el tercio central.
- **La persona narra y, en unos tramos, habla a cámara:** en las escenas dramatizadas ninguna boca se anima al ritmo del audio. La excepción (propuesta del 2026-11-25, la misma que se hizo en HIST-007) son los tramos N1–N5, en los que **la Lucía de hoy cuenta su historia a cámara** con la boca sincronizada. Detalle y prompts en la Fase 7 del [documento de prompts](lucia-dios-no-me-solto-prompts.md).

## Textos en pantalla

- Título, de 0 a 3 s: **«Una puerta que se abrió»**.
- **«Testimonio real · nombre cambiado · voz recreada»**, pequeño, al inicio y al final.
- La **frase remate** escrita al final, con silencio antes y el sting de ~1 s después.
- Durante el inserto de la app, pequeño: **«Pantallas de la app de Ismael»**. Reglas y dónde va en [`la historia`](lucia-dios-no-me-solto.md), «La app de Ismael en este testimonio».
- Subtítulos de la voz, con el texto del guion aprobado.
- Todo es texto compuesto en Remotion; nunca va dentro del arte.

## Música y efectos (por buscar)

Se usa el kit de [`../youtube/MUSICA.md`](../youtube/MUSICA.md) (el mismo sirve para testimonios). Una sola licencia verificada y registrada por pista antes de usarla.

| Plano | Cama sugerida | Efectos |
|---|---|---|
| P1, P7 | M05 tensión baja | — |
| P2–P5 | M15 vida cotidiana y nostalgia | S08 murmullo lejano de ciudad, S07 pasos |
| P6 | M14 noche | Música de fiesta lejana y apagada (por definir) |
| P8a–c | M04 antigüedad o misterio, muy suave | S08 |
| P8d, P9 | M07 ternura y reflexión; sube a M06 con la puerta | S09 puerta de madera suave en la apertura |
| P10 | M06 esperanza | S10 pájaros de mañana |
| P11 | M07, con silencio antes de la frase remate | Sting de marca |

## Marca y portada

- **Cierre:** sting de ~1 s y símbolo oficial integrados sobre el último plano, según `docs/DIRECCION-VISUAL.md`. No hay CTA hablado; la invitación va en el copy.
- **Portada vertical:** guía COVER (9:16, con la parte superior libre para el título). La versión final se compone en Remotion con el título y el símbolo oficial.
- Falta verificar cómo YouTube muestra la miniatura de un video vertical largo (ver `docs/youtube/FORMATO.md` §8).

## Los Ecos

Se sacan de la larga ya hecha, sin recursos nuevos. El corte propuesto, con fragmentos exactos de los audios L01 a L18, está al final de [`la voz`](lucia-dios-no-me-solto-voz.md). Un Eco necesita solo su portada y su cierre.

## Artes recibidos (2026-11-23)

La persona generó a mano las fases 1 a 3 y las dejó en Descargas. Se **copiaron** (sin moverlas) a `art-inbox/hist-006/` con el nombre de la tabla de entrega, y se comprobó que cada imagen coincidiera con su ID.

| Grupo | Archivos | Lienzo | Revisión |
|---|---|---|---|
| Bases | LJ, LA | 1024 × 1536 | Croma verde limpio, recortables |
| Personajes en prop | EL-J (y `el-j-v2` como alternativa), EL-M, TIA | 1024 × 1536 | Croma verde limpio |
| Escenas | F1 y F2 (full, l0, l1, l2); F3 a F7 (full, l0, l1) | F1 1086 × 1448 (3:4); F2 793 × 1983 (2:5); F3 a F7 941 × 1672 (9:16) | Prueba de `layers` en un directorio temporal: las capas apiladas reproducen la escena completa (diferencia de 0,023 a 0,039). Las capas `l0` no registran contra `full` porque están pintadas de nuevo: se usan sin mover |
| Props | CART, BOLSO, PUERTA (hoja 2 × 2), CARTILLA, BODA | 1024 × 1536 (BODA 941 × 1672) | Croma limpio, salvo BODA, que es una ilustración completa sin croma |

**Observaciones:**
- **Lienzos menores que el mínimo calculado** (1254 × 2120), y F1 y F2 no son 9:16. Sirven para el **animatic**; para el video final conviene ampliar ×2 en el generador. En la preproducción, F1 y F2 se procesan con un `--size` de su propia proporción para no recortarlas.
- **Aviso de la auditoría** en F1 l1, F5 l1 y F6 l1: parte de la escena tiene un color cercano al magenta (rosas y naranjas). La prueba no mostró daño, pero hay que mirar el MP4 de parallax de `ismv-preproduccion`, sobre todo las flores del balcón de F6.
- **Fase 4 completada y aprobada (2026-11-23):** LJK/base, LJ-S1 a S6, LJK-S1, LA-S1 a S3 y COVER; 12 imágenes, un intento cada una. Registro detallado, observaciones y paquete en `art-inbox/hist-006/_artes-log.md` y `HIST-006-artes.zip`. La portada usa una interpretación generada de la puerta abierta de la referencia, no una copia exacta del cuadro 4; la continuidad de los rostros se revisa al preparar los recursos. La persona aprobó el lote el 2026-11-23.

## Artes generados y aprobación (2026-11-23)

La persona aprobó los 12 artes generados el 2026-11-23: LJK/base.png; LJ/sprite-s1.png a sprite-s6.png; LJK/sprite-s1.png; LA/sprite-s1.png a sprite-s3.png; COVER/cover-guia.png. Cada imagen se generó en un intento. El registro de intentos y observaciones está en `art-inbox/hist-006/_artes-log.md`; los archivos originales, sus copias planas y el ZIP están en `art-inbox/hist-006/`. La revisión visual rápida encontró las cuadrículas y el croma limpios; conviene verificar continuidad facial en preproducción. COVER interpreta la puerta abierta de la referencia, no replica exactamente el cuadro 4.

**Revisión con herramientas (2026-11-23, `ismv_prep.py audit` y medición de cada celda):**
- **Croma:** las 11 imágenes sobre fondo verde son «fondo liso, recortable» (verde [3–7, 248–250, 3–9]).
- **Cuadrícula:** en las 10 hojas, cada figura queda completa dentro de su celda (2 × 2; la S6 es 3 × 2), con la misma escala (diferencia de alto entre cuadros de 0 a 3 %) y sin cruzar a otra celda. El corte a la cadera llega casi hasta el borde de la celda, así que entre fila y fila queda solo un margen verde de unos 17 a 27 px (el menor, en LA-S2): basta para recortar por cuadrícula con `ismv_prep.py sprites`, pero no para recortar por «huecos».
- **Tamaño:** las hojas miden 1024 × 1536 (celda de 512 × 768) y la S6 1254 × 1254 (celda de ~418 × 627). Sirven para el animatic (`ismv_prep.py sprites` avisará de que se verán blandas a pantalla completa); para el video final conviene ampliarlas ×2 (el generador no las amplió; `--scale 2` las agranda, pero más blandas).
- **Continuidad:** los rostros y el vestuario coinciden con sus bases en todas las hojas. Una diferencia: **LJK/base no lleva el bolso, pero LJK-S1 sí** (la ficha de la hoja lo incluye). La hoja se usa sola, así que no choca; si se encadena la base con la hoja, hay un salto.
- **Duplicados:** en `art-inbox/hist-006/` quedaron copias planas idénticas (`LJ-sprite-s1.png`, `LJK-base.png`, `COVER-cover-guia.png`, etc.); la referencia es la de cada carpeta.

## Fase 7 — Lucía narradora a cámara (2026-11-25)

La persona aprobó las 8 imágenes el 2026-11-25. El set quedó procesado para el animatic en `public/assets/characters/hist-006/lucia-narradora/`: base, parpadeo, cinco parches de boca y sonrisa serena, más `lucia-narradora.set.json`. El control visual está en `art-inbox/hist-006/LAH/_qa/lucia-narradora-qa.png`; los registros de generación y preproducción están en `art-inbox/hist-006/_artes-log.md`. `ismv_prep.py audit` detectó croma verde liso recortable en las 8 imágenes. Ningún cambio superó 4 %; la base estabiliza el resto del rostro y del cuerpo. El parpadeo cambia 1,8 %; las bocas, 0,4–2,3 %; la sonrisa serena, 3,9 %. Las regiones del parpadeo y de la boca limitan el cambio a ojos y zona inferior del rostro.

Las bocas A y E se actualizaron a las versiones sobrias v2 (2026-11-25). Quedaron como **`lucia-narradora-mouth-a.png` y `lucia-narradora-mouth-e.png`** del set activo, con los nombres de siempre (no hay archivos `-v2` en `public/`). Las originales (alegres) se conservaron en `art-inbox/hist-006/LAH/_v1/` (imágenes crudas) y `LAH/_v1/procesadas/` (parches y manifiesto anteriores). Comprobación del 2026-11-25: las v2 registran a menos de 1 px (la «a» dx −0,26, dy −0,30; la «e» dx 0,70, dy 0,29), cambian solo la boca y se ven sobrias: «a» a media altura sin lengua ni sonrisa, «e» apenas estirada con una fina línea de dientes. Un detalle menor: las comisuras de «a» y «e» quedan rectas y las de «entre», «o» y «f» siguen algo sonrientes, como la base; a 7–8 cambios por segundo casi no se nota.

Los tramos N1–N5 suman unos 25 s de los 2 min 52 s del video, con la voz real; sus cuadros exactos y la sincronía de boca están en la hoja de animación de la preproducción. Los archivos procesados están listos para animatic (`animatic`), no son un render final.

**Segunda revisión (2026-11-25, antes de la preproducción):**
- **Registro:** los parches se alinean con la base a menos de 1 px (correlación 0,999) y solo tocan su zona: parpadeo en los ojos (x 0,34–0,69, y 0,28–0,36), bocas en la boca y la mandíbula (el parche más grande, «a», cubre el 1,9 % del lienzo), sonrisa serena en la cara. Compuestos sobre la base, no se ven costuras.
- **Encaja en el hogar:** compuesta sobre F5 (la sala de la mañana), Lucía de hoy se ve coherente en estilo, luz y escala.
- **Boca «a» y «e», demasiado alegres:** la «a» es una boca muy abierta con la lengua a la vista y la «e» una sonrisa ancha con los dientes. Son las vocales más frecuentes, así que en frases serias («Y yo ya no lo sentía») se vería una Lucía eufórica. No es un error de croma ni de registro, es de tono. Si la persona quiere sobriedad, hay una versión más sobria de ambas prompts en `art-inbox/hist-006/COLA-FASE-7.md` («Opcional»). «entre», «o» y «f» están bien; la «f» casi no se distingue de la base, y se usa pocas veces.
- **Parpadeo:** correcto; el ojo del lado derecho del cuadro queda un poco menos definido (se lee como parpadeo, no como guiño).

## Verificación previa a la preproducción (2026-11-25)

La persona quiere confirmar que está todo antes de `$ismv-preproduccion HIST-006`.

| Qué | Estado | Detalle |
|---|---|---|
| Escenas F1 a F7 | Completas | 23 imágenes (F1 y F2 con `full` y 3 capas; F3 a F7 con `full` y 2 capas). Lienzos menores que el mínimo calculado: sirven para el animatic |
| Lucía joven (LJ, LJK) y adulta (LA) | Completas | 3 bases y 10 hojas de sprites (LJ-S1 a S6, LJK-S1, LA-S1 a S3), croma y cuadrículas revisados |
| Lucía a cámara (LAH) | Completa | 8 imágenes procesadas, con las bocas «a» y «e» en su versión sobria (v2) |
| Props | Completos | CART, CARTILLA, BOLSO, TIA, EL-J, EL-M, PUERTA y BODA |
| Portada guía y pantalla de la app | Completas | COVER (guía) y APP-1 (Ezequiel 36:25-27, «Lunes, 23 de noviembre») |
| Cada plano P1–P11 | Tiene todas sus piezas | Cruzado contra el desglose por plano |
| Marca y sting | Disponibles | `ismael-symbol.png` y `ismael-outro-sting-short.wav` |
| Voz: 18 audios de Fish | **Completa y validada (2026-11-25)** | Los 18 están en `public/assets/audio/narration/` con sus nombres y su `.words.json`. Voz «Colombiana-IA», 2 min 46,8 s de voz sin pausas. Detalle en «Voz recibida» (abajo) |
| Música | **Elegida y registrada (2026-11-25)** | M15 «autumn memory» y M16 «A Little Peril» (nuevas); M07, M10 y M06 reutilizadas de HIST-007. Registro en `docs/youtube/MUSICA.md` §6 y §9. El texto de atribución de Bensound para M07 (código nuevo de HIST-006) está guardado en `M07.txt`. El animatic puede ir sin música |
| Sonidos | **Elegidos y registrados** | S07 pasos y S08 ciudad lejana (nuevos); S09, S10, S13 y S14 de HIST-007; el sting de marca ya está |
| Confirmación de quien dio el testimonio | Pendiente | «¿Así lo contarías tú?», voz recreada o leída por ella (preguntas del documento de la historia) |
| Detalles del copy | Pendientes | Filipenses 1:6 en RVR1960, «hace diecisiete años» si se publica tarde y el enlace de la app |

## Voz recibida (2026-11-25)

La persona generó los 18 audios en Fish con la voz **«Colombiana-IA»** (nombre tal como aparece en los archivos descargados) entre las 14:59 y las 15:24. Se copiaron con los nombres de [`la voz`](lucia-dios-no-me-solto-voz.md) a `public/assets/audio/narration/` y se midieron con `ismv_prep.py voz` (modelo `small`, 30 fps).

- **Texto:** el audio coincide con el guion aprobado. Las 6 diferencias que marca la transcripción automática son de escritura, no de palabras cambiadas: «devotos» → «debotos», «devota» → «de bota» (dos veces), «a rumbas» → «arrumbas» (suenan igual), «se paró» → «separó» y «diecisiete» → «17» (la transcripción escribe la cifra). **Un solo punto por oír:** en L10 la transcripción entendió «salía» donde el guion dice «salí» («Pero un día salí hacia otra iglesia»); puede ser la voz o la transcripción.
- **Duración:** 2 min 46,8 s de voz sin pausas (el documento calculaba ~3 min 15 s a 156 palabras por minuto; la voz va a unas 183). Con las pausas entre planos el video queda en unos 2 min 55 s a 3 min.
- **Formato:** cada audio empieza en 0,00 s (sin silencio inicial) y termina con 0,4 a 0,9 s de silencio. Volumen parejo (RMS activo de −17 a −15 dBFS, diferencia de 1,7 dB) y sin recorte (pico máximo −1,5 dBFS). Es la misma voz en los 18 (el nombre es igual en todos los archivos); el tono y la interpretación no se pueden confirmar sin escucharlos.
- **Pausas:** el ritmo es corrido. L01 no marca la pausa de «…»; L13, la oración, es la que más pausas tiene (7). Si se quisiera una narración más lenta, habría que bajar la velocidad en Fish y regenerar; no es un error.
- **Tiempos con la voz real** (sin pausas): L01 0:00 · L02 0:04 · L03 0:15 · L04 0:26 · L05 0:35 · L06 0:43 · L07 0:52 · L08 1:04 · L09 1:12 · L10 1:19 · L11 1:35 · L12 1:41 · L13 1:46 · L14 2:03 · L15 2:14 · L16 2:28 · L17 2:33 · L18 2:42. La hoja de animación de la preproducción fija los cuadros definitivos.

## Plan de música y sonidos con la voz real (propuesta, 2026-11-25)

Con la duración real, la música cubre unos 3 minutos. Se **reutilizan** las pistas y sonidos que ya están en disco, registrados y con licencia de HIST-007 (misma familia sonora del canal), y se busca lo que falta. Cambio frente a la tabla de arriba: **se descarta M04** (antigüedad o misterio), que era para historias bíblicas; en P8a–c va M10 muy baja.

| Dónde va (con la voz real) | Cama | Estado |
|---|---|---|
| P1 gancho (0:00–0:04) y P8d–P9, el cuarto y el encuentro (1:41–2:13) | **M07** piano sobrio (el hilo) | Ya en disco (reutilizar). Pide un **código de atribución nuevo** de Bensound para HIST-006 |
| P2–P5, infancia, ciudad y tía (0:04–0:43) | **M15** nostalgia: «autumn memory» (38534292), piano y cuerdas, 1:28 | **Elegida y registrada (2026-11-25)** |
| P6, la fiesta (0:43–1:04) | **M16** «A Little Peril» (alanajordan), pop oscuro con voz cantada en inglés, hecha con IA | **Elegida y registrada (2026-11-25).** Solo como fiesta **lejana y apagada** (filtro paso bajo y volumen muy bajo: la letra habla de tentación y pecado y no debe entenderse); se declara como IA |
| P7–P8c, hambre, carrito, cartilla y gozo (1:04–1:41) | **M10** tristeza, muy baja | Ya en disco (reutilizar) |
| P9 «una puerta se abrió» (2:03) y P10 hogar (2:14–2:33) | **M06** esperanza; sube con la puerta | Ya en disco (reutilizar) |
| P11 mensaje y remate (2:33–2:47) | **M07**, con silencio antes de la frase remate | Ya en disco |
| Efectos | S09 puerta, S10 pájaros de mañana, S13 toque en el celular y S14 entrada a la app | De HIST-007 (reutilizar) |
| Efectos nuevos | **S07** pasos (P3, P8a): «Pasos suaves loseta» y «Pasos suaves 02». **S08** ciudad y gente lejana (P2–P3, P8a): calle de baja fidelidad, murmullo de ferry y multitud preocupada (7 s) | **Elegidos y registrados (2026-11-25)**, en `public/assets/audio/sfx/terceros/`. Conviene escuchar la calle y el ferry: la calle trae «voces y anuncios» de fondo |

**Pista de angustia (M17), en reserva:** «Minimal Dark Background Music with Creepy Piano and Heartbeat Bass» (DesiFreeMusic) no sirve como M07 (la página la describe como pista de terror y llega a 0 dBFS de pico), pero la persona la oyó como «tristeza con miedo o angustia» y se guardó el 2026-11-25 como **M17** para otros videos (`m17-angustia-creepy-piano-heartbeat-491385.mp3`). No está en el plan de HIST-006. Detalle en `docs/youtube/MUSICA.md`, §9.

## Ajustes del `review-01` (2026-11-26)

La persona usuaria vio el animatic y pidió cuatro ajustes ([`review-01`](lucia-dios-no-me-solto-review-01.md)). Sus prompts están en [`lucia-dios-no-me-solto-prompts-ajustes.md`](lucia-dios-no-me-solto-prompts-ajustes.md) (24 imágenes, una opcional). Las 23 imágenes de prioridad A quedaron aprobadas el 2026-11-26 y se procesaron para el animatic en `public/assets/`; las originales siguen en `art-inbox/hist-006/`. El registro de generaciones está en [`_artes-log.md`](../../art-inbox/hist-006/_artes-log.md) y el procesamiento en [`preproduccion`](lucia-dios-no-me-solto-preproduccion.md) §8. `LJP` (prioridad B, opcional) no se generó. La planilla de animación corregida sigue pendiente de aprobar el `plan-draft` antes de ejecutar `review-02`.

| Pieza | Para qué | Estado |
|---|---|---|
| `F6V` calle del pueblo vacía (+ `l0` de F6 reutilizada) | P2: la familia camina encima como sprites | Aprobado y procesado; fondo en `backgrounds/hist-006-pueblo-vacio/` |
| `TN`, `TA`, `PA` (ciclos de caminata de 6 cuadros) | P2: la niña de la mano, la adolescente y los padres con el hueco | Aprobados y procesados en `characters/hist-006/p2/` (sin registro contra el primer cuadro: `sprites --no-align --no-stabilize`) |
| `LJE`, `LJF` (+ `LJP` opcional) | P2: Lucía joven de espaldas y de frente, que se da la vuelta | Aprobados y procesados en `characters/hist-006/p2/`; `LJP` opcional no generado |
| `F8` interior del auditorio de la mega iglesia | P8c «gozo» (antes F7) | Aprobado y procesado; fondo en `backgrounds/hist-006-mega-interior/` |
| `F9` salón de barrio y `F10` capilla tradicional | P7 «Fui a una iglesia» y «y a otra» (antes F7 repetido) | Aprobados y procesados en `backgrounds/hist-006-iglesia-barrio/` y `backgrounds/hist-006-capilla/`. F10 salió tres veces con una joven añadida en primer plano; se editó una variante sin ella (`full-v4`, capas `l0-v3`/`l1-v3`) y esa se usa (recortada al centro a 1440 × 2560) |
| `F11` interior de la iglesia de Esteban, `EP-PR1` y `EP-PR2` (Esteban predica) | P7, destello de «y a otra…» (cruce con el Cap 1) | Aprobados y procesados; fondo en `backgrounds/hist-006-iglesia-esteban/` y hojas en `characters/hist-006/esteban-predica/` |
| `EL-J3` y `EL-M3` (novio y esposo, otro rostro) | P6a y P10b; reemplazan a `el-j.png` y `el-m.png` | Aprobados y procesados en `props/hist-006/`; los diseños anteriores se conservan como `el-j-v1.png` y `el-m-v1.png` |

**Clasificación (2026-11-27):** todo lo nuevo de esta tabla queda `animatic`, en uso en el `review-02` (P2, P6a, P7, P8c y P10b). `el-j.png` y `el-m.png` ya son los diseños nuevos; F7 sigue vigente para la misa de la tía (P4 y P5) y se dejó de usar en P7 y P8c. Resoluciones: los ciclos de caminata y las hojas de Esteban miden 418 × 627 (grupos 627 × 418) por cuadro, así que para el video final hay que ampliarlas ×2.

## Resumen de bloqueos

- **Para seguir:** la voz, los artes, la música y los sonidos están completos. El texto de atribución de Bensound para M07 con su código llegó el 2026-11-25 y está en `art-inbox/youtube/musica-licencias/M07.txt` (cada Eco necesitará un código nuevo). **La preproducción está hecha (2026-11-25):** [`lucia-dios-no-me-solto-preproduccion.md`](lucia-dios-no-me-solto-preproduccion.md) (piezas procesadas, voz medida y hoja de animación de 5158 cuadros, 2:51,9). La persona aprobó las piezas para el animatic el 2026-11-25 y el gate quedó en `ready-for-plan`; lo que sigue es `$ismv-plan HIST-006`.
- **Animatic:** prioridad A (bases, 5 escenas, 4 hojas de Lucía joven, LJK, 3 hojas de Lucía adulta, 5 props con el novio y el esposo, y la pantalla APP-1 de la app) y los 18 audios de Fish, ya completos. El animatic puede ir sin música.
- **Video final:** además la prioridad B y C, las hojas ampliadas ×2, la música con licencia registrada y la portada aprobada.
- **Derechos de la voz:** resueltos por la persona usuaria (decisión del 2026-11-20); se registran en [`la voz`](lucia-dios-no-me-solto-voz.md).
- **Permiso:** lo dio al mandar su testimonio; no se pide constancia (regla del 2026-11-24). Falta la confirmación de la persona que dio el testimonio ("¿así lo contarías tú?") antes de generar la voz.

Con el gate en `ready-for-plan`, el siguiente paso es `$ismv-plan HIST-006`.
