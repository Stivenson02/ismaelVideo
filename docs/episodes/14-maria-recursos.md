# HIST-014 — Recursos (checklist v1)

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Historia:** [`14-maria.md`](14-maria.md), guion v1 `script-approved` (2026-11-27). **Prompts:** [`14-maria-prompts.md`](14-maria-prompts.md) · **Voz:** [`14-maria-voz.md`](14-maria-voz.md).
**Etapa:** artes aprobados por la persona el 2026-11-27. Se generaron los 17 recursos listados (10 A, 6 B, 1 C); además, se conserva un segundo intento de MANO-S2 para comparación. Los artes crudos permanecen en `art-inbox/hist-014/`; las piezas procesadas están en `public/assets/` en estado `review`, no `final`, hasta revisar los avisos de preproducción. **Voz medida y hoja de animación completa (2026-12-01)**; opciones por defecto de la preproducción §4 y plan `plan-draft` pendientes de la persona. Registro: [`14-maria-preproduccion.md`](14-maria-preproduccion.md) y [`art-inbox/hist-014/_artes-log.md`](../../art-inbox/hist-014/_artes-log.md).
**Objetivo de entrega:** Eco (Reel de Instagram y Short de YouTube) para el **viernes 4 de diciembre de 2026, 5:00 p. m.** (listo el domingo 29 de noviembre). Este checklist dice qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B, con hojas ampliadas ×2) y la publicación (C).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una hoja de sprites por movimiento, fondos por escena completa + capas editadas, croma liso y preproducción con `tools/ismv_prep.py`. Dirección en [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md). Modo narrador: una sola voz, nadie habla en cuadro.

---

## 1. Desglose por plano

Tiempos estimados con la voz de [`14-maria-voz.md`](14-maria-voz.md) (107 palabras) al ritmo de Joss medido en HIST-008, con ~0,3 s entre audios y las citas más lentas; se ajustan con los `.words.json` reales. Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| M1 | 0–5,0 s | L01 | Escritorio de noche visto desde arriba: la mano escribe *«Dios, ¿cómo va a salir esto?»* (texto manuscrito que aparece en Remotion), se detiene, duda y suelta el lápiz. Título **«¿Se vale preguntarle a Dios?»** (0–3 s). | Push-in lento 1,0 → 1,2 hacia la página | **FH**, **MANO-S1** | **Disolvencia por luz** (8–10 cuadros): el brillo de las luces de Navidad se funde con la luz cálida de la casa de María |
| P2 | 5,0–6,4 s | L02 | María en primer plano, pensativa. Texto **«Lucas 1»**. | Fijo, leve push-in | **FC** (desenfocado detrás), **MARIAC** base con respiración | Corte |
| P3a | 6,4–8,6 s | L03 («En Nazaret, Dios envió al ángel Gabriel») | La calle de Nazaret al atardecer; Gabriel, de espaldas, camina hacia una puerta. | Paneo lateral ~200 px siguiendo a Gabriel (la figura se desliza; no hay ciclo de caminata) | **F1-l0** de HIST-010 (reutilizada), **GABE** | Corte por la puerta |
| P3b | 8,6–10,6 s | L03 («a una virgen comprometida con José: María.») | María en su casa, con un paño doblado en las manos, mirada baja. | Fijo | **FC**, **MARIA-S1** cuadro 1 | Corte |
| P4a | 10,6–13,0 s | L04 («Ella se inquietó.») | Gabriel en el vano de la puerta, a contraluz. María levanta la mirada y se inquieta. | Fijo; plano amplio de la casa | **FC**, **GAB** base, **MARIA-S1** (mira → se inquieta → parpadeo), luz en Remotion (B: **LUZ**) | Corte por mirada |
| P4b | 13,0–15,8 s | L04 (resto) | Gabriel extiende la mano abierta, en un gesto que tranquiliza («no temas»). | Push-in leve 1,0 → 1,1 | **FC**, **GAB-S1** | Corte por mirada (Gabriel mira a la derecha → María mira a la izquierda) |
| P5 | 15,8–20,0 s | L05 + **L06 cita Lc 1:34** | Primer plano de María: baja la mirada, piensa, levanta los ojos con la pregunta. Texto **Lc 1:34**. La música casi se apaga. | Push-in muy lento 1,0 → 1,08 | **FC** (desenfocado), **MARIAC-S1** | Corte |
| P6 | 20,0–27,0 s | L07 + **L08 cita Lc 1:37** | Gabriel sereno, con la mano extendida; la luz detrás de él crece despacio. Con la cita, plano amplio de los dos en la casa. Texto **Lc 1:37**. | Fijo → corte a plano amplio con pull-out leve | **FC**, **GAB-S1** (cuadro 3 sostenido), **MARIA** base, luz (B: **LUZ**) | Corte |
| P7 | 27,0–33,0 s | L09 + **L10 cita Lc 1:38** | Primer plano de María: inclina la cabeza con los ojos cerrados, levanta la mirada serena y sonríe apenas. Texto **Lc 1:38**. El gesto más grande del video. | Fijo; push-in mínimo en la sonrisa | **FC** (desenfocado), **MARIAC-S2** | Corte |
| P8 | 33,0–34,2 s | — (silencio) | La puerta vacía: la luz se retira. María queda sola, en paz («y el ángel se fue de su presencia», Lc 1:38b, no se narra). | Fijo, plano amplio | **FC**, **MARIA** base (B: **MARIA-S2**), luz que se apaga | **Disolvencia por luz** al escritorio |
| M9 | 34,2–38,6 s | L11 | El escritorio: la pregunta sigue escrita; la mano vuelve, toma el lápiz y escribe *«Sí.»* debajo. Frase remate escrita **«Puedes preguntarle a Dios cómo… y aun así decirle que sí.»** | Pull-out leve desde la página | **FH**, **MANO-S2** (B); en el animatic, **MANO-S1** cuadros 1–2 | — |
| Sting | 38,6–39,6 s | Sting | Sting de ~1 s integrado sobre el último plano. | — | Símbolo de Ismael, sting corto | Bucle a M1 (página en blanco) |

