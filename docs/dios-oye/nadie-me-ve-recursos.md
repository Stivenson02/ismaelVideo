# HIST-013 — Recursos (checklist v1)

**Historia:** [`nadie-me-ve.md`](nadie-me-ve.md), ajustada al **guion v1** `script-approved` (2026-11-27). **Prompts:** [`nadie-me-ve-prompts.md`](nadie-me-ve-prompts.md) · **Voz:** [`nadie-me-ve-voz.md`](nadie-me-ve-voz.md).
**Etapa:** recursos levantados el 2026-11-27. Nada está en `animatic` ni en `final`, salvo lo que se reutiliza de HIST-001 y la marca.
**Objetivo de entrega:** episodio piloto de **Dios oye** (YouTube, 16:9) para el martes 12 de enero de 2027. ~~De su tramo de Génesis 21 sale después un **Eco vertical**, con su propio código.~~ **Ya no aplica (2026-12-01):** de Dios oye no se sacan Ecos; el capítulo se anuncia con un carrusel ([`../redes/CARRUSELES.md`](../redes/CARRUSELES.md)).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una **hoja de sprites por movimiento** y fondos separados en capas por edición de la escena completa. Dirección bíblica de [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md), con una excepción moderna solo en las escenas del presente. Reglas del programa en [`README.md`](README.md).

**Decisiones de este levantamiento (2026-11-27), para aprobar con los artes:**
- **Lienzo 1920 × 1080.** Los fondos se piden en 3:2 (la proporción horizontal más ancha que ofrecen los generadores) y con la acción en el centro. Los de Génesis 21 llevan además la altura del corte vertical del Eco (§4).
- **Agar se rediseña a partir de su arte de HIST-001.** Las dos imágenes de HIST-001 son piezas únicas sin hojas, y el método de capas necesita una base sobre croma. La nueva base se genera adjuntando `agar-weary-traveler-full-body.png` como **diseño del personaje** (no como referencia de estilo), para que sea la misma Agar. Lo mismo con Abraham y su arte de HIST-002.
- **Agar en Génesis 21 es la misma mujer, unos quince años mayor:** una edición de su base (AG2), no un diseño nuevo.
- **Cambio (2026-11-30, revisión del animatic, decisión de la persona):** ahora sí se ilustra C1 con Sara e Isaac, la burla de Ismael y Sara pidiéndole a Abraham que eche a la sierva (prompts, fase 8: SA, ISA, SAIS, JUEGO, DISC). Sara molesta y firme, nunca villana; bocas cerradas. Lo que sigue era la decisión anterior.
- **Sara no se dibuja aparte.** Sarai y Abram aparecen pequeños, pintados dentro del campamento, con caras sencillas. Así el foco queda en Agar y nadie se vuelve villano. En Génesis 21 la misma pintura sirve, con otra luz.
- **El ángel** es la silueta a contraluz de HIST-001, tal cual. En Génesis 21 llama «desde el cielo»: ahí no hay figura, solo luz que baja (se hace en Remotion).
- **La protagonista del presente es Iris** (decisión de la persona usuaria, 2026-11-27): la serie tiene dos protagonistas fijos, Iris y Franco, que se turnan por capítulo. Su ficha, la de su cuarto y el inventario de sus piezas viven en [`PERSONAJES.md`](PERSONAJES.md), la única fuente de su diseño. Nunca se le ve la cara de frente.
- **La app:** solo la pantalla de **lectura** (Génesis 16), que la réplica ya tiene. La de Planes no hace falta: el guion invita a leer, no a un plan.
- **Burbujas de chat y foto del grupo:** las burbujas se componen en Remotion; la foto grupal es una ilustración (FOTO) que se pone dentro de la pantalla del celular.

---

## 1. Desglose por plano

