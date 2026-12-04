# HIST-018 — Recursos (checklist v1)

**Historia:** [`18-los-ciegos-y-el-elefante.md`](18-los-ciegos-y-el-elefante.md), guion v1 `script-approved` (2026-12-03). **Prompts:** [`18-los-ciegos-y-el-elefante-prompts.md`](18-los-ciegos-y-el-elefante-prompts.md) · **Voz:** [`18-los-ciegos-y-el-elefante-voz.md`](18-los-ciegos-y-el-elefante-voz.md).
**Etapa:** levantamiento y prompts listos (2026-12-03). **No hay artes generados**: todo está en `idea`. El siguiente paso es `$ismv-artes HIST-018`.
**Objetivo de entrega:** Eco (Reel de Instagram y Short de YouTube). Fecha de publicación por definir. Este checklist dice qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B) y la publicación (C).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una hoja de sprites por movimiento, fondos por escena completa + capas editadas, croma liso y preproducción con `tools/ismv_prep.py`. Dirección en [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md). Modo narrador: una sola voz, la de la persona; nadie habla en cuadro.

---

## 1. Desglose por plano

Tiempos estimados con la voz de [`18-los-ciegos-y-el-elefante-voz.md`](18-los-ciegos-y-el-elefante-voz.md) (88 palabras) a ~165 ppm, con ~0,3 s entre audios, las citas más lentas y el silencio del tramo 8. **Se ajustan con las tomas reales de la persona** (`.words.json`). Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Ambiente | Transición de salida |
|---|---|---|---|---|---|---|---|
| E1 | 0–3,0 s | L01 («Seis ciegos tocaron un elefante.») | Plano cerrado: la mano del Ciego A, abierta, sobre la pata del elefante; el elefante no se ve entero. Título **«¿Quién tiene la razón?»** y nota pequeña «Fábula de los seis ciegos». | Push-in lento hacia la pata | **ELEFANTE** (detalle `ELE-PATA`), **CIEGO-A-S1** cuadros 1–2, **SABANA** | Polvo a la luz, aire que ondula | Corte por gesto |
| E2 | 3,0–5,0 s | L01 («Uno dijo que era un árbol.») | El Ciego A abraza la pata como un tronco y asiente. | Fijo, leve deriva | **ELE-PATA**, **CIEGO-A-S1** cuadros 3–4 | Polvo | Corte |
| E3 | 5,0–6,8 s | L01 («Otro, una serpiente.») | El Ciego B sigue la trompa con la mano y asiente, convencido. | Paneo corto hacia la trompa | **ELE-TROMPA**, **CIEGO-B-S1** | Aire, destellos de polvo | Corte |
| E4 | 6,8–8,6 s | L01 («Otro, una lanza.») | El Ciego C palpa el colmillo con los dedos y asiente. | Tilt hacia arriba | **ELE-COLMILLO**, **CIEGO-C-S1** | Polvo | Corte |
| E5 | 8,6–12,0 s | L02 | Los seis discuten, con los brazos en alto, en un claro; **el elefante queda fuera de cuadro**. | Cámara en mano leve | **GRUPO-S1** (cuadros 1 a 4), **SABANA** | Polvo que sube, cámara en mano | Corte |
| E6 | 12,0–16,0 s | L03 | Los seis, ya callados, vueltos hacia donde estaba la discusión; el elefante sigue fuera de cuadro. «Pero ninguno veía el elefante entero». | Pull-out lento | **GRUPO-S1** cuadro 1, **SABANA** | Polvo que baja, luz que se enfría | **Disolvencia por luz**: el brillo cálido del claro se convierte en la luz de la plaza |
| C1 | 16,0–19,0 s | L04 («A los de Corinto… las contiendas.») | La plaza de Corinto: cuatro grupos de hombres que discuten, de espaldas unos a otros. Título «1 Corintios». | Paneo lateral | **CORINTO** (l0 y l1) | Sombras de nubes, pájaros | Corte |
| C2 | 19,0–21,5 s | L04 («Y Pablo les escribió:») | Pablo, en su cuarto de noche, escribe a la luz de la lámpara. | Push-in leve | **PABLOCUARTO**, **PABLO-S1** | Lámpara que titila, polvo en el haz de luna | Corte |
| C3 | 21,5–24,0 s | L05 cita 1 Co 13:9 | Primer plano del papiro: la frase aparece escrita a mano en Remotion sobre la página en blanco. Texto **1 Co 13:9**. | Push-in lento | **CARTA** | Lámpara que titila | Corte |
| C4 | 24,0–30,0 s | L06 cita 1 Co 13:12a | El espejo de bronce, empañado: la superficie se va aclarando y aparece un rostro. Texto **1 Co 13:12**. | Push-in muy lento | **ESPEJO-S1** (4 cuadros, con cambios lentos), luz en Remotion | Brillo suave, bruma que se retira | Corte |
| C5 | 30,0–34,0 s | L07 | Pablo levanta la mirada, sereno y conmovido; corte a la plaza ya sin ruido: los grupos, quietos. | Fijo; push-in mínimo | **PABLO-S2**, **PABLOCUARTO**, **CORINTO** (l1 quieto) | Luz que sube, aire en calma | Corte |
| C6 | 34,0–35,0 s | — (silencio) | Plano vacío de la sabana al atardecer; la luz se acaricia. | Fijo | **SABANA** (sin figuras) | Polvo lento, luz que se entibia | Cámara hacia atrás |
| R | 35,0–40,0 s | L08 remate | La cámara se aleja y descubre **el elefante entero**, con los seis pequeños a sus pies; luz cálida desde arriba. Frase remate escrita **«Lo que tocas es un pedazo; Dios ve el elefante entero.»** | Pull-out amplio, de ×2,5 a ×1 | **ELEFANTE** (base), **GRUPO** (pequeño, cuadro 1), **SABANA**, luz | Polvo dorado, aire, destello suave | Sting de ~1 s sobre el último plano; bucle a E1 (la mano en la pata) |

