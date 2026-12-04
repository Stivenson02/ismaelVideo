# HIST-016 — Recursos (checklist v1)

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Historia:** [`16-simeon-y-ana.md`](16-simeon-y-ana.md), guion v1 aprobado por la persona el 2026-11-27 («Apruebo todo»). **Prompts:** [`16-simeon-y-ana-prompts.md`](16-simeon-y-ana-prompts.md) · **Voz:** [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md).
**Etapa (2026-12-01):** preproducción hecha: artes procesados en `public/assets/` y voz medida; hoja de animación de 40,0 s en [`16-simeon-y-ana-preproduccion.md`](16-simeon-y-ana-preproduccion.md). Piezas en `review` hasta que la persona apruebe sus opciones de §4; gate `ready-for-plan` para el animatic condicionado a esa aprobación. Antes: artes aprobados por la persona el 2026-11-27. El lote de 22 imágenes está en `art-inbox/hist-016/`; registro y observaciones en [`_artes-log.md`](../../art-inbox/hist-016/_artes-log.md). Las bases de JOSE, MARIA y JMN se reutilizan desde HIST-010.
**Objetivo de entrega:** Eco (Reel de Instagram y Short de YouTube) para el viernes 15 de enero de 2027, 5:00 p. m. (movido el 2026-12-01 por la persona: pausa de Ecos del 1 al 14 de enero) (listo el domingo 10 de enero). Este checklist dice qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B, con hojas ampliadas ×2) y la publicación (C).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una hoja de sprites por movimiento, fondos por escena completa + capas editadas, croma liso y preproducción con `tools/ismv_prep.py`. Dirección en [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md). Modo narrador: una sola voz, nadie habla en cuadro.

---

## 1. Desglose por plano