Tiempos estimados a 140 palabras por minuto, con las pausas del guion; se ajustan con el audio real de Fish. **Total estimado: unos 6 min 5 s** con el cierre. Hay un evento visual (corte, cuadro de sprite, movimiento de cámara o texto) cada 3–5 s; en un video largo el ritmo puede respirar más que en un Reel, pero ningún plano queda quieto más de ~8 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| H1 | 0:00–0:12 | L01, L02 | Cuarto de noche. El personaje, de espaldas, sentado en la cama, con la cara iluminada solo por el celular. Inserto por encima del hombro: el chat del grupo, los mensajes suben y el suyo queda sin respuesta. | Push-in lento hacia el hombro; corte al inserto del celular | **FH**, **PR-S1** (1–2), **PRM**; burbujas en Remotion | Corte |
| H2 | 0:12–0:19 | L03 | Baja el celular al regazo. Título «Siento que nadie me ve». | Fijo, plano más abierto | FH, PR-S1 (3–4) | **Corte a negro breve** con el título (único negro del video: separa el gancho del resto) |
| H3 | 0:20–0:35 | L04, inicio de L05 | La ventana de noche; el celular sobre la colcha brilla con un mensaje que no es para él. | Paneo lento por la pared | FH (l0 y l1) | Corte |
| H4 | 0:35–0:43 | resto de L05 | La foto del grupo en la pantalla: todos sonríen y el personaje sale en la orilla, cortado. | Push-in a la orilla de la foto | **FOTO** dentro de PRM | Corte |
| H5 | 0:43–0:52 | L06, inicio de L07 | Vuelve al cuarto: el personaje mira hacia la ventana. | Push-in muy lento | FH, PR-S1 (4) | **Disolvencia de luz** (12–15 cuadros): la ventana azul → el cielo del desierto |
| B1 | 0:52–1:01 | resto de L07 | El camino de Shur, enorme; Agar, pequeña, camina sola. | Plano general, deriva lateral | **FS**, **AG** (pequeña) | Corte |
| B2 | 1:01–1:17 | L08, L09 | El campamento de Abram: tiendas, Abram y Sarai pequeños a la entrada de la tienda grande. Agar al margen del cuadro, con un cántaro. | Paneo corto de la tienda a Agar | **FA**, **AG-S1** (1–2) | Corte |
| B3 | 1:17–1:26 | L10 | Agar mira de reojo hacia la tienda, con dureza; después baja la vista. | Plano medio, fijo | FA, AG-S1 (3–4) | Corte |
| B4 | 1:26–1:38 | L11 | El mismo plano: aparecen escritas, frías, «mi sierva» y «tu sierva» alrededor de Agar, que no levanta la vista. | Push-in lento | FA, AG-S1 (4); textos en Remotion | **Corte por acción**: ella se da vuelta → ya va por el desierto |
| B5 | 1:38–1:42 | L12 | Agar camina por el desierto; mira atrás; la mano al vientre. | Paneo con ella | FS, **AG-S2** | Corte |
| B6 | 1:42–1:54 | L13 | La fuente: Agar sentada junto al agua, rendida. Primero una sombra larga en el suelo; luego la silueta del ángel a contraluz. | Plano medio; tilt suave a la silueta | FS, **AG-S3** (1–2), **ÁN** | Contraplano |
| B7 | 1:54–1:59 | L14 | Agar levanta la cabeza: oye su nombre. Cita 16:8 en pantalla. | Primer plano, fijo | FS, AG-S3 (3–4) | Contraplano |
| B8 | 2:00–2:17 | L15–L17 | Agar escucha y responde (boca cerrada: la voz es del narrador). «Huyo de delante de Sarai mi señora» en pantalla. | Plano/contraplano con el ángel | FS, AG-S3 (4–6), ÁN | Corte |
| B9 | 2:17–2:30 | L18–L20 | Agar oye la promesa: alivio, la mano al vientre, lágrimas suaves. Cita 16:11 en pantalla; después, «Ismael = Dios oye». | Push-in muy lento a su cara | FS, **AG-S4** (1–2) | Corte |
| B10 | 2:30–2:52 | L21–L23 | Agar mira hacia arriba, serena, las manos al pecho. «Tú eres Dios que ve» en grande. | Plano abierto de la fuente; luz cálida que crece | FS, AG-S4 (3–4) | **Elipsis por luz**: la misma fuente pasa de día a la luz de otra mañana (14–18 cuadros, sin caras) |
| C1 | 2:54–3:13 | L24, L25 | El campamento, años después. Ismael adolescente en primer término; al fondo, Abraham, preocupado. | Paneo lento de Ismael a Abraham | FA (otra luz), **IS**, **AB-S1** | Corte |
| C2 | 3:13–3:24 | L26 | Madrugada: Abraham le pone el odre al hombro a Agar; se miran; ella se da vuelta. | Plano medio de los dos | FA (luz de madrugada), **DESP-S1** | **Corte por acción**: ella se va → ya camina en el desierto |
| C3 | 3:24–3:36 | L27, L28 | El desierto de Beerseba: Agar e Ismael caminan, pequeños. Agar sacude el odre: vacío. | General; luego plano medio | **FB**, **AG2-S1**, IS (pequeño) | Corte |
| C4 | 3:36–3:49 | L29 | Ismael, débil, sentado bajo el arbusto. Agar se aleja y se sienta lejos, de perfil. | Plano general que los separa en los extremos del cuadro | FB, **IS-S1** (1–2), **AG2-S2** (1–2) | Corte |
| C5 | 3:49–3:50 | L30 | Agar se cubre la cara. | Plano medio, fijo | FB, AG2-S2 (3–4) | **Corte al presente** |
| C6 | 3:51–3:57 | L31 | Iris, de espaldas en la oscuridad, la cabeza baja. | Fijo | FH, PR-S1 (3) | Corte de vuelta al desierto |
| C7 | 3:58–4:14 | L32–L34 | Ismael levanta la cabeza. La luz cambia apenas. Cita 21:17 en pantalla. | Push-in lento a Ismael | FB, IS-S1 (3–4) | Corte |
| C8 | 4:14–4:24 | L35, L36 | Luz cálida que baja desde arriba, sin figura. Agar baja las manos y alza la vista. Cita en pantalla. | Tilt de la luz hacia Agar | FB, **AG2-S3** (1–3); luz en Remotion | Corte por mirada |
| C9 | 4:24–4:38 | L37, L38 | Agar mira a un lado: **la fuente, que siempre estuvo entre las rocas**. | **Paneo de revelación** de Agar a la fuente | FB, AG2-S3 (4–6) | Corte |
| C10 | 4:38–4:49 | L39, L40 | Agar, de rodillas, le da de beber a Ismael del odre. Cita 21:20 en pantalla. | Plano medio, push-in muy lento | FB, **AGIS-S1** | **Disolvencia lenta** (sin caras superpuestas: el agua → la piedra de la fuente de Shur) |
| T1 | 4:51–5:10 | L41–L44 (+ L22 y L33) | La fuente de Shur, vacía y serena. Los versículos aparecen uno a uno: Gn 16:13, Gn 21:17, Gn 21:19. | Deriva muy lenta | FS (l0 y l1); tipografía en Remotion | Corte |
| T2 | 5:10–5:24 | L45, L46 | El desierto de Beerseba, amplio: Agar e Ismael siguen caminando, pequeños, juntos. | Plano general, deriva | FB, AG2 e IS (pequeños) | **Disolvencia de luz** al cuarto |
| T3 | 5:24–5:40 | L47, L48 | El cuarto: el personaje levanta el celular; los hombros se relajan. | Push-in lento | FH, **PR-S2** (1–3) | Corte |
| A1 | 5:41–5:54 | L49 | Composición de «Para estos días»: el celular a un lado, con la app abierta en Génesis 16, y al otro lado el título y las lecturas en texto grande. | Fijo, entrada suave | **APP-1**; textos en Remotion | Corte |
| R1 | 5:56–6:05 | L50 | Silencio breve. El cuarto, con la luz un poco más cálida; el personaje quieto, el celular en las manos. La frase remate escrita; después, «Dios oye»; el sting de Ismael encima. | Push-in muy lento | FH, PR-S2 (4), logo | Sting de ~1 s sobre el último plano, sin pantalla negra |

