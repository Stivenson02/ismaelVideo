# HIST-008 — Recursos (checklist v1)

**Historia:** [`08-zaqueo.md`](08-zaqueo.md), ajustado al **guion v1** `script-approved` (2026-11-25). **Prompts:** [`08-zaqueo-prompts.md`](08-zaqueo-prompts.md) · **Voz:** [`08-zaqueo-voz.md`](08-zaqueo-voz.md).
**Etapa:** recursos levantados el 2026-11-25. **Preproducción hecha el 2026-11-27** ([`08-zaqueo-preproduccion.md`](08-zaqueo-preproduccion.md)): las 18 imágenes A y los 14 audios están procesados y **la persona aprobó las piezas el 2026-11-27** («Apruebo, sigue»): pasan a `animatic` con los arreglos de §4 de la preproducción (MUL con `base-v2`). Nada está en `final`.
**Objetivo de entrega:** Eco (Reel y Short) para la semana de Navidad. Este checklist indica qué hace falta para un **animatic** (prioridad A + voz) y qué para el **video final** (A + B, con hojas ampliadas ×2, música y efectos con licencia).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una **hoja de sprites por movimiento** y fondos separados en capas por edición de la escena completa. Dirección bíblica de [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md), con la excepción moderna solo en la mesa de Navidad.

**Decisiones ya tomadas para este levantamiento (2026-11-25):**
- **Jesús en cuadro, con cara**, sobrio, sin halo ni rasgos sobrenaturales, como persona del relato. Es la propuesta del guion v1, que la persona aprobó junto con el texto (2026-11-25) sin pronunciarse sobre este punto: se confirma al aprobar el lote de artes. Si prefiere sugerirlo (de espaldas, o solo la mano y la luz), se regeneran JE, JE-S1 y PAR. La regla de no dibujar a Jesús como figura es de la línea de testimonios.
- Zaqueo con cara, bajo de estatura sin caricatura, con ropa rica y sin verde (el croma es `#00FF00`).
- La gente de Jericó lleva caras sencillas, nunca silueta.
- El gancho moderno y el bucle final usan el mismo fondo. Las burbujas de chat se componen en Remotion, no van dentro del arte.

---

## 1. Desglose por plano

Los tiempos son estimados a ~175 palabras por minuto, el ritmo real de la voz de HIST-004 (107 palabras en 35,9 s), y se ajustan con el audio de Fish. Hay un evento visual cada 2–3 s: corte, cuadro de sprite, movimiento de cámara o texto.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| M1 | 0–6,8 s | L01, L02 | Mesa de Navidad de hoy, cálida; la silla vacía sin plato en primer término. Entran las burbujas «¿Lo invitamos?» → «Mejor no.» Título «La silla vacía». | Push-in lento 1,0 → 1,15 hacia la silla | **FN**; burbujas y título en Remotion | **Match cut:** el hueco de la silla vacía → el hueco en la gente de Jericó |
| P2 | 6,8–8,8 s | L03 | Calle de Jericó: la gente de espaldas, con un hueco en el centro; Zaqueo de espaldas en el borde, intentando ver. Texto «Lucas 19». | Push-in corto | **FJ**, **MULE**, **ZQE** | Corte (cambio de eje) |
| P3a | 8,8–13,1 s | L04 | Zaqueo de frente, ansioso; a un lado, la gente lo mira de reojo con desaprobación. | Plano medio fijo, leve deriva | FJ, **ZQ-S1** (1–2), **MUL-S1** (1) | Corte |
| P3b | 13,1–18,2 s | L05 | La gente, de frente y en primer término, mira a la calle; detrás, Zaqueo se estira para ver por encima de los hombros y no puede. | Tilt corto hacia arriba con su intento | FJ, **MUL** (base, recortada en primer término), ZQ-S1 (1–4) | **Corte por acción:** se rinde → corre al árbol |
| P4 | 18,2–21,5 s | L06 | Contrapicado del sicómoro: Zaqueo trepa y queda sentado en la rama, asomado. | Tilt hacia arriba ~300 px siguiendo la subida | **FS**, **ZQ-S2** (1–4) | **Corte por mirada:** él mira abajo → lo que ve |
| P5a | 21,5–26,6 s | L07 | Picado desde el árbol: Jesús camina, se detiene, levanta la cabeza y mira a la cámara. | Push-in suave 1,0 → 1,1 | **FP**, **JE-S1** (1–4) | **Contraplano** en «Zaqueo,» |
| P5b | 26,6–27,6 s | inicio de L08 | Zaqueo oye su nombre: sorpresa, mano al pecho. Texto «Lc 19:5». | Fijo | FS, **ZQ-S3** (1–3) | Contraplano |
| P5c | 27,6–32,0 s | resto de L08 | Jesús, desde abajo, sonríe y lo llama con la mano. Primera nota cálida de la música. | Push-in muy lento | FP, JE-S1 (5–6) | **Puente de audio:** el murmullo entra antes del corte |
| P6a | 32,0–33,4 s | L09 | La gente murmura, cuchichea y señala. | Paneo lateral ~400 px a lo largo del grupo | FJ, **MUL-S1** (2–4) | Corte |
| P6b | 33,4–35,6 s | primera mitad de L10 | Zaqueo, en la rama, sonríe de alegría y se inclina para bajar. | Fijo | FS, ZQ-S3 (3–4) | **Corte de elipsis** al interior de la casa |
| P7 | 35,6–41,8 s | final de L10, L11 | En su casa: Zaqueo de pie, la mano al pecho → la mano abierta; el cofre abierto detrás. Texto «Lc 19:8». | Push-in corto; luego paneo ~150 px hacia la mesa | **FC**, **ZQ-S4** (1–4) | Corte |
| P8 | 41,8–46,6 s | L12, L13 | Jesús y Zaqueo sentados a la mesa baja, luz de lámpara; Zaqueo emocionado. Texto «Lc 19:9». La música abre. | Plano medio de los dos, push-in muy lento | FC, **PAR** (animatic) / **PAR-S1** (final) | **Disolvencia luminosa corta** (8–10 cuadros): la luz de la lámpara → las luces de Navidad |
| M9 | 46,6–~52 s | L14 | Mesa de Navidad: una mano pone un plato frente a la silla vacía. Frase remate escrita. Sting de ~1 s integrado. | Push-in leve 1,15 → 1,25 al plato | FN, **MANO** (1–4), símbolo de Ismael | Sting sin pantalla negra; el bucle vuelve a M1 |

