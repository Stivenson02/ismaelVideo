# HIST-007 · Recursos (versión larga)

**Historia:** [`esteban-dejar-de-senalar.md`](esteban-dejar-de-senalar.md) · **Prompts:** [`esteban-dejar-de-senalar-prompts.md`](esteban-dejar-de-senalar-prompts.md) · **Voz:** [`esteban-dejar-de-senalar-voz.md`](esteban-dejar-de-senalar-voz.md)

**Estado:** levantamiento de recursos listo (2026-11-22), a partir del guion de la versión larga `script-approved`; **actualizado al guion v2** (2026-11-23: cierre con cómo aconseja hoy, 24 audios, ~5 min 51 s, sin las edades de la boda y de la hija en E03). Los tiempos del desglose son estimados; la preproducción los fija con la voz grabada. **Objetivo previsto:** animatic de la larga y, después, video final.

**Orden de producción (decisión de la persona, 2026-11-22, para todos los testimonios):** primero se hace la **versión larga** de YouTube y, cuando esté terminada y aprobada, de ella **se sacan los Ecos**. Por eso aquí solo se piden recursos de la larga: los cortes reutilizan sus audios, sus planos y sus personajes. Lo único propio de un Eco es su cierre (frase remate y sting) y su portada. **Una sola voz:** la de Esteban.

**Personajes inventados, con cara (decisión del 2026-11-22):** es animación y nada es real, así que no se usan siluetas para personas (se reservan para los seres santos, Dios y los ángeles; en este video no hay ninguno). Los personajes (Esteban, su hija, su esposa, la pareja aconsejada, la familia de hoy, los nietos) se diseñan con cara y no se parecen a ninguna persona real. Los esposos anteriores de la hija y el joven de la universidad **no se dibujan**.

## Auditoría de la biblioteca

Comprobado en disco el 2026-11-22: **no hay recursos de HIST-007 en `public/assets/`** (solo la carpeta privada `art-inbox/hist-007/` con el texto). Se puede reutilizar:

| Recurso | Ruta | Estado | Uso |
|---|---|---|---|
| Referencias de estilo de testimonios | `public/assets/concepts/testimonios/estilo/` (4 PNG) | `disponible` | Adjuntar a los prompts |
| Símbolo oficial de Ismael | `public/assets/brand/ismael-symbol.png` | `disponible` | Cierre de marca y portada |
| Sting de marca de ~1 s | `public/assets/audio/sfx/ismael-outro-sting-short.wav` | `disponible` | Cierre; lo usa `src/video/brand/IsmaelSting.tsx` |
| Pantallas de la app | `public/assets/brand/app-screens/` | `final`: lectura y guía de Santiago 1, recreadas en código y aprobadas (2026-11-23) | Inserto de P18 |

Lo demás se generó y se aprobó el 2026-11-23: ver «Artes generados».

## Desglose por plano

Tiempos de voz de la versión larga (156 ppm), sin pausas. IDs de recursos en [`prompts`](esteban-dejar-de-senalar-prompts.md).

