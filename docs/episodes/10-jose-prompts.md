# HIST-010 · Prompts en orden de creación

**Historia:** [`10-jose.md`](10-jose.md) · **Checklist:** [`10-jose-recursos.md`](10-jose-recursos.md) · **Voz:** [`10-jose-voz.md`](10-jose-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md)

**Versión 1 (2026-11-25), formato v2.** Eco bíblico (Reel y Short) sobre el guion v1 `script-approved`. Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto) y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Todo va sobre fondo de croma liso, salvo la presencia del ángel, que va sobre negro. Los prompts producen piezas para revisar, no arte aprobado. **30 imágenes:** 18 de prioridad A, 11 de B y 1 de C.

**Bases compartidas con HIST-009:** este lote es el dueño de las bases de José (`art-inbox/hist-010/JOSE/base.png`), María (`art-inbox/hist-010/MARIA/base.png`) y de José y María con el niño (`art-inbox/hist-010/JMN/base.png`). HIST-009 las adjunta desde estas mismas rutas. **El niño no tiene base propia:** aparece siempre en brazos, dentro de `JMN` (y de la portada), y como figura del pesebre de mesa (`FIG`); no existe `NINO/base.png`.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes HIST-010`) lo recorra solo, de corrido y sin intervención humana:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen y ya está en orden de dependencia: nada se adjunta antes de existir.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. Antes del bloque, la línea **Salida · Adjuntar · Prioridad** dice dónde guardar el PNG (ruta relativa a la raíz del repositorio; crea la carpeta si no existe) y qué imágenes del mismo lote adjuntar.
3. **Sin aprobaciones intermedias:** no te detengas. La persona aprueba todo el lote junto al final, o dice qué regenerar. Si rechaza una base o una escena completa, se regeneran también las piezas que la adjuntan.
4. **Revisión rápida antes de guardar** (y regenerar si falla, antes de seguir): fondo de croma liso (verde `#00FF00`; magenta `#FF00FF` solo en `FM/l1.png`; negro `#000000` solo en `ANGEL`), sin texto ni letras, rostros humanos con cara (nunca silueta: la silueta es solo para el ángel), cuadrícula con celdas iguales y la figura completa dentro de cada celda, misma escala en todas las celdas, y nada del sujeto del color del croma.
5. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior.
6. **No genera** voz, música ni efectos: los hace la persona ([`10-jose-voz.md`](10-jose-voz.md)). Este episodio no tiene pantallas de la app.
7. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible; en las hojas de sprites, si el generador puede ampliar, amplía ×2.
8. **Si una edición de capa** (`l0`, `l1`, `l2`) cambia el encuadre de la escena completa, regénerala: las capas deben encajar entre sí sobre el mismo lienzo.

### Reglas de generación