Tiempos estimados con la voz de [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md) (110 palabras al ritmo medido de Joss en HIST-008, ~215 ppm de habla, con ~0,4 s entre audios y ~0,6 s antes del remate); se ajustan con los `.words.json` reales. Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| M1 | 0–4,6 s | L01 | Pared de una casa de hoy, mañana fría de enero, luz azulada con un rayo de sol entrando por la ventana. **La mano cuelga el calendario en blanco** en un clavo (0–2,5 s); push-in al calendario vacío (2,5–4,6 s). Título **«¿Todavía esperando?»** (0–3 s). | Push-in 1,0 → 1,25 hacia el calendario (~120 px X, ~150 px Y hacia arriba) | **FM** (full; B: l0, l1), **MANO-S1** (lleva el calendario), **CAL** | **Barrido de luz:** el sol de la ventana crece y llena el cuadro |
| P2 | 4,6–6,6 s | L02 | Atrio del templo por la mañana. Simeón de pie bajo la columnata, mirando hacia la entrada, esperando. Texto **«Lucas 2»**. | Fijo con push-in leve 1,0 → 1,05 | **FT** (full; B: l0, l1), **SIM-S1** cuadros 1–2 | Continúa (mismo plano) |
| P3 | 6,6–9,4 s | L03 | Una luz cálida y suave baja sobre Simeón (el Espíritu Santo, solo luz); él cierra los ojos, escucha, y los abre con esperanza. | Push-in 1,05 → 1,15 | **FT**, **SIM-S1** cuadros 3–4, luz en Remotion | Corte |
| P4a | 9,4–12,0 s | L04 («Movido por el Espíritu, fue al templo…») | Gran plano del atrio: tilt desde la fachada del santuario hasta el patio enlosado, con gente pequeña pintada en la escena. | Tilt de ~700 px en Y | **FT** (gran plano) | Paneo continuo hacia la puerta |
| P4b | 12,0–14,6 s | L04 («…justo cuando José y María llegaban con el niño.») | Por la gran puerta entran José y María con el niño, despacio. | Paneo de ~300 px en X; la base entra deslizándose | **FT**, **JMN** (base de HIST-010, sin cambios) | Corte por mirada (ellos miran a la izquierda → Simeón mira a la derecha) |
| P4c | 14,6–16,4 s | L05 («Lo tomó en brazos…») | Simeón los ve, los reconoce y extiende las manos. | Fijo | **FT**, **SIM-S2** (frente → ve → reconoce → extiende) | Corte (cambio de base en el corte) |
| P5 | 16,4–17,6 s | L05 («…y bendijo a Dios:») | Simeón con el niño en brazos; José y María a su lado, maravillados. | Fijo, leve pull-out | **FT**, **SIMN** base (B: **SIMN-S1**) | Corte a plano más cerrado |
| P6 | 17,6–24,0 s | **L06 cita Lc 2:29-30** | Simeón mira al niño, alza el rostro con los ojos cerrados, en paz, y vuelve a mirarlo. Luz cálida sobre los dos. Texto **Lc 2:29-30**. | Push-in lento 1,0 → 1,12 | **FT** (desenfocado), **SIMB-S1** | Corte por mirada (Simeón mira a la izquierda → Ana mira a la derecha) |
| P7 | 24,0–28,6 s | L07 | Ana llega por la columnata, ve al niño (fuera de cuadro, a la derecha) y su cara se ilumina. | Paneo corto que la acompaña (~150 px) | **FT**, **ANA-S1** cuadros 1–2 | Continúa |
| P8 | 28,6–32,4 s | L08 | Ana alza el rostro y da gracias; después se vuelve hacia un grupo de gente del templo que la escucha y sonríe. Texto **Lc 2:38** (opcional). | Pull-out leve que descubre al grupo | **FT**, **ANA-S1** cuadros 3–4, **GENTE** base (B: **ANA-S2**, **GENTE-S1**) | **Disolvencia de luz** (8–10 cuadros): el sol del atrio pasa a la luz de la ventana |
| M2 | 32,4–39,5 s | L09 + sting | La pared de hoy, ya con sol cálido: el calendario colgado; tilt hasta la mesa, donde las mismas manos abren una Biblia y se juntan sobre ella. Pausa de ~0,6 s antes de la frase. Frase remate escrita **«Esperar cerca de Dios nunca es tiempo perdido.»** Sting de ~1 s sobre el último plano. | Tilt de ~350 px hacia abajo; push-in leve en las manos | **FM**, **CAL**, **MANO-S2**, símbolo de Ismael | Sting integrado; el bucle empalma con M1 («Cuelgas el calendario nuevo…») |

**Reutilización:**
- La **escena de hoy** (FM + CAL + manos) abre y cierra el video: eso hace el bucle. El calendario es un prop aparte, así que la pared sirve con y sin él.
- El **atrio del templo FT** da todos los planos bíblicos (P2 a P8): columnata a la izquierda (Simeón, Ana), gran puerta a la derecha (llegada), patio al centro (Simeón con el niño, el grupo). Un solo espacio, un solo fondo.
- **José, María y el niño** se reutilizan de HIST-010: la base `JMN` tal cual para la llegada (P4b) y las bases `JOSE`, `MARIA` y `JMN` como referencias adjuntas de las piezas nuevas (`SIMB`, `SIMN`). No se rediseñan.
- **Simeón** tiene dos bases de medio cuerpo: sin el niño (S1, S2) y con el niño (SIMB-S1); el paso de una a otra cae en los cortes P4c → P5 → P6.

---

## 2. Fichas de personaje

Son decisiones de arte; el texto bíblico no describe su aspecto. Se copian **sin cambios** en cada prompt donde aparece el personaje.

### Fichas compartidas con HIST-010 (copiadas literalmente de [`10-jose-prompts.md`](10-jose-prompts.md))

- «José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.»
- «María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.»
- «El niño: recién nacido envuelto en pañales de lino color crema.» — En este episodio tiene **unos cuarenta días**: en los prompts se añade una línea aparte («igual de pequeño, con la carita un poco más despierta»), sin tocar la ficha.

**Bases que se adjuntan como referencia** (dueño: HIST-010; aprobadas por la persona el 2026-11-26):