| Plano | Tiempo | Tramo y audios | Escena | Personajes y props | Cámara y transición |
|---|---|---|---|---|---|
| P1 | 0:00–0:06 | Gancho (E01) | F2 despacho | EP-S1 (con la Biblia, señala) y PAREJA-S1; título en pantalla | Push-in suave; entra el piano solo. Corte al pasado |
| P2 | 0:06–0:20 | Antes: iglesia (E02) | F1 iglesia pequeña | EJ-S1 (B; si no, la base EJ o un placeholder visible) | Push-in lento hacia la puerta. Salto de tiempo |
| P3 | 0:20–0:35 | Antes: familia (E03) | F1 iglesia pequeña | ES, CONG (B) | Parallax lateral lento; la congregación crece. Corte |
| P4 | 0:35–0:58 | Condenaba y el daño (E04, E05) | F2 despacho | EP-S1, PAREJA-S1 | Dos tiempos: la sentencia y el silencio tras «les hice daño». **Sin app** |
| P5 | 0:58–1:22 | La hija y su piano (E06) | F3 sala del pastor | HJ-S1 (cuadro 1) o HJ-S2 (B), PIANO (B) | Push-in suave; las manos en el piano de inserto. Corte seco |
| P6 | 1:22–1:37 | Casada, «ciego» (E07) | F3 sala del pastor | EP-S2 (B; si no, la base EP), BODA (C) | Luz que se apaga un poco. Corte |
| P7 | 1:37–1:53 | El rostro apagado (E08) | F3 sala del pastor | HJ-S1 (cuadros 1 a 4, con menos color cada vez) | Una sombra que crece en la pared (efecto de Remotion). Se calla el piano |
| P8 | 1:53–2:18 | Llanto y apoyo (E09, E10) | F3 sala del pastor | EP-S3, HJ-S1 (cuadros 5 y 6), ES (ES-S1 en B) | La luz pasa de fría a cálida cuando él se sienta a su lado. Clímax 1 |
| P9 | 2:18–2:45 | Lo que tapé y las consejerías (E11, E12) | F2 despacho | EP-S4, EP-S1, PAREJA-S1, ALFOMBRA (B) | Cortes secos. Re-gancho. **Sin app** |
| P10 | 2:45–3:03 | El joven universitario (E13) | F3 sala del pastor | EP-S4 | Push-in lento. El joven no se dibuja |
| P11 | 3:03–3:24 | «No pasó» y la boda sin él (E14) | F3 sala del pastor | EP-S5 (B), BODA (C) | El piano suena lejos. Corte |
| P12 | 3:24–3:32 | El nieto (E15) | F3 sala del pastor | EP-S6 (B; si no, EP-S4) | Una sonrisa que se apaga. Corte |
| P13 | 3:32–4:04 | La casa en desorden (E16, E17) | F4 sala de la hija | NN-S1 (B), HA-S1, EP-S3 | Luz fría; la puerta y la sala desordenada. Silencio breve |
| P14 | 4:04–4:25 | «No la condené: la comprendí» (E18) | F4 sala de la hija | EP-S3 (cuadros 4 a 6), HA-S1 | Entra una luz cálida pequeña (la lámpara). Corte |
| P15 | 4:25–4:46 | Dios le abre los ojos (E19) | F3 sala del pastor | EP-S7 | Una luz cálida entra por la ventana con una gradación; vuelve el piano. **Sin app** |
| P16 | 4:46–5:02 | Hoy: la familia y «oro por ese matrimonio» (E20) | F5 patio de hoy | HA-S2, FAM-S1, EP-S8 (cuadros 1 y 3; el 4, manos juntas, en «oro») | Salto de tiempo: la luz pasa a dorada. Push-in |
| P17 | 5:02–5:28 | Cómo aconseja hoy: «consulto a Dios» (E21) | F2 despacho (mañana) | EP-S8 (cuadros 1 a 3), BIBLIA (B) en el escritorio | Luz cálida de mañana. Push-in lento. Corte suave |
| P18 | 5:28–5:45 | «Leo en mis mañanas…» y las consejerías (E22) | F2 despacho (mañana) | EP-S9 y la pantalla recreada APP-1 (y APP-2), animada en vivo; después PAREJA-S2 (B; si no, PAREJA-S1 cuadro 1) y EP-S8 (cuadro 3, escucha) | **Inserto de la app, ~6 s:** push-in al celular («pum») a la captura y regreso. Vuelve la pareja del gancho: ahora él la escucha |
| P19 | 5:45–5:50 | «Yo solo seguiré el camino de Dios…» (E23) | F2 despacho (mañana) | EP-S8 (cuadros 1 y 2), BIBLIA (B) | Push-in suave. Silencio |
| P20 | 5:50–5:53 | Remate: «Ser comprensivo es algo que Dios formó en mí» (E24) | F2 despacho (mañana) | EP-S8 (cuadros 1 y 2) | Silencio antes de la frase remate. Sting de ~1 s sobre el último plano |

## Inventario

