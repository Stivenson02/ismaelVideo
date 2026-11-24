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
| LJ, LA | Bases de Lucía joven y adulta ✋ | Todos | `idea` | A |
| F2, F1, F3, F4, F5 | Escenas por capas | P1, P3, P6–P11 | `idea` | A |
| LJ-S1, S3, S5, S6 | Hojas de Lucía joven | P1, P6, P7, P8, P9 | `idea` | A |
| LJK, LJK-S1 | Lucía joven de rodillas | P9 | `idea` | A |
| LA-S1, LA-S2, LA-S3 | Hojas de Lucía adulta (la S3 lee en el celular) | P10, P11 | `idea` | A |
| CART, BOLSO, PUERTA | Props | P8, P9, P11 | `idea` | A |
| EL-J, EL-M | El novio y el esposo (el mismo hombre, joven y maduro), con cara | P6, P10 | `idea` | A |
| Voz | 18 audios de Fish | Todos | `idea` | A |
| APP-1 | Pantalla recreada de la app de Ismael: lectura de Ezequiel 36:25-27, RV1960 (cuenta de demostración, versículo 26 resaltado) | P11 | `aprobado` (2026-11-23); `APP/lectura-ezequiel-36.png` | A |
| APP-2 | Guía «Explícame este pasaje» de la app | P11 | No hace falta (el plano solo usa APP-1) | — |
| F6, F7 | Pueblo y misa | P2, P4, P5, P7, P8c | `idea` | B |
| LJ-S2, LJ-S4 | Hojas de la rebeldía y la maleta | P3, P4, P5 | `idea` | B |
| TIA, CARTILLA | Props | P5, P8b | `idea` | B |
| BODA, COVER | Ilustración y portada guía | P10, publicación | `idea` | C |
| Música y efectos | Pistas con licencia | Todos | `idea` | A (por buscar) |

Con la prioridad A y la voz ya se puede armar el **animatic**. Los planos que dependen de la B salen con un placeholder bien visible; no se sustituye nada con imágenes inventadas.

## Cámara y lienzo

- **Lienzo de las escenas:** 1440 × 2560 (9:16), mínimo 1254 × 2120. Cálculo y reglas en el documento de prompts.
- **Movimiento:** push-in lento de 1,0 a 1,15, parallax lateral de hasta 60 px en la capa más cercana y tilt de hasta 200 px solo en F2.
- **Profundidades:** cielo y lejanías 0,3 a 0,5; plano medio 1,0; primer plano 1,3.
- **Zonas seguras (1080 × 1920):** libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Rostros y acción en el tercio central.
- **La persona narra, no habla en cuadro:** ninguna boca se anima al ritmo del audio.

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

## Resumen de bloqueos

- **Para seguir:** faltan, a mano, la voz (18 audios de Fish), la música y los sonidos. La pantalla de la app (APP-1) ya está hecha y los artes están completos. Después, `$ismv-preproduccion HIST-006` procesa los artes aprobados.
- **Animatic:** prioridad A (bases, 5 escenas, 4 hojas de Lucía joven, LJK, 3 hojas de Lucía adulta, 5 props con el novio y el esposo, y la pantalla APP-1 de la app, ya hecha) y los 18 audios de Fish.
- **Video final:** además la prioridad B y C, las hojas ampliadas ×2, la música con licencia registrada y la portada aprobada.
- **Derechos de la voz:** resueltos por la persona usuaria (decisión del 2026-11-20); se registran en [`la voz`](lucia-dios-no-me-solto-voz.md).
- **Permiso:** lo dio al mandar su testimonio; no se pide constancia (regla del 2026-11-24). Falta la confirmación de la persona que dio el testimonio ("¿así lo contarías tú?") antes de generar la voz.

Con las imágenes aprobadas y los recursos manuales pendientes resueltos, el siguiente paso es `$ismv-preproduccion HIST-006`.