**Duración:** ~39–40 s de Reel con la voz de Joss. Con la estimación estándar (155–165 ppm) saldría ~44–46 s; se confirma al medir la voz.

**Reutilización:**
- El **escritorio FH** abre y cierra el video: hace el bucle. La mano es una pieza aparte, así que la página puede verse en blanco (inicio) y con la pregunta y el «Sí» (final), todo escrito en Remotion.
- La **casa FC** da siete planos (P2 a P8): en los primeros planos va desenfocada detrás de María.
- La **calle de Nazaret** es la capa `l0` del taller de HIST-010 (`art-inbox/hist-010/F1/l0.png`), usada sola, como ya hace HIST-010 en su plano P4a.
- **María** usa su base de HIST-010 (medio cuerpo) y un primer plano nuevo (MARIAC) editado desde esa base. El paso de una a otra cae siempre en un corte.

---

## 2. Fichas de personaje

Son decisiones de arte; el texto bíblico no describe el aspecto de nadie. Se copian **sin cambios** en cada prompt donde aparece el personaje.

### María (compartida con HIST-009 y HIST-010)

- «María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.» (copiada literal de [`10-jose-prompts.md`](10-jose-prompts.md)).
- **Base:** `art-inbox/hist-010/MARIA/base.png` (1024 × 1536, artes A de HIST-010 aprobados por la persona el 2026-11-26). Se adjunta en MARIAC, MARIA-S1 y MARIA-S2. **No se genera otra base de María.** Si la persona la rechaza en HIST-010, cambia también aquí y en HIST-009.
- **Primer plano nuevo (MARIAC):** generado con la base adjunta; queda como pieza de María reutilizable (`characters/maria/primer-plano/`), útil también para HIST-015 y HIST-016 si la necesitan.
- **José, el niño y `JMN`** no aparecen en este Eco: no se adjuntan.

### Gabriel (nuevo)

- «Gabriel: ángel con apariencia de varón, alto y de complexión serena, de edad indefinida; rostro sobrio de rasgos sencillos y nobles, piel morena cálida, cabello oscuro corto, sin barba, mirada tranquila y bondadosa; túnica larga de lino blanco marfil, sin adornos, con un manto del mismo tono que cae de los hombros; sandalias sencillas de cuero claro. Una luz cálida dorada lo recorta desde atrás: una línea fina de luz en el contorno de los hombros, el cabello y la túnica, y el frente en una penumbra suave que deja ver el rostro. Sin alas, sin halo, sin aureola, sin resplandor alrededor de la figura, sin armadura, sin rasgos de querubín. Paleta: marfil, oro pálido y piel morena cálida.»

