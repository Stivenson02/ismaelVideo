# HIST-011 · Prompts en orden de creación

**Historia:** [`11-ebenezer.md`](11-ebenezer.md) · **Checklist:** [`11-ebenezer-recursos.md`](11-ebenezer-recursos.md) · **Voz:** [`11-ebenezer-voz.md`](11-ebenezer-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea bíblica)

**Versión 1 (2026-11-25).** Eco bíblico (Reel y Short) sobre el guion v1 `script-approved`. Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto) y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Todo va sobre croma liso. Los prompts producen piezas para revisar, no arte aprobado. **29 imágenes**: 26 de prioridad A, 2 de B y 1 de C.

## Para un agente que genere las imágenes

El documento lo recorre un agente con `$ismv-artes`, de corrido y sin detenerse:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. Antes del bloque, la línea **Salida · Adjuntar · Prioridad** dice dónde guardar el PNG (ruta relativa a la raíz del repositorio; crea la carpeta si no existe) y qué imágenes ya generadas del mismo lote hay que adjuntar.
3. **Sin pausas:** no hay aprobaciones intermedias. La persona revisa todo el lote al final. Si rechaza una base o una escena completa, se regeneran también las piezas que la adjuntan.
4. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior.
5. **No genera** voz, música, efectos, textos en pantalla, la galería del celular compuesta ni el relámpago: son de la persona o de Remotion.
6. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites, si el generador puede ampliar, amplía ×2.
7. **Revisión rápida antes de guardar:** fondo de croma liso (verde `#00FF00`, o magenta `#FF00FF` donde lo pide el prompt), sin texto, letras ni números, la figura completa dentro de su celda y a la misma escala en todas las celdas, personas con cara (nunca siluetas), ningún fantasma ni figura translúcida, y el avaro sin parecido con ningún Scrooge conocido.

## Reglas de generación (resumen)

- **Dirección común:** todos los prompts de generación llevan completa la «Base común para prompts de diseño» de la línea bíblica. Las ediciones de capas no, porque el estilo ya viene en la imagen adjunta. Sin línea de referencia de estilo: el estilo lo da la Dirección común.
- **Excepciones de época, solo donde se declaran:** la habitación y el avaro del gancho (siglo XIX) y la escena de hoy (celular, mesa de noche, manos, fotos). Las escenas bíblicas no llevan excepción.
- **Croma:** verde liso `#00FF00` para personajes, props y la escena de hoy; magenta liso `#FF00FF` en las capas de Mizpa y del campo, que tienen matorral y hierba, y en la hoja de fotos. Ninguna ficha usa el color del croma. La pantalla del celular en la mano va en magenta a propósito: es un hueco para la galería.
- **Hojas de sprites:** celdas iguales en orden de lectura; **4 cuadros → 2 × 2 en vertical 2:3**, cada celda en 2:3. Mismo personaje, misma escala y misma posición en todas las celdas; medio cuerpo con un corte recto a la misma altura. Margen de croma entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros (la vela, la tormenta y el atardecer se ponen en la animación). El parpadeo va justo después de su cuadro. Si un cuadro sale distinto, se regenera la hoja entera.
- **Lo que no se dibuja:** violencia, combate, heridas, fuego sobre personas, espíritus, fantasmas, ángeles ni a Dios. El trueno y el relámpago son luz en Remotion; los filisteos solo son polvo y puntas de lanza lejanas.

## Lista de generación

Con la prioridad **A** y la voz se arma el animatic completo. La **B** completa el video final y la **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | AV | `art-inbox/hist-011/AV/base.png` | — | A |
| 2 | SAM | `art-inbox/hist-011/SAM/base.png` | — | A |
| 3 | PUEC | `art-inbox/hist-011/PUEC/base.png` | — | A |
| 4 | PUEL | `art-inbox/hist-011/PUEL/multitud.png` | — | A |
| 5 | PIE | `art-inbox/hist-011/PROPS/piedra.png` | — | A |
| 6 | F1a | `art-inbox/hist-011/F1/full.png` | — | A |
| 7 | F2a | `art-inbox/hist-011/F2/full.png` | — | A |
| 8 | F3a | `art-inbox/hist-011/F3/full.png` | `art-inbox/hist-011/PROPS/piedra.png` | A |
| 9 | F4a | `art-inbox/hist-011/F4/full.png` | — | A |
| 10 | F1b | `art-inbox/hist-011/F1/l0.png` | `art-inbox/hist-011/F1/full.png` | A |
| 11 | F1c | `art-inbox/hist-011/F1/l1.png` | `art-inbox/hist-011/F1/full.png` | A |
| 12 | F2b | `art-inbox/hist-011/F2/l0.png` | `art-inbox/hist-011/F2/full.png` | A |
| 13 | F2c | `art-inbox/hist-011/F2/l1.png` | `art-inbox/hist-011/F2/full.png` | A |
| 14 | F2d | `art-inbox/hist-011/F2/l2.png` | `art-inbox/hist-011/F2/full.png` | A |
| 15 | F3b | `art-inbox/hist-011/F3/l0.png` | `art-inbox/hist-011/F3/full.png` | A |
| 16 | F3c | `art-inbox/hist-011/F3/l1.png` | `art-inbox/hist-011/F3/full.png` | A |
| 17 | F4b | `art-inbox/hist-011/F4/l0.png` | `art-inbox/hist-011/F4/full.png` | A |
| 18 | F4c | `art-inbox/hist-011/F4/l1.png` | `art-inbox/hist-011/F4/full.png` | A |
| 19 | LLAMA | `art-inbox/hist-011/PROPS/llama.png` | — | A |
| 20 | FIL | `art-inbox/hist-011/PROPS/filisteos.png` | — | A |
| 21 | AV-S1 | `art-inbox/hist-011/AV/sprite-s1.png` | `art-inbox/hist-011/AV/base.png` | A |
| 22 | SAM-S1 | `art-inbox/hist-011/SAM/sprite-s1.png` | `art-inbox/hist-011/SAM/base.png` | A |
| 23 | SAM-S2 | `art-inbox/hist-011/SAM/sprite-s2.png` | `art-inbox/hist-011/SAM/base.png`, `art-inbox/hist-011/PROPS/piedra.png` | A |
| 24 | PUEC-S1 | `art-inbox/hist-011/PUEC/sprite-s1.png` | `art-inbox/hist-011/PUEC/base.png` | A |
| 25 | MAN-S1 | `art-inbox/hist-011/MANOS/sprite-s1.png` | — | A |
| 26 | MAN-S2 | `art-inbox/hist-011/MANOS/sprite-s2.png` | — | A |
| 27 | CANT | `art-inbox/hist-011/PROPS/cantaro.png` | — | B |
| 28 | FOTOS | `art-inbox/hist-011/PROPS/fotos.png` | — | B |
| 29 | COVER | `art-inbox/hist-011/COVER/cover-guia.png` | `art-inbox/hist-011/SAM/base.png`, `art-inbox/hist-011/PROPS/piedra.png` | C |

