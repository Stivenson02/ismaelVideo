# HIST-010 — Recursos (checklist v1)

**Historia:** [`10-jose.md`](10-jose.md), guion v1 `script-approved` (2026-11-25). **Prompts:** [`10-jose-prompts.md`](10-jose-prompts.md) · **Voz:** [`10-jose-voz.md`](10-jose-voz.md).
**Etapa:** preproducción (2026-11-27). Las 18 piezas A (aprobadas por la persona el 2026-11-26) y la voz están procesadas en `public/assets/` y quedan en `review` hasta que la persona vea las hojas de QA y los videos: [`10-jose-preproduccion.md`](10-jose-preproduccion.md). Reel de **47,2 s** con sting.
**Objetivo de entrega:** Eco (Reel de Instagram y Short de YouTube) para diciembre. Este checklist dice qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B, con hojas ampliadas ×2) y la publicación (C).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una hoja de sprites por movimiento, fondos por escena completa + capas editadas, croma liso y preproducción con `tools/ismv_prep.py`. Dirección en [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md). Modo narrador: una sola voz, nadie habla en cuadro.

---

## 1. Desglose por plano

Tiempos estimados con la voz de [`10-jose-voz.md`](10-jose-voz.md) (121 palabras a ~165 ppm, con ~0,3 s entre audios); se ajustan con los `.words.json` reales. Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| M1 | 0–6,5 s | L01 | Sala de hoy de noche, luces de Navidad. Sobre la mesa, el pesebre de mesa con el niño y el pastor ya puestos (0–1,5 s); **la mano pone a María** (1,5–3,5 s); push-in a la caja de adornos: la figura de José, olvidada, apoyada en una esquina (3,5–6,5 s). Título **«El que siempre olvidamos»** (0–3 s). | Push-in 1,0 → 1,3 con desplazamiento hacia la caja (~150 px X, ~100 px Y) | **FM**, **FIG** (niño, María, pastor), **MANO-S1**, **CAJA** | **Match cut:** la figura de José en la caja → José en su taller (cabeza en el mismo punto y escala) |
| P2 | 6,5–9,7 s | L02 | José en su taller al atardecer, trabajando con el cepillo (cuadro 1 de S1 sostenido, respiración). Texto **«Mateo 1»**. | Push-in leve 1,0 → 1,1 | **F1** (l0, l1, l2), **JOSE-S1** (cuadro 1) | Corte |
| P3a | 9,7–12,7 s | L03 («María estaba comprometida con él.») | María en la puerta del taller, con la calle del atardecer detrás. | Fijo o paneo corto hacia la puerta (~300 px X) | **F1** (María entre l0 y l1), **MARIA** base (B: **MARIA-S1** mira a José) | Corte por mirada (María mira a la izquierda → José mira a la derecha) |
| P3b | 12,7–16,2 s | L03 («Y antes de vivir juntos, esperaba un hijo que no era suyo.») | José se detiene y deja la herramienta: mirada dolida y contenida. La música baja. | Fijo, leve push-in | **F1**, **JOSE-S1** (trabaja → se detiene → dolido → parpadeo) | Corte |
| P4a | 16,2–19,2 s | L04 («José podía avergonzarla delante de todo el pueblo.») | La calle de Nazaret de noche: vecinos que comentan en voz baja y miran de reojo, con caras sencillas, sin violencia. | Paneo lateral ~200 px | **F1-l0** sola (calle) con gradación de noche, **PUEBLO** base (B: **PUEBLO-S1**) | Corte (el murmullo se apaga) |
| P4b | 19,2–25,9 s | L04 («Pero la Biblia dice:») + **L05 cita Mt 1:19** | José solo, de noche, junto a la lámpara de aceite: mano en la frente → mira a la lámpara, decidido. Texto **Mt 1:19**. | Push-in lento 1,0 → 1,12 | **F2** (casa, noche), **LAMP** (HIST-004), **JOSE-S2** | **Fundido de la lámpara a oscuridad:** la llama baja y el cuarto se apaga |
| P5 | 25,9–31,5 s | L06 + **L07 cita Mt 1:20** | José dormido en su estera; una luz entra por la ventana y una presencia luminosa se insinúa: el ángel como silueta de luz, sin alas ni halo. Texto **Mt 1:20**. | Push-in lento 1,0 → 1,15; tilt corto hacia la ventana | **F2**, **JOSED** base, luz animada en Remotion, **ANGEL** (B) | **Barrido de luz:** la luz llena el cuadro |
| P6a | 31,5–35,8 s | L08 | José despierta, se incorpora y se sienta, decidido. Luz de mañana. | Fijo | **F2** (gradación de mañana), **JOSED-S3** | Corte |
| P6b | 35,8–39,0 s | L09 | José recibe a María en su casa, con la mano sobre su hombro. | Fijo, leve pull-out | **F2** (día), **JM** + **JM-S1** (B); en el animatic, bases **JOSE** y **MARIA** enfrentadas | Corte |
| P6c | 39,0–42,9 s | L10 | José con el niño en brazos, María a su lado. La música abre. | Push-in leve | **F2** (luz cálida), **JMN** (B: **JMN-S1** mira al niño → levanta la mirada) | **Disolvencia corta** (8–10 cuadros) al pesebre de mesa, con el niño real sobre el niño de la figura |
| M2 | 42,9–48 s | L11 + sting | La sala de hoy: la mano saca a José de la caja y lo pone junto a María. Frase remate escrita **«Ser justo no siempre es exponer; a veces, es proteger.»** Sting de ~1 s sobre el último plano. | Pull-out leve desde la caja hasta la mesa | **FM**, **FIG**, **CAJA**, **MANO-S2** (B) → **MANO-S3**, símbolo de Ismael | Sting integrado; el bucle empalma con M1 («Armamos el pesebre…») |