**Por qué así (decisión razonada, aprobada por la persona el 2026-11-27):**
- **Lucas no lo describe.** Solo dice que fue enviado, que «entrando el ángel en donde ella estaba» le habló (1:28) y que «se fue de su presencia» (1:38): entra, habla y se va, como alguien presente en el cuarto, no como una visión en sueños (distinto del ángel de José en HIST-010, que es solo luz).
- **Donde la Biblia sí describe a Gabriel**, aparece como «uno con apariencia de hombre» (Dn 8:15-16) y «el varón Gabriel» (Dn 9:21). Por eso se dibuja como varón, con rostro, y no como una silueta sin rasgos.
- **Sin alas ni halo:** ningún texto sobre Gabriel menciona alas (Dn 9:21 dice que vino «volando con presteza», pero no describe alas; las alas de la Biblia son de serafines y querubines, Is 6:2; Ez 1). El halo es convención de la pintura posterior. Seguimos «Seres celestiales» de `DIRECCION-VISUAL.md`: decidir por relato y evitar la solución automática.
- **Lo celestial, con sobriedad:** la luz de borde y el resplandor detrás (la pieza `LUZ`, compuesta en Remotion) marcan que no es un hombre común sin volverlo espectáculo. El rostro queda en penumbra suave, legible pero no protagonista; nunca habla en cuadro.
- **Alternativa** si la persona prefiere más distancia: Gabriel solo como silueta de luz (como el ángel de HIST-010), sin rostro. Se resolvería con la pieza `LUZ` y una variante de GAB a contraluz completo. Hoy no se pide.

### Otras fichas

- **Mano de hoy (MANO):** mano derecha joven de piel trigueña, dedos delgados y uñas cortas sin pintar, con el puño de la manga de un suéter de punto color mostaza apagado; sostiene un lápiz de madera natural sin letras ni marcas. Persona anónima; no se ve más que la mano. Distinta de la mano de HIST-010 (suéter vino) para que no se lea como la misma persona.

---

## 3. Inventario y estado