**Duración:** ~40 s con la voz real si la persona lee a ~165 ppm. Con la estimación estándar (155–165 ppm) saldría ~39–41 s. Se confirma al medir las tomas.

**Cambios respecto al desglose del episodio:** en P7 los hombres de la plaza ya **no bajan los brazos** (esa hoja no se pide): Pablo levanta la mirada y el corte a la plaza la muestra quieta y en calma; si la persona la quiere animada, se agrega una hoja de grupo de Corinto (prioridad B, opcional).

**Reutilización:**
- La **sabana** da cuatro momentos (E1–E4 como fondo de la fábula, E5–E6, C6 y R): una sola escena con tres usos.
- El **elefante** es una pieza aparte, como en la fábula: nunca se ve entero hasta R. Los detalles `ELE-…` (B) dan primeros planos nítidos; sin ellos, el animatic amplía la base.
- **Pablo y su mesa** forman una sola pieza (cuerpo + mesa + papiro + lámpara) y se coloca sobre el cuarto vacío.
- La **mano sobre la pata** de E1 y de la portada es la misma imagen de partida: la última toma del bucle enlaza con la primera.

---

## 2. Fichas de personaje

Son decisiones de arte; ni la fábula ni el texto bíblico describen el aspecto de nadie. Se copian **sin cambios** en cada prompt donde aparece el personaje. Ninguna usa verde.

### Los seis ciegos (nuevos)
Todos con **cara y ojos cerrados**, sin bastón ni venda, rasgos distintos y ropa en colores terrosos. No son caricatura ni representan un pueblo o religión concretos.

- **A:** hombre mayor de complexión robusta, de unos sesenta años, piel morena, cabello y barba cortos y blancos, rostro amable y arrugado; túnica de lino crudo color terracota apagado con cinturón de cuerda y un manto corto color arena; sandalias. *(el del árbol)*
- **B:** hombre delgado de unos cuarenta años, piel morena clara, cabello negro corto y bigote fino, rostro alargado y atento; túnica larga de lino gris azulado apagado con cinturón oscuro; sandalias. *(el de la serpiente)*
- **C:** hombre joven y alto, de unos veinticinco años, piel morena oscura, cabello negro rizado muy corto, sin barba, rostro franco; túnica ocre mostaza apagado con un manto marrón tostado sobre un hombro; sandalias. *(el de la lanza)*
- **D:** hombre calvo de unos cincuenta años, barba negra espesa, piel morena clara; túnica color chocolate apagado con cinturón claro; sandalias.
- **E:** hombre de unos cincuenta y cinco años, cabello gris largo recogido en una coleta, piel morena, rostro afilado; túnica crema con un manto rojo ladrillo apagado; sandalias.
- **F:** hombre bajo y rechoncho de unos cuarenta y cinco años, cabello oscuro rizado, barba corta, piel morena clara; túnica gris humo con cinturón de cuerda; sandalias.

**Por qué así:** la fábula dice «seis ciegos» y solo tres hablan en el guion (A, B, C); los otros tres (D, E, F) existen para el plano de la discusión y el cierre. Se hacen primero las bases individuales de A, B y C y después la base de los seis, adjuntando las tres, para que sean los mismos rostros.