**Reutilización:**
- La **sala de hoy** (FM + FIG + CAJA + mano) abre y cierra el video: eso hace el bucle. Las figuras son props separados, así que la mesa sirve con y sin José.
- El **taller F1** da tres planos (P2, P3a, P3b) y su capa lejana **l0** es, sola, la calle de Nazaret de P4a (con gradación de noche).
- La **casa F2** da cinco planos (P4b a P6c); noche, mañana y luz cálida se resuelven con gradación.
- La **lámpara de aceite** de HIST-004 hace la luz de P4b y el fundido a P5; no se genera otra.
- **José** usa una base de medio cuerpo (S1, S2) y otra acostado (JOSED, S3): el paso de una a otra cae en el fundido de la lámpara, nunca en un movimiento continuo.

---

## 2. Fichas de personaje

Son decisiones de arte; el texto bíblico no describe su aspecto. Se copian **sin cambios** en cada prompt donde aparece el personaje.

### Fichas compartidas con HIST-009

- «José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.»
- «María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.»
- «El niño: recién nacido envuelto en pañales de lino color crema.»

**Bases de las que es dueño este lote** (HIST-009 las adjunta desde estas mismas rutas):

| Base | Salida | Nota |
|---|---|---|
| José | `art-inbox/hist-010/JOSE/base.png` | Medio cuerpo, tres cuartos hacia la derecha del cuadro (se puede espejar). |
| María | `art-inbox/hist-010/MARIA/base.png` | Medio cuerpo, tres cuartos hacia la izquierda del cuadro. |
| José y María con el niño | `art-inbox/hist-010/JMN/base.png` | Los tres juntos, 1:1. Sirve a HIST-009 para «José, marido de María, de la cual nació Jesús». |
| El niño | — (no hay `NINO/base.png`) | **Va siempre en brazos:** está dentro de `JMN` (y de la portada) y, en la escena de hoy, como figura del pesebre (`FIG`). No hace falta pieza aparte. |

Si la persona rechaza la base de José o de María, cambia en los dos episodios: hay que regenerar también sus hojas aquí y avisar a HIST-009.

### Otras fichas de este episodio