- **Dirección común bíblica** completa y literal en cada prompt de generación (bases, escenas completas, props, hojas, ángel y portada). Las ediciones de capas no la llevan: el estilo ya viene en la imagen adjunta.
- **Escena moderna** (sala de hoy, figuras del pesebre, caja y mano): sus prompts añaden una excepción explícita a «sin elementos modernos» que vale solo para esa escena. Las escenas bíblicas no la llevan.
- **Fichas fijas** de José, María y el niño, repetidas idénticas en cada prompt donde aparecen (ver [`10-jose-recursos.md`](10-jose-recursos.md#2-fichas-de-personaje)).
- **Croma:** verde liso `#00FF00` para personajes, props y capas; magenta `#FF00FF` en `FM/l1.png`, porque la sala tiene un árbol de Navidad verde; negro `#000000` en `ANGEL`, que se compone como luz (mezcla «screen»), sin recorte. Ninguna ficha usa verde.
- **Hojas de sprites:** celdas iguales, de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2: en vertical 2:3 cuando la base es 2:3 (José, María, mano), y en cuadrado 1:1 con celdas cuadradas cuando la base es 1:1 (José dormido, grupos y caja). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; sin bordes, números ni texto; la luz no cambia entre cuadros (atardecer, noche, lámpara y luz del ángel se agregan en la animación). El parpadeo va justo después de su cuadro. Si un cuadro sale raro, se regenera la hoja entera.
- **Narrador único:** nadie habla en cuadro. José no dice una palabra en todo el video (Mateo no registra ninguna): bocas cerradas en todos los cuadros.
- **Sobriedad:** el pueblo murmura sin violencia; el ángel es solo luz, sin alas ni halo; María, recatada, sin marcar el vientre.

## Lista de generación

Con las filas **A** y la voz se arma el animatic. La **B** completa el video final y la **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | JOSE | `art-inbox/hist-010/JOSE/base.png` | — | A |
| 2 | MARIA | `art-inbox/hist-010/MARIA/base.png` | — | A |
| 3 | JOSED | `art-inbox/hist-010/JOSED/base.png` | `art-inbox/hist-010/JOSE/base.png` | A |
| 4 | JMN | `art-inbox/hist-010/JMN/base.png` | `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` | A |
| 5 | PUEBLO | `art-inbox/hist-010/PUEBLO/base.png` | — | A |
| 6 | FMa | `art-inbox/hist-010/FM/full.png` | — | A |
| 7 | F1a | `art-inbox/hist-010/F1/full.png` | — | A |
| 8 | F2a | `art-inbox/hist-010/F2/full.png` | — | A |
| 9 | FIG | `art-inbox/hist-010/PROPS/figuras.png` | — | A |
| 10 | CAJA | `art-inbox/hist-010/PROPS/caja.png` | `art-inbox/hist-010/PROPS/figuras.png` | A |
| 11 | F1b | `art-inbox/hist-010/F1/l0.png` | `art-inbox/hist-010/F1/full.png` | A |
| 12 | F1c | `art-inbox/hist-010/F1/l1.png` | `art-inbox/hist-010/F1/full.png` | A |
| 13 | F1d | `art-inbox/hist-010/F1/l2.png` | `art-inbox/hist-010/F1/full.png` | A |
| 14 | JOSE-S1 | `art-inbox/hist-010/JOSE/sprite-s1.png` | `art-inbox/hist-010/JOSE/base.png` | A |
| 15 | JOSE-S2 | `art-inbox/hist-010/JOSE/sprite-s2.png` | `art-inbox/hist-010/JOSE/base.png` | A |
| 16 | JOSED-S3 | `art-inbox/hist-010/JOSED/sprite-s3.png` | `art-inbox/hist-010/JOSED/base.png` | A |
| 17 | MANO-S1 | `art-inbox/hist-010/PROPS/mano-s1.png` | `art-inbox/hist-010/PROPS/figuras.png` | A |
| 18 | MANO-S3 | `art-inbox/hist-010/PROPS/mano-s3.png` | `art-inbox/hist-010/PROPS/figuras.png` | A |
| 19 | JM | `art-inbox/hist-010/JM/base.png` | `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` | B |
| 20 | FMb | `art-inbox/hist-010/FM/l0.png` | `art-inbox/hist-010/FM/full.png` | B |
| 21 | FMc | `art-inbox/hist-010/FM/l1.png` | `art-inbox/hist-010/FM/full.png` | B |
| 22 | F2b | `art-inbox/hist-010/F2/l0.png` | `art-inbox/hist-010/F2/full.png` | B |
| 23 | F2c | `art-inbox/hist-010/F2/l1.png` | `art-inbox/hist-010/F2/full.png` | B |
| 24 | MARIA-S1 | `art-inbox/hist-010/MARIA/sprite-s1.png` | `art-inbox/hist-010/MARIA/base.png` | B |
| 25 | PUEBLO-S1 | `art-inbox/hist-010/PUEBLO/sprite-s1.png` | `art-inbox/hist-010/PUEBLO/base.png` | B |
| 26 | ANGEL | `art-inbox/hist-010/ANGEL/presencia.png` | — | B |
| 27 | JM-S1 | `art-inbox/hist-010/JM/sprite-s1.png` | `art-inbox/hist-010/JM/base.png` | B |
| 28 | JMN-S1 | `art-inbox/hist-010/JMN/sprite-s1.png` | `art-inbox/hist-010/JMN/base.png` | B |
| 29 | MANO-S2 | `art-inbox/hist-010/PROPS/mano-s2.png` | `art-inbox/hist-010/PROPS/caja.png`, `art-inbox/hist-010/PROPS/figuras.png` | B |
| 30 | COVER | `art-inbox/hist-010/COVER/cover-guia.png` | `art-inbox/hist-010/JOSE/base.png` | C |

Sin la prioridad B, el animatic usa: la escena completa `FM/full.png` y `F2/full.png` como placas opacas (sin parallax); las bases de José y María por separado en lugar de `JM`; las bases estáticas con respiración en lugar de `MARIA-S1`, `PUEBLO-S1` y `JMN-S1`; un corte de la caja quieta a `MANO-S3` en lugar de `MANO-S2`; y para el ángel, solo luz animada en Remotion (o, como placeholder visible, la silueta de HIST-001 `public/assets/characters/angel/angel-warm-backlit-silhouette.png`, desenfocada y aclarada). No se sustituye nada con imágenes inventadas.

---

## Fase 1 · Bases de personaje

### JOSE — Base de José (compartida con HIST-009)

**Salida:** `art-inbox/hist-010/JOSE/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
Pose: de pie, medio cuerpo con un corte recto a la altura de la cadera; cuerpo en tres cuartos, girado levemente hacia la derecha del cuadro, cabeza y mirada hacia la derecha del cuadro; expresión tranquila y seria, labios cerrados; brazos relajados a los lados, manos visibles. Personaje de diseño de referencia: se usará en dos episodios, así que rasgos claros y fáciles de repetir.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### MARIA — Base de María (compartida con HIST-009)

**Salida:** `art-inbox/hist-010/MARIA/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Pose: de pie, medio cuerpo con un corte recto a la altura de la cadera; cuerpo en tres cuartos, girada levemente hacia la izquierda del cuadro, cabeza y mirada hacia la izquierda del cuadro; expresión serena y humilde, labios cerrados; las manos juntas delante, a la altura de la cintura. Personaje de diseño de referencia: se usará en dos episodios, así que rasgos claros y fáciles de repetir. Vestido sencillo y recatado; nada del vientre se marca.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### JOSED — Base de José dormido

**Salida:** `art-inbox/hist-010/JOSED/base.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su rostro, cabello, barba, colores ni ropa. Ficha: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
Pose: dormido, acostado de lado sobre una estera de juncos color paja, de cuerpo entero, visto de lado, con la cabeza a la izquierda del cuadro apoyada sobre el brazo doblado, ojos cerrados, rostro sereno con el ceño apenas fruncido; una manta de lana color marrón claro lo cubre hasta la cintura; el manto corto azul grisáceo apagado está doblado junto a su cabeza; los pies descalzos asoman bajo la manta y las sandalias quedan junto a la estera. La figura y la estera ocupan la mitad inferior del cuadro; la mitad superior queda vacía, en verde liso, para que en otros cuadros pueda incorporarse y sentarse.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### JMN — Base de José y María con el niño (compartida con HIST-009)

**Salida:** `art-inbox/hist-010/JMN/base.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas; no cambies sus rostros, cabellos, colores ni ropa. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
Composición: los dos de medio cuerpo, con un corte recto a la altura de la cadera, uno junto al otro y de frente en tres cuartos. José a la derecha del cuadro sostiene en brazos al niño, acunado contra su pecho, y lo mira con ternura; María a la izquierda, un poco más cerca de la cámara, apoya una mano en el brazo de José y mira al niño, serena. El rostro del niño se ve pequeño y dormido entre los pañales. Labios cerrados. Los tres juntos ocupan el centro del cuadro, con margen verde alrededor.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### PUEBLO — Base de la gente del pueblo que murmura

**Salida:** `art-inbox/hist-010/PUEBLO/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: cinco vecinos inventados del pueblo de Nazaret, de medio cuerpo, juntos en un grupo apretado, con un corte recto a la altura de la cadera: un hombre mayor con barba gris y turbante sencillo color arena; otro hombre de mediana edad con barba negra y túnica parda; una mujer mayor con manto pardo oscuro sobre la cabeza; una mujer joven con velo color mostaza apagado; y un hombre joven con túnica corta color ocre. Ropa antigua sencilla de lino y lana en tonos tierra. Caras sencillas y legibles, con ojos, cejas y boca claros: nunca siluetas ni rostros en sombra.
Pose: se inclinan unos hacia otros como quien comenta en voz baja; varios miran de reojo hacia la derecha del cuadro, con gesto curioso y de desaprobación. Sin violencia, sin piedras ni objetos en las manos, sin puños ni brazos levantados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

## Fase 2 · Escenas completas

Lienzos calculados en [`10-jose-recursos.md`](10-jose-recursos.md#4-lienzo-de-los-fondos). Las capas (`l0`, `l1`, `l2`) son ediciones de estas escenas.

### FMa — FM escena completa · sala de hoy con el pesebre (gancho y bucle)

**Salida:** `art-inbox/hist-010/FM/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la sala de una casa de hoy, luces de Navidad, un pesebre de mesa con figuras, una caja de cartón, la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto.
Escenario: la sala sencilla y acogedora de una casa de hoy, de noche. En la mitad inferior, una mesa baja de madera vista un poco desde arriba, con un pesebre de mesa vacío: un establo pequeño de madera con techo de paja y paja seca en el suelo, sin figuras, sin musgo y sin nada verde. A la derecha de la mesa queda un espacio libre sobre la madera (allí irá después una caja de cartón) y delante del establo otro espacio libre (allí irán las figuras). Al fondo, la pared de la sala con una ventana de noche, cielo azul profundo, y guirnaldas de pequeñas luces cálidas de Navidad colgadas en la pared y en el marco de la ventana, algo desenfocadas; en el rincón izquierdo del fondo, un pequeño árbol de Navidad con luces. Luz principal cálida y dorada de las luces, con sombras profundas azul noche. Sin personas.
Paleta: maderas cálidas, ámbar, dorado, azul noche profundo y rojo apagado.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1326 × 2116). Escena completa en una sola imagen.
```

### F1a — F1 escena completa · taller de José en Nazaret (atardecer)

**Salida:** `art-inbox/hist-010/F1/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: el taller de carpintero de José en Nazaret, al atardecer. Interior sencillo de piedra y adobe con vigas de madera; herramientas antiguas de madera y hierro colgadas en la pared del fondo (una sierra, un cepillo de carpintero, un mazo), tablones apoyados contra la pared y virutas en el suelo. A la derecha del cuadro, una puerta abierta, alta y bien visible, por la que se ve la calle de Nazaret: casas bajas de piedra, una calle de tierra y el cielo del atardecer en naranja y violeta. En primer plano, en la parte inferior, un banco de trabajo de madera gruesa que cruza el cuadro de lado a lado, con un tablón y algunas herramientas encima. Luz cálida y baja del atardecer que entra por la puerta; sombras profundas dentro del taller. Sin personas. Sin plantas ni objetos verdes.
Espacio libre: detrás del banco, a la izquierda y al centro, para un hombre de medio cuerpo; y en el vano de la puerta, para una mujer de medio cuerpo.
Paleta: ocres, arena, maderas cálidas, naranja del atardecer y sombras pardas y violáceas.
Formato: vertical 3:4 a la mayor resolución disponible (lienzo final 1620 × 2160; mínimo 1566 × 2094). Escena completa en una sola imagen.
```

### F2a — F2 escena completa · casa de José (una habitación, de noche)

**Salida:** `art-inbox/hist-010/F2/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: la casa sencilla de José en Nazaret, una sola habitación de piedra y adobe, de noche. A la izquierda, en el suelo, una estera de juncos con una manta doblada; al centro, una mesa baja de madera con un espacio libre encima (allí irá después una lámpara de aceite); en la pared del fondo, una ventana pequeña con el postigo de madera abierto, por la que se ve el cielo nocturno azul profundo con estrellas y techos planos lejanos; a la derecha, una puerta de madera cerrada; vasijas de barro y un cesto junto a la pared. Penumbra azul de noche con un acento cálido suave sobre la mesa. Sin personas y sin lámpara. Sin plantas ni objetos verdes.
Espacio libre: de pie junto a la mesa, para un hombre de medio cuerpo; y sobre la estera, para un hombre acostado.
Paleta: azul noche, piedra parda, adobe ocre y maderas cálidas.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1326 × 2316). Escena completa en una sola imagen.
```

## Fase 3 · Props del pesebre de casa

### FIG — Hoja de las cuatro figuras del pesebre de mesa

**Salida:** `art-inbox/hist-010/PROPS/figuras.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la sala de una casa de hoy, luces de Navidad, un pesebre de mesa con figuras, una caja de cartón, la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto.
Prop: cuatro figuras de un pesebre de mesa de hoy, talladas en madera y pintadas a mano con colores apagados, con caras sencillas y amables, cada una de pie sobre una pequeña base redonda de madera, vistas de frente y ligeramente desde arriba. Una figura por celda, centrada, todas a la misma escala y con la base apoyada sobre la misma línea en todas las celdas.
Cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Figuras:
1. el niño recién nacido envuelto en pañales color crema, acostado en un pesebrito de madera con paja
2. María, arrodillada, con túnica azul índigo apagado con borde ocre y velo color crema, las manos juntas
3. un pastor de pie, con túnica parda, manto de lana color crudo y un cayado de madera
4. José, de pie, con túnica color arena, faja marrón, manto corto azul grisáceo apagado, cabello castaño oscuro corto y rizado y barba corta
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### CAJA — Caja de cartón con la figura de José olvidada