Biblioteca revisada el 2026-11-27. Carpetas y nombres exactos: [tabla de entrega](14-maria-prompts.md#tabla-de-entrega-preproducción).

| ID | Recurso | Ruta en `public/assets/` | Existe | Estado | Prioridad y nota |
|---|---|---|---|---|---|
| MARIA | Base de María (medio cuerpo) | `characters/maria/` | Sí, `public/assets/characters/maria/base.png` (reutilizada) | `review` (A de HIST-010 aprobado) | **Reutilizada.** No se volvió a procesar ni sobrescribir en HIST-014. |
| MARIA-S1 | Hoja: el paño → mira → se inquieta → parpadeo | `characters/maria/hist-014/s1/` | Sí | `review` | **A.** Celdas 512 × 768; dos cambios superan 30 %. QA: `art-inbox/hist-014/MARIA/_qa/s1-qa.png`. |
| MARIA-S2 | Hoja: el ángel se fue (mira la puerta → manos al pecho → paz) | `characters/maria/hist-014/s2/` | Sí | `review` | **B.** Celdas 512 × 768; cambios de 33 % y 49 %. El vestuario procesado conserva un cinturón ocre añadido por el generador. QA en `art-inbox/hist-014/MARIA/_qa/s2-qa.png`. |
| MARIAC | Primer plano de María + hojas **S1** (pregunta) y **S2** (el sí) | `characters/maria/primer-plano/` (`s1/`, `s2/`) | Sí | `review` | **A.** Nueva pieza recortada desde croma; hojas de 512 × 768 por cuadro. S2 tiene un salto de 46 % en «levanta». |
| GAB | Gabriel (cuerpo entero) + hoja **S1** «no temas» + **GABE** de espaldas | `characters/gabriel/` (`s1/`) | Sí | `review` | **A.** Base y espalda con alfa; celda de S1 512 × 768. |
| LUZ | Resplandor cálido sobre negro | `characters/gabriel/luz-hist-014.png` | Sí | `review` | **B.** Se conserva sobre negro para composición «screen» detrás de Gabriel. |
| ANGEL-ref | Mensajero a contraluz (HIST-001) | `characters/angel/angel-warm-backlit-silhouette.png` | Sí (1024 × 1536, RGBA) | `no requerido` | Otro diseño de ángel; no se mezcla con Gabriel. |
| FH | Escritorio de noche visto desde arriba (escena completa) | `backgrounds/hist-014-escritorio-noche/` | Sí | `review` | **A.** Placa fija, escalada a 1440 × 2560; fuente 941 × 1672 (por debajo del tamaño pedido). |
| FC | Casa de María: full + l0 (patio y cielo por la puerta) + l1 (habitación) + l2 (taburete y vasijas) | `backgrounds/nazaret-casa-maria/` | Sí | `review` | Full y capas escaladas a 1680 × 2240; fuente 1086 × 1448. `l0` no pudo registrarse contra `full`; cobertura apilada vs referencia: 2,8 %. |
| F1-l0 | Calle de Nazaret al atardecer (capa lejana del taller de HIST-010) | `backgrounds/nazaret-taller-jose/` | Sí, reutilizada desde HIST-010 | `review` (A de HIST-010 aprobado) | **Reutilizada** en P3a. Mantiene follaje no pedido y resolución menor al lienzo; sirve para el animatic, revisar para el final. |
| MANO-S1 | Mano que escribe y duda (gancho) | `props/hist-014/mano-s1/` | Sí | `review` | **A.** Celdas 512 × 768; falló el registro en «duda» y «suelta». |
| MANO-S2 | Mano que vuelve y escribe «sí» (bucle) | `props/hist-014/mano-s2/` | Sí | `review` | **B.** Celdas 512 × 768; falló el registro en 3 cuadros y el movimiento no enlaza del todo con S1. Se usa `mano-s2.png`; `mano-s2-v2.png` queda solo para comparar. |
| VOZ | Narración Fish en 11 audios + tiempos por palabra | `audio/narration/14-maria-L01-gancho.mp3` … `-L11-remate.mp3` (+ `.words.json`) | Sí (2026-12-01) | `animatic` | **A.** Voz **Joss**, generada el 2026-12-01 y medida con `tools/ismv_prep.py voz`: 38,1 s de archivo; los 11 dicen su frase. L06 «¿Cómo será esto?» sale rápida (0,76 s): se le da aire en el montaje (riesgo anotado). Falta anotar modelo y plan de Fish (no bloquea). |
| MUS | Música (ver §8) | `audio/music/` | Sí | `disponible` | M15 (relato) y M18 villancico (solo el escritorio, lejano), registradas. M06 no se usa (es IA). |
| SFX | Efectos (ver §8) | `audio/sfx/terceros/` | Parcial | `disponible` | Viento suave: S06 `s06-viento-ambiente-159611.mp3`; lápiz que cae: S12 `s12-golpe-corto-suave-44138.mp3`. **Ausentes:** lápiz sobre papel (se omite) y brillo (sustituto por defecto S18 `s18-sincopa-suave-47274.mp3`; alternativa S22 campanita). Registrados en `docs/youtube/MUSICA.md` §10–§11, sin escuchar. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí (1,00 s) | `disponible` | En uso desde HIST-004. |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting. |
| TXT | Título, letra manuscrita del cuaderno, «Lucas 1», Lc 1:34 · 1:37 · 1:38, subtítulos y frase remate | Composición en Remotion | — | `no requerido` como arte | Subtítulos fuera de las caras (arriba o abajo según el plano). Fuente manuscrita con licencia libre, por elegir en el plan. |
| COVER | Portada vertical (guía) | `concepts/episodes/maria/instagram-cover-guide.png` → `social/hist-014/instagram-reel-cover.png` | Guía sí; portada final no | `review` | **C.** Guía copiada a conceptos; fuente 992 × 1586 (por debajo de 9:16 y del tamaño final). Falta componer título, «Lucas 1» y símbolo oficial a 1080 × 1920. |
| — | María concepto antiguo | `concepts/biblical-stories/mary-quiet-strength-and-faith.png` | Sí | `no requerido` | Diseño distinto de la ficha fija; no se usa para no mezclar dos Marías. |
| — | José, el niño, `JMN`, Zacarías, Elisabet | — | — | `no requerido` | El guion no los muestra. |

**Artes crudos aprobados por la persona (2026-11-27).** Los derivados de `tools/ismv_prep.py` están guardados en las rutas de la tabla y siguen en `review`: los sprites tienen celdas de 512 × 768; hay registros fallidos y saltos mayores del 30 % anotados en el documento de preproducción. **Para armar el animatic** también falta la voz de 11 frases. Para video final siguen pendientes la revisión de los derivados, resolución apta para pantalla completa, música y efectos con licencia. La guía C está guardada; la portada final aún debe componerse.

---

## 4. Lienzo de los fondos

Estimación conservadora de `SPIKE-001`: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1`. Como cada plano de un mismo fondo encuadra otra zona, el «recorrido» incluye la distancia entre los encuadres. **Todas las capas de un fondo comparten lienzo y coordenadas.**

| Fondo | Planos y recorrido | Capas (p) | Mínimo (capa más exigente) | Pedir (proporción → lienzo final) |
|---|---|---|---|---|
| FH Escritorio | M1 y M9: push-in 1,0 → 1,2 hacia la página, deriva de ~80 px | placa única (1,0) | 1256 × 2096 | **9:16 → 1440 × 2560** (el margen da densidad para el zoom 1,2) |
| FC Casa de María | P2–P8: de la puerta (izquierda) a María (centro-derecha) ~350 px en X, ~80 px en Y; push-ins de hasta 1,1 | l0 patio y cielo (0,4) · l1 habitación (1,0) · l2 taburete y vasijas (1,3) | l2: 1631 × 2120 | **3:4 → 1680 × 2240** |
| F1-l0 Calle (reutilizada) | P3a: paneo ~200 px | sola, opaca | — | Ya existe a 1086 × 1448 (HIST-010 la escala a 1620 × 2160): sirve para el animatic; para el final, reescalado de calidad |

- El generador entrega la proporción pedida a su mayor resolución (en HIST-010, ~941 × 1672 para 9:16 y ~1086 × 1448 para 3:4); la preproducción (`layers --size`) escala al lienzo final. Si queda por debajo de la mitad del lienzo, conviene un reescalado de calidad o regenerar; un lienzo insuficiente queda como guía.
- **Croma de las capas:** verde `#00FF00` (la casa no tiene plantas).
- Personajes y props: 2:3, a la mayor resolución.

---

## 5. Personajes animados: hojas de sprites

Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Remotion cambia los cuadros a 12 fps y sostiene con respiración y parpadeo. La luz no cambia dentro de una hoja: el atardecer y la luz de Gabriel se agregan en la animación. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte.

| Hoja | Prioridad | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|---|
| GAB `sprite-s1` | A | 2 × 2, 2:3 | manos juntas → abre la mano → la extiende («no temas») → parpadeo | P4b, P6 |
| MARIA `sprite-s1` | A | 2 × 2, 2:3 | el paño, mirada baja → mira a la izquierda → se inquieta → parpadeo | P3b, P4a |
| MARIAC `sprite-s1` | A | 2 × 2, 2:3 | piensa → la pregunta en los ojos → parpadeo → escucha | P5 |
| MARIAC `sprite-s2` | A | 2 × 2, 2:3 | inclina la cabeza, ojos cerrados → levanta la mirada → sonrisa leve → parpadeo | P7 |
| MANO `mano-s1` | A | 2 × 2, 2:3 | escribe → se detiene → duda → suelta el lápiz | M1 |
| MARIA `sprite-s2` | B | 2 × 2, 2:3 | mira la puerta → manos al pecho → paz → parpadeo | P8 |
| MANO `mano-s2` | B | 2 × 2, 2:3 | toma el lápiz → escribe → levanta → reposa | M9 |

- **Bocas:** cerradas en todos los cuadros. Narrador externo; no hay boca animada.
- **Gabriel de espaldas (GABE)** es una base aparte, sin hoja: se desliza en el paneo de P3a.
- **Resolución:** una hoja 2 × 2 de 1024 × 1536 da cuadros de 512 × 768. Para el video final se amplía ×2; en los primeros planos (MARIAC) importa más.
- **Manos:** la mano entra y sale del cuadro; si la hoja de QA muestra que salta, se procesa con `--no-stabilize`. La letra la escribe Remotion siguiendo la punta del lápiz (cuadro 1); el registro de la mano sobre la página se ajusta en el plan.

---

## 6. Prompts

Todos los prompts están en [`14-maria-prompts.md`](14-maria-prompts.md) (v1, formato v2): «Lista de generación» con ID · Salida · Adjuntar · Prioridad, un bloque `text` por imagen con solo el prompt, sin aprobaciones intermedias y con la tabla de entrega (preproducción). Ese documento es la única fuente; este checklist no los repite. **17 imágenes: 10 A, 6 B y 1 C.** Las 14 de generación llevan la Dirección común completa; las 3 ediciones de capas, no.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):