| Base | Ruta | Uso aquí |
|---|---|---|
| José | `art-inbox/hist-010/JOSE/base.png` | Referencia de `SIMN` (y de `SIMN-S1`). |
| María | `art-inbox/hist-010/MARIA/base.png` | Referencia de `SIMN`. |
| José y María con el niño | `art-inbox/hist-010/JMN/base.png` | **Se usa tal cual** en P4b (llegada) y es la referencia del niño en `SIMB` y `SIMN`. |

Si la persona cambiara alguna de esas bases en HIST-010, hay que regenerar aquí `SIMB`, `SIMN` y sus hojas.

### Fichas nuevas de este episodio

- **Simeón:** «Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias.»
  - *Por qué no se confunde:* Samuel (HIST-011) es alto, de barba blanca larga y desordenada, cabeza descubierta y manto marrón con franja índigo; el avaro (HIST-011) es calvo, pálido, flaco y sin barba; los mayores de las multitudes (HIST-008: barba gris larga, turbante blanco roto, túnica parda; HIST-010: barba gris, turbante arena; HIST-011 PUEC: barba gris corta, manto pardo) llevan turbante o cabeza descubierta y tonos pardos. Simeón es bajo, de cara redonda, piel morena oscura, barba blanca **corta** y cabeza cubierta con el manto crema de flecos azules (Nm 15:38, sin rayas de talit moderno).
- **Ana:** «Ana: mujer muy anciana, menuda y delgada, un poco encorvada, rostro pequeño y alargado con muchas arrugas finas, piel morena clara tostada, ojos oscuros grandes, vivos y brillantes, nariz pequeña, sonrisa serena; cabello blanco que asoma sobre la frente bajo un velo largo de lana color ciruela apagado; túnica sencilla color gris piedra claro, sin adornos ni joyas; manos delgadas y huesudas; sandalias.»
  - *Por qué no se confunde:* las mujeres mayores anteriores llevan pañuelo terracota y túnica ocre (HIST-008) o manto pardo oscuro (HIST-010); Ana es la única con velo ciruela y túnica gris, menuda y encorvada.
- **Gente del templo (GENTE):** «cuatro personas inventadas que están en el atrio del templo: un hombre de mediana edad, calvo en la coronilla, con barba castaña corta y túnica color piedra con manto azul pizarra oscuro; una mujer joven con velo color arena rosado y túnica terracota oscuro; un muchacho de unos quince años, sin barba, de cabello negro rizado, con túnica color crudo; y una mujer de mediana edad con velo color rojo óxido apagado y túnica parda clara. Pieles morena oliva y trigueña, variadas; caras sencillas, legibles y expresivas, nunca siluetas; ropa sencilla, sin joyas.»
- **Mano de hoy (MANO):** «mano de un adulto mayor de unos 60 años, piel trigueña con algunas arrugas y manchas suaves, nudillos marcados, uñas cortas, un anillo de matrimonio sencillo de oro opaco en el anular, y el puño de un suéter de lana gris jaspeado.» Persona anónima; solo se ven las manos. Es distinta de la mano de HIST-010 (suéter vino) a propósito: es otra persona, y su edad hace eco a Simeón y Ana.
- **Calendario (CAL):** calendario de pared de papel mate, sin números, letras ni marcas: en la mitad superior una ilustración sencilla de un amanecer sobre colinas, en la mitad inferior una cuadrícula de casillas vacías; un cordel para colgarlo.
- **El Espíritu Santo:** solo luz cálida y suave que baja sobre Simeón (Remotion); sin paloma ni figura (`DIRECCION-VISUAL.md`, «Seres celestiales y lo sobrenatural»).

---

## 3. Inventario y estado