**Salida:** `art-inbox/hist-010/PROPS/caja.png` · **Adjuntar:** `art-inbox/hist-010/PROPS/figuras.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la sala de una casa de hoy, luces de Navidad, un pesebre de mesa con figuras, una caja de cartón, la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto.
Prop: una caja de cartón abierta de las que guardan los adornos de Navidad, vista en tres cuartos desde arriba, con las solapas abiertas y papel de seda blanco arrugado dentro. Dentro de la caja, olvidada, la figura de José de la imagen adjunta (la cuarta figura: túnica color arena, faja marrón, manto corto azul grisáceo apagado), idéntica en diseño y colores, de pie y apoyada en una esquina interior de la caja, medio envuelta en el papel de seda, con la cara y el torso visibles. La caja ocupa el centro del cuadro, con margen verde alrededor. Cartón liso, sin letras, sin cinta con texto, sin marcas ni logotipos.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

## Fase 4 · Capas de los fondos (ediciones de la escena completa)

### F1b — F1 capa lejana · la calle de Nazaret (opaca; se usa también sola)

**Salida:** `art-inbox/hist-010/F1/l0.png` · **Adjuntar:** `art-inbox/hist-010/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina todo el interior del taller, el banco y la pared con la puerta, y pinta solo la calle de Nazaret que se ve por la puerta (casas bajas de piedra, la calle de tierra y el cielo del atardecer), extendida a todo el lienzo como una escena completa de la calle, sin huecos y sin personas.
La calle debe leerse por sí sola como un lugar del pueblo: se usará también sin el taller delante.
Entrega una sola imagen, sin texto.
```

### F1c — F1 plano medio · el taller sin el banco

**Salida:** `art-inbox/hist-010/F1/l1.png` · **Adjuntar:** `art-inbox/hist-010/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: lo que se ve a través de la puerta (la calle y el cielo) se sustituye por verde liso #00FF00; y el banco de trabajo del primer plano se elimina, pintando detrás el suelo con virutas y la parte baja de la pared del taller que el banco tapaba.
Las paredes, las herramientas, las vigas, los tablones y el marco de la puerta quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### F1d — F1 primer plano · el banco de trabajo