**Reutilización:**
- **FN** abre y cierra el video. El bucle funciona por el encuadre: en M9 el plato ya está puesto y M1 vuelve a la silla vacía. Ese contraste es intencional (la historia empieza otra vez).
- **FJ** sirve para P2, P3a, P3b y P6a; **FS** para P4, P5b y P6b; **FC** para P7 y P8. **FP** solo para el picado de Jesús (P5a, P5c).
- **ZQ-S1**, **ZQ-S3**, **JE-S1** y **MUL-S1** se usan en dos planos cada una, separados por un corte.
- **MUL** (base) es el grupo de gente en primer término de P3b; en Remotion se duplica, se voltea y se escala para que parezca más gente.
- **Manos que sirven, de fondo, en el gancho:** no se piden. Si el plan las quiere, puede usar los cuadros 1–2 de **MANO**, pequeños y oscurecidos al fondo.

---

## 2. Fichas de personaje

Se copian **sin cambios** en cada prompt donde aparece el personaje (ya están así en el documento de prompts). Son decisiones de arte: el texto bíblico solo dice que Zaqueo era jefe de publicanos, rico y pequeño de estatura (Lc 19:2-3).

- **Jesús:** hombre adulto de unos 30 años, piel morena oliva, cabello castaño oscuro ondulado hasta los hombros, barba corta y cuidada, mirada cálida y serena; túnica larga de lino crudo con faja marrón y manto granate apagado sobre un hombro; sandalias. Sin halo.
- **Zaqueo:** hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde. (El ciruela lo separa del manto granate de Jesús.)
- **Gente de Jericó:** cuatro personas inventadas, con caras sencillas y expresivas, nunca en silueta, sin parecido con nadie real: un hombre mayor de barba gris larga, con turbante blanco roto y túnica parda; una mujer adulta con manto azul índigo apagado sobre la cabeza y túnica gris; un hombre joven de barba corta negra, con túnica mostaza apagado y faja marrón; y una mujer mayor con pañuelo terracota en la cabeza y túnica ocre. Pieles morena oliva y trigueña, variadas. Ropa sencilla, sin joyas. La gente que se ve desde el árbol (FP) va pintada dentro de la escena, con caras sencillas, sin ficha.
- **Mano de hoy (bucle):** mano derecha de un adulto de piel morena clara, con la manga de un suéter rojo vino. No se ve quién es: el gesto basta.

---

## 3. Inventario y estado

