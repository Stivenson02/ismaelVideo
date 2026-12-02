# HIST-017 — Recursos (checklist v1)

**Historia:** [`vuelvo-a-caer.md`](vuelvo-a-caer.md), ajustada al **guion v1** `script-approved` (2026-12-01). **Prompts:** [`vuelvo-a-caer-prompts.md`](vuelvo-a-caer-prompts.md) · **Voz:** [`vuelvo-a-caer-voz.md`](vuelvo-a-caer-voz.md).
**Etapa:** recursos levantados el 2026-12-01. Nada está en `animatic` ni en `final`, salvo la marca y las piezas de Franco ya aprobadas (que falta procesar).
**Objetivo de entrega:** **Dios oye · Cap 2**, YouTube 16:9, para el **martes 5 de enero de 2027** (producción lista, como mínimo, el domingo 3 de enero). No se saca Eco: el capítulo se anuncia con un carrusel ([`../redes/CARRUSELES.md`](../redes/CARRUSELES.md)).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una **hoja de sprites por movimiento** y fondos separados en capas por edición de la escena completa. Dirección bíblica de [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md), con una excepción moderna solo en las escenas del presente. Reglas del programa en [`README.md`](README.md).

**Decisiones de este levantamiento (2026-12-01), para aprobar con los artes:**
- **Lienzo 1920 × 1080.** Fondos en 3:2 y con la acción en una franja central. Sin corte vertical (no hay Eco).
- **Jesús no aparece como figura** (decisión de la persona, 2026-12-01): ni silueta ni rostro. En la mirada (Lc 22:61) se muestra a Pedro frente a una luz cálida; en la orilla, el fuego, el pan, el pez y la luz del amanecer. La cita la dice el narrador.
- **Pedro con cara, nunca en silueta.** Nadie habla en cuadro: boca cerrada en todos los sprites.
- **El protagonista del presente es Franco** (Cap 2, par). Su base, su cuarto (escena y dos capas) y sus manos con el celular **ya están aprobados** (2026-11-27) y **no se piden otra vez**; solo hay que procesarlos. Sí se piden sus dos hojas (FR-S1 y FR-S2). Su ficha y el inventario viven en [`PERSONAJES.md`](PERSONAJES.md).
- **Los dos fuegos** son la imagen del capítulo: FP (patio) y FO (orilla) deben parecerse en la luz de las brasas pero no en el lugar, para que el corte entre ellos (y la pantalla dividida de T1) se lea como espejo. Es el mismo tipo de fuego (brasas bajas), no una fogata.
- **La cena (FC) no lleva figuras.** El lugar de Jesús queda vacío y con una luz suave; Pedro (PE-S1) se compone sentado junto a ese lugar.
- **El lago (FL):** el agua del centro queda despejada para componer a Pedro en plano medio (PE-S4); la barca grande con los cuatro discípulos pequeños va en el fondo.
- **La app:** solo la pantalla de **lectura** (Juan 21, versículos 15–17). La pantalla de Planes no hace falta: el guion invita a leer, no a un plan.
- **El chat de Franco** («Perdón, volví a…», que borra; y el mensaje a su mamá que termina en «Todo bien») se compone en Remotion sobre la pantalla de FRM (manos con celular). Sin nombres reales ni foto de perfil.
- **El gallo** es solo sonido. Los demás animales y el viento, también.

---

## 1. Desglose por plano