**Salida:** `art-inbox/hist-010/F1/l2.png` · **Adjuntar:** `art-inbox/hist-010/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: todo se sustituye por verde liso #00FF00 excepto el banco de trabajo del primer plano con el tablón y las herramientas que tiene encima.
El banco queda idéntico, con el mismo tamaño y en la misma posición del lienzo.
Entrega una sola imagen, sin texto.
```

## Fase 5 · Hojas de sprites

### JOSE-S1 — Hoja S1 · la noticia (trabaja → se detiene → mirada dolida)

**Salida:** `art-inbox/hist-010/JOSE/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. trabaja: sostiene con las dos manos un cepillo de carpintero de madera a la altura de la cintura, la mirada baja hacia sus manos, concentrado
2. se detiene: levanta la cabeza y mira hacia la derecha del cuadro, hacia alguien que llega; el cepillo queda quieto en sus manos
3. baja despacio el cepillo; la mirada sigue hacia la derecha, las cejas se juntan, mirada dolida y contenida, labios cerrados
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### JOSE-S2 — Hoja S2 · decide de noche (mano en la frente → mira a la lámpara)

**Salida:** `art-inbox/hist-010/JOSE/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. pensativo, con la mano derecha en la frente, los ojos cerrados y la cabeza un poco inclinada
2. baja la mano hasta la barba; ojos abiertos, mirando al suelo, pensando
3. levanta la mirada hacia la derecha del cuadro, hacia una lámpara que no se dibuja; la mano bajada; gesto sereno y decidido, labios cerrados
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### JOSED-S3 — Hoja S3 · despierta (dormido → se incorpora → sentado, decidido)