Biblioteca revisada el 2026-11-27. Carpetas y nombres exactos: [tabla de entrega](16-simeon-y-ana-prompts.md#tabla-de-entrega-preproducción).

| ID | Recurso | Ruta en `public/assets/` | Existe | Estado | Prioridad y nota |
|---|---|---|---|---|---|
| SIM | Base de Simeón (medio cuerpo) + hojas **S1** espera y **S2** los ve llegar | `characters/hist-016/simeon/` (`s1/`, `s2/`) | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | **A.** Diseño nuevo; observación de boca abierta en base y S1, aceptada y registrada. |
| SIMB | Simeón con el niño en brazos (base 2:3) + hoja **S1** el cántico | `characters/hist-016/simeon-nino/` (`s1/`) | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | **A.** El niño sale de `JMN`. |
| SIMN | Simeón con el niño, José y María a su lado (base 1:1) + hoja **S1** | `characters/hist-016/simeon-familia/` (`s1/`) | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | Base **A**; hoja **B**. |
| ANA | Base de Ana + hoja **S1** llega y da gracias + hoja **S2** habla del niño | `characters/hist-016/ana/` (`s1/`, `s2/`) | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | Base y S1 **A**; S2 **B**. |
| GENTE | Gente del templo (base 1:1) + hoja **S1** | `characters/hist-016/gente/` (`s1/`) | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | Base **A**; hoja **B**. Caras sencillas, nunca siluetas. |
| JMN | José y María con el niño | `art-inbox/hist-010/JMN/base.png` → `characters/jose-maria-nino/` | Sí (`public/assets/characters/jose-maria-nino/base.png`, 1254 × 1254, ya procesada) | `disponible` (aprobada por la persona el 2026-11-26) | **Reutilizada** en P4b y como referencia. Se procesa con el comando de HIST-010 (ver tabla de entrega). |
| JOSE / MARIA | Bases de José y de María | `art-inbox/hist-010/JOSE/base.png`, `MARIA/base.png` | Sí | `disponible` (aprobadas el 2026-11-26) | Solo como **referencia adjunta**; no aparecen solas en este Eco. |
| FT | Atrio del templo de Herodes por la mañana: full + l0 (cielo y santuario) + l1 (patio, columnata y puerta) | `backgrounds/hist-016-templo/` | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | full **A**; capas **B** (el animatic usa `full` como placa con cámara). |
| FM | Casa de hoy, pared con ventana y mesa: full + l0 (pared y ventana) + l1 (mesa) | `backgrounds/hist-016-casa-enero/` | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | full **A**; capas **B**. Única escena con excepción moderna. |
| CAL | Calendario de pared en blanco | `props/hist-016/calendario.png` | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | **A.** |
| MANO-S1 | Mano que cuelga el calendario (gancho) | `props/hist-016/mano-s1/` | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | **A.** |
| MANO-S2 | Manos que abren la Biblia y se juntan (remate) | `props/hist-016/mano-s2/` | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | **A.** |
| VOZ | Narración Fish en 9 audios + tiempos por palabra | `audio/narration/16-simeon-y-ana-L01-gancho.mp3` … `-L09-remate.mp3` (+ `.words.json`) | Sí (2026-12-01) | `review` (Joss, medida: 35,1 s; «Si Meón» de L02 por confirmar de oído) | **A.** Guion listo en [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md): 110 palabras, 583 caracteres, el audio más largo de 105. La cita Lc 2:29-30 va en un audio propio, con la misma voz. |
| MUS | Música (ver §8) | `audio/music/` | Parcial | `disponible` | M06 y M15 ya registradas. |
| SFX | Efectos (ver §8) | `audio/sfx/terceros/` | Parcial | `disponible` / `idea` | Pasos (S07) y murmullo interior (S15) ya registrados; tórtolas, papel del calendario y página de la Biblia faltan. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí (1,00 s) | `disponible` | En uso desde HIST-004. |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting. |
| TXT | Título, «Lucas 2», Lc 2:29-30, Lc 2:38, subtítulos y frase remate | Composición en Remotion | — | `no requerido` como arte | Subtítulos fuera de las caras (arriba o abajo según el plano). |
| COVER | Portada vertical (guía) | `concepts/episodes/simeon-y-ana/instagram-cover-guide.png` → `social/hist-016/instagram-reel-cover.png` | Sí (2026-12-01) | `review` (aprobado en art-inbox el 2026-11-27; procesado el 2026-12-01, ver [preproducción](16-simeon-y-ana-preproduccion.md)) | **C.** La guía va sin texto; título, «Lucas 2» y símbolo se componen en Remotion a 1080 × 1920. Sirve también de miniatura del Short. |
| — | Tórtolas de la ofrenda, sacerdote, altar, santuario por dentro | — | — | `no requerido` | El guion no los nombra. Las tórtolas solo suenan (ambiente). |

**Para el animatic** bastan las 14 imágenes A, la base `JMN` de HIST-010 y la voz. **Para el video final** hacen falta además las 7 B, las hojas ampliadas ×2, música y efectos con licencia y la revisión de arte. **Para publicar**, la portada C.

---

## 4. Lienzo de los fondos

Estimación conservadora de `SPIKE-001`: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1` (los planos solo acercan desde zoom 1). Como cada plano de un mismo fondo encuadra otra zona, el «recorrido» incluye la distancia entre los encuadres de esos planos. **Todas las capas de un fondo comparten lienzo y coordenadas.**

| Fondo | Planos y recorrido | Capas (p) | Mínimo (capa más exigente) | Pedir (proporción → lienzo final) |
|---|---|---|---|---|
| FT Atrio del templo | P2–P8: de la columnata (izquierda) a la puerta (derecha) ~400 px en X; tilt de la fachada del santuario al patio ~700 px en Y; push-ins de hasta 1,15 | l0 cielo y santuario (0,4) · l1 patio, columnata y puerta (1,0) | l1: (1080 + 400) + 96 = **1576** × (1920 + 700) + 96 = **2716** | **9:16 → 1620 × 2880** |
| FM Casa de hoy | M1: push-in 1,0 → 1,25 hacia el calendario (~120 px en X). M2: tilt del calendario a la mesa ~350 px; recorrido total en Y ~500 px | l0 pared y ventana (0,6) · l1 mesa (1,0) | l1: (1080 + 120) + 96 = **1296** × (1920 + 500) + 96 = **2516** | **9:16 → 1440 × 2560** |

- El generador entrega la proporción pedida a su mayor resolución; la preproducción (`layers --size`) escala al lienzo final. Si entrega menos de la mitad del lienzo, conviene un reescalado de calidad o regenerar; un lienzo insuficiente queda como guía.
- Las capas son **ediciones de la escena completa**: quitar lo cercano y pintar lo que hay detrás, o aislar lo cercano sobre croma. La prueba de parallax de la preproducción marca los huecos en magenta.
- **Croma de las capas:** verde `#00FF00` en las dos (ninguna escena tiene vegetación verde: el atrio es de piedra y la casa no lleva plantas).
- **FT** pide la escena en vertical alto: la fachada del santuario arriba, la puerta grande con escalones a la derecha, la columnata a la izquierda y el patio enlosado abajo, para que todos los planos salgan de la misma imagen.
- Personajes y props: 2:3 (Simeón, Simeón con el niño, Ana, manos, calendario) o 1:1 (grupos), a la mayor resolución.

---

## 5. Personajes animados: hojas de sprites

Cada personaje tiene una **base** sobre verde liso que va adjunta en sus hojas. Cada movimiento es una **hoja** con todos sus cuadros; Remotion los cambia a 12 fps y sostiene con respiración y parpadeo. La luz no cambia dentro de una hoja: la luz del Espíritu, el sol del atrio y la mañana de hoy se agregan en la animación. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte.

| Hoja | Prioridad | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|---|
| SIM `sprite-s1` | A | 2 × 2, 2:3 | mira a lo lejos → parpadeo → cierra los ojos y escucha → abre los ojos con esperanza | P2, P3 |
| SIM `sprite-s2` | A | 2 × 2, 2:3 | frente → ve (gira la mirada) → reconoce (mano al pecho) → extiende las manos | P4c |
| SIMB `sprite-s1` | A | 2 × 2, 2:3 | mira al niño → alza el rostro, ojos cerrados → paz, sonrisa serena → vuelve a mirarlo | P6 |
| ANA `sprite-s1` | A | 2 × 2, 2:3 | llega mirando → asombro alegre → da gracias, rostro alzado → sonríe al frente | P7, P8 |
| MANO `mano-s1` | A | 2 × 2, 2:3 | sostiene el calendario → lo engancha → lo suelta → sale | M1 |
| MANO `mano-s2` | A | 2 × 2, 2:3 | abre la Biblia → apoya las manos → las junta → sostiene | M2 |
| SIMN `sprite-s1` | B | 2 × 2, 1:1 | José y María miran a Simeón → se miran entre sí → miran al niño, sonriendo → parpadeo | P5 |
| ANA `sprite-s2` | B | 2 × 2, 2:3 | se vuelve → señala con la mano abierta → sonríe con entusiasmo → parpadeo | P8 |
| GENTE `sprite-s1` | B | 2 × 2, 1:1 | escuchan → se miran → sonríen con esperanza → parpadeo | P8 |

- **Bocas:** cerradas en todos los cuadros. Simeón y Ana hablan en el relato, pero el narrador es el único que dice su cita; no hay boca animada (modo narrador). Ana «habla del niño» con gestos y sonrisa, labios cerrados.
- **Resolución:** una hoja 2 × 2 de 1024 × 1536 da cuadros de 512 × 768. Para el video final se amplía ×2 en el generador; la preproducción avisa si un cuadro queda por debajo de ~1100 px de alto.
- **Manos:** entran y salen del cuadro, así que la alineación automática de `sprites` puede mover el objeto. Si la hoja de QA muestra saltos (como pasó en HIST-010 con MANO-S1 y MANO-S3), se procesa con `--no-stabilize` y se fija el objeto con un `regions` limitado a la mano.
- **Anclaje:** lo calcula la preproducción (centro inferior de la figura) y queda en cada `*.set.json`.

---

## 6. Prompts

Todos los prompts están en [`16-simeon-y-ana-prompts.md`](16-simeon-y-ana-prompts.md) (v1, formato v2): «Lista de generación» con ID · Salida · Adjuntar · Prioridad, un bloque `text` por imagen con solo el prompt, sin aprobaciones intermedias y con la tabla de entrega. Ese documento es la única fuente; este checklist no los repite. **22 imágenes: 14 A, 7 B y 1 C.** Las 18 de generación llevan la Dirección común completa; las 4 ediciones de capas, no.

### Artes generados y aprobación

**Aprobados por la persona el 2026-11-27** («aprobado esos»): los 22 artes del lote, 14 de prioridad A, 7 B y 1 C. No hacen falta artes nuevos para el desglose actual. Se reutilizan las bases JOSE, MARIA y JMN de HIST-010, el logo oficial y el sting ya disponibles; los textos y referencias se componen en Remotion. Voz, música y efectos siguen a cargo de la persona.

Observación aceptada para esta aprobación: la boca de Simeón quedó visualmente abierta en `SIM/base.png` y `SIM/sprite-s1.png` pese a dos regeneraciones de cada una. Las alternativas `-v2` y `-v3` se conservan en la bandeja; el detalle de intentos está en `_artes-log.md`.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):