Tiempos estimados a 165 palabras por minuto, con las pausas del guion y 2 s de arranque; se ajustan con el audio real. **Total estimado: unos 6 min 40 s** con el cierre; el plan propone alargarlo con respiros (título sostenido, música, planos de la luz) hacia 7 min. Hay un evento visual (corte, cuadro de sprite, movimiento de cámara o texto) cada 3–5 s; ningún plano queda quieto más de ~8 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Ambiente (código) | Transición de salida |
|---|---|---|---|---|---|---|---|
| H1 | 0:00–0:14 | L01, L02 | Cuarto de noche. Franco, de espaldas, sentado en la cama; la luz del celular. Inserto por encima del hombro: escribe «Perdón, volví a…» y lo borra, hasta que no queda nada | Push-in lento al hombro; corte al inserto del celular | **FF**, **FR-S1** (1), **FRM**; chat en Remotion | Parpadeo suave de la luz del celular; polvo en el aire frío | Corte |
| H2 | 0:14–0:23 | L03 | Baja el celular al regazo y deja caer la cabeza. Título «Vuelvo a caer en lo mismo» | Fijo, plano más abierto | FF, FR-S1 (2–3) | Idem | **Corte a negro breve** con el título (único negro del video) |
| H3 | 0:25–0:51 | L04, L05, L06 | La maleta abierta y las botas de trabajo; el celular boca abajo sobre la cobija; la ventana al patio interior con el farol naranja | Paneo lento por el cuarto | FF (l0 y l1) | Luz naranja del farol con un leve parpadeo | Corte |
| H4 | 0:51–1:07 | L07, L08 | Franco abre el chat con su mamá: escribe un mensaje largo y lo borra; queda solo «Todo bien» | Push-in al celular (por encima del hombro) | **FRM**; chat en Remotion | Idem | Corte |
| H5 | 1:07–1:16 | L09 | Franco mira hacia la ventana; el farol naranja se vuelve un fuego de brasas | Push-in muy lento | FF, FR-S1 (4) | El farol crece y chispea | **Disolvencia de luz** (12–15 cuadros): el farol → las brasas del patio. Sin caras en el fundido |
| P1 | 1:16–1:34 | L10, L11 | La sala de la cena: la mesa con pan y copa, lámparas de aceite. Pedro, sentado junto al lugar vacío, promete con firmeza | Plano general; push-in a Pedro | **FC**, **PE-S1** (1–2) | Llamas de lámpara; polvo en la luz | Corte |
| P2 | 1:34–1:49 | L12, L13, L14 | Una luz cálida cae sobre el lugar vacío de la mesa. Pedro la mira con extrañeza y baja la vista. Cita Lc 22:32 en pantalla | Push-in lento a la luz; contraplano a Pedro | FC, PE-S1 (3–4); luz en Remotion | Partículas de luz suaves | **Elipsis por luz**: la luz se apaga y queda la noche del patio |
| P3 | 1:49–2:04 | L15, L16 | El patio del sumo sacerdote: arcos, el portal iluminado al fondo, el brasero bajo en el centro. Pedro, de lejos, llega y se sienta entre la gente | Plano general; deriva lateral al fuego | **FP**, **PE-S2** (1) | Brasas y chispas; humo bajo; el aliento frío | Corte |
| P4 | 2:04–2:32 | L17, L18, L19 | La criada, de pie junto al fuego, mira a Pedro y lo señala. Pedro, rígido, dice que no (boca cerrada). Se queda quieto | Plano/contraplano entre la criada y Pedro; push-in a Pedro | FP, **CR-S1** (1–4), PE-S2 (2–3) | Chispas hacia la cara | Corte |
| P5 | 2:32–2:49 | L20, L21, L22, L23, L24 | Otro lo reconoce; Pedro gira la cabeza (niega). Una hora después, alguien insiste. Pedro queda helado; fuera de cuadro, el gallo. Cita Lc 22:59 en pantalla | Plano medio de Pedro, fijo; paneo corto a los demás | FP, PE-S2 (4–6) | Brasas; el humo se mueve | Corte |
| P6 | 2:49–3:09 | L25, L26, L27, L28, L29 | Primer plano de Pedro, quieto, mirando hacia una luz cálida entre los arcos (no se ve a Jesús). Baja la cabeza, se lleva la mano a la boca y se aleja de espaldas, llorando. Citas Lc 22:61 y 22:62 en pantalla | Push-in muy lento a su cara; después deriva a la luz vacía | FP (l0 con el portal), **PE-S3** (1–6); luz en Remotion | La música baja casi a nada; solo las brasas | **Corte a negro breve** y a la luz del lago |
| O1 | 3:11–3:30 | L30, L31 | El lago de Galilea antes del amanecer: aguas calmadas, la barca de pesca. Pedro, cansado, con la red vacía | Plano general; push-in lento al centro | **FL**, **PE-S4** (1–2) | Ondas suaves y neblina | Corte |
| O2 | 3:30–3:41 | L32 | Al amanecer, desde la orilla alguien grita; la red se llena y no pueden sacarla | Paneo del lago a la barca | FL; red llena en Remotion (capa de red) | Ondas más fuertes; destellos en el agua | Corte |
| O3 | 3:41–3:49 | L33, L34, L35 | Pedro reconoce a alguien en la orilla (sorpresa) y se echa al agua. Cita Jn 21:7 en pantalla | Plano medio de Pedro; corte al chapuzón | FL, PE-S4 (3–4); chapoteo en Remotion | Ondas concéntricas, salpicaduras | **Corte por acción**: Pedro salta → ondas en el agua |
| O4 | 3:49–3:58 | L36, L37 | El agua quieta; Pedro sale nadando; los demás vienen en la barca con la red | Plano abierto con deriva a la orilla | FL (barca al fondo), PE-S4 (4) pequeño | Ondas y espuma | Corte |
| O5 | 3:58–4:16 | L38, L39 | La orilla: un fuego de brasas bajas, un pez sobre la rejilla y pan, un cesto; la luz del amanecer. **No hay nadie** | Paneo lento de la orilla al fuego; push-in | **FO** (l0 y l1) | Brasas, humo y chispas; el sol sube | Corte |
| O6 | 4:16–4:21 | L40, L41, L42 | El fuego y la luz crecen; Pedro llega y se sienta. Cita Jn 21:12 en pantalla | Fijo, plano más abierto | FO, **PE-S5** (1) | Chispas; luz que sube | Corte |
| O7 | 4:22–4:35 | L43–L46 | Pedro, sentado junto al fuego: baja la vista, mira hacia la luz, se entristece | Primer plano; push-in muy lento | FO, PE-S5 (1–3) | Brasas | Corte |
| O8 | 4:35–4:49 | L47–L51 | Pedro responde con firmeza y se serena. «Sígueme» en pantalla sobre la luz | Primer plano; deriva a la luz | FO, PE-S5 (4–6); textos en Remotion | La luz del amanecer crece | **Disolvencia de luz**: el amanecer → los dos fuegos |
| T1 | 4:50–5:21 | L52–L55 | Los dos fuegos, uno frente al otro, en dos mitades del cuadro: el del patio y el de la orilla. Los versículos aparecen uno a uno (Lc 22:32, Jn 21:17, Jn 21:19) | Dos deriva muy lentas en espejo | FP (l0, l1) y FO (l0, l1) en pantalla dividida; tipografía en Remotion | Brasas en las dos mitades | Corte |
| T2 | 5:21–5:43 | L56, L57 | El lago al amanecer, vacío, con la luz subiendo. La barca lejos | Deriva muy lenta | FL (l0 y l1) | Ondas lentas | Corte |
| T3 | 5:43–5:49 | L58 | La orilla con el fuego; Pedro, pequeño y de espaldas, se aleja por la playa hacia la luz | Plano general; deriva | FO, PE-S3 (6) como figura pequeña de espaldas | Brasas | **Disolvencia de luz** al cuarto |
| T4 | 5:49–6:08 | L59, L60 | El cuarto de Franco: levanta el celular; los hombros se relajan | Push-in lento | FF, **FR-S2** (1–3) | Luz fría que se entibia | Corte |
| A1 | 6:09–6:27 | L61 | Composición de «Para estos días»: el celular a un lado, con la app abierta en Juan 21, y al otro lado el título y las lecturas en texto grande | Fijo, entrada suave | **APP-1**; textos en Remotion | — | Corte |
| R1 | 6:28–6:40 | L62 | Silencio breve. El cuarto, con la luz un poco más cálida; Franco quieto, el celular en las manos. La frase remate escrita; después, «Dios oye»; el sting encima | Push-in muy lento | FF, FR-S2 (4), logo | Luz cálida que sube | Sting de ~1 s sobre el último plano, sin pantalla negra |