| ID | Recurso | Plano | Estado | Prioridad |
|---|---|---|---|---|
| EP, HJ, HA, ES, PAREJA, FAM | Bases de los personajes | Todos | Procesadas (2026-11-23) en `characters/hist-007/<personaje>/`; `animatic` | A |
| F2, F3, F4, F5, F1 | Escenas por capas | P1–P20 | Procesadas (2026-11-23) en `backgrounds/hist-007-*/`; `animatic` | A |
| EP-S1, S3, S4, S7, S8, S9 | Hojas de Esteban | P1, P4, P8–P10, P13–P20 | Procesadas (2026-11-23); `animatic` | A |
| HJ-S1 | Hoja de la hija joven: el rostro que se apaga (6 cuadros) | P5, P7, P8 | Procesada (2026-11-23); `animatic` | A |
| HA-S1, HA-S2 | Hojas de la hija adulta | P13, P14, P16 | Procesadas (2026-11-23); `animatic` | A |
| PAREJA-S1, FAM-S1 | Hojas de la pareja y de la familia de hoy | P1, P4, P9, P16, P18 | Procesadas (2026-11-23); `animatic` | A |
| APP-1, APP-2 | Pantallas recreadas de la app (lectura de Santiago 1:5-8 y guía), en código: `src/video/brand/app/` | P18 | `final`: aprobadas el 2026-11-23, en `public/assets/brand/app-screens/` | A |
| Voz | 24 audios de Fish («voz de locutor K») en `audio/narration/07-esteban-E##-*.mp3` | Todos | Recibidos y medidos (2026-11-23); voz de referencia para el animatic. E20 rehecho el mismo día (el primero decía el nombre real del esposo) | A |
| EJ, NN | Bases de Esteban joven y del nieto de niño | P2, P13 | Procesadas (2026-11-23); `animatic` | B |
| EP-S2, S5, S6 · PAREJA-S2 · EJ-S1 · HJ-S2 · ES-S1 · NN-S1 | Hojas de apoyo | P2, P5, P6, P8, P11–P13, P18 | Procesadas (2026-11-23); `animatic` | B |
| ALFOMBRA, BIBLIA, CONG, PIANO | Props y hojas de props | P2, P3, P5, P9, P17, P19 | Procesados (2026-11-23) en `props/hist-007/`; `animatic` | B |
| BODA, COVER | Ilustración de la boda y portada guía | P6, P11, publicación | BODA procesada en `props/hist-007/boda.png` (`animatic`); COVER queda en la bandeja hasta el cierre | C |
| Música y efectos | Pistas con licencia | Todos | `idea` | A (por buscar) |

Están todas las imágenes y los 24 audios. **La persona usuaria aprobó las piezas procesadas para el animatic el 2026-11-23**: quedan en `animatic`, no en `final`. El registro, el QA y la hoja de animación por plano están en [`preproduccion`](esteban-dejar-de-senalar-preproduccion.md).

## Cámara y lienzo

- **Lienzo de las escenas:** 1440 × 2560 (9:16), mínimo 1254 × 2120. Cálculo y reglas en el documento de prompts.
- **Movimiento:** push-in lento de 1,0 a 1,15 y parallax lateral de hasta 60 px en la capa más cercana. Sin tilt.
- **Profundidades:** cielo y lejanías 0,3 a 0,4; plano medio 1,0.
- **Zonas seguras (1080 × 1920):** libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Rostros y acción en el tercio central.
- **La persona narra, no habla en cuadro:** ninguna boca se anima al ritmo del audio.
- **Efectos de luz de Remotion (no son arte):** la sombra que crece en la pared (P7), la gradación de fría a cálida (P8, P15, P16) y la desaturación progresiva de la hija (P7).

## Textos en pantalla

- Título, de 0 a 3 s: **«Dejé de señalar»**.
- **«Testimonio real · nombre cambiado · voz recreada»**, pequeño, al inicio y al final.
- Durante el inserto de la app (P18), pequeño: **«Pantallas de la app de Ismael»**.
- Si la voz la graba la persona usuaria y no Fish, «voz recreada» se cambia por algo como «voz de otra persona».
- La **frase remate** escrita al final, con silencio antes y el sting de ~1 s después.
- Subtítulos de la voz, con el texto del guion aprobado.
- Todo es texto compuesto en Remotion; nunca va dentro del arte.

## Música y efectos (por buscar)