- **M1 → P2:** **barrido de luz**. El rayo de sol de la ventana crece hasta blanquear el cuadro y, al bajar, es ya la luz de la mañana en el atrio. Motivado por la luz de la escena, no un dip genérico.
- **P2 → P3:** mismo plano; el push-in sigue y entra la luz cálida sobre Simeón.
- **P3 → P4a:** corte al gran plano del templo.
- **P4a → P4b:** paneo continuo sobre el mismo fondo, del santuario a la puerta.
- **P4b → P4c:** **corte por mirada** (José y María miran hacia la izquierda; Simeón, hacia la derecha).
- **P4c → P5 → P6:** cortes directos; cada uno cubre un cambio de base (sin el niño → con el niño y los padres → plano cerrado con el niño). No se disuelven rostros.
- **P6 → P7:** **corte por mirada** (Simeón mira al niño y alza el rostro; Ana entra mirando hacia la derecha, hacia ellos).
- **P7 → P8:** pull-out continuo que descubre al grupo.
- **P8 → M2:** **disolvencia de luz** (8–10 cuadros): el sol del atrio se funde con la luz cálida de la ventana; sin rostros superpuestos (el encuadre de salida termina en Ana de perfil y el de entrada abre en el calendario).
- **M2:** sting integrado de ~1 s, sin dip a negro; el último cuadro (las manos juntas bajo el calendario) empalma con M1.