### Pablo (nuevo)
- «Pablo: hombre de unos cincuenta años, complexión delgada y firme, rostro curtido y sereno, nariz recta, ojos oscuros y atentos, frente amplia con entradas, cabello corto gris oscuro y barba corta gris, piel morena clara; túnica de lino crudo con un manto marrón tierra sobre los hombros; manos fuertes de artesano.»

**Por qué así (decisión de arte, por aprobar):** **la Biblia no describe su aspecto**; dibujamos a un hombre maduro y sereno, con manos de artesano porque «el oficio de ellos era hacer tiendas» (Hch 18:3). No se usa ninguna tradición extrabíblica sobre su estatura ni su rostro. Escribe en un cuarto sencillo: 1 Corintios se escribió fuera de Corinto (1 Co 16:8 lo sitúa en Éfeso; el Eco no nombra el lugar).

### El elefante (nuevo)
- «Elefante asiático macho adulto, calmo y majestuoso: piel gris cálida con arrugas y tonos pardos, orejas medianas, dos colmillos de marfil cortos y curvados hacia arriba, ojos pequeños y serenos, una cola con un mechón corto, la trompa relajada, colgando y curvándose suavemente. Sin adornos, sin pintura, sin mantas ni monturas, sin parecido con elefantes de películas conocidas.»

**Por qué así:** los colmillos son necesarios para el «una lanza» y la trompa colgante para «una serpiente»; sin adornos para no atar la fábula a ninguna cultura ni religión. Dibujado de perfil mirando a la izquierda, para que los ciegos lo toquen desde la izquierda del cuadro.

### Otras piezas
- **El espejo de bronce:** espejo de mano redondo, de bronce bruñido, sobre una base de madera pequeña. El rostro del reflejo es el de Pablo (se adjunta su base).
- **El papiro (CARTA):** hoja de papiro en blanco; el texto lo escribe Remotion.
- Ninguna pieza de este Eco se parece a personajes de otros episodios (María, José, Iris, Franco, etc.).

---

## 3. Inventario y estado