**Reutilización:**
- **FH** abre, vuelve en C6 y T3, y cierra: es el hilo del presente. Es también **el cuarto de toda la serie**.
- **FS** sirve para la primera historia (B1, B5–B10) y para «Lo que dice el texto» (T1). **FA** para el campamento en las dos historias, con luz distinta. **FB** para todo Génesis 21.
- **PR-S1** se usa en H1, H2, H5 y C6; **PR-S2** en T3 y R1, separados por un corte.
- **AG** (base) camina pequeña en B1; **AG2** e **IS** (bases) caminan pequeños en C3 y T2.

**El Eco vertical** (**Ya no aplica (2026-12-01):** de Dios oye no se sacan Ecos; el capítulo se anuncia con un carrusel ([`../redes/CARRUSELES.md`](../redes/CARRUSELES.md)).) Lo previsto era (viernes, con su propio código cuando entre al flujo): planos C2–C10 (unos 95 s de este montaje), recortados a 40–45 s con la frase remate del Eco. Usa las mismas capas de FA y FB, encuadradas en vertical (§4).

---

## 2. Fichas de personaje

Se copian **sin cambios** en cada prompt donde aparece el personaje (ya están así en el documento de prompts). Son decisiones de arte, no descripciones del texto bíblico.

- **Agar (Génesis 16):** mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
- **Agar (Génesis 21), AG2:** la misma mujer, unos quince años mayor: líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica.
- **Ismael (Génesis 21):** muchacho de unos 15 o 16 años, delgado y de piernas largas, piel morena cálida, cabello negro rizado y abundante con una cinta de tela color óxido en la frente, sin barba (solo una sombra de bozo), ojos oscuros; túnica corta de lino crema gastado, manto de lana azul índigo apagado cruzado sobre un hombro, faja de cuerda y sandalias. Paleta: crema, índigo apagado, óxido y piel cálida. Nada verde.
- **Abraham (Génesis 21):** anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde.
- **Abram y Sarai (pintados en FA):** un hombre mayor de barba canosa con manto terracota y una mujer madura con manto azul apagado sobre la cabeza, pequeños, con caras sencillas, sin ficha propia.
- **El ángel:** la silueta a contraluz de HIST-001, sin cambios.
- **Iris (protagonista del presente en este capítulo):** su ficha visual y la de su cuarto están en [`PERSONAJES.md`](PERSONAJES.md) y se copian de ahí sin cambios. No se repiten aquí para que no haya dos versiones.