Sin la prioridad B, el animatic usa un placeholder bien visible para el cántaro y rectángulos de color con la etiqueta «foto» en la galería; no se sustituye nada con imágenes inventadas.

---

## Fase 1 · Personajes y piedra

### AV — Base del avaro (gancho y bucle)

**Salida:** `art-inbox/hist-011/AV/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para este personaje del gancho, que no es una escena bíblica: época victoriana (Inglaterra, siglo XIX), con el mismo lenguaje 2D de recortes, la misma luz y la misma paleta sobria del episodio. Nada actual.
Diseño original e inventado: no debe parecerse a ninguna versión de cine, televisión ni animación de «A Christmas Carol» ni a ningún Scrooge conocido (ni Disney, ni los Muppets, ni ninguna otra adaptación), ni a ningún actor. Sin gorro de dormir, sin bata y sin sombrero de copa. Sin espíritus, fantasmas, apariciones, cadenas ni figuras translúcidas.
Personaje: El avaro (diseño propio): anciano muy flaco y adusto, piel pálida grisácea, rostro largo y anguloso, pómulos hundidos, nariz larga y afilada, mentón puntiagudo, labios finos apretados, ojos pequeños color gris acero bajo cejas canosas espesas y fruncidas, calvo en la coronilla con mechones canosos ralos y lacios que le caen detrás de las orejas, sin barba ni patillas. Levita negra raída y algo grande para su cuerpo, chaleco gris carbón abotonado, camisa blanco hueso de cuello alto con un pañuelo de cuello negro anudado y mitones de lana gris oscuro sin dedos. Paleta: negro, gris carbón, blanco hueso, piel pálida y el dorado opaco de las monedas.
Pose: sentado, de frente, medio cuerpo con un corte recto a la altura de la cintura (un escritorio lo tapará por delante); los hombros un poco encogidos; las dos manos a la altura del pecho, la izquierda en cuenco con un puñado de monedas doradas sin inscripciones y la derecha sosteniendo una moneda entre el pulgar y el índice; mirada baja hacia las monedas, expresión seria y desconfiada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### SAM — Base de Samuel

**Salida:** `art-inbox/hist-011/SAM/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Samuel (profeta y juez de Israel, anciano): hombre muy mayor de piel morena oliva curtida por el sol, rostro sereno y firme con arrugas marcadas en la frente y junto a los ojos, ojos oscuros profundos, cejas blancas espesas, cabello blanco largo hasta los hombros y barba blanca larga y algo desordenada hasta el pecho; cabeza descubierta. Túnica larga de lino color hueso, manto de lana marrón tierra sobre los hombros con una franja azul índigo apagado en el borde y cinturón de cuero oscuro. Paleta: hueso, marrón tierra, índigo apagado, piel oliva y canas blancas.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; brazos relajados a los lados; expresión serena y grave, mirada al frente. Deja espacio libre por encima de la cabeza, porque en otras imágenes alzará los brazos.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### PUEC — Base del grupo cercano del pueblo

**Salida:** `art-inbox/hist-011/PUEC/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Tres personas del pueblo de Israel en Mizpa (inventadas, con caras sencillas, legibles y expresivas, nunca siluetas), juntas, de pie, uno al lado del otro: a la izquierda, un hombre mayor de piel morena oliva con barba gris corta y manto pardo sobre una túnica arena; al centro, una mujer joven de piel morena oliva con un pañuelo azul apagado sobre el cabello oscuro y túnica arena; a la derecha, un hombre joven de piel morena oliva con barba negra corta, túnica ocre y manto granate apagado. Ropa antigua sencilla, sin armas. Paleta: ocre, pardo, arena, azul apagado, granate apagado y pieles oliva.
Pose: los tres de frente, medio cuerpo con un corte recto a la altura de la cadera; expresiones tristes y cansadas, con la mirada baja; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### PUEL — Multitud lejana del pueblo (capa estática)

**Salida:** `art-inbox/hist-011/PUEL/multitud.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: El pueblo de Israel reunido en Mizpa (personas inventadas, con caras sencillas y legibles, nunca siluetas): unas quince personas de pie, de cuerpo entero, pequeñas, en dos filas apretadas que forman una banda horizontal a lo ancho de la imagen; hombres y mujeres de distintas edades y algunos ancianos, piel morena oliva en varios tonos, ropa antigua sencilla de túnicas y mantos en ocre, pardo, arena, gris piedra, azul apagado y granate apagado; las mujeres con pañuelo en la cabeza y los hombres con barba. Sin armas. Miran hacia el centro, recogidos y serios. Todos con los pies sobre la misma línea de suelo.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible
```

### PIE — La piedra Eben-ezer

**Salida:** `art-inbox/hist-011/PROPS/piedra.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Prop: una piedra grande y alargada, sin labrar, puesta de pie como un monumento sencillo, de la altura del pecho de un hombre: piedra caliza gris arena con vetas ocre, cantos redondeados por el tiempo, la base un poco más ancha y la punta irregular. Sin inscripciones, grabados, letras ni símbolos. Vista de frente, un poco de tres cuartos. Aislada, completa, apoyada sobre una línea de suelo invisible.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

---

## Fase 2 · Escenarios (escenas completas)

Cálculo de cobertura (SPIKE-001, estimación conservadora con `m = 48` y zoom desde 1,0) en [`11-ebenezer-recursos.md`](11-ebenezer-recursos.md) §4. Si el generador devuelve un lienzo menor que el mínimo, queda como guía y se pide extender o regenerar.

### F1a — F1 Habitación del avaro, escena completa