- **M1 → P2:** **disolvencia por luz**: el brillo cálido de las luces del escritorio crece y se convierte en la luz de la casa de María. Sin rostros superpuestos (en M1 no hay caras).
- **P2 → P3a → P3b:** cortes; la puerta de la calle (P3a) y la puerta de la casa (P4a) son el mismo umbral narrativo.
- **P3b → P4a ↔ P4b:** cortes por mirada (Gabriel mira a la derecha; María, a la izquierda).
- **P4b → P5 → P6 → P7:** cortes directos; nunca disolver un primer plano de María sobre otro.
- **P7 → P8:** corte al plano amplio; la luz de la puerta se retira (es la salida del ángel).
- **P8 → M9:** **disolvencia por luz** inversa: la última luz de la casa se vuelve el brillo del escritorio.
- **M9:** sting integrado de ~1 s, sin dip a negro; al volver a M1 la página está en blanco y el bucle empalma con «Le escribes a Dios una pregunta…».

---

## 8. Sonido y música sugeridos

La voz, la música y los efectos los elige la persona. Toda pista nueva se registra con su licencia antes de usarse (registro común en `docs/youtube/MUSICA.md`); las pistas de terceros van fuera de git.

| Momento | Sugerencia | Estado |
|---|---|---|
| M1 y M9 (escritorio) | Lápiz sobre papel; un villancico instrumental muy lejano (si HIST-010 ya eligió uno con licencia, el mismo, para unir la serie). | `idea` |
| P2–P4 (Nazaret) | Ambiente suave de tarde, viento; un acorde cálido con brillo cuando aparece Gabriel. Cama: **M15** «autumn memory» (piano y cuerdas). | M15: `disponible`; brillo: `idea` |
| P5 (la pregunta) | La música baja casi al silencio en «¿Cómo será esto?». | — |
| P6–P7 (respuesta y el sí) | La música vuelve y abre en «He aquí la sierva del Señor». Alternativa: **M06** «Melodic Piano» (hecha con IA: se declara). | `disponible` |
| P8 | Un respiro de silencio con la luz que se va. | — |
| Cierre | Sting corto de marca (`ismael-outro-sting-short.wav`). | `disponible` |