---

## 3. Inventario y estado

Auditoría de `public/assets/` del 2026-11-27.

| ID | Recurso | Ruta propuesta | Existe | Estado | Nota |
|---|---|---|---|---|---|
| ÁN | Ángel a contraluz | `characters/angel/angel-warm-backlit-silhouette.png` | Sí (1024 × 1536, alfa real) | `animatic` (de HIST-001) | Se usa tal cual, sostenido. La sombra larga en el suelo se hace en Remotion. |
| — | Agar de HIST-001 (cuerpo entero y primer plano) | `characters/agar/` | Sí | Solo **diseño de referencia** | Piezas únicas sin hojas; el primer plano es RGB compuesto. Se adjunta el cuerpo entero para generar la base AG. |
| — | Fuente de Shur de HIST-001 | `backgrounds/shur-spring/` | Sí (941 × 1672, vertical) | Solo **referencia de diseño** | Muy chica y vertical para 16:9; las capas tienen tablero opaco. Se adjunta para que FS sea el mismo lugar. |
| — | Abraham de HIST-002 | `characters/abraham/abraham-patriarch.png` | Sí (1024 × 1536, alfa) | Solo **diseño de referencia** | Se adjunta para generar AB. |
| AG | Agar (Gn 16): base + hojas S1 (campamento), S2 (huida), S3 (fuente: oye su nombre), S4 (promesa: alivio y mira arriba) | `characters/hist-013/agar/` | No | `idea` | A. |
| AG2 | Agar (Gn 21): base por edición de AG + hojas S1 (odre vacío), S2 (llora lejos), S3 (alza la vista y ve la fuente) | `characters/hist-013/agar-21/` | No | `idea` | A. |
| IS | Ismael adolescente: base + hoja S1 (bajo el arbusto) | `characters/hist-013/ismael/` | No | `idea` | A. |
| AB | Abraham: base + hoja S1 (preocupado) | `characters/hist-013/abraham/` | No | `idea` | A. |
| DESP | Abraham y Agar en la despedida: base + hoja S1 | `characters/hist-013/despedida/` | No | `idea` | A. |
| AGIS | Agar le da de beber a Ismael: base + hoja S1 | `characters/hist-013/agar-ismael/` | No | `idea` | A. |
| PR | Iris: base + hojas S1 (el chat sin respuesta) y S2 (levanta el celular) | `characters/dios-oye/iris/` | No | `idea` | A. **Carpeta de la serie**, no del episodio: se reutiliza en sus capítulos. Inventario en `PERSONAJES.md`. |
| PRM | Manos de Iris con el celular, vistas por encima del hombro (pantalla negra lisa) | `props/dios-oye/iris-manos-celular.png` | No | `idea` | A. De la serie. Remotion pone el chat, la foto o la app sobre la pantalla. |
| FOTO | Foto del grupo con Iris cortada en la orilla | `props/hist-013/foto-grupo.png` | No | `idea` | A. Caras sencillas e inventadas; Iris de perfil perdido. |
| FH | El cuarto de Iris: escena + 2 capas | `backgrounds/dios-oye-cuarto-iris/` | No | `idea` | A (full) y B (capas). De la serie: su fondo fijo. |
| FS | Camino y fuente de Shur, 16:9: escena + 2 capas | `backgrounds/hist-013-shur/` | No | `idea` | A (full) y B (capas). Mismo lugar que HIST-001, rehecho en horizontal. |
| FA | Campamento de Abram: escena + 2 capas | `backgrounds/hist-013-campamento/` | No | `idea` | A (full) y B (capas). Lienzo con la altura del Eco. |
| FB | Desierto de Beerseba con arbusto y fuente escondida: escena + 2 capas | `backgrounds/hist-013-beerseba/` | No | `idea` | A (full) y B (capas). Lienzo con la altura del Eco. La fuente va pintada pequeña entre rocas, a la derecha: se descubre con un paneo. |
| CHAT | Burbujas del grupo | Composición en Remotion | — | `no requerido` como arte | Reutilizar el componente `Bubbles` de `src/video/episodes/juda-tamar/Composition.tsx` (HIST-004), adaptado a la pantalla de PRM. Sin nombres reales, sin fotos de perfil reales. |
| APP-1 | Lectura de Génesis 16 en la app | Réplica `src/video/brand/app/` → `brand/app-screens/lectura-genesis-16.png` | No | `idea` | Mockup en código, no imagen de IA. Ficha en los prompts. |
| VOZ | Narración Fish en 50 audios | `audio/narration/13-nadie-me-ve-L01-…` a `-L50-remate.mp3` | No | `idea` | Guion de voz en [`nadie-me-ve-voz.md`](nadie-me-ve-voz.md). Antes, la prueba de 2 o 3 voces con L01–L03: la voz queda fija para la serie. |
| MUS | Música | `audio/music/` | Parcial | `idea` | Ver §8. |
| SFX | Efectos | `audio/sfx/` | Parcial | `idea` | Ver §8. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí | `final` | El mismo cierre de los Ecos (`IsmaelSting.tsx`), sobre un lienzo 16:9. |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting y la miniatura. |
| TXT | Título, «mi sierva» / «tu sierva», citas, «Ismael = Dios oye», versículos, «Para estos días», subtítulos, frase remate y «Dios oye» | Composición en Remotion | — | `no requerido` como arte | Las citas con su referencia (RVR1960). Subtítulos abajo y centrados, sin tapar caras. |
| PORTADA | Dos artes de portada, sin texto: Agar en la luz (PORTADA-AG) e Iris de espaldas en la luz (PORTADA-IR) | `concepts/dios-oye/nadie-me-ve/` → `social/hist-013/youtube-miniatura.png` (1280 × 720) y `social/hist-013/app-portada.png` (1920 × 1080) | No | `idea` | C. Plantilla fija del programa en [`PORTADAS.md`](PORTADAS.md): el texto, la onda y el símbolo se componen en Remotion. La persona elige cuál de los dos artes lleva el Cap 1. |
| — | Sara aparte, Isaac, la fiesta, la burla, Agar embarazada de forma visible | — | — | `no requerido` | El guion no los muestra en primer plano; se evita volver villana a Sara y se cuenta la burla solo con la voz. |