Uso: gancho (E1) y el bucle. Capas: l0 habitación del fondo (p 0,6) · l1 escritorio con monedas y vela (p 1,3). Lienzo final **1260 × 2240 (9:16)**; mínimo 1254 × 2068. Croma: verde.

**Salida:** `art-inbox/hist-011/F1/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena del gancho, que no es bíblica: época victoriana (Inglaterra, siglo XIX), con el mismo lenguaje 2D de recortes, la misma luz y la misma paleta sobria del episodio. Nada actual. No debe parecerse a ningún decorado de cine, televisión ni animación de «A Christmas Carol» (ni Disney, ni los Muppets, ni ninguna otra adaptación). Sin espíritus, fantasmas, apariciones ni figuras translúcidas.
Escenario: el cuarto de trabajo pobre y frío de un avaro, de noche. En primer plano, abajo, un escritorio de madera oscura y gastada visto de frente, con pilas ordenadas de monedas doradas sin inscripciones, un libro de cuentas cerrado sin letras en la tapa, una pluma en su tintero y un candelero de latón con una vela encendida a la derecha. Detrás, una pared de yeso agrietado gris pardo, una ventana alta y estrecha con cristales pequeños por la que se ve una noche azul oscura con nieve que cae, una chimenea apagada y una silla vacía en la penumbra. Sin personas. Luz única y cálida de la vela, sombras profundas azuladas en el resto. Espacio libre en el centro, detrás del escritorio, para un anciano sentado de medio cuerpo.
Paleta: negros, grises pardos, azul noche y el ámbar de la vela con el dorado opaco de las monedas.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1260 × 2240; mínimo 1254 × 2068). Escena completa en una sola imagen
```

### F2a — F2 Mizpa, escena completa

Uso: conflicto, giro 1 y giro 2 (E3–E5). Capas: l0 cielo (p 0,1) · l1 colinas lejanas y horizonte (p 0,3) · l2 terreno de la reunión (p 1,0). Lienzo final **1840 × 2300 (4:5)**; mínimo 1776 × 2166. Croma de las capas: magenta (hay matorral).

**Salida:** `art-inbox/hist-011/F2/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: la cima ancha de una colina en la tierra de Israel antigua (Mizpa), de día nublado: en primer plano, un terreno de tierra clara y piedras con algunos matorrales secos y un altar sencillo de piedras sin labrar, bajo, a un lado; en el plano medio, la ladera que baja hacia un valle abierto; al fondo, colinas suaves y lejanas en tonos ocre y gris azulado y una línea de horizonte larga y despejada a la izquierda; arriba, un cielo amplio de nubes grises con un claro de luz cálida. Sin personas, sin tiendas, sin armas. Espacio libre en el centro para un anciano de medio cuerpo y, detrás, para una multitud pequeña; espacio libre en la línea del horizonte de la izquierda.
Paleta: tierras ocre y arena, grises azulados, verde oliva apagado de los matorrales y un acento de luz dorada.
Formato: vertical 4:5 a la mayor resolución disponible (lienzo final 1840 × 2300; mínimo 1776 × 2166). Escena completa en una sola imagen
```

### F3a — F3 Campo de la piedra al atardecer, escena completa

Uso: puente (E2) y revelación (E6). Capas: l0 cielo de atardecer y colinas (p 0,3) · l1 campo sin la piedra (p 1,0). La piedra va aparte (PIE en el puente; dentro de la hoja SAM-S2 en la revelación). Lienzo final **1500 × 2250 (2:3)**; mínimo 1476 × 2116. Croma de las capas: magenta (hay hierba).

**Salida:** `art-inbox/hist-011/F3/full.png` · **Adjuntar:** `art-inbox/hist-011/PROPS/piedra.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un campo abierto entre colinas en la tierra de Israel antigua, al atardecer. En el centro, un poco por debajo de la mitad, la piedra grande de la imagen adjunta, de pie y sola, con su misma forma y color, proyectando una sombra larga hacia la derecha. Alrededor, hierba baja y seca en tonos paja con algunas matas verde oliva apagado y piedras pequeñas; al fondo, colinas suaves superpuestas que se pierden en la bruma; arriba, un cielo de atardecer con nubes alargadas en naranja, rosa apagado y violeta, y el sol bajo a la izquierda. Sin personas, sin construcciones, sin armas. Espacio libre a la derecha de la piedra para un anciano de medio cuerpo y alrededor para una multitud pequeña.
Paleta: dorados y naranjas de atardecer, paja, gris arena de la piedra y violetas en la sombra.
Formato: vertical 2:3 a la mayor resolución disponible (lienzo final 1500 × 2250; mínimo 1476 × 2116). Escena completa en una sola imagen
```

### F4a — F4 Mesa de noche de hoy, escena completa

Uso: remate (E8), el bucle y, desenfocada, el fondo del celular en la mano (E7). Capas: l0 ventana con la ciudad y la pirotecnia (p 0,4) · l1 cuarto y mesa (p 1,0). Lienzo final **1224 × 2176 (9:16)**; mínimo 1216 × 2056. Croma: verde (sin plantas).

**Salida:** `art-inbox/hist-011/F4/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena de hoy (puente al presente y remate): se permite un entorno actual (cuarto, mesa de noche, celular), con el mismo lenguaje 2D, luz y paleta del episodio. El celular no tiene marca ni logotipo y su pantalla es lisa, de un solo color gris azulado claro, encendida y sin interfaz, iconos, letras ni fotos.
Escenario: un rincón sencillo de un cuarto, de noche del último día del año, visto con la cámara un poco por encima de la mesa (picado suave). En primer plano, abajo, una mesa de noche de madera clara con un celular negro boca arriba y la pantalla encendida, una taza de cerámica y una lamparita apagada; a la derecha del celular queda un hueco libre sobre la mesa para una piedra pequeña y una mano. Detrás, una ventana grande con la cortina corrida a un lado, por la que se ven edificios bajos de noche con ventanas encendidas, una guirnalda de luces cálidas en un balcón y, a lo lejos, pequeñas pirotecnias doradas, blancas y rojas suaves en el cielo azul oscuro. Sin personas, sin plantas, sin objetos verdes. Luz fría azul de la noche, con el brillo de la pantalla y de las luces lejanas como acentos cálidos.
Paleta: azul noche, madera clara, gris azulado de la pantalla y destellos dorados.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1224 × 2176; mínimo 1216 × 2056). Escena completa en una sola imagen
```