Auditoría de `public/assets/` del 2026-11-25: no hay ningún arte de Jericó, de Zaqueo ni de Jesús. Las siluetas de `characters/hist-004-crowd/` y los sirvientes de `characters/gerar-support/` **no se reutilizan**: las personas ya no se dibujan en silueta y no se mezclan personajes de otras historias.

| ID | Recurso | Ruta propuesta | Existe | Estado | Nota |
|---|---|---|---|---|---|
| FN | Mesa de Navidad de hoy: escena + 2 capas (pared con árbol; mesa y sillas) | `backgrounds/hist-008-mesa-navidad/` | Sí (placa fija) | `animatic` | A (full) y B (capas). Única escena con excepción moderna. |
| FJ | Calle de Jericó: escena + 2 capas | `backgrounds/hist-008-calle-jerico/` | Sí (placa fija) | `animatic` | A (full) y B (capas). Lienzo propio 1600 × 2400 por el paneo de P6a. |
| FS | Sicómoro en contrapicado: escena + 2 capas | `backgrounds/hist-008-sicomoro/` | Sí (placa fija) | `animatic` | A (full) y B (capas). La rama horizontal coincide con la rama dibujada en ZQ-S2. |
| FP | La calle vista desde el árbol (picado): escena + 2 capas | `backgrounds/hist-008-desde-el-arbol/` | Sí (placa fija) | `animatic` | A (full) y B (capas). La gente del borde va pintada en la escena. |
| FC | Casa de Zaqueo al atardecer, con cofre abierto y lámpara: escena + 2 capas | `backgrounds/hist-008-casa-zaqueo/` | Sí (placa fija) | `animatic` | A (full) y B (capas). El cofre va dentro de la escena: no hace falta un prop aparte. |
| ZQ | Zaqueo: base + hojas S1 (se empina), S2 (trepa), S3 (sorpresa → alegría), S4 (da) | `characters/hist-008/zaqueo/` | Sí (base, S1–S4) | `animatic` | A. S2 es de cuerpo entero en contrapicado y S3 en lo alto; las dos llevan la base adjunta como diseño. |
| ZQE | Zaqueo de espaldas (pose sostenida) | `characters/hist-008/zaqueo/espalda.png` | Sí | `animatic` | A. Otro ángulo: imagen propia, no se anima por cuadros. |
| JE | Jesús: base + hoja S1 en picado (se detiene, mira arriba, llama) | `characters/hist-008/jesus/` | Sí (base, S1) | `animatic` | A. La base frontal fija el diseño; en pantalla solo se ve la hoja en picado. |
| PAR | Jesús y Zaqueo sentados: base + hoja S1 | `characters/hist-008/jesus-zaqueo/` | Base sí; hoja B no | `animatic` (base) | Base A (animatic sostenido); hoja B. |
| MUL | Gente de Jericó: base de frente + espaldas con hueco (MULE) + hoja S1 (de reojo, murmuran, señalan) | `characters/hist-008/multitud/` | Sí (base, espalda, S1) | `animatic` | A. Base y hoja en cuadrado 1:1 (cuatro personas en dos filas). |
| MANO | Hoja de la mano que pone un plato (4 cuadros, el último sin mano) | `props/hist-008/mano-plato/` | Sí | `animatic` | A: es la acción del remate. Riesgo: que la perspectiva del plato no case con la mesa; la sombra la añade Remotion. |
| CHAT | Burbujas de chat «¿Lo invitamos?» → «Mejor no.» | Composición en Remotion | — | `no requerido` como arte | Reutilizar el componente `Bubbles` de `src/video/episodes/juda-tamar/Composition.tsx` (HIST-004). Grupo familiar sin nombres ni fotos. |
| LAMP | Llama de la lámpara para el parpadeo de luz en FC | `props/hist-004/oil-lamp/oil-lamp-flame.png` | Sí | `animatic` (de HIST-004) | Opcional. La lámpara va dibujada en FC; la llama de HIST-004 solo serviría como brillo superpuesto, si el plan lo quiere. |
| VOZ | Narración Fish Audio en 14 audios (uno por frase o tramo) | `audio/narration/08-zaqueo-L01-gancho-silla.mp3` … `-L14-remate.mp3` | Sí (14 + `.words.json`) | `animatic` | Guion de voz listo en [`08-zaqueo-voz.md`](08-zaqueo-voz.md): 680 caracteres, el audio más largo de 78. Una sola voz narradora; las tres citas en audios propios. |
| MUS | Cama musical | `audio/music/m15-nostalgia-autumn-memory-165948.mp3` | Sí | `animatic` | M15 elegida; colocada en la hoja de animación. Ver §8. M15 y M06 ya tienen licencia registrada en `docs/youtube/MUSICA.md`. |
| SFX | Efectos | `audio/sfx/terceros/` | Sí | `animatic` | Bajados el 2026-11-27 y mapeados por plano en `docs/youtube/MUSICA.md` §10 y en la hoja de animación; sin escuchar todavía. Ver §8. Se reutilizan S07, S08 y S14; faltan risas de cena, hojas, monedas y plato. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí | `final` | Mismo cierre que HIST-004 (`IsmaelSting.tsx`). |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting y la portada. |
| TXT | Título «La silla vacía», «Lucas 19», Lc 19:5 · 19:8 · 19:9, subtítulos y frase remate | Composición en Remotion | — | `no requerido` como arte | Las citas de 19:8 y 19:9 son fragmentos y se muestran así. |
| COVER | Portada vertical (Instagram y miniatura de Shorts) | `concepts/episodes/zaqueo/cover-guia.png` → `social/hist-008/instagram-reel-cover.png` | No | `idea` | C. Guía con Zaqueo en el sicómoro; título, «Lucas 19» y símbolo se componen en Remotion. Alternativa sin arte nuevo: componerla con FN (la silla vacía) y el título. |
| — | Escena de Scrooge, cena en casa de Zaqueo, pobres recibiendo bienes | — | — | `no requerido` | El guion aprobado no las muestra. |