---

## 8. Sonido y música sugeridos

La voz, la música y los efectos los elige la persona. Toda pista nueva se registra con su licencia antes de usarse (el registro común está en `docs/youtube/MUSICA.md`); las pistas de terceros van fuera de git.

| Momento | Sugerencia | Estado |
|---|---|---|
| M1 (casa de hoy) | Silencio de mañana: un reloj de pared lejano, el roce del papel del calendario y un «tic» al engancharlo en el clavo. | `idea`: no hay efectos todavía |
| P2–P3 (Simeón espera) | Ambiente del atrio: pasos suaves sobre piedra (**S07**, ya registrado), un murmullo bajo (**S15** `s15-gente-interior-murmullo-22783.mp3`) y el arrullo de tórtolas o palomas. Un acorde suave cuando baja la luz. | S07 y S15: `disponible`; tórtolas y acorde: `idea` |
| P4–P6 (llegada y cántico) | Entra la música y crece en la cita. Candidata: **M06** «Melodic Piano» (esperanza; hecha con IA: se declara). Alternativa: **M15** «autumn memory» (piano y cuerdas). | `disponible` |
| P7–P8 (Ana) | La música abre; murmullo del grupo, suave. | `disponible` |
| M2 (remate) | La música resuelve; el roce de una página de la Biblia. | Página: `idea` |
| Cierre | Sting corto de marca (`ismael-outro-sting-short.wav`). | `disponible` |