---

## Fase 3 · Capas (ediciones de las escenas completas)

### F1b — F1 capa lejana: habitación del fondo (opaca)

**Salida:** `art-inbox/hist-011/F1/l0.png` · **Adjuntar:** `art-inbox/hist-011/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina el escritorio con todo lo que tiene encima (monedas, libro, tintero, candelero y vela) y pinta lo que hay detrás: la pared, el suelo de tablas, la chimenea apagada y la silla, continuos hasta el borde inferior. La ventana con la nieve queda igual. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

### F1c — F1 primer plano: escritorio con la vela apagada

**Salida:** `art-inbox/hist-011/F1/l1.png` · **Adjuntar:** `art-inbox/hist-011/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz del escritorio, las monedas, el libro, el tintero y el candelero.
Cambia solo: todo lo que está detrás del escritorio (pared, ventana, chimenea, silla y suelo) se sustituye por verde liso #00FF00, y la vela queda apagada: sin llama ni resplandor, con la mecha oscura. El escritorio y su contenido no cambian.
Entrega una sola imagen, sin texto.
```

### F2b — F2 capa lejana: cielo (opaca)

**Salida:** `art-inbox/hist-011/F2/l0.png` · **Adjuntar:** `art-inbox/hist-011/F2/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina las colinas, el horizonte, la ladera, el terreno, el altar y los matorrales. Pinta solo el cielo nublado con su claro de luz, extendido hasta el borde inferior. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

### F2c — F2 capa media: colinas lejanas y horizonte

**Salida:** `art-inbox/hist-011/F2/l1.png` · **Adjuntar:** `art-inbox/hist-011/F2/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz de las colinas lejanas, el valle y la línea del horizonte.
Cambia solo: el cielo se sustituye por magenta liso #FF00FF; el terreno de primer plano, el altar y los matorrales se eliminan y en su lugar se continúan la ladera y el valle hasta el borde inferior.
Entrega una sola imagen, sin texto.
```

### F2d — F2 primer plano: terreno de la reunión

**Salida:** `art-inbox/hist-011/F2/l2.png` · **Adjuntar:** `art-inbox/hist-011/F2/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz del terreno de primer plano, las piedras, el altar y los matorrales.
Cambia solo: el cielo, las colinas lejanas, el valle y la ladera del plano medio se sustituyen por magenta liso #FF00FF. El terreno de primer plano queda idéntico.
Entrega una sola imagen, sin texto.
```

### F3b — F3 capa lejana: cielo de atardecer y colinas (opaca)

**Salida:** `art-inbox/hist-011/F3/l0.png` · **Adjuntar:** `art-inbox/hist-011/F3/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina la piedra, su sombra, la hierba y las piedras pequeñas del campo. Pinta solo el cielo de atardecer y las colinas lejanas en la bruma, extendidos hasta el borde inferior. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

### F3c — F3 plano medio: el campo sin la piedra

**Salida:** `art-inbox/hist-011/F3/l1.png` · **Adjuntar:** `art-inbox/hist-011/F3/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz del campo, la hierba, las matas y las piedras pequeñas.
Cambia solo: elimina la piedra grande y su sombra y pinta en su lugar la misma hierba del campo; el cielo y las colinas lejanas se sustituyen por magenta liso #FF00FF.
Entrega una sola imagen, sin texto.
```

### F4b — F4 capa lejana: la ventana de noche (opaca)

**Salida:** `art-inbox/hist-011/F4/l0.png` · **Adjuntar:** `art-inbox/hist-011/F4/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina el cuarto, la cortina, el marco de la ventana y la mesa con todo lo que tiene. Pinta solo lo que se ve por la ventana (los edificios bajos con sus ventanas encendidas, la guirnalda de luces y la pirotecnia lejana en el cielo azul oscuro), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### F4c — F4 plano medio: cuarto y mesa

**Salida:** `art-inbox/hist-011/F4/l1.png` · **Adjuntar:** `art-inbox/hist-011/F4/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz del cuarto, la cortina, el marco de la ventana, la mesa, el celular con su pantalla gris azulada, la taza y la lamparita.
Cambia solo: lo que se ve a través de la ventana se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

---

## Fase 4 · Props

### LLAMA — Llama de la vela

La vela del escritorio (F1c) queda apagada; esta llama se pone encima y se apaga en la animación. El resplandor lo agrega Remotion.

**Salida:** `art-inbox/hist-011/PROPS/llama.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Prop: la llama de una vela, sola, sin vela ni mecha debajo: una gota de fuego alargada y quieta, con el núcleo amarillo claro, el borde ámbar y la base un poco azulada, en formas planas de bordes definidos. Sin halo ni resplandor alrededor. Centrada y vertical.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### FIL — Polvo y lanzas filisteas en el horizonte

Se pone sobre la línea del horizonte de F2 (p 0,3), avanza un poco en el giro 1 y se dispersa en el giro 2 (opacidad y desenfoque en Remotion). No hay combate.

**Salida:** `art-inbox/hist-011/PROPS/filisteos.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Prop: un ejército que se acerca visto desde muy lejos, solo como una franja baja y alargada de polvo color ocre y arena que ocupa todo el ancho de la imagen, a media altura; del polvo asoman muchas puntas de lanza oscuras y delgadas, muy pequeñas, en filas desiguales, y algunos estandartes de tela lisa sin dibujos ni símbolos. No se ven personas, caras, caballos ni carros: solo el polvo y las puntas. Sin combate, sin fuego, sin sangre. El borde superior del polvo es suave y en jirones; el borde inferior, recto, como apoyado en el horizonte.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible
```

---

## Fase 5 · Hojas de sprites

### AV-S1 — Hoja S1 · el avaro levanta la vista (gancho)