**Para el animatic** bastan las **26 imágenes A** (las escenas completas como placas fijas), la pantalla APP-1 y la voz. **Para el video final** hacen falta además las 8 capas B, las hojas ampliadas ×2, música y efectos con licencia registrada, y la revisión de arte.

---

## 4. Tamaño de los fondos

Ventana del episodio: **1920 × 1080**. Ventana del Eco (solo FA y FB): **1080 × 1920**. Estimación conservadora de SPIKE-001: `(ventana + p·|Δ|)/s_min + 2m`, con `m = 48` y `s_min = 1`. Se calcula para la capa más exigente; **todas las capas de un fondo comparten lienzo y coordenadas**.

| Fondo | Recorrido máximo previsto | Capas (p) | Mínimo calculado | Lienzo final pedido |
|---|---|---|---|---|
| FH Cuarto | Paneo ~300 px en X (H3); push-in ×1,15 al hombro | l0 pared y ventana (0,5) · l1 cama y mesa de noche (1,0) | l1: 2316 × 1276 | **2400 × 1600** (3:2) |
| FS Shur | Paneo ~600 px en X con la huida (B5); tilt ~80 px a la silueta | l0 cielo y montes (0,3) · l1 camino, rocas y fuente (1,0) | l1: 2616 × 1256 | **2880 × 1920** (3:2) |
| FA Campamento | 16:9: paneo ~300 px. Eco: ventana vertical con deriva ~80 px en Y | l0 cielo y montes (0,3) · l1 tiendas y suelo (1,0) | 16:9: 2316 × 1276 · Eco: 1176 × 2096 | **3072 × 2048** (3:2) |
| FB Beerseba | 16:9: paneo de revelación ~900 px. Eco: la revelación como tilt/paneo dentro de la ventana vertical | l0 cielo y dunas lejanas (0,3) · l1 suelo, arbusto, rocas y fuente (1,0) | 16:9: 2916 × 1276 · Eco: 1176 × 2096 | **3072 × 2048** (3:2) |