**Salida:** `art-inbox/hist-010/JOSED/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-010/JOSED/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. El mismo personaje, la misma estera y la misma manta, a la misma escala y en la misma posición en todas las celdas: la estera fija sobre la misma línea, en la mitad inferior de cada celda. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. dormido, igual a la imagen adjunta
2. sigue acostado y abre los ojos, mirando hacia arriba, con asombro sereno
3. se incorpora apoyado en el codo; la manta resbala hasta la cintura; mira hacia arriba a la derecha, hacia una luz que ya se fue
4. sentado sobre la estera con la espalda recta y la manta sobre las piernas; mira al frente con gesto tranquilo y decidido, labios cerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S1 — Hoja de la mano que pone a María (gancho)

**Salida:** `art-inbox/hist-010/PROPS/mano-s1.png` · **Adjuntar:** `art-inbox/hist-010/PROPS/figuras.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la sala de una casa de hoy, luces de Navidad, un pesebre de mesa con figuras, una caja de cartón, la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto.
Figura: la de la imagen adjunta, idéntica en diseño y colores. Ficha de la mano: mano adulta de piel morena clara, dedos delgados y uñas cortas, con el puño de la manga de un suéter de punto color vino apagado.
Inserto: la mano de hoy coloca la figura de María (la segunda figura de la imagen adjunta: arrodillada, túnica azul índigo apagado con borde ocre, velo color crema) sobre una superficie que no se dibuja. La mano entra siempre desde el borde superior de la celda.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano y la misma figura, a la misma escala en todas las celdas; la línea donde se apoya la base de la figura está a un tercio del borde inferior, a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la mano sostiene la figura de María entre el pulgar y el índice, en la mitad superior de la celda
2. la mano baja; la base de la figura está a punto de tocar la línea de apoyo
3. la figura ya está apoyada en la línea; los dedos se abren y la sueltan
4. la mano sube y casi sale por arriba, solo se ven las puntas de los dedos; la figura queda sola en el mismo lugar
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S3 — Hoja de la mano que pone a José junto a María (bucle final)