- **Gente del pueblo (PUEBLO):** cinco vecinos inventados de Nazaret, con caras sencillas y legibles, nunca siluetas: un hombre mayor de barba gris y turbante color arena, un hombre de barba negra y túnica parda, una mujer mayor con manto pardo oscuro, una mujer joven con velo mostaza apagado y un hombre joven con túnica ocre. Comentan en voz baja y miran de reojo; sin violencia.
- **El ángel (ANGEL):** ser santo, presencia luminosa en silueta de luz cálida blanca y dorada, sin rostro definido, sin alas ni halo ni figura humana detallada (`DIRECCION-VISUAL.md`, «Seres celestiales»).
- **Mano de hoy (MANO):** mano adulta de piel morena clara, dedos delgados y uñas cortas, con el puño de la manga de un suéter de punto color vino apagado. Persona anónima; no se ve más que la mano.
- **Figuras del pesebre de mesa (FIG):** madera tallada y pintada, de colores apagados y caras sencillas; la figura de José repite los colores de su ficha (túnica arena, faja marrón, manto azul grisáceo) para que funcione el match cut.

---

## 3. Inventario y estado

Biblioteca revisada el 2026-11-25. Carpetas y nombres exactos: [tabla de entrega](10-jose-prompts.md#tabla-de-entrega).

| ID | Recurso | Ruta en `public/assets/` | Existe | Estado | Prioridad y nota |
|---|---|---|---|---|---|
| JOSE | Base de José (medio cuerpo) + hojas **S1** noticia y **S2** decide | `characters/jose/` (`s1/`, `s2/`) | Sí (2026-11-27) | `animatic` | **A.** Compartida con HIST-009, 014, 015 y 016. Base, S1 y S2 procesadas ([preproducción](10-jose-preproduccion.md)). |
| JOSED | José dormido (base 1:1) + hoja **S3** despierta | `characters/jose/dormido/` (`s3/`) | Sí (2026-11-27) | `animatic` | **A.** Base y S3 procesadas; en pantalla va `s3-dormido`. |
| MARIA | Base de María + hoja **S1** en la puerta | `characters/maria/` (`s1/`) | Base sí (2026-11-27) | Base `animatic`; hoja `idea` | Base **A** (compartida con HIST-009, 014, 015 y 016); hoja **B**. |
| JMN | José y María con el niño (base 1:1) + hoja **S1** | `characters/jose-maria-nino/` (`s1/`) | Base sí (2026-11-27) | Base `animatic`; hoja `idea` | Base **A** (compartida con HIST-009, 014, 015 y 016); hoja **B**. |
| JM | José recibe a María (base 1:1) + hoja **S1** | `characters/jose-maria/` (`s1/`) | No | `idea` | **B.** En el animatic se usan las bases de José y María enfrentadas. |
| PUEBLO | Vecinos que murmuran (base 1:1) + hoja **S1** | `characters/hist-010/pueblo/` (`s1/`) | Base sí (2026-11-27) | Base `animatic`; hoja `idea` | Base **A**; hoja **B**. Caras sencillas, nunca siluetas. |
| ANGEL | Presencia luminosa sobre negro | `characters/angel/angel-luz-hist-010.png` | No | `idea` | **B.** Se compone como luz («screen»), sin recorte. |
| ANGEL-ref | Mensajero a contraluz (HIST-001) | `characters/angel/angel-warm-backlit-silhouette.png` | Sí (1024 × 1536, RGBA) | `disponible` (solo placeholder) | Figura humana con rasgos, más detallada que lo pedido aquí: sirve solo de placeholder del animatic, desenfocada y aclarada, o se omite y queda solo la luz. |
| FM | Sala de hoy con pesebre de mesa: full + l0 (pared, ventana, luces y árbol) + l1 (mesa y establo) | `backgrounds/hist-010-sala-navidad/` | `full` sí (2026-11-27) | `full` `animatic`; capas `idea` | full **A**; capas **B** (el animatic usa `full` como placa con push-in). Única escena con excepción moderna. |
| F1 | Taller de José al atardecer: full + l0 (calle) + l1 (taller) + l2 (banco) | `backgrounds/nazaret-taller-jose/` | Sí (2026-11-27) | `animatic` | **A** completo: María va entre l0 y l1 (en la puerta), José detrás del banco l2, y l0 se usa sola como la calle de P4a. |
| F2 | Casa de José, una habitación de noche: full + l0 (cielo por la ventana) + l1 (habitación) | `backgrounds/nazaret-casa-jose/` | `full` sí (2026-11-27) | `full` `animatic`; capas `idea` | full **A**; capas **B**. Noche, mañana y luz cálida por gradación. |
| FIG | Figuras del pesebre de mesa: niño, María, pastor, José (una hoja que se corta en cuatro) | `props/hist-010/figuras/` | Sí (2026-11-27) | `animatic` | **A.** |
| CAJA | Caja de adornos con la figura de José olvidada | `props/hist-010/caja.png` | Sí (2026-11-27) | `animatic` | **A.** La figura va de pie, apoyada, para que el match cut con José de pie funcione. |
| MANO-S1 | Mano que pone a María (gancho) | `props/hist-010/mano-s1/` | Sí (2026-11-27) | `animatic` | **A.** La figura cambia de altura entre cuadros: se corrige desplazando `baja` −14 px en Y ([preproducción §3](10-jose-preproduccion.md)). |
| MANO-S3 | Mano que pone a José junto a María (bucle) | `props/hist-010/mano-s3/` | Sí (2026-11-27) | `animatic` | **A.** Mismo fallo de altura: `baja` −22 px en Y. |
| MANO-S2 | Mano que saca a José de la caja (bucle) | `props/hist-010/mano-s2/` | No | `idea` | **B.** En el animatic: corte de la caja quieta a MANO-S3. |
| LAMP | Lámpara de aceite con la llama aparte | `props/hist-004/oil-lamp/` (1254 × 1254, RGBA + `oil-lamp.set.json`) | Sí | `animatic` (HIST-004) | Reutilizada en P4b y en el fundido a P5. Para el video final, revisar su escala frente a José. |
| VOZ | Narración Fish en 11 audios + tiempos por palabra | `audio/narration/10-jose-L01-gancho.mp3` … `-L11-remate.mp3` (+ `.words.json`) | Sí (2026-11-27, Joss) | `animatic` | **A.** Guion listo en [`10-jose-voz.md`](10-jose-voz.md): 646 caracteres, el audio más largo de 92. Citas Mt 1:19 y 1:20 en audios propios, con la misma voz. |
| MUS | Música (ver §8) | `audio/music/` | Sí | `disponible` | M15 (relato) y M18 `m18-villancico-that-christmas-176114.mp3` (sala de hoy), registradas en `docs/youtube/MUSICA.md`. |
| SFX | Efectos (ver §8) | `audio/sfx/terceros/` | Parcial | `disponible` / `idea` | Disponibles: S08, S09, S12 golpe suave, S20 (papel), S23 golpes de madera, S29 respiración dormido. Faltan (opcionales): chisporroteo de lámpara y brillo del ángel; no hay cepillo de carpintero. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí (1,00 s) | `disponible` | En uso en HIST-004 con `IsmaelSting.tsx`. |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting. |
| TXT | Título, «Mateo 1», Mt 1:19, Mt 1:20, subtítulos y frase remate | Composición en Remotion | — | `no requerido` como arte | Subtítulos fuera de las caras (arriba o abajo según el plano). |
| COVER | Portada vertical (guía) | `concepts/episodes/jose/instagram-cover-guide.png` → `social/hist-010/instagram-reel-cover.png` | No | `idea` | **C.** La guía va sin texto; título, «Mateo 1» y símbolo se componen en Remotion a 1080 × 1920. Sirve también de miniatura del Short. |
| — | María concepto antiguo | `concepts/biblical-stories/mary-quiet-strength-and-faith.png` (1254 × 1254, RGB) | Sí | `no requerido` | Diseño distinto de la ficha fija; no se usa para no mezclar dos Marías. |
| — | Ángel con figura humana, pastores vivos, Belén, viaje | — | — | `no requerido` | El guion no los muestra (los pastores solo son figuras del pesebre de mesa). |

**Para el animatic** bastan las 18 imágenes A, la lámpara de HIST-004 y la voz. **Para el video final** hacen falta además las 11 B, las hojas ampliadas ×2, música y efectos con licencia, y la revisión de arte. **Para publicar**, la portada C.

---

## 4. Lienzo de los fondos

Estimación conservadora de `SPIKE-001`: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1` (los planos solo acercan desde zoom 1). Como cada plano de un mismo fondo encuadra otra zona, el «recorrido» incluye la distancia entre los encuadres de esos planos. **Todas las capas de un fondo comparten lienzo y coordenadas.**

| Fondo | Planos y recorrido | Capas (p) | Mínimo (capa más exigente) | Pedir (proporción → lienzo final) |
|---|---|---|---|---|
| FM Sala de hoy | M1 y M2: push-in 1,0 → 1,3 hacia la caja con ~150 px en X y ~100 px en Y; pull-out leve en M2 | l0 pared, ventana, luces y árbol (0,5) · l1 mesa con el establo (1,0) | l1: 1326 × 2116 | **9:16 → 1440 × 2560** (el margen extra da densidad para el zoom 1,3) |
| F1 Taller | P2–P3: del encuadre de José (izquierda-centro) al de María (puerta) ~300 px en X, ~60 px en Y; push-in 1,0 → 1,1. P4a: l0 sola con paneo de ~200 px | l0 calle de Nazaret (0,4) · l1 taller (1,0) · l2 banco de trabajo (1,3) | l2: 1566 × 2094 | **3:4 → 1620 × 2160** |
| F2 Casa de José | P4b–P6c: de José junto a la mesa a José en la estera y a la ventana, ~150 px en X y ~300 px en Y; push-ins de hasta 1,15 | l0 cielo y techos por la ventana (0,3) · l1 habitación (1,0) | l1: 1326 × 2316 | **9:16 → 1440 × 2560** |

- El generador entrega la proporción pedida a su mayor resolución; la preproducción (`layers --size`) escala al lienzo final. Si entrega menos de la mitad del lienzo, conviene un reescalado de calidad o regenerar; un lienzo insuficiente queda como guía.
- Las capas son **ediciones de la escena completa**: quitar lo cercano y pintar lo que hay detrás, o aislar lo cercano sobre croma. Cada capa lejana sigue por detrás de la cercana, sin cortes. La prueba de parallax de la preproducción marca los huecos en magenta.
- **Croma de las capas:** verde `#00FF00` en F1 (l1, l2) y F2 (l1); **magenta `#FF00FF` en FM l1**, porque la sala tiene un árbol de Navidad verde.
- **F1 l0** se pide como una calle completa que se lee sola, porque es también el fondo de P4a.
- Personajes y props: 2:3 (José, María, manos y figuras) o 1:1 (José dormido, grupos y caja), a la mayor resolución.

---

## 5. Personajes animados: hojas de sprites

Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Cada movimiento es una **hoja** con todos sus cuadros; Remotion los cambia a 12 fps y sostiene con respiración y parpadeo. La luz no cambia dentro de una hoja: atardecer, noche, lámpara, la luz del ángel y la mañana se agregan en la animación. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte o en el fundido.

| Hoja | Prioridad | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|---|
| JOSE `sprite-s1` | A | 2 × 2, 2:3 | trabaja → se detiene → dolido → dolido (parpadeo) | P2, P3b |
| JOSE `sprite-s2` | A | 2 × 2, 2:3 | mano en la frente → mano en la barba → mira a la lámpara, decidido → parpadeo | P4b |
| JOSED `sprite-s3` | A | 2 × 2, 1:1 (celdas cuadradas) | dormido → abre los ojos → se incorpora en el codo → sentado, decidido | P6a |
| MANO `mano-s1` | A | 2 × 2, 2:3 | sostiene a María → baja → la suelta → sale | M1 |
| MANO `mano-s3` | A | 2 × 2, 2:3 | sostiene a José → baja → lo suelta → sale | M2 |
| MARIA `sprite-s1` | B | 2 × 2, 2:3 | mirada baja → mira a José → parpadeo → sostiene la mirada | P3a |
| PUEBLO `sprite-s1` | B | 2 × 2, 1:1 | comentan → susurro → miran con desaprobación → parpadeo | P4a |
| JM `sprite-s1` | B | 2 × 2, 1:1 | frente a frente → extiende la mano → mano en el hombro → parpadeo | P6b |
| JMN `sprite-s1` | B | 2 × 2, 1:1 | mira al niño → sonríe → levanta la mirada → parpadeo | P6c |
| MANO `mano-s2` | B | 2 × 2, 1:1 | asoma → toma a José → lo levanta → sale (caja vacía) | M2 |

- **Bocas:** cerradas en todos los cuadros. José no dice una palabra en el relato y el narrador es externo; no hay boca animada.
- **Resolución:** una hoja 2 × 2 de 1024 × 1536 da cuadros de 512 × 768. Para el video final se amplía ×2 en el generador; la preproducción avisa si un cuadro queda por debajo de ~1100 px de alto.
- **Manos:** la mano entra y sale del cuadro, así que la alineación automática de `sprites` puede mover la figura. Si la hoja de QA muestra que la figura salta, se procesa con `--no-stabilize` y se fija la figura con un `regions` limitado a la mano.
- **Anclaje:** lo calcula la preproducción (centro inferior de la figura) y queda en cada `*.set.json`.

---

## 6. Prompts

Todos los prompts están en [`10-jose-prompts.md`](10-jose-prompts.md) (v1, formato v2): «Lista de generación» con ID · Salida · Adjuntar · Prioridad, un bloque `text` por imagen con solo el prompt, sin aprobaciones intermedias y con la tabla de entrega. Ese documento es la única fuente; este checklist no los repite. **30 imágenes: 18 A, 11 B y 1 C.** Las 23 de generación llevan la Dirección común completa; las 7 ediciones de capas, no.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):