**Reutilización:**
- **FF** (el cuarto de Franco) abre, vuelve en T4 y cierra: es el hilo del presente.
- **FP** sirve para P3–P6 y para T1; **FO** para O5–O8, T1 y T3; **FL** para O1–O4 y T2; **FC** solo para P1–P2.
- **PE-S4** se usa en O1, O3 y O4 (separados por cortes); **PE-S5** en O6–O8.
- **FR-S1** se usa en H1, H2 y H5; **FR-S2** en T4 y R1.

---

## 2. Fichas de personaje

Se copian **sin cambios** en cada prompt donde aparece el personaje (ya están así en el documento de prompts). Son decisiones de arte, no descripciones del texto bíblico.

- **Pedro (PE):** hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
- **La criada del patio (CR):** mujer joven de unos 20 años, piel morena clara, cabello oscuro recogido bajo un pañuelo azul grisáceo, túnica sencilla color arcilla con las mangas arremangadas, cara sencilla y expresiva. Paleta: arcilla, azul grisáceo, piel cálida. Nada verde.
- **Siervos, guardias y discípulos (pintados en los fondos):** figuras pequeñas con caras sencillas, sin ficha propia.
- **Jesús:** no se dibuja. Se sugiere con luz, fuego, pan y pez.
- **Franco (protagonista del presente en este capítulo):** su ficha visual y la de su cuarto están en [`PERSONAJES.md`](PERSONAJES.md) y se copian de ahí sin cambios. No se repiten aquí para que no haya dos versiones.