**Salida:** `art-inbox/hist-011/AV/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-011/AV/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para este personaje del gancho, que no es una escena bíblica: época victoriana (Inglaterra, siglo XIX), con el mismo lenguaje 2D de recortes, la misma luz y la misma paleta sobria del episodio. Nada actual.
Diseño original e inventado: no debe parecerse a ninguna versión de cine, televisión ni animación de «A Christmas Carol» ni a ningún Scrooge conocido (ni Disney, ni los Muppets, ni ninguna otra adaptación), ni a ningún actor. Sin gorro de dormir, sin bata y sin sombrero de copa. Sin espíritus, fantasmas, apariciones, cadenas ni figuras translúcidas.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: El avaro (diseño propio): anciano muy flaco y adusto, piel pálida grisácea, rostro largo y anguloso, pómulos hundidos, nariz larga y afilada, mentón puntiagudo, labios finos apretados, ojos pequeños color gris acero bajo cejas canosas espesas y fruncidas, calvo en la coronilla con mechones canosos ralos y lacios que le caen detrás de las orejas, sin barba ni patillas. Levita negra raída y algo grande para su cuerpo, chaleco gris carbón abotonado, camisa blanco hueso de cuello alto con un pañuelo de cuello negro anudado y mitones de lana gris oscuro sin dedos. Paleta: negro, gris carbón, blanco hueso, piel pálida y el dorado opaco de las monedas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, sentado, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cintura a la misma altura en todas las celdas. Las manos siguen a la altura del pecho con las monedas en todos los cuadros. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. cuenta las monedas con la mirada baja, concentrado, serio
2. deja de contar y sube solo los ojos hacia el frente, con la cabeza todavía baja y desconfiado
3. levanta la cabeza y mira de frente al espectador, ceño fruncido, receloso, la boca cerrada
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### SAM-S1 — Hoja S1 · Samuel ora y clama (conflicto y giro 2)

**Salida:** `art-inbox/hist-011/SAM/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-011/SAM/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Samuel (profeta y juez de Israel, anciano): hombre muy mayor de piel morena oliva curtida por el sol, rostro sereno y firme con arrugas marcadas en la frente y junto a los ojos, ojos oscuros profundos, cejas blancas espesas, cabello blanco largo hasta los hombros y barba blanca larga y algo desordenada hasta el pecho; cabeza descubierta. Túnica larga de lino color hueso, manto de lana marrón tierra sobre los hombros con una franja azul índigo apagado en el borde y cinturón de cuero oscuro. Paleta: hueso, marrón tierra, índigo apagado, piel oliva y canas blancas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, de pie y de frente, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Deja en cada celda espacio libre por encima de la cabeza para que las manos alzadas no toquen el borde. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. las manos juntas a la altura del pecho, la cabeza un poco inclinada y los ojos cerrados: ora en silencio, sereno
2. abre los ojos y empieza a alzar los brazos, con las manos abiertas a la altura de los hombros y la mirada hacia arriba
3. los brazos alzados por encima de la cabeza, las palmas abiertas hacia el cielo, el rostro levantado, firme y suplicante, la boca cerrada
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### SAM-S2 — Hoja S2 · Samuel y la piedra (revelación)

**Salida:** `art-inbox/hist-011/SAM/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-011/SAM/base.png`, `art-inbox/hist-011/PROPS/piedra.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la primera imagen adjunta; no cambies su diseño. Ficha: Samuel (profeta y juez de Israel, anciano): hombre muy mayor de piel morena oliva curtida por el sol, rostro sereno y firme con arrugas marcadas en la frente y junto a los ojos, ojos oscuros profundos, cejas blancas espesas, cabello blanco largo hasta los hombros y barba blanca larga y algo desordenada hasta el pecho; cabeza descubierta. Túnica larga de lino color hueso, manto de lana marrón tierra sobre los hombros con una franja azul índigo apagado en el borde y cinturón de cuero oscuro. Paleta: hueso, marrón tierra, índigo apagado, piel oliva y canas blancas.
Con él, la piedra grande de la segunda imagen adjunta, con su misma forma y color, sin inscripciones: está a la izquierda de Samuel en la imagen y le llega a la altura del pecho.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Samuel y la piedra, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas (la piedra queda cortada por la misma línea). Samuel en tres cuartos, girado hacia la piedra. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. Samuel inclinado hacia la piedra, con las dos manos apoyadas en ella, empujándola con esfuerzo; la piedra un poco ladeada hacia la derecha
2. la piedra ya está derecha; Samuel se endereza con las dos manos todavía sobre ella
3. de pie junto a la piedra, deja solo la mano derecha apoyada encima y la mira, sereno
4. con la mano aún sobre la piedra, levanta la mirada al cielo con una gratitud serena y tranquila
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PUEC-S1 — Hoja S1 · el grupo del pueblo (conflicto, giro 1 y giro 2)

**Salida:** `art-inbox/hist-011/PUEC/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-011/PUEC/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: los de la imagen adjunta; no cambies su diseño. Ficha: Tres personas del pueblo de Israel en Mizpa (inventadas, con caras sencillas, legibles y expresivas, nunca siluetas), juntas, de pie, uno al lado del otro: a la izquierda, un hombre mayor de piel morena oliva con barba gris corta y manto pardo sobre una túnica arena; al centro, una mujer joven de piel morena oliva con un pañuelo azul apagado sobre el cabello oscuro y túnica arena; a la derecha, un hombre joven de piel morena oliva con barba negra corta, túnica ocre y manto granate apagado. Ropa antigua sencilla, sin armas. Paleta: ocre, pardo, arena, azul apagado, granate apagado y pieles oliva.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Las tres personas en cada celda, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Solo cambian las caras, las miradas y un gesto de manos. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. los tres cabizbajos, tristes y cansados, con la mirada en el suelo
2. levantan el rostro hacia el frente con una esperanza tranquila; los ojos se abren
3. miran hacia la izquierda de la imagen, a lo lejos, con miedo: ojos muy abiertos, cejas levantadas; la mujer se lleva una mano al pecho
4. miran hacia arriba, al cielo, asombrados, con la boca entreabierta; la mujer mantiene la mano en el pecho
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MAN-S1 — Hoja S1 · manos que pasan las fotos del celular (puente al presente)

La pantalla va en magenta liso: la preproducción la recorta y la galería de fotos (Remotion) se pone detrás de las manos, así el pulgar queda por delante.