- **M1 → P2:** **match cut**. El push-in termina con la cabeza de la figura de José en un punto fijo; P2 abre con la cabeza de José real en ese mismo punto y escala. Requiere que la figura de `CAJA` salga de pie; si sale acostada, se usa una disolvencia corta sin rostros superpuestos.
- **P2 → P3a:** corte (el guion lo pide así); alternativa, paneo continuo del banco a la puerta en el mismo fondo.
- **P3a ↔ P3b:** corte por mirada (María mira a la izquierda; José, a la derecha).
- **P3b → P4a:** corte a la calle de noche; entra el murmullo.
- **P4a → P4b:** corte; el murmullo se apaga y queda el silencio de la lámpara.
- **P4b → P5:** **fundido motivado por la lámpara**: la llama (pieza aparte de LAMP) baja, el cuarto se oscurece y P5 aparece desde la penumbra. No es un dip a negro genérico: lo motiva la acción. Cubre además el cambio de base (de pie → acostado).
- **P5 → P6a:** **barrido de luz**: la luz del ángel llena el cuadro y, al bajar, es ya la luz de la mañana. La luz no debe lavar el rostro de José.
- **P6a → P6b → P6c:** cortes directos (sin disolver rostros).
- **P6c → M2:** **disolvencia corta** (8–10 cuadros) de José con el niño al pesebre de mesa, alineando el niño real con la figura del niño para evitar caras dobles.
- **M2:** sting integrado de ~1 s, sin dip a negro; el último cuadro (José ya junto a María) empalma con M1.