Se usa el kit de [`../youtube/MUSICA.md`](../youtube/MUSICA.md) (el mismo sirve para testimonios). La lista de lo que falta, con palabras para buscar, las pistas recibidas y sus licencias, está en su §8. **Elegidas (2026-11-23):**
- **M07:** «Echo of Sadness», de TURNIQUE (Bensound). Licencia gratis con un texto de crédito por video (en `art-inbox/youtube/musica-licencias/M07.txt`). Solo admite cortes y fundidos.
- **M06:** «Melodic Piano», de The_Mountain (Pixabay). Sin Content ID. Su respiración del segundo 0:27 va en el fundido a luz dorada.
- **M10:** «Bible Soundtrack (Instrumental) #17», de Misselle (Pixabay).
- **Efectos:** S09, S10, S13 y S14, de Pixabay.

**M06 y M10 están hechas con IA:** la persona usuaria decidió usarlas y declararlo. La descripción de YouTube lleva esa declaración y el crédito de Bensound, y el copy de cada Eco lleva lo mismo, con su propio código de Bensound. Lo prepara `$ismv-cerrar`.

Con esto la versión mínima de la música está completa; M15 y M05 son opcionales. Las pruebas de licencia de todas están en `art-inbox/youtube/musica-licencias/` (2026-11-23). Los archivos están en `public/assets/audio/music/` (`m07-…`, `m06-…`, `m10-…`) y `public/assets/audio/sfx/terceros/` (`s09-…`, `s10-…`, `s13-…`, `s14-…`). Están fuera de git porque sus licencias prohíben distribuirlos sueltos. **El hilo es el piano** (la hija toca el piano): una melodía sencilla, que se calla en el momento duro y vuelve al final. Una sola licencia verificada y registrada por pista antes de usarla.

| Plano | Cama sugerida | Efectos |
|---|---|---|
| P1 | M07 ternura y reflexión (piano solo, muy sobrio) | — |
| P2–P4 | M15 vida cotidiana y nostalgia | S09 puerta de madera suave |
| P5–P6 | M07, con el piano en primer plano | — |
| P7 | La cama baja hasta casi silencio; el piano se calla | — |
| P8 | M10 tristeza, muy suave | — |
| P9–P12 | M05 tensión baja y, en P11, un piano lejano | — |
| P13–P14 | M10, con la lámpara cálida al final | S09 puerta (P13) |
| P15 | Vuelve el piano de M07 y sube a M06 | — |
| P16 | M06 esperanza | S10 pájaros de mañana |
| P17–P19 | M07 ternura y reflexión, con el piano | S13 toque suave de celular y S14 entrada suave a la app (P18) |
| P20 | M07, con silencio antes de la frase remate | Sting de marca |

## Marca y portada

- **Cierre:** sting de ~1 s y símbolo oficial integrados sobre el último plano, según `docs/DIRECCION-VISUAL.md`. No hay CTA hablado; la invitación va en el copy.
- **Portada vertical:** guía COVER (9:16, con la parte superior libre para el título). La versión final se compone en Remotion con el título y el símbolo oficial.
- Falta verificar cómo YouTube muestra la miniatura de un video vertical largo (ver `docs/youtube/FORMATO.md` §8).

## Los Ecos

Se sacan de la larga ya hecha y aprobada, sin recursos nuevos, como un guion base con fragmentos exactos de los audios E01 a E24. Un Eco necesita solo su portada y su cierre. **Los Ecos no llevan la app** (decisión registrada en HIST-006).

## Artes generados (2026-11-23)

Los generó de corrido un agente de IA de la persona usuaria, con la «Lista de generación» de los prompts. **Llegaron los 48**, en `art-inbox/hist-007/` con el nombre de su Salida, y con ellos las dos pantallas de la app (`APP/`). **La persona los revisó y los aprobó el 2026-11-23.** No hay registro `_artes-log.md`: el lote se lanzó con un prompt de la persona, antes de que existiera la skill `ismv-artes`.