---

## 3. Inventario y estado

Auditoría de `public/assets/` y `art-inbox/` del 2026-12-01.

| ID | Recurso | Ruta propuesta | Existe | Estado | Nota |
|---|---|---|---|---|---|
| FR | Franco: base aprobada | `characters/dios-oye/franco/base.png` | Arte fuente en `art-inbox/hist-013/characters/dios-oye/franco/base.png` | `idea` → procesar | A. **Sin prompt**: falta procesarla con `ismv_prep.py` |
| FF | El cuarto de Franco: escena y dos capas | `backgrounds/dios-oye-cuarto-franco/` | Arte fuente en `art-inbox/hist-013/backgrounds/dios-oye-cuarto-franco/` (`full.png`, `l0.png`, `l1.png`) | `idea` → procesar | A (full) y B (capas). **Sin prompt**: procesar |
| FRM | Manos de Franco con el celular (pantalla negra lisa) | `props/dios-oye/franco-manos-celular.png` | Arte fuente en `art-inbox/hist-013/props/dios-oye/franco-manos-celular.png` | `idea` → procesar | A. **Sin prompt**: procesar; Remotion pone el chat y la app sobre la pantalla |
| FR-S1 | Franco, hoja S1: mira el celular → lo baja → cabeza baja → mira a la ventana | `characters/dios-oye/franco/s1/` | No | `approved` (2026-12-01), pendiente procesar | A. De la serie |
| FR-S2 | Franco, hoja S2: celular en el regazo → lo levanta → lo mira → hombros relajados | `characters/dios-oye/franco/s2/` | No | `approved` (2026-12-01), pendiente procesar | A. De la serie |
| PE | Pedro: base | `characters/hist-017/pedro/` | No | `approved` (2026-12-01), pendiente procesar | A |
| PE-S1…S5 | Pedro: cena (S1), patio (S2), mirada y llanto (S3), barca (S4), orilla (S5) | `characters/hist-017/pedro/s1/` … `s5/` | No | `approved` (2026-12-01), pendiente procesar | A |
| CR | La criada: base + hoja S1 | `characters/hist-017/criada/` | No | `approved` (2026-12-01), pendiente procesar | A |
| FP | El patio del sumo sacerdote: escena + 2 capas | `backgrounds/hist-017-patio/` | No | `approved` (2026-12-01), pendiente procesar | A (full) y B (capas); se aceptó el desvío de 5 personas en fondo |
| FC | La sala de la cena: escena + 2 capas | `backgrounds/hist-017-cena/` | No | `approved` (2026-12-01), pendiente procesar | A (full) y B (capas) |
| FL | El lago de Galilea antes del amanecer: escena + 2 capas | `backgrounds/hist-017-lago/` | No | `approved` (2026-12-01), pendiente procesar | A (full) y B (capas) |
| FO | La orilla con el fuego de brasas: escena + 2 capas | `backgrounds/hist-017-orilla/` | No | `approved` (2026-12-01), pendiente procesar | A (full) y B (capas) |
| CHAT | Mensaje que escribe y borra; chat con su mamá | Composición en Remotion | — | `no requerido` como arte | Reutilizar el componente `Bubbles` de HIST-004, adaptado a la pantalla de FRM. Sin nombres reales ni fotos de perfil |
| APP-1 | Lectura de Juan 21 en la app | Réplica `src/video/brand/app/` → `brand/app-screens/lectura-juan-21.png` | Sí | `approved` (2026-12-01) | Arte en `art-inbox/hist-017/APP/` y copia aprobada en `public/assets/brand/app-screens/lectura-juan-21.png` |
| VOZ | Narración de la persona, 62 audios en 14 tomas | `audio/narration/17-vuelvo-a-caer-L01-…` a `-L62-remate.mp3` | No | `idea` | Guion de voz en [`vuelvo-a-caer-voz.md`](vuelvo-a-caer-voz.md) |
| MUS | Música | `audio/music/` | Parcial | `idea` | Ver §8 |
| SFX | Efectos | `audio/sfx/` | Parcial | `idea` | Ver §8 |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí | `final` | El mismo cierre de los Ecos, sobre un lienzo 16:9 |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting y la miniatura |
| TXT | Título, citas con su referencia, versículos, «Para estos días», subtítulos, frase remate y «Dios oye» | Composición en Remotion | — | `no requerido` como arte | Citas en RVR1960. Subtítulos abajo y centrados, sin tapar caras |
| PORTADA | Dos artes de portada, sin texto: Pedro ante las brasas (PORTADA-PE) y Franco en la luz (PORTADA-FR) | `concepts/dios-oye/vuelvo-a-caer/` → `social/hist-017/youtube-miniatura.png` (1280 × 720) y `social/hist-017/app-portada.png` (1920 × 1080) | No | `approved` (2026-12-01) | C. Ambas opciones aprobadas; la persona elige cuál lleva el Cap 2. Plantilla en [`PORTADAS.md`](PORTADAS.md) |
| — | Jesús como figura, el ángel, los demás discípulos con sprite, el gallo en imagen, las ovejas | — | — | `no requerido` | Jesús, sin figura (decisión del 2026-12-01); el gallo y los animales, solo en sonido |