- **El corte vertical del Eco:** en un lienzo de 3072 × 2048, una ventana vertical a escala 1 mide 1152 × 2048, así que cabe con margen. Por eso la acción de FA y FB va en una **franja central** de un tercio del ancho, y la fuente de FB queda a menos de 1000 px del arbusto: el paneo de revelación también cabe en vertical.
- **Resolución:** los generadores suelen dar 3:2 a 1536 × 1024. Llegar a 3072 × 2048 es ampliar ×2, que es el límite antes de que el arte se ablande. Si el generador permite ampliar, que lo haga él; si no, la preproducción escala con `layers --size`. Si una imagen llega por debajo de ~1500 px de ancho, queda como guía y se regenera.
- Las zonas transparentes de `l1` van en **verde** `#00FF00` en FS, FA y FB (desierto sin vegetación verde: el arbusto de FB es gris y seco) y en **magenta** `#FF00FF` en FH (por si hay una planta en el cuarto). La prueba de parallax de la preproducción marca los huecos.
- **Personajes:** las bases en 2:3 a la mayor resolución. En 16:9 una figura de medio cuerpo ocupa unos 900 px de alto, así que una base de 1536 px de alto basta; en las hojas, ampliar ×2 para que cada cuadro pase de ~1000 px.

---

## 5. Personajes animados: método y hojas

1. Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Con `$ismv-artes` todo el lote se genera de corrido y se aprueba al final; si la persona rechaza una base, se regeneran sus hojas.
2. Cada movimiento es una **hoja de sprites** con todos sus cuadros, incluidos los parpadeos. Remotion cambia los cuadros a 12 fps y sostiene con respiración.
3. **Nadie habla en cuadro:** Agar, Abraham e Ismael tienen la boca cerrada. Las citas las dice el narrador.
4. Dos hojas del mismo personaje no coinciden exactamente: cada cambio de hoja cae en un corte (ya es así en el desglose).