**Salida:** `art-inbox/hist-011/MANOS/sprite-s1.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena de hoy (puente al presente): se permiten unas manos actuales y un celular, con el mismo lenguaje 2D, luz y paleta del episodio. El celular es genérico, negro, sin marca ni logotipo. Su pantalla está rellena de magenta liso #FF00FF de borde a borde dentro del marco, uniforme, sin reflejos, interfaz, iconos, letras ni fotos.
Personaje: Manos de una persona adulta de hoy (sin rostro ni cuerpo visible): piel trigueña cálida, uñas cortas, sin anillos, pulseras ni reloj; los puños de un suéter de punto color mostaza apagado. Paleta: piel trigueña, mostaza apagado y el negro del celular.
Plano: inserto de cerca. Las dos manos sostienen el celular en vertical, de frente al espectador, con la pantalla entera a la vista, ocupando el centro de la celda; los antebrazos entran desde el borde inferior.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Las mismas manos y el mismo celular, a la misma escala y en la misma posición en todas las celdas; solo se mueve el pulgar derecho. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. las dos manos sostienen el celular; el pulgar derecho descansa en el borde derecho del marco, fuera de la pantalla
2. el pulgar derecho toca la pantalla cerca del borde derecho
3. el pulgar derecho se desliza hacia el centro de la pantalla
4. el pulgar derecho llega cerca del borde izquierdo de la pantalla, a punto de soltarla
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MAN-S2 — Hoja S2 · la mano deja una piedra pequeña (remate)

**Salida:** `art-inbox/hist-011/MANOS/sprite-s2.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena de hoy (remate): se permite una mano actual, con el mismo lenguaje 2D, luz y paleta del episodio.
Personaje: Manos de una persona adulta de hoy (sin rostro ni cuerpo visible): piel trigueña cálida, uñas cortas, sin anillos, pulseras ni reloj; los puños de un suéter de punto color mostaza apagado. Paleta: piel trigueña, mostaza apagado y el gris de la piedra.
Con ella, una piedra pequeña de río, del tamaño de una nuez grande, lisa y redondeada, gris arena con una veta clara, sin inscripciones ni dibujos.
Plano: vista en picado suave de tres cuartos, como si se mirara una mesa desde arriba y un poco de lado; la mano derecha entra desde arriba a la derecha. La mesa no se dibuja: la piedra queda apoyada sobre una línea de suelo invisible, siempre en el mismo punto, abajo al centro de la celda.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano y la misma piedra, a la misma escala en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la mano baja con la piedra pequeña sostenida entre el pulgar y dos dedos, todavía en el aire, un poco por encima de su punto de apoyo
2. la mano apoya la piedra en su punto, con cuidado
3. los dedos se abren y sueltan la piedra; la mano empieza a retirarse hacia arriba a la derecha
4. la mano ya no está: solo queda la piedra pequeña quieta en su punto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### CANT — Hoja · manos que derraman agua delante de Jehová (conflicto)

Inserto breve de 1 S 7:6 («sacaron agua, y la derramaron delante de Jehová»), al decir «volvieron a él de todo corazón».

**Salida:** `art-inbox/hist-011/PROPS/cantaro.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Prop: inserto de cerca de las dos manos de un hombre del pueblo de Israel antiguo (piel morena oliva, mangas de túnica ocre; sin rostro ni cuerpo visible) que sostienen un cántaro de barro rojizo, sencillo y sin dibujos, y derraman su agua hacia el suelo, en ofrenda. El agua se dibuja opaca, en formas planas de blanco azulado sólido, sin transparencias. El chorro cae hacia el borde inferior de la celda, donde termina en unas salpicaduras sobre una línea de suelo invisible.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Las mismas manos y el mismo cántaro, a la misma escala y en la misma posición en todas las celdas; solo cambian la inclinación del cántaro y el agua. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. el cántaro recto, sostenido con las dos manos, a punto de inclinarse
2. el cántaro se inclina y el agua empieza a salir
3. el cántaro inclinado del todo; un chorro continuo cae hasta el suelo y salpica
4. el cántaro casi vacío; caen las últimas gotas
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

---

## Fase 6 · Fotos de la galería y portada

### FOTOS — Seis fotos ilustradas del año (galería del celular)

Son fotos ilustradas y genéricas, no fotos reales. Remotion las compone en la galería del celular (MAN-S1 y la pantalla de F4); no van dentro de ningún otro arte. Fondo magenta porque una foto puede tener verde.

**Salida:** `art-inbox/hist-011/PROPS/fotos.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para estas ilustraciones de la escena de hoy: se permiten escenas actuales y cotidianas, con el mismo lenguaje 2D, luz y paleta del episodio. Personas inventadas con caras sencillas, sin parecido con nadie real; sin marcas, letreros, letras ni logotipos.
Hoja de 6 ilustraciones cuadradas e iguales, como fotos de un año cualquiera: cuadrícula de 2 columnas × 3 filas, leídas de izquierda a derecha y de arriba abajo, cada ilustración completa dentro de su cuadrado, a todo color y con su propio fondo, separadas por un margen ancho de magenta liso. Sin marcos, bordes, números ni texto.
Ilustraciones:
1. una mesa familiar de noche, con comida sencilla y cuatro personas que ríen
2. una calle bajo la lluvia, con un paraguas oscuro visto de espaldas
3. dos personas que se abrazan en la puerta de una casa
4. una taza de café junto a una ventana con gotas de lluvia
5. una carretera al amanecer vista desde la ventanilla de un bus
6. un niño que sopla las velas de un pastel de cumpleaños sencillo, con su familia alrededor
Fondo: magenta liso #FF00FF entre las ilustraciones y alrededor, sin sombras ni degradados. Ninguna ilustración usa magenta.
Formato: vertical 2:3 a la mayor resolución disponible
```

### COVER — Portada guía

**Salida:** `art-inbox/hist-011/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-011/SAM/base.png`, `art-inbox/hist-011/PROPS/piedra.png` · **Prioridad:** C

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Portada guía vertical: Samuel (el de la primera imagen adjunta, sin cambiar su diseño: anciano de barba y cabello blancos largos, túnica hueso y manto marrón tierra con franja índigo) de medio cuerpo, en el tercio inferior a la derecha, con la mano derecha apoyada sobre la piedra grande de la segunda imagen adjunta, a su izquierda, en un campo al atardecer; mira al cielo con gratitud serena. Luz dorada rasante desde la izquierda que recorta la piedra y la barba; cielo naranja y violeta. La mitad superior queda despejada, solo cielo, para el título. Sin texto, letras ni logotipos.
Formato: vertical 9:16 a la mayor resolución disponible
```