| Grupo | Archivos | Lienzo | Revisión |
|---|---|---|---|
| Bases | EP, HJ, HA, ES, PAREJA, FAM, EJ, NN | 1024 × 1536 (2:3) | Croma verde limpio. Esteban es calvo, delgado y trigueño, como se pidió |
| Hojas de sprites | 19: EP-S1 a S9, HJ-S1 y S2, HA-S1 y S2, ES-S1, EJ-S1, NN-S1, PAREJA-S1 y S2, FAM-S1 | 1024 × 1536 (2 × 2); EP-S3 y HJ-S1 1254 × 1254 (3 × 2) | Todas tienen franjas de croma limpias entre celdas. En cada hoja, el mismo personaje con la misma escala y la misma luz |
| Escenas | F1 a F5 (full, l0, l1) | 941 × 1672 (9:16) | Prueba de `layers` en un directorio temporal: las capas apiladas reproducen la escena completa (diferencia de 0,018 a 0,035). Las `l1` se alinean con `full` (cc de 0,95 a 0,998). Las `l0` están pintadas de nuevo y se usan sin mover, como en HIST-006 |
| Props | ALFOMBRA, BIBLIA, CONG (hoja 2 × 2), PIANO (hoja 2 × 2) | 1024 × 1536 | Croma limpio. La Biblia lleva rayas en lugar de letras |
| Ilustraciones | BODA, COVER | 941 × 1672 | Sin croma, como se pidió. En la boda, los novios se ven de espaldas |
| App | APP-1, APP-2 | 1170 × 2532 | Recreadas en código; aprobadas antes |

**Observaciones** (ninguna frena la preproducción):
- **Lienzos menores que el mínimo calculado** (1254 × 2120). Las escenas salieron a 941 × 1672, el máximo del generador en 9:16, como en HIST-006. `ismv_prep.py layers` las amplía al lienzo de 1440 × 2560 y quedan algo más blandas. Si en el render se nota, se regeneran a mayor tamaño.
- **Cuadros chicos en las hojas:** ~512 × 768 px en las de 4 cuadros y ~418 × 627 en las de 6. La preproducción avisará porque miden menos de ~1100 px de alto. Sirven para planos medios; para un primer plano, `--scale 2` (más blando) o regenerar esa hoja más grande.
- **F5 l1:** el magenta solo reemplazó el cielo de una esquina, y los árboles del jardín quedaron en el plano medio. El parallax de esa escena será leve. Si se quiere más profundidad, se regenera solo F5c.
- **El nieto cambia de pelo:** liso de niño (NN) y rizado de adolescente (FAM). Viene de los prompts, no del generador. Entre P13 y P16 pasan años, así que puede quedar así; si molesta, se regeneran NN y NN-S1 con el pelo rizado.

## Ajustes del review-01 (2026-11-24)

La persona usuaria vio el animatic `review-01` («quedó excelente, una maravilla») y pidió cinco ajustes.

**Ya hechos en el código** (se verán en el próximo render):
1. **El destello entre subtítulos.** El degradado oscuro detrás del texto se apagaba 2 cuadros entre frase y frase, y la imagen se aclaraba y se oscurecía. Ahora sube y baja suave (12 cuadros) y se queda encendido entre frases seguidas: una sola línea de iluminación.
2. **Los subtítulos ya no tapan caras.**
   - Van arriba (y 300), donde solo queda la pared o el techo.
   - En el gancho y la iglesia van en y 470, debajo del título y de la cruz.
   - En el inserto del piano van abajo, para no tapar las manos.
   - Sobre la app van abajo, en caja oscura.
3. **La música de esperanza sigue hasta el final.** Volver al piano del hilo en «cómo aconseja hoy» rompía el ánimo: ahora M06 sigue de P15 a P20, con el silencio antes del remate y la frase con la música de vuelta.

**Artes nuevos** (Fase 7 de [`prompts`](esteban-dejar-de-senalar-prompts.md), 12 imágenes para el agente de la persona):