**Para el animatic** bastan las **14 imágenes A** nuevas (PE, CR, 4 escenas completas, FR-S1, FR-S2, PE-S1…S5, CR-S1), el procesado de las 3 piezas de Franco, APP-1 y la voz. **Para el video final** hacen falta además las 8 capas B, las hojas ampliadas ×2, música y efectos con licencia registrada, y la revisión de arte.

---

## 4. Tamaño de los fondos

Ventana del episodio: **1920 × 1080**. Estimación conservadora de SPIKE-001: `(ventana + p·|Δ|)/s_min + 2m`, con `m = 48` y `s_min = 1`. Se calcula para la capa más exigente; **todas las capas de un fondo comparten lienzo y coordenadas**.

| Fondo | Recorrido máximo previsto | Capas (p) | Mínimo calculado | Lienzo final pedido |
|---|---|---|---|---|
| FF Cuarto de Franco | Paneo ~300 px en X (H3); push-in ×1,15 al hombro | l0 pared y ventana (0,5) · l1 cama, maleta y botas (1,0) | l1: 2316 × 1276 | **2400 × 1600** (3:2), ya aprobado |
| FP Patio | Deriva ~500 px al fuego (P3); push-in ×1,15; T1 en mitad de cuadro | l0 arcos y portal iluminado (0,3) · l1 brasero, banca y suelo (1,0) | l1: 2516 × 1256 | **3072 × 2048** (3:2) |
| FC Sala de la cena | Push-in ×1,15 al lugar vacío | l0 pared y ventana (0,5) · l1 mesa, pan, copa y cojines (1,0) | l1: 2316 × 1276 | **2400 × 1600** (3:2) |
| FL Lago | Paneo ~600 px en X (O2); deriva a la orilla (O4) | l0 cielo y orilla lejana (0,3) · l1 barca y agua cercana (1,0) | l1: 2616 × 1256 | **2880 × 1920** (3:2) |
| FO Orilla | Paneo ~500 px en X a las brasas (O5); push-in ×1,15 | l0 cielo y lago (0,3) · l1 guijarros, fuego, pez y pan (1,0) | l1: 2516 × 1256 | **2880 × 1920** (3:2) |