---

## 8. Sonido y música sugeridos

La voz, la música y los efectos los elige la persona. Toda pista nueva se registra con su licencia antes de usarse (el registro común está en `docs/youtube/MUSICA.md`); las pistas de terceros van fuera de git.

| Momento | Sugerencia | Estado |
|---|---|---|
| M1 y M2 (sala de hoy) | **Villancico instrumental lejano y suave** (por ejemplo, «Noche de paz» o «Al mundo paz» en piano o caja de música). La composición es de dominio público, pero **la grabación necesita licencia** (Pixabay o Mixkit). Papel de seda crujiendo al abrir la caja; un «tic» de madera al apoyar cada figura. | `idea`: no hay pista ni efectos todavía |
| P2–P3 (taller) | Ambiente de taller: cepillo sobre madera y virutas; cuando María aparece, la música baja a un tono grave. Opcional: el crujido de la puerta (S09, ya registrado). | Madera: `idea`; S09: `disponible` |
| P4a (pueblo) | Murmullo de gente en voz baja, que se apaga al cortar: **S08** (`s08-murmullo-ferry-72366.mp3` o `s08-multitud-preocupada-90368.mp3`, ya registrados). | `disponible` |
| P4b–P5 (decisión y sueño) | Cama tensa y contenida; chisporroteo suave de la llama; un acorde suave con brillo cuando entra la luz del ángel. Candidata de cama: **M15** «autumn memory» (piano y cuerdas, nostalgia; registrada para HIST-006). | M15: `disponible`; brillo: `idea` |
| P6 (revelación) | La música abre y crece en «Jesús»; resuelve en la frase remate. Alternativa: **M06** «Melodic Piano» (hecha con IA: se declara). | `disponible` |
| Cierre | Sting corto de marca (`ismael-outro-sting-short.wav`). | `disponible` |