**Salida:** `art-inbox/hist-010/PROPS/mano-s3.png` · **Adjuntar:** `art-inbox/hist-010/PROPS/figuras.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la sala de una casa de hoy, luces de Navidad, un pesebre de mesa con figuras, una caja de cartón, la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto.
Figura: la de la imagen adjunta, idéntica en diseño y colores. Ficha de la mano: mano adulta de piel morena clara, dedos delgados y uñas cortas, con el puño de la manga de un suéter de punto color vino apagado.
Inserto: la mano de hoy coloca la figura de José (la cuarta figura de la imagen adjunta: de pie, túnica color arena, faja marrón, manto corto azul grisáceo apagado) sobre una superficie que no se dibuja, con cuidado, como quien pone en su lugar algo valioso. La mano entra siempre desde el borde superior de la celda.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano y la misma figura, a la misma escala en todas las celdas; la línea donde se apoya la base de la figura está a un tercio del borde inferior, a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la mano sostiene la figura de José entre el pulgar y el índice, en la mitad superior de la celda
2. la mano baja; la base de la figura está a punto de tocar la línea de apoyo
3. la figura ya está apoyada en la línea; los dedos se abren y la sueltan
4. la mano sube y casi sale por arriba, solo se ven las puntas de los dedos; la figura queda sola en el mismo lugar
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 6 · Prioridad B (video final)

### JM — Base de José que recibe a María

**Salida:** `art-inbox/hist-010/JM/base.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas; no cambies sus rostros, cabellos, colores ni ropa. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Composición: los dos de medio cuerpo, con un corte recto a la altura de la cadera, frente a frente en tres cuartos. María a la izquierda del cuadro, mirando a José; José a la derecha, mirándola, apoya la mano derecha sobre el hombro de María con ternura y respeto. Los dos serenos, labios cerrados. Los dos juntos ocupan el centro del cuadro, con margen verde alrededor.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### FMb — FM capa lejana · pared, ventana y luces (opaca)

**Salida:** `art-inbox/hist-010/FM/l0.png` · **Adjuntar:** `art-inbox/hist-010/FM/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina la mesa y el pesebre de mesa del primer plano y pinta detrás el suelo y la pared de la sala, con la ventana, las guirnaldas de luces y el árbol de Navidad, extendidos a todo el lienzo, sin huecos.
La ventana, las luces y el árbol quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### FMc — FM primer plano · la mesa con el pesebre

**Salida:** `art-inbox/hist-010/FM/l1.png` · **Adjuntar:** `art-inbox/hist-010/FM/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: todo se sustituye por magenta liso #FF00FF excepto la mesa baja de madera con el pesebre de mesa vacío (establo, techo de paja y paja del suelo).
La mesa y el establo quedan idénticos, con el mismo tamaño y en la misma posición del lienzo.
Entrega una sola imagen, sin texto.
```

### F2b — F2 capa lejana · cielo nocturno por la ventana (opaca)

**Salida:** `art-inbox/hist-010/F2/l0.png` · **Adjuntar:** `art-inbox/hist-010/F2/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina toda la habitación y pinta solo lo que se ve por la ventana (cielo nocturno azul profundo con estrellas y techos planos lejanos de Nazaret), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### F2c — F2 plano medio · la habitación

**Salida:** `art-inbox/hist-010/F2/l1.png` · **Adjuntar:** `art-inbox/hist-010/F2/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: lo que se ve a través de la ventana (el cielo y los techos) se sustituye por verde liso #00FF00.
Toda la habitación, el postigo y el marco de la ventana quedan idénticos.
Entrega una sola imagen, sin texto.
```

### MARIA-S1 — Hoja de María en la puerta (mirada baja → mira a José)

**Salida:** `art-inbox/hist-010/MARIA/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su diseño. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma persona, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de pie, con las manos juntas, la mirada baja
2. levanta la mirada hacia la izquierda del cuadro, hacia José; gesto sereno y vulnerable, labios cerrados
3. igual al cuadro 2 con los ojos cerrados (parpadeo)
4. sostiene la mirada hacia la izquierda, con calma y dignidad; labios cerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PUEBLO-S1 — Hoja del pueblo que murmura

**Salida:** `art-inbox/hist-010/PUEBLO/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-010/PUEBLO/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Cinco vecinos inventados de Nazaret, con caras sencillas y legibles, nunca siluetas ni rostros en sombra.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Las mismas cinco personas, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. igual a la imagen adjunta: se inclinan unos hacia otros y comentan en voz baja
2. la mujer joven se cubre la boca con la mano y le susurra a la mujer mayor; los hombres miran de reojo hacia la derecha del cuadro
3. todos miran hacia la derecha del cuadro, serios, con desaprobación; sin violencia, sin señalar
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ANGEL — Presencia luminosa del ángel (silueta de luz, sin alas ni halo)