Biblioteca revisada el 2026-12-03: no existen en `public/assets/` ciegos, elefante, Pablo, plaza de Corinto, cuarto, espejo, papiro ni sabana. Carpetas y nombres exactos: [tabla de entrega](18-los-ciegos-y-el-elefante-prompts.md#tabla-de-entrega-preproducción).

| ID | Recurso | Ruta en `public/assets/` | Existe | Estado | Prioridad y nota |
|---|---|---|---|---|---|
| CIEGO-A / B / C | Bases de los tres ciegos que hablan | `characters/hist-018/ciego-a/` … | No | `idea` | **A.** Se generan primero. |
| GRUPO | Base de los seis ciegos juntos | `characters/hist-018/grupo/` | No | `idea` | **A.** Adjunta las tres bases. |
| ELEFANTE | Base del elefante (cuerpo entero, de perfil) | `characters/hist-018/elefante/` | No | `idea` | **A.** Cuadrado 1:1; crítico para los primeros planos. |
| PABLO | Base de Pablo + mesa, papiro y lámpara | `characters/pablo/` | No | `idea` | **A.** Pieza reutilizable por otros Ecos. |
| CIEGO-A-S1, B-S1, C-S1 | Hojas de «toca» de cada ciego | `characters/hist-018/ciego-?/s1/` | No | `idea` | **A.** 4 cuadros cada una. |
| GRUPO-S1 | Hoja de los seis discutiendo | `characters/hist-018/grupo/s1/` | No | `idea` | **A.** Cuadro 1:1 con seis figuras; riesgo alto de inconsistencia. |
| PABLO-S1, S2 | Hojas «escribe» y «levanta la mirada» | `characters/pablo/s1/`, `s2/` | No | `idea` | **A.** |
| SABANA | Escena completa + capas l0 y l1 | `backgrounds/hist-018-sabana/` | No | `idea` | Full: **A**; capas: **B**. |
| CORINTO | Escena completa + capas l0 y l1 | `backgrounds/hist-018-corinto/` | No | `idea` | Full: **A**; capas: **B**. |
| PABLOCUARTO | Cuarto de Pablo (placa fija) | `backgrounds/hist-018-cuarto-pablo/` | No | `idea` | **A.** Sin capas. |
| CARTA | Papiro en blanco, primer plano (placa fija) | `backgrounds/hist-018-carta/` | No | `idea` | **A.** El texto lo escribe Remotion. |
| ESPEJO-S1 | Hoja del espejo: empañado → nítido | `props/hist-018/espejo/` | No | `idea` | **A.** Cambia la superficie, no la figura. |
| ELE-PATA / TROMPA / COLMILLO | Tres detalles nítidos del elefante | `characters/hist-018/elefante/detalle/` | No | `idea` | **B.** Sin ellos se amplía la base. |
| COVER | Portada guía vertical | `concepts/episodes/ciegos-y-elefante/instagram-cover-guide.png` | No | `idea` | **C.** Título y símbolo, en Remotion. |
| VOZ | Narración con la voz propia de la persona | `audio/narration/prueba-voz/18-los-ciegos-y-el-elefante-toma-01.wav` … `-toma-03.wav` y luego L01–L08 | No | `idea` | **A.** La graba la persona en `/grabar/HIST-018`. |
| MUS | Música | `audio/music/` | Parcial | `idea` | **A.** Cama suave de tarde; M15 «autumn memory» (usada en HIST-014) queda registrada y disponible; la elige la persona. |
| SFX | Efectos | `audio/sfx/terceros/` | Parcial | `idea` | Viento suave (S06) y pasos en tierra; brillo suave para el espejo (S18 como sustituto). Sin escuchar. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí | `disponible` | En uso desde HIST-004. |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting. |
| TXT | Título, nota de fábula, «1 Corintios», referencias, escritura sobre el papiro, frase remate, subtítulos | Remotion | — | `no requerido` como arte | Subtítulos fuera de las caras. Fuente manuscrita con licencia libre, por elegir en el plan. |

---

## 4. Lienzo de los fondos

Estimación conservadora de `SPIKE-001`: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1`. **Todas las capas de un fondo comparten lienzo y coordenadas.**

| Fondo | Planos y recorrido | Capas (p) | Mínimo | Pedir (proporción → lienzo final) |
|---|---|---|---|---|
| SABANA | E1–E6, C6, R: push-in lento, paneos de ~200 px y un pull-out amplio de ×2,5 a ×1 al final | l0 cielo y horizonte (0,4) · l1 suelo (1,0) | l1: ~1450 × 2480 | **9:16 → 1440 × 2560** |
| CORINTO | C1 y C5: paneo lateral de ~250 px | l0 cielo y edificio (0,4) · l1 plaza y grupos (1,0) | l1: ~1530 × 2100 | **3:4 → 1680 × 2240** |
| PABLOCUARTO | C2 y C5: push-in leve | placa única (1,0) | ~1280 × 2100 | **3:4 → 1680 × 2240** |
| CARTA | C3: push-in lento | placa única (1,0) | ~1256 × 2096 | **9:16 → 1440 × 2560** |

- El generador entrega la proporción pedida a su mayor resolución; la preproducción (`layers --size`) escala al lienzo final. Si queda por debajo de la mitad del lienzo, conviene un reescalado de calidad o regenerar; un lienzo insuficiente queda como guía.
- **Croma de las capas:** magenta `#FF00FF` en las dos ediciones que recortan (`SABANAc`, `CORINTOc`). Los personajes y props, verde `#00FF00`.
- **El elefante del final:** en R se amplía la base hasta ocupar casi el cuadro y luego se aleja; por eso su base se pide en 1:1 y con ×2 si el generador puede ampliar. Los detalles `ELE-…` (B) cubren los primeros planos de E1–E4.
- Personajes y props: 2:3 (los seis ciegos y el elefante, 1:1), a la mayor resolución.

---

## 5. Personajes animados: hojas de sprites

Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Remotion cambia los cuadros a 12 fps y sostiene con respiración. La luz no cambia dentro de una hoja: el atardecer y la lámpara se agregan en la animación. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte.

| Hoja | Prioridad | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|---|
| CIEGO-A `s1` | A | 2 × 2, 2:3 | tantea → toca → abraza → asiente | E1, E2 |
| CIEGO-B `s1` | A | 2 × 2, 2:3 | tantea → agarra → sigue → asiente | E3 |
| CIEGO-C `s1` | A | 2 × 2, 2:3 | tantea → alza → palpa → asiente | E4 |
| GRUPO `s1` | A | 2 × 2, 1:1 | escuchan → discuten → señalan → gritan | E5, E6 |
| PABLO `s1` | A | 2 × 2, 2:3 | escribe → continúa → se detiene → parpadeo | C2 |
| PABLO `s2` | A | 2 × 2, 2:3 | papiro → levanta la cabeza → mira lejos → parpadeo | C5 |
| ESPEJO `s1` | A | 2 × 2, 2:3 | empañado → borroso → casi claro → nítido | C4 |

- **Bocas:** cerradas en todos los cuadros. Narrador externo; no hay boca animada.
- **Ojos de los ciegos:** cerrados siempre; no hay parpadeo. Los cambios de expresión van en la cabeza y en el cuerpo.
- **Lo que tocan** no se dibuja en las hojas: la mano se alinea en Remotion con la pata, la trompa o el colmillo del elefante.
- **Resolución:** una hoja 2 × 2 de 1024 × 1536 da cuadros de 512 × 768. Para el video final se amplía ×2.
- **Riesgo conocido:** la hoja `GRUPO-S1` pide seis personajes en cuatro cuadros. Si el generador no los mantiene iguales entre cuadros, el plano se resuelve con la base estática, cámara en mano y polvo (sin la hoja).

---

## 6. Prompts

Todos los prompts están en [`18-los-ciegos-y-el-elefante-prompts.md`](18-los-ciegos-y-el-elefante-prompts.md) (v1, formato v2): «Lista de generación» con ID · Salida · Adjuntar · Prioridad, un bloque `text` por imagen con solo el prompt, sin aprobaciones intermedias y con la tabla de entrega. Ese documento es la única fuente; este checklist no los repite. **25 imágenes: 17 A, 7 B y 1 C.** Las 18 de generación llevan la Dirección común completa; las 7 ediciones de capas y de detalles, no.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):