Una sola familia sonora: si el villancico de la sala y la cama del relato no combinan, mejor una sola pista que cambie de intensidad.

---

## 9. Bloqueos y decisiones para la persona

1. **Duración:** con la voz completa el Reel sale en **~47–49 s**, no en 41–43 s (el texto aprobado tiene 121 palabras, no ~110). Al medir la voz, decide si se aplican los recortes ya aprobados (primero «Y sin él, no habría pesebre.», después «delante de todo el pueblo»). No bloquea los artes.
2. **Voz:** elegir la voz de Fish (propuesta: Joss, la de HIST-004) y generar los 11 audios ([`10-jose-voz.md`](10-jose-voz.md)).
3. **Música y efectos:** elegir y registrar el villancico instrumental con licencia y los efectos que faltan (papel, madera, brillo). Bloquea el video final, no el animatic.
4. **Ángel:** se propone una presencia de luz nueva sobre fondo negro, compuesta con mezcla «screen» en Remotion (decisión técnica para el plan). Hasta tenerla, el animatic usa solo luz animada o la silueta de HIST-001 como placeholder visible.
5. **Bases compartidas con HIST-009:** José, María y José-María-niño salen de este lote. Si la persona rechaza una, se regenera aquí y se avisa a HIST-009; HIST-009 no debe generar sus propias versiones.
6. **Portada:** se propone José con el niño en brazos a la luz de la lámpara. Alternativa: la figura de José olvidada en la caja, que repite el gancho. Se decide al aprobar los artes.
7. **Revisión de arte:** todo el lote se aprueba junto al final de `$ismv-artes`; nada se da por bueno solo porque existe.

**Siguiente paso:** `$ismv-artes HIST-010` genera el lote de [`10-jose-prompts.md`](10-jose-prompts.md) y pide una sola aprobación al final. La persona genera la voz. Con los artes aprobados, sigue `$ismv-preproduccion HIST-010`.

**Actualización (2026-11-27):** preproducción hecha ([`10-jose-preproduccion.md`](10-jose-preproduccion.md)). Duración medida: 47,2 s, sin recortes de texto. Falta que la persona apruebe las piezas procesadas y las decisiones de su §4; después, `$ismv-preparar` / `$ismv-plan HIST-010`.