La portada final se compone después en Remotion con el título («¿Ebenezer?» y «1 Samuel 7») y el símbolo oficial de Ismael; no se genera texto dentro del arte.

---

## Tabla de entrega

Carpeta de entrada: `art-inbox/hist-011/<carpeta>/`. Destinos en `public/assets/`.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| F1 | `F1/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-011-avaro/` | `python tools/ismv_prep.py layers art-inbox/hist-011/F1 public/assets/backgrounds/hist-011-avaro --size 1260x2240 --depths 0.6,1.3` |
| F2 | `F2/full.png`, `l0.png`, `l1.png`, `l2.png` | `backgrounds/hist-011-mizpa/` | `python tools/ismv_prep.py layers art-inbox/hist-011/F2 public/assets/backgrounds/hist-011-mizpa --size 1840x2300 --depths 0.1,0.3,1 --pan 600` |
| F3 | `F3/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-011-campo-piedra/` | `python tools/ismv_prep.py layers art-inbox/hist-011/F3 public/assets/backgrounds/hist-011-campo-piedra --size 1500x2250 --depths 0.3,1` |
| F4 | `F4/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-011-mesa-hoy/` | `python tools/ismv_prep.py layers art-inbox/hist-011/F4 public/assets/backgrounds/hist-011-mesa-hoy --size 1224x2176 --depths 0.4,1` |
| AV | `AV/base.png` | `characters/hist-011/avaro/` | `python tools/ismv_prep.py key art-inbox/hist-011/AV/base.png --out public/assets/characters/hist-011/avaro` |
| SAM | `SAM/base.png` | `characters/hist-011/samuel/` | `python tools/ismv_prep.py key art-inbox/hist-011/SAM/base.png --out public/assets/characters/hist-011/samuel` |
| PUEC | `PUEC/base.png` | `characters/hist-011/pueblo-cerca/` | `python tools/ismv_prep.py key art-inbox/hist-011/PUEC/base.png --out public/assets/characters/hist-011/pueblo-cerca` |
| PUEL | `PUEL/multitud.png` | `characters/hist-011/pueblo-lejos/` | `python tools/ismv_prep.py key art-inbox/hist-011/PUEL/multitud.png --out public/assets/characters/hist-011/pueblo-lejos` |
| PIE, LLAMA, FIL | `PROPS/piedra.png`, `llama.png`, `filisteos.png` | `props/hist-011/` | `python tools/ismv_prep.py key art-inbox/hist-011/PROPS/piedra.png art-inbox/hist-011/PROPS/llama.png art-inbox/hist-011/PROPS/filisteos.png --out public/assets/props/hist-011` |
| AV-S1 | `AV/sprite-s1.png` | `characters/hist-011/avaro/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/AV/sprite-s1.png public/assets/characters/hist-011/avaro/s1 --grid 2x2 --names cuenta,mira,levanta,parpadeo` |
| SAM-S1 | `SAM/sprite-s1.png` | `characters/hist-011/samuel/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/SAM/sprite-s1.png public/assets/characters/hist-011/samuel/s1 --grid 2x2 --names ora,alza,clama,parpadeo` |
| SAM-S2 | `SAM/sprite-s2.png` | `characters/hist-011/samuel/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/SAM/sprite-s2.png public/assets/characters/hist-011/samuel/s2 --grid 2x2 --names empuja,endereza,apoya,cielo` |
| PUEC-S1 | `PUEC/sprite-s1.png` | `characters/hist-011/pueblo-cerca/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/PUEC/sprite-s1.png public/assets/characters/hist-011/pueblo-cerca/s1 --grid 2x2 --names cabizbajos,levantan,miedo,asombro` |
| MAN-S1 | `MANOS/sprite-s1.png` | `props/hist-011/manos-celular/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/MANOS/sprite-s1.png public/assets/props/hist-011/manos-celular --grid 2x2 --names sostiene,toca,desliza,suelta --mode green`, y después recortar la pantalla magenta de cada cuadro con `key --mode magenta` (comprobar en la QA que el borde de la pantalla queda limpio) |
| MAN-S2 | `MANOS/sprite-s2.png` | `props/hist-011/mano-piedra/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/MANOS/sprite-s2.png public/assets/props/hist-011/mano-piedra --grid 2x2 --names trae,apoya,suelta,piedra` |
| CANT | `PROPS/cantaro.png` | `props/hist-011/cantaro/` | `python tools/ismv_prep.py sprites art-inbox/hist-011/PROPS/cantaro.png public/assets/props/hist-011/cantaro --grid 2x2 --names recto,inclina,chorro,gotas` |
| FOTOS | `PROPS/fotos.png` | `props/hist-011/fotos/` | `python tools/ismv_prep.py sheet art-inbox/hist-011/PROPS/fotos.png public/assets/props/hist-011/fotos --mode magenta --names cena,lluvia,abrazo,cafe,carretera,cumple` |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/ebenezer/` | Guía; la portada final se compone en Remotion |

Cuando lleguen las imágenes y la persona apruebe el lote, el siguiente paso es `$ismv-preproduccion HIST-011`.

## AV v2 — Avaro rediseñado para que no se parezca a Scrooge (propuesta, 2026-11-27)

En la preproducción, el avaro de la primera versión se ve como el Scrooge de las películas, sobre todo el animado de Disney de 2009: calvo en la coronilla, mechones canosos lacios, nariz y mentón afilados, levita negra. El parecido sale de la ficha misma, que juntaba todos esos rasgos típicos. Esta versión cambia la silueta entera. Se generan de nuevo **dos imágenes**: la base y su hoja, y las dos reemplazan a AV y AV-S1. Las salidas nuevas son `art-inbox/hist-011/AV/base-v2.png` y `AV/sprite-s1-v2b.png`; los archivos anteriores no se borran.

**AV v2 · Base** (sin adjuntos; mismo bloque de «Dirección común» y de excepción victoriana que AV):

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para este personaje del gancho, que no es una escena bíblica: época victoriana (Inglaterra, siglo XIX), con el mismo lenguaje 2D de recortes, la misma luz y la misma paleta sobria del episodio. Nada actual.
Diseño original e inventado: no debe parecerse a ninguna versión de cine, televisión ni animación de «A Christmas Carol» ni a ningún Scrooge conocido (ni Disney, ni los Muppets, ni ninguna otra adaptación), ni a ningún actor. Evitar a propósito los rasgos típicos de ese personaje: nada de calvicie con mechones canosos lacios, nada de nariz larga y ganchuda, nada de mentón puntiagudo, nada de cuerpo esquelético, nada de levita negra larga. Sin gorro de dormir, sin bata y sin sombrero de copa. Sin espíritus, fantasmas, apariciones, cadenas ni figuras translúcidas.
Personaje: El avaro (diseño propio): hombre mayor, de unos 65 años, corpulento y de hombros anchos, rostro ancho y cuadrado con mejillas caídas, nariz corta y gruesa, papada leve, barba gris corta, espesa y bien recortada que le cubre la mandíbula, cejas oscuras gruesas y rectas, ojos pequeños y desconfiados detrás de unos anteojos redondos de montura metálica fina; pelo gris oscuro, corto y tupido, peinado hacia atrás. Lleva un gorro de lana tejido color mostaza apagado, una bufanda de lana verde botella oscuro enrollada al cuello, un saco corto de paño marrón tabaco con botones de hueso y mitones de lana gris oscuro sin dedos. Paleta: marrón tabaco, mostaza apagado, verde botella muy oscuro (no verde croma), gris, piel cálida rojiza y el dorado opaco de las monedas.
Pose: sentado, de frente, medio cuerpo con un corte recto a la altura de la cintura (un escritorio lo tapará por delante); los hombros un poco encogidos; las dos manos a la altura del pecho, la izquierda en cuenco con un puñado de monedas doradas sin inscripciones y la derecha sosteniendo una moneda entre el pulgar y el índice; mirada baja hacia las monedas, expresión seria y desconfiada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. El verde de la bufanda es muy oscuro y apagado, nunca parecido al fondo.
Formato: vertical 2:3 a la mayor resolución disponible
```