**Para el animatic** bastan las 18 imágenes A (las escenas completas como placas fijas) y la voz. **Para el video final** hacen falta además las 11 B (capas y la hoja de la pareja), las hojas ampliadas ×2, música y efectos con licencia registrada, y la revisión de arte.

---

## 4. Tamaño de los fondos

Estimación conservadora de `SPIKE-001`: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1` (los planos solo acercan desde zoom 1). Se calcula para la capa más exigente; **todas las capas de un fondo comparten lienzo y coordenadas**. Los push-in hacia un punto fuera del centro se cuentan como desplazamiento.

| Fondo | Recorrido máximo previsto | Capas (p) | Mínimo calculado | Lienzo final pedido |
|---|---|---|---|---|
| FN Mesa de Navidad | Push-in 1,0 → 1,25 hacia la silla (abajo al centro): ~60 px en X, ~200 px en Y | l0 pared, árbol y ventana (0,5) · l1 mesa y sillas (1,0) | l1: 1236 × 2216 | **1440 × 2560** (9:16) |
| FJ Calle de Jericó | Paneo ~400 px en X (P6a); tilt ~100 px (P3b) | l0 cielo, montes y muralla (0,3) · l1 calle, casas y palmeras (1,0) | l1: 1576 × 2116 | **1600 × 2400** (2:3) |
| FS Sicómoro | Tilt ~300 px en Y siguiendo la subida; deriva ~60 px en X | l0 cielo (0,3) · l1 árbol y techos (1,0) | l1: 1236 × 2316 | **1440 × 2560** (9:16) |
| FP Desde el árbol | Push-in 1,0 → 1,1 con deriva ~40 px en X e Y | l0 suelo y gente (1,0) · l1 ramas y hojas de primer término (1,3) | l1: 1228 × 2068 | **1440 × 2560** (9:16) |
| FC Casa de Zaqueo | Paneo ~150 px en X (P7 → P8); deriva ~80 px en Y | l0 cielo por el arco (0,4) · l1 sala (1,0) | l1: 1326 × 2096 | **1440 × 2560** (9:16) |

- El lienzo de 1440 px de ancho se muestra a 1080: deja densidad para el push-in de M9 (×1,25) sin ablandar el arte.
- En FP el suelo va a `p = 1,0` porque Jesús está de pie sobre él: si el suelo se moviera distinto, Jesús parecería patinar.
- Para el generador se pide la proporción del lienzo y la mayor resolución; la preproducción (`layers --size`) escala al lienzo final. Si el generador entrega menos que el mínimo calculado, la imagen queda como guía y se pide extender o regenerar; escalar más de ~2× ablanda el arte.
- Las zonas transparentes de `l1` van en magenta `#FF00FF` en FN, FJ, FS y FP (tienen vegetación verde: árbol de Navidad, palmeras, hojas del sicómoro) y en verde `#00FF00` en FC (sin plantas). La prueba de parallax de la preproducción marca en magenta cualquier hueco.