| Hoja | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|
| AG `sprite-s1` | 2 × 2, 2:3 | mira abajo → parpadeo → de reojo con dureza → baja la vista | B2, B3, B4 |
| AG `sprite-s2` | 2 × 2, 2:3 | camina → mira atrás → mano al vientre → sigue | B5 |
| AG `sprite-s3` | 3 × 2, 1:1 | rendida, cabeza baja → parpadeo → levanta la cabeza → sorpresa → escucha → responde (boca cerrada) | B6, B7, B8 |
| AG `sprite-s4` | 2 × 2, 2:3 | alivio con lágrimas suaves → parpadeo → mira hacia arriba → serena, manos al pecho | B9, B10 |
| AG2 `sprite-s1` | 2 × 2, 2:3 | camina con el odre → lo sacude: vacío → lo baja → mira al muchacho | C3 |
| AG2 `sprite-s2` | 2 × 2, 2:3 | sentada, mira al suelo → parpadeo → se cubre la cara → hombros que tiemblan | C4, C5 |
| AG2 `sprite-s3` | 3 × 2, 1:1 | baja las manos → alza la vista → escucha → parpadeo → mira a un lado → asombro | C8, C9 |
| IS `sprite-s1` | 2 × 2, 2:3 | cabeza baja, ojos cerrados → parpadeo lento → levanta la cabeza → mira hacia arriba | C4, C7 |
| AB `sprite-s1` | 2 × 2, 2:3 | preocupado → cierra los ojos → baja la vista → parpadeo | C1 |
| DESP `sprite-s1` | 2 × 2, 2:3 | Abraham sostiene el odre → se lo pone al hombro → se miran → ella se da vuelta | C2 |
| AGIS `sprite-s1` | 2 × 2, 2:3 | acerca el odre → él bebe → ella le pone la mano en la cabeza → se miran con alivio | C10 |
| PR `sprite-s1` | 2 × 2, 2:3 | mira el celular → baja el celular al regazo → cabeza baja → mira a la ventana | H1, H2, H5, C6 |
| PR `sprite-s2` | 2 × 2, 2:3 | celular en el regazo → lo levanta → lo mira → hombros relajados | T3, R1 |

**Riesgos de continuidad** (se revisan en la aprobación del lote y en la QA de preproducción):
- **Agar en HIST-001 y en HIST-013:** la base AG se genera con el arte de HIST-001 adjunto, pero no saldrá idéntica. Es aceptable: es otro programa y otro formato. Lo importante es que AG, AG2 y sus hojas coincidan entre sí.
- **AG2 frente a AG:** AG2 es una edición de AG; si el generador redibuja de más, se pide de nuevo con edición por zonas (cara y vestuario).
- **Las parejas (DESP, AGIS):** son bases nuevas con las dos bases adjuntas. Si una cara no se parece, se regenera con la base de ese personaje como adjunto principal.
- **PR, Iris:** que no se vea la cara es parte del diseño; si el generador la muestra, se regenera. Al aprobarla, se actualiza su inventario en `PERSONAJES.md`.
- **La pantalla de PRM** tiene que salir negra, lisa y de frente, para poner encima el chat, la foto o la app.

---

## 6. Prompts

Todos los prompts están en [`nadie-me-ve-prompts.md`](nadie-me-ve-prompts.md) (v1, formato v2), con la «Lista de generación», la ficha de la pantalla de la app y la tabla de entrega. Ese documento es la única fuente; este checklist no los repite. Lote: **36 imágenes** (26 A, 8 B, 2 C) más la pantalla APP-1, con salidas en `art-inbox/hist-013/`.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):
- **H2 → H3:** corte a negro breve con el título del episodio. Es el único negro: separa el gancho del cuerpo, como un capítulo.
- **H5 → B1:** **disolvencia de luz**: el azul de la ventana se vuelve el cielo del desierto. No hay caras en los dos planos.
- **B4 → B5:** **corte por acción**: Agar se da vuelta en el campamento → ya camina por el desierto.
- **B6 ↔ B7 ↔ B8:** **plano/contraplano** con corte directo entre Agar y la silueta del ángel.
- **B10 → C1:** **elipsis por luz** sobre el mismo encuadre: «Pasaron los años». Sin caras en el fundido.
- **C2 → C3:** **corte por acción**: ella se da vuelta → camina por Beerseba.
- **C5 → C6 → C7:** **corte al presente y de vuelta**: el llanto de Agar rima con el personaje de hoy. Corte seco, sin disolvencia, para que no se mezclen las caras.
- **C8 → C9:** **corte por mirada**: Agar mira a un lado → el paneo descubre la fuente.
- **C10 → T1:** disolvencia lenta del agua del odre a la piedra de la fuente de Shur (sin caras superpuestas).
- **T2 → T3:** disolvencia de luz del desierto al cuarto.
- **R1:** sting de ~1 s integrado sobre el último plano, sin pantalla negra.

---

## 8. Sonido y música sugeridos

La música y los efectos los elige y baja la persona; todo lo nuevo se registra con su licencia en `docs/youtube/MUSICA.md` antes de usarse.