**AV-S1 v2 · Hoja** (adjuntar `art-inbox/hist-011/AV/base-v2.png`): usar el mismo prompt de AV-S1 de arriba, con la misma cuadrícula 2 × 2 y los mismos cuatro cuadros (cuenta → mira → levanta la vista → parpadeo), cambiando solo la ficha del personaje por la de AV v2 y pidiendo la misma altura y el mismo encuadre en las cuatro celdas.

Después de generarlas, se vuelven a procesar con los mismos comandos de la tabla de entrega, apuntando a `base-v2.png` y `sprite-s1-v2b.png`.

## AV v3 — Avaro tomado del libro de Dickens (2026-11-28)

**Por qué otra versión:** la persona vio el v2 (`base-v2.png`, con barba, anteojos y gorro) y no le convenció del todo: ya no se parece a Disney, pero tampoco recuerda a Scrooge, y el gancho «¿Ebenezer?» necesita que el público lo reconozca. El v3 sale de la descripción de Scrooge en *A Christmas Carol* (Dickens, 1843, estrofa 1), que es de dominio público. De ahí se toman la nariz puntiaguda, las mejillas marchitas, el andar rígido, los ojos enrojecidos, los labios finos y azulados y la «escarcha» en la cabeza, las cejas y el mentón. Lo que sale de las películas no se usa: la calvicie con mechones largos y lacios y la cara muy alargada, que vienen de la versión de Disney de 2009, ni la levita negra.

**Salidas nuevas:** `art-inbox/hist-011/AV/base-v3.png` y `AV/sprite-s1-v3b.png`. Las versiones anteriores no se borran.

**AV v3 · Base** (sin adjuntos):

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para este personaje del gancho, que no es una escena bíblica: época victoriana (Inglaterra, siglo XIX), con el mismo lenguaje 2D de recortes, la misma luz y la misma paleta sobria del episodio. Nada actual.
Diseño original basado solo en la descripción del libro de Charles Dickens (1843), no en ninguna película, serie ni animación de «A Christmas Carol»: no debe parecerse a la versión de Disney ni a la de los Muppets ni a ningún actor. Prohibido: calvicie con mechones largos y lacios a los lados, cara muy alargada, levita negra, sombrero de copa, gorro de dormir y bata. Sin espíritus, fantasmas, apariciones, cadenas ni figuras translúcidas.
Personaje: El avaro (diseño propio, según el libro): anciano delgado y de espalda rígida, hombros angostos y tiesos. Rostro anguloso y seco, más ancho en los pómulos que largo, mejillas marchitas y hundidas, nariz fina y puntiaguda, labios muy finos de tono azulado por el frío, ojos pequeños y enrojecidos de mirada fría bajo cejas blancas, tupidas y ásperas como escarcha. Pelo blanco corto, tupido y áspero en toda la cabeza, peinado hacia atrás sin raya (nada de calvicie), y una barba blanca de pocos días, rala y áspera, en un mentón firme. Ropa gastada y sobria: un saco cruzado de lana gris pizarra, raído en los puños, cerrado hasta arriba; debajo, un cuello alto blanco hueso con una corbata de lazo estrecha gris oscuro; una bufanda delgada de lana gris ceniza al cuello; mitones de lana gris oscuro sin dedos. Paleta: gris pizarra, gris ceniza, blanco escarcha, piel pálida grisácea y el dorado opaco de las monedas.
Pose: sentado, de frente, medio cuerpo con un corte recto a la altura de la cintura (un escritorio lo tapará por delante); la espalda recta y rígida, sin encorvarse; las dos manos a la altura del pecho, la izquierda en cuenco con un puñado de monedas doradas sin inscripciones y la derecha sosteniendo una moneda entre el pulgar y el índice; mirada baja hacia las monedas, expresión fría, seria y desconfiada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

**AV-S1 v3 · Hoja** (adjuntar `art-inbox/hist-011/AV/base-v3.png`): el mismo prompt de AV-S1 de arriba, con la misma cuadrícula 2 × 2 y los mismos cuatro cuadros (cuenta → mira → levanta la vista → parpadeo), cambiando solo la ficha del personaje por la de AV v3. La altura, la escala y el encuadre tienen que ser iguales en las cuatro celdas.

**Al elegir versión:** la persona compara v2 y v3 y elige una. La elegida se procesa en `characters/hist-011/avaro-v2/` (o `avaro-v3/`), como pide el plan, y se activa con una línea en `src/video/episodes/ebenezer/avaro.ts`.