Una sola familia sonora: si la casa de hoy y el templo no combinan, mejor una sola pista que cambie de intensidad.

---

## 9. Bloqueos y decisiones para la persona

1. **Enfoque y guion:** aprobados por la persona el 2026-11-27. Si luego cambia el gancho, el remate o algún tramo, se ajustan la voz y, si hace falta, los planos.
2. **Edad de Simeón:** la persona aprobó dibujarlo mayor el 2026-11-27; Lucas no indica su edad y se conserva como decisión visual siguiendo la lectura tradicional (2:26, «despides a tu siervo»).
3. **Voz:** elegir la voz de Fish (propuesta: Joss, como HIST-004 y HIST-008) y generar los 9 audios ([`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md)).
4. **Música y efectos:** elegir la pista (M06 o M15) y registrar los efectos que faltan (tórtolas, papel, página). Bloquea el video final, no el animatic.
5. **Bases compartidas con HIST-010:** `SIMB` y `SIMN` adjuntan las bases aprobadas de José, María y `JMN`. Si alguna cambia en HIST-010, se regeneran aquí.
6. **Portada:** generada y aprobada con el lote el 2026-11-27; queda como guía sin texto, para completar en Remotion.
7. **Revisión de arte:** completada el 2026-11-27; la persona aprobó el lote completo. Se conserva la observación de la boca de Simeón indicada en «Artes generados y aprobación».

**Siguiente paso:** la persona aprueba (o cambia) las opciones por defecto de [la preproducción §4](16-simeon-y-ana-preproduccion.md#4-decisiones-para-la-persona); con eso, `$ismv-plan HIST-016` para el animatic. La música y los efectos propuestos son todos de los ya registrados (§4, opción 12); faltan solo las tórtolas, que se omiten.