**Música:** un video de 6 minutos necesita una cama larga o dos pistas que se encadenen.
- **Presente (H1–H5, C6, T3–R1):** piano muy sobrio y espaciado, o solo un pad grave. Silencio musical en el gancho, para que mande el chat.
- **Historias (B1–T2):** una pista de cuerdas y piano, contemplativa, con un instrumento de Oriente Medio suave (oud o ney) si se encuentra con licencia clara. **M15** («autumn memory», ya registrada) sirve de base; **M06** («Melodic Piano») como alternativa.
- **Momentos:** la música baja casi a nada en «Y lloró» (C5) y vuelve, cálida, en «Y oyó Dios» (C7).
- **Es la cama del programa:** la que se elija aquí puede quedar como identidad sonora de Dios oye.

**Efectos:**

| Momento | Efecto | Fuente |
|---|---|---|
| H1–H5, C6, T3, R1 | Silencio de cuarto de noche, un zumbido lejano de ciudad | **S37** «night ambience 01» (2026-11-30, elegido por la persona); reservas: calle de noche con autos y ventilador |
| H1 | Aviso suave de mensajes del grupo; el último se queda sin respuesta | **S14** o **S13** (reutilizados, bajos) |
| B1, B5, C3, T2 | Viento del desierto | **S32** (viento, viento noche; 2026-11-30) o **S06** «sonido de viento» (ya existía) |
| B6–B10, T1 | Agua de la fuente | **S33** «agua de una fuente» (2026-11-30); «olas del mar» solo como reserva |
| C2 | Madrugada en el campamento: tela de tienda, un pájaro lejano | **S34** «amanecer» y «dawn chorus», más **S38** «canvas tent» para la tela (2026-11-30) |
| C3 | El odre vacío que se sacude | **S36** botellas y vasos como sustituto (2026-11-30): elegir el más sordo y bajarle los agudos |
| C9–C10 | El agua que aparece y llena el odre | **S35** agua en vaso (2026-11-30), con los agudos bajos para que suene a cuero |
| R1 | Sting de marca | `ismael-outro-sting-short.wav` (existente) |

---

## 9. Bloqueos, decisiones y siguiente paso

**Artes de redes:** R1–R5 del carrusel de HIST-013 aprobados por la persona usuaria el 2026-12-01 y copiados a `public/assets/concepts/dios-oye/nadie-me-ve/redes/`. Registro de generación y aprobación: [`art-inbox/hist-013/_artes-log.md`](../../art-inbox/hist-013/_artes-log.md). Esta aprobación cubre los cinco artes del carrusel; el resto de los artes del episodio conserva el estado indicado abajo.

1. **Protagonistas:** fichas y lote de referencia de Iris y Franco aprobados por la persona usuaria (2026-11-27); quedan registrados en [`PERSONAJES.md`](PERSONAJES.md). La generación del lote del capítulo reutiliza las piezas de Iris ya aprobadas.
2. **Voz (la persona):** probar 2 o 3 voces de Fish con L01–L03, elegir la de la serie y generar los 50 audios. Registrar voz, fecha, plan y derechos.
3. **Citas:** confirmar en una RVR1960 las citas marcadas en el documento del episodio antes de grabar.
4. **Música y efectos (la persona):** elegir la cama del programa y bajar los efectos nuevos; registrarlos en `docs/youtube/MUSICA.md`.
5. **Artes:** lote completo generado el 2026-11-27 y pendiente de aprobación final. Revisar sobre todo que AG se parezca a la Agar de HIST-001, que AG2 sea la misma mujer mayor, que a Iris nunca se le vea la cara, que PRM tenga la pantalla negra y lisa, y comparar las capas nuevas `FH/l0-v2.png` y `FH/l1-v2.png` con las versiones aprobadas anteriores. Registro: [`art-inbox/hist-013/_artes-log.md`](../../art-inbox/hist-013/_artes-log.md).
6. **Catálogo e índice:** este levantamiento no toca `docs/ASSET-CATALOG.md`; se actualiza cuando lleguen y se procesen las piezas.

**Siguiente paso:** aprobar o pedir ajustes del lote de artes generado; en paralelo, la persona prueba las voces y genera los audios con [`nadie-me-ve-voz.md`](nadie-me-ve-voz.md). Con los artes aprobados y la voz, `$ismv-preproduccion HIST-013`.