| ID | Qué es | Dónde va |
|---|---|---|
| ESJ | La esposa joven (base) | Referencia de PJ-S1 y PJ-S2 |
| PJ-S1 | Esteban joven y su esposa recién casados | P3, «conocí a mi esposa y me casé» (694–775) |
| PJ-S2 | Los dos esperando a su hija, ella embarazada | P3, «Tiempo después nació mi hija» (776–879), con la luz cálida |
| PM-S1 | Esteban y su esposa ya mayores | P3, «Mi iglesia ya estaba bien puesta… crecía mi congregación» (880–1032), con la congregación creciendo detrás. Presenta a la esposa madura antes del llanto |
| EPH + parpadeo + 5 bocas (+ sonrisa serena, C) | Esteban de hoy narrando a cámara, en plano medio corto | Los tramos largos en los que solo sale él (abajo) |

**Esteban narra a cámara con la boca sincronizada (propuesta para aprobar con los artes).** Es el Esteban de hoy, en el despacho de la mañana, contándonos su historia como en una entrevista. Se intercala con la dramatización.

| Tramo | Cuadros | Lo que dice |
|---|---|---|
| N1 | 4079–4383 (P9) | «Pero mi corazón seguía en desacuerdo… lo dejé pasar» |
| N2 | 4453–4562 (P9) | «Quise esconderlo, y seguí condenando a los demás» |
| N3 | 4882–5272 (P10) | «Dos años más tarde… cuando lo hice, mi hija sufrió. Y pensé:»; el pensamiento sigue dramatizado |
| N4 | 8965–9225 y 9289–9682 (P17) | «Hoy, antes de dar cualquier consejo… consulto a Dios…»; la Biblia sigue de inserto |
| N5 | 10367–10503 (P20) | La frase remate, dicha a cámara; después, la sonrisa serena |

Son unos 54 s.

**La sincronía de la boca** (*lip-sync* con visemas) sale del texto del guion y de los tiempos por palabra de la voz (`*.words.json`):
- cada letra se asigna a una boca: «a» abierta; «e» e «i» estirada; «o» y «u» redonda; «f» y «v» labio en los dientes; «m», «b» y «p» cerrada; las demás consonantes, entreabierta;
- en los silencios la boca queda cerrada, y el parpadeo cae cada 3–5 s.

Es una excepción pedida por la persona para esta historia a la regla de no animar bocas.

**Hecho (2026-11-24):**
- La persona generó las 12 imágenes con su agente y las aprobó.
- Se procesaron ([`preproduccion`](esteban-dejar-de-senalar-preproduccion.md) §8).
- Se montaron P3 en cuatro tiempos y los tramos N1–N5 a cámara, con la boca sincronizada.
- Se renderizó `review-02` (detalle en el plan, «Ejecución de los ajustes del review-01»).

## Resumen de bloqueos

- **Artes:** completos y aprobados (2026-11-23). Procesados en la preproducción y aprobados para el animatic el mismo día.
- **Animatic:** gate `ready-for-plan` (2026-11-23), con la voz completa (E20 rehecho). La duración medida es de 5:51,1. Va sin música ni efectos.
- **Video final:** además, la música con licencia registrada y la portada compuesta en Remotion. Las escenas y las hojas se usan con su tamaño actual, ampliadas en la preproducción (ver «Artes generados»).
- **Diseño del personaje:** confirmado (2026-11-23): ningún personaje se parece a las personas reales.
- **Derechos de la voz:** resueltos por la persona usuaria (decisión del 2026-11-20); se registran en [`la voz`](esteban-dejar-de-senalar-voz.md).
- **Permiso:** lo dio al mandar su testimonio, y por WhatsApp dijo que se puede publicar (2026-11-24); no se pide constancia. La historia está leída y aprobada por ellos (2026-11-23).
- **Voz:** generada en Fish por la persona usuaria («voz de locutor K», 2026-11-23), completa. Falta anotar el enlace o ID de la voz y el plan.
- **Pasaje de la app:** Santiago 1:5, aprobado (2026-11-23); el texto en RVR1960 se comprobó en bolls.life al recrear las pantallas.

**Siguiente paso:** preproducción y gate hechos (2026-11-23; brief en la [ficha](esteban-dejar-de-senalar.md#preparación-para-plan--hist-007-animatic)). Plan en [`HIST-007-plan.md`](../plans/HIST-007-plan.md) (`plan-draft`); con su aprobación sigue `$ismv-ejecute HIST-007`.