- **E1 → E2 → E3 → E4:** cortes por gesto (cada ciego toca una parte distinta; el ritmo da el humor de la fábula).
- **E4 → E5 → E6:** cortes directos; el elefante sigue fuera de cuadro.
- **E6 → C1:** **disolvencia por luz**: el brillo cálido del claro crece y se convierte en la luz de la plaza. Sin rostros superpuestos.
- **C1 → C2 → C3:** cortes; de la plaza al cuarto de Pablo y a la carta.
- **C3 → C4 → C5:** cortes directos; nunca disolver un primer plano de Pablo sobre otro.
- **C5 → C6:** corte a la sabana vacía, en silencio.
- **C6 → R:** la cámara retrocede y el elefante entra en cuadro, entero: es el único momento en que se revela. Sin dip a negro; el sting de ~1 s va integrado sobre el último plano y el bucle empalma con la mano sobre la pata de E1.

---

## 8. Sonido y música sugeridos

La voz la graba la persona; la música y los efectos los elige ella. Toda pista nueva se registra con su licencia antes de usarse (`docs/youtube/MUSICA.md`); las pistas de terceros van fuera de git.

| Momento | Sugerencia | Estado |
|---|---|---|
| E1–E6 (fábula) | Pasos y tanteo en tierra, viento suave; una cama ligera, con un punto de humor en las tres respuestas. | `idea` |
| C1–C3 (Pablo) | La cama cambia a un tono más quieto y cálido; la lámpara, un crepitar muy bajo. Cama posible: **M15** «autumn memory». | M15: `disponible`; resto: `idea` |
| C4 (espejo) | La música casi se apaga; un brillo suave cuando el espejo se aclara. | `idea` |
| C6 (silencio) | Un respiro de silencio de ~1 s. | — |
| R (remate) | La música abre y resuelve; la frase aparece al final. | — |
| Cierre | Sting corto de marca (`ismael-outro-sting-short.wav`). | `disponible` |

---

## 9. Bloqueos y decisiones para la persona

1. **Historia y guion:** aprobados por la persona el 2026-12-03 (`script-approved`). Remate con «Dios».
2. **Voz:** la graba la persona en `/grabar/HIST-018` (3 tomas); sin ella no hay animatic. No bloquea el arte.
3. **Aspecto de Pablo:** decisión de arte por aprobar con los artes crudos (la Biblia no lo describe). Alternativa: no mostrar su rostro y dibujar solo sus manos escribiendo.
4. **Seis ciegos con cara y ojos cerrados:** por aprobar en las bases (sin bastón ni venda para no caricaturizar).
5. **Plano P7:** el hombre de la plaza ya no baja los brazos (ver §1); si la persona lo quiere, se agrega una hoja de grupo de Corinto (B).
6. **Música y efectos:** elegir y registrar los que faltan. Bloquea el video final, no el animatic.
7. **Fecha de publicación:** por definir (viernes, según el calendario).
8. **Siguiente:** `$ismv-artes HIST-018` genera el lote de 25 imágenes y pide una sola aprobación al final; con los artes aprobados sigue `$ismv-preproduccion`.