---

## 5. Personajes animados: método y hojas

1. Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Con `$ismv-artes` todo el lote se genera de corrido y se aprueba al final; si la persona rechaza una base, se regeneran también sus hojas.
2. Cada movimiento es una **hoja de sprites** con todos sus cuadros, incluidos los parpadeos. Remotion cambia los cuadros a 12 fps y sostiene con respiración.
3. **Nadie habla en cuadro:** Jesús y Zaqueo tienen la boca cerrada; las citas las dice el narrador.
4. Dos hojas del mismo personaje no coinciden exactamente: cada cambio de hoja cae en un corte (ya es así en el desglose).

| Hoja | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|
| ZQ `sprite-s1` | 2 × 2, 2:3 | ansioso → parpadeo → empina → frustrado | P3a (1–2), P3b (1–4) |
| ZQ `sprite-s2` | 2 × 2, 2:3 | cuelga → rodilla → impulsa → sentado | P4 |
| ZQ `sprite-s3` | 2 × 2, 2:3 | mira → sorpresa → «¿yo?» → alegría | P5b (1–3), P6b (3–4) |
| ZQ `sprite-s4` | 2 × 2, 2:3 | pecho → parpadeo → abre → da | P7 |
| JE `sprite-s1` | 3 × 2, 1:1 | camina → levanta → mira → parpadeo → llama → sostiene | P5a (1–4), P5c (5–6) |
| MUL `sprite-s1` | 2 × 2, 1:1 (celdas cuadradas) | de reojo → cuchichean → señalan → niegan | P3a (1), P6a (2–4) |
| PAR `sprite-s1` | 2 × 2, 2:3 | miran → parpadeo → asiente → sonríen | P8 (final) |
| MANO `mano-plato` | 2 × 2, 2:3 | entra → baja → apoya → plato | M9 |

**Riesgos de continuidad** (se revisan en la aprobación del lote y en la QA de preproducción):
- **Cara de Jesús:** se ve en JE-S1 (picado) y en PAR/PAR-S1 (sentado). Las dos llevan la ficha idéntica y la base frontal adjunta, pero son generaciones distintas: el parecido no está garantizado por texto. Si no se parecen, se regenera la que falle con la otra como adjunto.
- **ZQ-S2:** la rama va dibujada en la hoja para que las manos la agarren. El plan la alinea con la rama horizontal de FS; si no casa, se tapa la unión con hojas de FS `l1` o se encuadra más cerrado.
- **ZQ-S1, cuadro 3:** la subida al empinarse la hace la animación (desplazamiento en Y), porque la preproducción alinea los cuadros con el primero.
- **Resolución:** cada cuadro es una fracción de la hoja. Conviene ampliar ×2 en el generador; la preproducción avisa si un cuadro queda por debajo de ~1000 px de alto.

---

## 6. Prompts

Todos los prompts están en [`08-zaqueo-prompts.md`](08-zaqueo-prompts.md) (v1, formato v2), con la «Lista de generación» y la tabla de entrega. Ese documento es la única fuente; este checklist no los repite. Lote: **30 imágenes** (18 A, 11 B, 1 C), salidas en `art-inbox/hist-008/`.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):
- **M1 → P2:** **match cut** de forma: el hueco vacío frente a la silla (centro del tercio inferior) se convierte en el hueco entre la gente de espaldas, a la misma posición y escala.
- **P2 → P3a:** corte con cambio de eje (de espaldas a de frente); sin disolvencia, para no superponer a Zaqueo con él mismo.
- **P3b → P4:** **corte por acción**: se rinde, y el siguiente plano ya es la carrera al árbol.
- **P4 → P5a:** **corte por mirada**: Zaqueo se asoma hacia abajo → lo que ve desde arriba.
- **P5a ↔ P5b ↔ P5c:** **plano/contraplano** con corte directo: Jesús lo llama, Zaqueo oye su nombre, Jesús insiste.
- **P5c → P6a:** **puente de audio (J-cut)**: el murmullo de la gente entra ~0,5 s antes del corte.
- **P6b → P7:** **corte de elipsis**: se inclina para bajar → ya está de pie en su casa.
- **P7 → P8:** corte directo dentro de la misma casa (cambia la hoja).
- **P8 → M9:** **disolvencia luminosa corta** (8–10 cuadros): la luz cálida de la lámpara pasa a las luces de Navidad. No hay caras en M9, así que no se superponen rostros.
- **M9:** sting de ~1 s integrado sobre el último plano, sin pantalla negra; el bucle empalma con M1.