- **Resolución:** los generadores suelen dar 3:2 a 1536 × 1024. Llegar a 3072 × 2048 es ampliar ×2, que es el límite antes de que el arte se ablande. Si el generador permite ampliar, que lo haga; si no, la preproducción escala con `layers --size`. Si una imagen llega por debajo de ~1500 px de ancho, queda como guía y se regenera.
- Las zonas transparentes de `l1` van en **verde** `#00FF00` en FP, FC, FL y FO (sin vegetación verde saturada) y en **magenta** `#FF00FF` en FF si el cuarto lleva alguna planta.
- **Personajes:** las bases en 2:3 a la mayor resolución. En 16:9 una figura de medio cuerpo ocupa unos 900 px de alto; en las hojas, ampliar ×2 para que cada cuadro pase de ~1000 px.

---

## 5. Personajes animados: método y hojas

1. Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Con `$ismv-artes` todo el lote se genera de corrido y se aprueba al final; si la persona rechaza una base, se regeneran sus hojas.
2. Cada movimiento es una **hoja de sprites** con todos sus cuadros, incluidos los parpadeos. Remotion cambia los cuadros a 12 fps y sostiene con respiración.
3. **Nadie habla en cuadro:** Pedro, la criada y Franco tienen la boca cerrada. Las citas las dice el narrador.
4. Dos hojas del mismo personaje no coinciden exactamente: cada cambio de hoja cae en un corte (ya es así en el desglose).

| Hoja | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|
| FR `sprite-s1` | 2 × 2, 2:3 | de espaldas mira el celular → lo baja al regazo → cabeza baja → mira a la ventana | H1, H2, H5 |
| FR `sprite-s2` | 2 × 2, 2:3 | celular en el regazo → lo levanta → lo mira → hombros relajados | T4, R1 |
| PE `sprite-s1` | 2 × 2, 2:3 | firme y decidido (promete) → mira hacia una luz fuera de cuadro con extrañeza → incredulidad → baja la vista pensativo | P1, P2 |
| PE `sprite-s2` | 3 × 2, 1:1 | sentado junto al fuego mirando las brasas, rígido → de reojo inquieto → miedo, se cubre con el manto → gira la cabeza (niega) → mira hacia atrás al oír el gallo → queda helado | P3, P4, P5 |
| PE `sprite-s3` | 3 × 2, 1:1 | se queda quieto mirando hacia una luz → parpadeo lento → baja la cabeza → se lleva la mano a la boca → llora con los hombros caídos → se aleja de espaldas | P6, T3 |
| PE `sprite-s4` | 2 × 2, 2:3 | en la barca cansado con la red vacía → parpadeo → mira hacia la orilla → reconocimiento y sorpresa | O1, O3, O4 |
| PE `sprite-s5` | 3 × 2, 1:1 | sentado junto al fuego de la orilla: baja la vista con vergüenza → mira hacia la luz (la pregunta) → se entristece → responde con firmeza → serenidad y alivio → mira hacia adelante | O6, O7, O8 |
| CR `sprite-s1` | 2 × 2, 2:3 | mira de frente al fuego → lo reconoce y lo señala → insiste → se cruza de brazos | P4 |