**Salida:** `art-inbox/hist-010/ANGEL/presencia.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Ser celestial (el ángel del Señor que habla en sueños), representado con sobriedad: una presencia luminosa, alta y de pie, sugerida solo como una silueta de luz cálida blanca y dorada, de bordes suaves que se deshacen en resplandor. Sin rostro ni rasgos definidos, sin alas, sin halo, sin rasgos de querubín y sin figura humana detallada; los hombros y una túnica larga apenas insinuados por la luz. La figura ocupa el centro del cuadro, de cuerpo entero, con margen oscuro alrededor.
Fondo: negro liso #000000 en toda la imagen, sin estrellas, sin suelo y sin degradados más allá del resplandor propio de la figura (se compone como luz sobre la escena, sin recorte).
Formato: vertical 2:3 a la mayor resolución disponible.
```

### JM-S1 — Hoja de José que recibe a María

**Salida:** `art-inbox/hist-010/JM/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-010/JM/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos dos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. frente a frente, a un paso; José con los brazos a los lados; María con las manos juntas y la mirada baja
2. José extiende la mano derecha hacia el hombro de María; ella levanta la mirada hacia él
3. José apoya la mano en el hombro de María y se miran con ternura y respeto (igual a la imagen adjunta)
4. igual al cuadro 3 con los ojos cerrados de los dos (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### JMN-S1 — Hoja de José con el niño en brazos

**Salida:** `art-inbox/hist-010/JMN/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-010/JMN/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. El niño no se mueve. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. igual a la imagen adjunta: José mira al niño en sus brazos; María mira al niño
2. José sonríe apenas, con ternura, sin abrir la boca
3. José levanta la mirada al frente, sereno y firme, con el niño en brazos; María lo mira a él
4. igual al cuadro 3 con los ojos cerrados de José y de María (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S2 — Hoja de la mano que saca a José de la caja (bucle final)

**Salida:** `art-inbox/hist-010/PROPS/mano-s2.png` · **Adjuntar:** `art-inbox/hist-010/PROPS/caja.png`, `art-inbox/hist-010/PROPS/figuras.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la sala de una casa de hoy, luces de Navidad, un pesebre de mesa con figuras, una caja de cartón, la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto.
Caja y figura: las de las imágenes adjuntas, idénticas en diseño y colores. Ficha de la mano: mano adulta de piel morena clara, dedos delgados y uñas cortas, con el puño de la manga de un suéter de punto color vino apagado.
Inserto: la caja de cartón de la imagen adjunta, idéntica, a la misma escala y en la misma posición en todas las celdas; la mano de hoy entra desde el borde superior de la celda y saca la figura de José.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la caja con la figura de José olvidada en la esquina, igual a la imagen adjunta; la mano asoma desde arriba
2. los dedos toman la figura de José por el cuerpo
3. la mano levanta la figura y la saca del papel de seda
4. la mano y la figura salen casi por arriba; la caja queda con el papel de seda y sin la figura
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 7 · Portada (prioridad C)

### COVER — Portada guía vertical

**Salida:** `art-inbox/hist-010/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png` · **Prioridad:** C

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: José, el de la imagen adjunta; no cambies su diseño. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
Portada guía vertical: José de medio cuerpo en la mitad inferior del cuadro, con el niño en brazos, acunado contra su pecho; lo mira con ternura y un gesto sereno de protección. Interior sencillo de piedra de Nazaret de noche, iluminado por la luz cálida de una lámpara de aceite a un lado; sombras profundas azul noche. El tercio superior queda despejado, oscuro y liso, sin elementos, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible. Es una imagen guía de publicación, no capas.
```

La portada final se compone después en Remotion con el título, «Mateo 1» y el símbolo oficial de Ismael; no se genera texto dentro del arte.

## Tabla de entrega

Carpeta de entrada: `art-inbox/hist-010/<carpeta>/`. Destinos en `public/assets/`. José y María van en carpetas sin número de episodio porque los comparte HIST-009.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| JOSE | `JOSE/base.png` | `characters/jose/` | `python tools/ismv_prep.py key art-inbox/hist-010/JOSE/base.png --out public/assets/characters/jose` |
| MARIA | `MARIA/base.png` | `characters/maria/` | `python tools/ismv_prep.py key art-inbox/hist-010/MARIA/base.png --out public/assets/characters/maria` |
| JOSED | `JOSED/base.png` | `characters/jose/dormido/` | `python tools/ismv_prep.py key art-inbox/hist-010/JOSED/base.png --out public/assets/characters/jose/dormido` |
| JMN | `JMN/base.png` | `characters/jose-maria-nino/` | `python tools/ismv_prep.py key art-inbox/hist-010/JMN/base.png --out public/assets/characters/jose-maria-nino` |
| PUEBLO | `PUEBLO/base.png` | `characters/hist-010/pueblo/` | `python tools/ismv_prep.py key art-inbox/hist-010/PUEBLO/base.png --out public/assets/characters/hist-010/pueblo` |
| FM | `FM/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-010-sala-navidad/` | `python tools/ismv_prep.py layers art-inbox/hist-010/FM public/assets/backgrounds/hist-010-sala-navidad --size 1440x2560 --depths 0.5,1` (con solo `full.png`, se copia como placa opaca) |
| F1 | `F1/full.png`, `l0.png`, `l1.png`, `l2.png` | `backgrounds/nazaret-taller-jose/` | `python tools/ismv_prep.py layers art-inbox/hist-010/F1 public/assets/backgrounds/nazaret-taller-jose --size 1620x2160 --depths 0.4,1,1.3` |
| F2 | `F2/full.png`, `l0.png`, `l1.png` | `backgrounds/nazaret-casa-jose/` | `python tools/ismv_prep.py layers art-inbox/hist-010/F2 public/assets/backgrounds/nazaret-casa-jose --size 1440x2560 --depths 0.3,1` (con solo `full.png`, se copia como placa opaca) |
| FIG | `PROPS/figuras.png` | `props/hist-010/figuras/` | `python tools/ismv_prep.py sheet art-inbox/hist-010/PROPS/figuras.png public/assets/props/hist-010/figuras --names nino,maria,pastor,jose` |
| CAJA | `PROPS/caja.png` | `props/hist-010/` | `python tools/ismv_prep.py key art-inbox/hist-010/PROPS/caja.png --out public/assets/props/hist-010` |
| JOSE-S1 | `JOSE/sprite-s1.png` | `characters/jose/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/JOSE/sprite-s1.png public/assets/characters/jose/s1 --grid 2x2 --names trabaja,detiene,dolido,dolido-blink` |
| JOSE-S2 | `JOSE/sprite-s2.png` | `characters/jose/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/JOSE/sprite-s2.png public/assets/characters/jose/s2 --grid 2x2 --names frente,barba,decide,decide-blink` |
| JOSED-S3 | `JOSED/sprite-s3.png` | `characters/jose/dormido/s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/JOSED/sprite-s3.png public/assets/characters/jose/dormido/s3 --grid 2x2 --names dormido,abre,incorpora,sentado` |
| MANO-S1 | `PROPS/mano-s1.png` | `props/hist-010/mano-s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/PROPS/mano-s1.png public/assets/props/hist-010/mano-s1 --grid 2x2 --names sostiene,baja,suelta,sale` |
| MANO-S3 | `PROPS/mano-s3.png` | `props/hist-010/mano-s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/PROPS/mano-s3.png public/assets/props/hist-010/mano-s3 --grid 2x2 --names sostiene,baja,suelta,sale` |
| JM | `JM/base.png` | `characters/jose-maria/` | `python tools/ismv_prep.py key art-inbox/hist-010/JM/base.png --out public/assets/characters/jose-maria` |
| MARIA-S1 | `MARIA/sprite-s1.png` | `characters/maria/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/MARIA/sprite-s1.png public/assets/characters/maria/s1 --grid 2x2 --names baja,mira,mira-blink,sostiene` |
| PUEBLO-S1 | `PUEBLO/sprite-s1.png` | `characters/hist-010/pueblo/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/PUEBLO/sprite-s1.png public/assets/characters/hist-010/pueblo/s1 --grid 2x2 --names comentan,susurra,miran,miran-blink` |
| ANGEL | `ANGEL/presencia.png` | `characters/angel/angel-luz-hist-010.png` | Sin recorte: se copia tal cual y se compone con mezcla «screen» sobre la escena |
| JM-S1 | `JM/sprite-s1.png` | `characters/jose-maria/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/JM/sprite-s1.png public/assets/characters/jose-maria/s1 --grid 2x2 --names frente,extiende,recibe,recibe-blink` |
| JMN-S1 | `JMN/sprite-s1.png` | `characters/jose-maria-nino/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/JMN/sprite-s1.png public/assets/characters/jose-maria-nino/s1 --grid 2x2 --names mira,sonrie,levanta,levanta-blink` |
| MANO-S2 | `PROPS/mano-s2.png` | `props/hist-010/mano-s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-010/PROPS/mano-s2.png public/assets/props/hist-010/mano-s2 --grid 2x2 --names asoma,toma,levanta,sale` |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/jose/instagram-cover-guide.png` | Copia; no se procesa. La portada final (1080 × 1920) se compone en Remotion |

**Reutilizado, sin prompt:** la lámpara de aceite de HIST-004 (`public/assets/props/hist-004/oil-lamp/`, con la llama aparte para el parpadeo y el fundido), el sting corto `public/assets/audio/sfx/ismael-outro-sting-short.wav` y el símbolo `public/assets/brand/ismael-symbol-light-variant.png`. Los textos en pantalla se componen en Remotion.

Cuando lleguen y se aprueben las imágenes, el siguiente paso es `$ismv-preproduccion HIST-010`.