No hay dip a negro ni disolvencias entre rostros.

---

## 8. Sonido y música sugeridos

La música y los efectos los elige y baja la persona; todo lo nuevo se registra con su licencia en `docs/youtube/MUSICA.md` antes de usarse.

**Música (una cama para todo el video):**
- **Sugerida:** **M15**, «autumn memory» (piano y cuerdas, nostalgia; Pixabay, sin IA y ya registrada). Silencio musical en el gancho y el conflicto, primera nota cálida en P5c (la llamada), abre en P8 y resuelve en M9 antes del sting.
- **Alternativa:** **M06**, «Melodic Piano» (esperanza; hecha con IA, se declara).
- **Opcional, por buscar:** una pista de piano con campanillas suaves de Navidad, sin villancico reconocible. Requiere registro antes de usarla.

**Efectos:**

| Momento | Efecto | Fuente |
|---|---|---|
| M1, M9 | Risas y cubiertos lejanos de una cena familiar, muy bajos | **Nuevo** (buscar «family dinner ambience», «distant laughter cutlery») |
| M1 | Aviso suave en cada burbuja | **S14** (reutilizado, bajo; hecho con IA, ya declarado) o un toque de **S13** |
| P2, P3a, P3b, P6a | Murmullo de multitud en la calle; sube en P6a y se corta | **S08** (reutilizado: murmullo y multitud preocupada) |
| P4 | Pasos rápidos en tierra; hojas y ramas que se mueven al trepar | **S07** (reutilizado) + **nuevo** («leaves rustle», «branch creak») |
| P5a | Silencio súbito cuando Jesús se detiene | — (corte del ambiente) |
| P7 | Monedas suaves en el cofre | **Nuevo** («coins soft clink») |
| M9 | Plato de cerámica que se apoya en la mesa | **Nuevo** («ceramic plate on table soft») |
| M9 | Sting de marca | `ismael-outro-sting-short.wav` (existente) |

---

## 9. Bloqueos, decisiones y siguiente paso

1. **Duración (decide la persona):** el guion dice ~108 palabras, pero el texto aprobado tiene **134 palabras** (680 caracteres). Al ritmo de HIST-004 da ~45–46 s de voz y **~52 s de Reel** con pausas y sting; a 160 ppm serían ~50 s de voz. Supera la guía de 30–45 s, que no es una regla rígida. Si al medir la voz sobra tiempo, el guion ya tiene dos recortes aprobados, aunque los dos dejan la frase por pulir (detalle en [`08-zaqueo-voz.md`](08-zaqueo-voz.md)). Se decide con el audio real, en la preproducción.
2. **Voz (la persona):** elegir **una sola voz narradora** en Fish (HIST-004 usó Joss) y generar los 14 audios. Registrar voz, fecha, plan y derechos. El permiso de las voces públicas ya está dado por resuelto.
3. **Música y efectos (la persona):** elegir la cama (M15 sugerida) y bajar los cuatro efectos nuevos; registrarlos en `docs/youtube/MUSICA.md`.
4. **Artes:** el lote de 30 imágenes lo genera `$ismv-artes HIST-008` de corrido y se aprueba al final, sin pausas. Revisar sobre todo la cara de Jesús entre JE-S1 y PAR, la rama de ZQ-S2 y que la gente salga con cara.
5. **Portada:** guía C con Zaqueo en el árbol; la composición final se hace en Remotion. Si la persona prefiere la silla vacía, se compone desde FN sin arte nuevo.
6. **Catálogo e índice:** este levantamiento no toca `docs/ASSET-CATALOG.md` ni `docs/episodes/INDEX.md`; se actualizan cuando lleguen y se procesen las piezas.

**Estado 2026-11-27:** preproducción hecha; **piezas aprobadas por la persona y en `animatic`** (avisos y decisiones en [`08-zaqueo-preproduccion.md`](08-zaqueo-preproduccion.md) §3–§4). Voz medida: 37,0 s de habla, Reel de 46,0 s con sting; no se aplican recortes. Con las piezas aprobadas, `$ismv-preparar HIST-008` y luego el plan.

**Siguiente paso (histórico, 2026-11-25):** `$ismv-artes HIST-008` (artes) y, en paralelo, la voz a mano con [`08-zaqueo-voz.md`](08-zaqueo-voz.md). Con los artes aprobados y la voz, `$ismv-preproduccion HIST-008`.