**Riesgos de continuidad** (se revisan en la aprobación del lote y en la QA de preproducción):
- **Pedro** es un personaje nuevo y debe verse como un solo hombre en sus cinco hojas; si una cara deriva, se regenera esa hoja con la base como adjunto principal. No debe parecerse a Abraham, Ismael ni a otros personajes de Ismael.
- **Franco:** que no se vea la cara es parte del diseño; si el generador la muestra, se regenera. Al aprobar FR-S1 y FR-S2, se actualiza su inventario en `PERSONAJES.md`.
- **Los dos fuegos** (FP y FO) deben mantener la misma luz de brasas, para que la pantalla dividida de T1 se lea como espejo.
- **La pantalla de FRM** tiene que salir negra, lisa y de frente, para poner encima el chat y la app. (Ya está aprobada.)
- **PE-S4 sobre FL** y **PE-S1 sobre FC** son composiciones: Pedro se coloca en el agua despejada del centro y sentado junto al lugar vacío de la mesa. Se confirma en el plan con una prueba de composición.

---

## 6. Prompts

Todos los prompts están en [`vuelvo-a-caer-prompts.md`](vuelvo-a-caer-prompts.md) (v1, formato v2), con la «Lista de generación», la ficha de la pantalla de la app y la tabla de entrega. Ese documento es la única fuente; este checklist no los repite. Lote: **24 imágenes** (14 A, 8 B, 2 C) más la pantalla APP-1, con salidas en `art-inbox/hist-017/`.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):
- **H2 → H3:** corte a negro breve con el título. Es el único negro del gancho: lo separa del cuerpo.
- **H5 → P1:** **disolvencia de luz**: el farol naranja del cuarto se vuelve el fuego del patio. No hay caras en el fundido.
- **P2 → P3:** **elipsis por luz**: la luz cálida de la cena se apaga y queda la noche del patio.
- **P4 ↔ P5:** **plano/contraplano** con corte directo entre la criada y Pedro.
- **P6 → O1:** **corte a negro breve** y a la luz del lago: es el silencio entre las dos historias.
- **O3 → O4:** **corte por acción**: Pedro salta → ondas en el agua.
- **O8 → T1:** **disolvencia de luz**: el amanecer se vuelve los dos fuegos en pantalla dividida.
- **T3 → T4:** **disolvencia de luz** de la orilla al cuarto.
- **R1:** sting de ~1 s integrado sobre el último plano, sin pantalla negra.

---

## 8. Sonido y música sugeridos

La música y los efectos los elige y baja la persona; todo lo nuevo se registra con su licencia en `docs/youtube/MUSICA.md` antes de usarse. **La cama del programa** que se eligió en el Cap 1 (M15, con M06 como alternativa) sigue siendo la base: es la identidad sonora de Dios oye.

**Música:**
- **Presente (H1–H5, T4–R1):** piano muy sobrio y espaciado, o solo un pad grave. Silencio musical en el gancho, para que mande el chat.
- **Historias (P1–T3):** la misma cama de cuerdas y piano. En P6 («miró a Pedro» y el llanto) baja casi a nada, y vuelve cálida en la orilla (O5). La luz del amanecer (O8) es el momento más abierto.

**Efectos:**