Una sola familia sonora: mejor una sola pista que cambie de intensidad que dos que choquen.

---

## 9. Bloqueos y decisiones para la persona

1. **Historia y guion:** aprobados por la persona el 2026-11-27 (`script-approved`).
2. **Artes crudos:** lote aprobado por la persona el 2026-11-27. Gabriel quedó aprobado como varón de rostro sereno, lino marfil y luz de borde, sin alas ni halo.
3. **Dos inferencias del guion:** «no entendía cómo» y «el ángel no la regañó». Si prefiere no inferir, está el recorte de L07 (ver `14-maria-voz.md`).
4. **Línea opcional de Zacarías** (enfoque B, +11 palabras): fuera por ahora para no pasar de ~110 palabras.
5. **Voz:** generada en Fish con Joss y medida el 2026-12-01; la hoja de animación ya tiene tiempos reales ([`14-maria-preproduccion.md`](14-maria-preproduccion.md) §6–§7). L06 sale rápida (0,76 s): aire en el montaje; si suena apurada, se regenera solo L06.
6. **Orden con HIST-010:** la base de María y el fondo de la calle ya están procesados en la biblioteca desde HIST-010 y se reutilizan. No se sobrescribieron.
7. **Revisión de preproducción:** las piezas procesadas están en `review`. Celdas de sprites a 512 × 768; avisos de registro y continuidad están en [`14-maria-preproduccion.md`](14-maria-preproduccion.md) y sus hojas QA en `art-inbox/hist-014/*/_qa/`.
8. **Música y efectos:** elegir y registrar los que faltan. Bloquea el video final, no el animatic.
9. **Revisión de arte crudo:** completada; derivados procesados aún en `review` según QA.

## 10. Aprobación de artes y registro de preproducción

- **Aprobación de artes crudos:** la persona aprobó todo el lote el 2026-11-27. Son 17 recursos de la lista (10 A, 6 B y 1 C); se mantiene `mano-s2-v2.png` como comparación y se usa como mejor intento `mano-s2.png`. La base de María y la calle de Nazaret se reutilizan desde HIST-010.
- **Ubicación:** los recursos procesados están en `public/assets/` según la tabla de entrega. Los PNG crudos siguen en `art-inbox/hist-014/`.
- **Estado de derivados:** `review`, no `final`. Las limitaciones de resolución y continuidad se detallan en [`14-maria-preproduccion.md`](14-maria-preproduccion.md).
- **Siguiente (2026-12-01):** voz medida y hoja de animación completa (45,0 s, 1350 cuadros). La persona revisa las opciones por defecto de la preproducción §4 y el plan [`../plans/HIST-014-plan.md`](../plans/HIST-014-plan.md) (`plan-draft`); con esa aprobación los derivados pasan a `animatic`.