| Momento | Efecto | Fuente |
|---|---|---|
| H1–H5, T4, A1, R1 | Silencio de cuarto de noche, un zumbido lejano de ciudad | **S37** «night ambience 01» (ya elegido en el Cap 1) |
| H1, H4 | Teclas del celular al escribir y borrar | Efecto nuevo, bajo; registrar |
| P1–P2 | Una sala en silencio, el crujir suave de las lámparas | Efecto nuevo; registrar |
| P3–P6 | Fuego de brasas bajo (crepitar suave), murmullo lejano de gente y pasos en piedra | **Nuevo**: «embers crackling» y «courtyard murmur»; registrar |
| P5 | **El gallo** al cantar (solo sonido, lejano) | **Nuevo**: «rooster crow»; registrar |
| O1–O4 | Agua de lago, remos y red | **S33** (agua de una fuente) como reserva; **nuevo**: «lake water, gentle»; chapuzón nuevo |
| O5–O8 | Fuego de brasas con pez y pan: crepitar suave; pájaros del amanecer | **Nuevo**: «embers»; **S34** «amanecer» y «dawn chorus» (ya registrados) |
| R1 | Sting de marca | `ismael-outro-sting-short.wav` (existente) |

---

## 9. Bloqueos, decisiones y siguiente paso

1. **Franco:** base, cuarto y manos ya aprobados; hay que **procesarlos** (`$ismv-preproduccion`), pues siguen como arte fuente en `art-inbox/hist-013/`.
2. **Artes:** lote de 24 imágenes + APP-1 aprobado por la persona (2026-12-01). Registro e intentos en `art-inbox/hist-017/_artes-log.md`. Se acepta FPa en su tercer intento con cinco personas pequeñas al fondo (el prompt pedía tres o cuatro). APP-1 se copió a `public/assets/brand/app-screens/lectura-juan-21.png`.
3. **Voz (la persona):** grabar las 14 tomas en `/grabar/HIST-017` con la misma voz y el mismo micrófono que el Cap 1; empezar por las tomas 1, 7 y 10.
4. **Citas:** confirmar en una RVR1960 las citas marcadas en el documento del episodio antes de grabar.
5. **Música y efectos (la persona):** bajar los efectos nuevos (gallo, brasas, murmullo, lago, chapuzón, teclas) y registrarlos en `docs/youtube/MUSICA.md`.
6. **Línea de ayuda:** verificar una línea de ayuda de Colombia para la descripción antes de publicar.
7. **Catálogo e índice:** este levantamiento no toca `docs/ASSET-CATALOG.md`; se actualiza cuando lleguen y se procesen las piezas.
8. **Fechas:** guion aprobado el 2026-12-01; artes y voz en la pausa de diciembre; producción lista el domingo 3 de enero de 2027, para el martes 5.

**Siguiente paso:** `$ismv-preproduccion HIST-017` para procesar los artes aprobados. En paralelo, la persona graba y entrega la voz con [`vuelvo-a-caer-voz.md`](vuelvo-a-caer-voz.md); la hoja de animación y la sincronización de tiempos dependen de esos audios.


## Artes generados (aprobados 2026-12-01)

Lote de 24 artes aprobados: PE, CR, FPa, FCa, FLa, FOa, FR-S1/S2, PE-S1…S5, CR-S1, FPb/c, FCb/c, FLb/c, FOb/c y PORTADA-PE/FR. APP-1 aprobada y copiada a public/assets/brand/app-screens/lectura-juan-21.png. Registro por ID, rutas e intentos en `art-inbox/hist-017/_artes-log.md`. Para FPa se eligió el tercer intento y se conservó en las rutas estándar junto a sus capas; se acepta el desvío de cinco personas pequeñas en el fondo (el prompt pedía tres o cuatro). Los intentos previos se conservaron como `-v1` y `-v2`.

**Siguiente paso:** $ismv-preproduccion HIST-017. La voz sigue pendiente de grabación y entrega por la persona; preproducción puede procesar los artes y dejar anotado el trabajo de sincronización que depende de los audios.




