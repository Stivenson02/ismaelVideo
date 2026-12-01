# Plantillas de prompt para Codex: carrusel y portada de la app

**Estado (2026-12-01):** el formato y los estilos de [`CARRUSELES.md`](CARRUSELES.md) están aprobados, y se añadió la lámina 8 (R5). AP (la portada de la app con arte vertical) sigue en propuesta. Son las plantillas que `$ismv-cerrar` rellena en el documento `<slug>-redes.md` de cada capítulo de **Los Hilos de Dios** o **Dios oye**, y que `$ismv-artes` manda a Codex tal cual.

## Reglas para rellenarlas

- **Dirección común literal.** Hilos: la «Dirección común testimonios». Dios oye: la «Dirección común» bíblica. Las dos están en [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) y se copian **completas, sin tocar una palabra**.
- **Fichas literales.** La ficha de cada personaje se copia del documento de prompts del capítulo (`<slug>-prompts.md`) o, para Iris y Franco, de [`../dios-oye/PERSONAJES.md`](../dios-oye/PERSONAJES.md).
- **Adjuntar la base aprobada** del personaje (`public/assets/characters/…/base.png`), como **diseño del personaje**, no como referencia de estilo. No se adjuntan escenas del video ni imágenes de `public/assets/concepts/`.
- **Escenas del presente:** añadir la excepción de escena actual que use el capítulo (por ejemplo, la del cuarto de Iris), limitada a esa imagen.
- **Sin croma.** Estos artes son imágenes terminadas, con su fondo, no piezas para recortar.
- **Sin texto, sin hilos dibujados, sin ondas dibujadas.** El texto, el hilo y la onda se ponen en código.
- **Formato:** Codex entrega 2:3 vertical (1024 × 1536). El carrusel usa la franja central 4:5 y la portada de la app, la franja central 3:4. Por eso cada prompt pide dejar libres las franjas de arriba y abajo.
- **Momentos duros:** sobriedad, como en `DIRECCION-VISUAL.md`. Nada gráfico; la presencia de Dios es luz y calor, no una figura.
- **Salida:** `art-inbox/hist-###/REDES/<ID>.png` (`R1`, `R2`, `R3`, `R4`, `R5`, `AP`).
- **R5 (lámina 8):** siempre un personaje **de hoy**, distinto en cada capítulo o en una pose nueva (tabla de `CARRUSELES.md` §10), a la izquierda, con la mitad derecha libre para el celular, que pone el código. **Nunca un celular en la mano ni una pantalla dibujada.**

## Lista de generación (modelo para `<slug>-redes.md`)

| Orden | ID | Lámina | Salida | Adjuntar |
|---|---|---|---|---|
| 1 | R1 | Lámina 1 · gancho | `art-inbox/hist-###/REDES/R1.png` | base del personaje de la portada |
| 2 | R2 | Lámina 3 · la historia | `art-inbox/hist-###/REDES/R2.png` | bases de los personajes de la escena |
| 3 | R3 | Lámina 4 · el giro | `art-inbox/hist-###/REDES/R3.png` | bases de los personajes de la escena |
| 4 | R4 | Lámina 6 · la enseñanza | `art-inbox/hist-###/REDES/R4.png` | base, si sale un personaje; si no, nada |
| 5 | R5 | Lámina 8 · invitación final | `art-inbox/hist-###/REDES/R5.png` | base del personaje de hoy elegido |
| 6 | AP | Portada de la app | `art-inbox/hist-###/REDES/AP.png` | base del protagonista o de la figura del relato |

---

## A. Los Hilos de Dios

### Excepción de formato de redes (Hilos), se copia en R1–R4

```text
Excepción de formato solo para esta imagen: es un arte para un carrusel de Instagram, sin texto. Formato vertical 2:3; la composición importante cabe en la franja central 4:5 (deja libre y prescindible un 8 % arriba y un 8 % abajo). La figura principal y su cara quedan en los dos tercios superiores del cuadro. El tercio inferior es penumbra azul marino (#0b2a56) lisa y sin objetos ni detalles, para poner texto después. Imagen terminada con su fondo; sin croma, sin marcos.
```

### R1 · Lámina 1 · gancho (Hilos)

```text
<Dirección común testimonios>

<Excepción de formato de redes (Hilos)>
<Excepción de escena actual del capítulo, si aplica>
Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal del protagonista de hoy>
Arte de portada del carrusel, sin texto: <el protagonista en el momento que resume el gancho, por ejemplo «sentado solo al borde de la cama, con la mirada baja»>, de medio cuerpo y grande, cerca de la cámara, con una expresión legible aunque la imagen se vea pequeña. Luz cálida naranja que entra desde un lado (una ventana, una puerta, una lámpara) y le toca la cara; el resto en sombra azulada fría. Fondo sencillo de su lugar de hoy, desenfocado y con pocos objetos. No dibujes hilos, cuerdas ni líneas que crucen la imagen. Sin texto, sin letras, sin logotipos, sin marcas.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R2 · Lámina 3 · la historia (Hilos)

```text
<Dirección común testimonios>

<Excepción de formato de redes (Hilos)>
<Excepción de escena actual, si aplica; o la época de la escena si es el pasado>
Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: <fichas literales de cada personaje que aparece>
Arte para un carrusel, sin texto: <la escena más baja de la historia, contada con gesto, encuadre y luz, por ejemplo «el padre de pie en una cocina a oscuras, de espaldas, con el celular apagado en la mano»>. Plano medio, con la acción clara en un solo gesto. Predomina la luz fría azulada; un único acento cálido pequeño (una lámpara lejana, una rendija). Sobriedad: nada gráfico, sin heridas, sin violencia mostrada. No dibujes hilos, cuerdas ni líneas que crucen la imagen. Sin texto, sin letras, sin logotipos, sin marcas.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R3 · Lámina 4 · el giro (Hilos)

```text
<Dirección común testimonios>

<Excepción de formato de redes (Hilos)>
<Excepción de escena actual, si aplica>
Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: <fichas literales>
Arte para un carrusel, sin texto: <el momento del cambio o del encuentro con Dios, por ejemplo «el pastor arrodillado junto a una banca vacía de su iglesia, con la cara levantada»>. Lo que la persona atribuye a Dios se sugiere solo con luz: una luz cálida dorada que entra desde arriba o desde un lado y hace retroceder el frío azulado. Expresión de alivio o de paz, legible. No se dibuja a Jesús ni a ángeles. No dibujes hilos, cuerdas ni líneas que crucen la imagen. Sin texto, sin letras, sin logotipos, sin marcas.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R4 · Lámina 6 · la enseñanza (Hilos)

```text
<Dirección común testimonios>

<Excepción de formato de redes (Hilos)>
<Excepción de escena actual, si aplica>
<Si sale un personaje: «Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal>»>
Arte para un carrusel, sin texto, sobrio y tranquilo, para acompañar una frase que se va a leer encima: <una imagen sencilla del presente que resume la enseñanza, por ejemplo «dos manos, una mayor y una joven, juntas sobre una Biblia cerrada en una mesa de madera, con luz de mañana»>. Pocos elementos, mucho espacio vacío. Luz cálida suave, sin dramatismo. El tercio inferior y la mitad del fondo son superficies lisas en penumbra azul marino. No dibujes hilos, cuerdas ni líneas que crucen la imagen. Sin texto, sin letras, sin logotipos, sin marcas.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R5 · Lámina 8 · invitación final (Hilos)

```text
<Dirección común testimonios>

Excepción de formato solo para esta imagen: es la lámina final de un carrusel de Instagram, sin texto. Formato vertical 2:3; la composición importante cabe en la franja central 4:5 (deja libre y prescindible un 8 % arriba y un 8 % abajo). El personaje ocupa solo la mitad izquierda del cuadro, de medio cuerpo, desde la mitad de la altura hacia abajo; su lado derecho se funde con el fondo. La mitad derecha y el tercio superior son azul marino (#0b2a56) liso, con un resplandor cálido suave, sin objetos, para poner después un celular, textos e íconos. Imagen terminada con su fondo; sin croma, sin marcos.
<Excepción de escena actual del capítulo>
Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal del personaje de hoy elegido>
Arte, sin texto: <el personaje, de medio cuerpo y de tres cuartos hacia la derecha, con una sonrisa cálida, haciendo un gesto de invitación hacia el espacio vacío de la derecha: <señalar con la mano abierta / extender la mano / saludar>, distinto del de capítulos anteriores>. Luz cálida naranja que le toca la cara desde la derecha, contra el azul frío del fondo. Las manos vacías: sin celular, sin pantallas, sin objetos en la mano. No dibujes hilos, cuerdas ni líneas que crucen la imagen. Sin texto, sin letras, sin logotipos, sin marcas.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### AP · Portada de la app (Hilos)

```text
<Dirección común testimonios>

Excepción de formato solo para esta imagen: es la portada vertical de un video en una app, sin texto. Formato vertical 2:3; la composición importante cabe en la franja central 3:4 (deja libre y prescindible un 6 % arriba y un 6 % abajo). Los bordes izquierdo y derecho se funden de forma pareja en azul marino liso (#0b2a56), para extender la imagen a los lados después. La mitad inferior es penumbra azul marino lisa, sin objetos, porque ahí la app escribe el título. Arriba a la derecha, sin nada importante (ahí va un botón). Imagen terminada con su fondo; sin croma, sin marcos.
<Excepción de escena actual del capítulo, si aplica>
Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal del protagonista de hoy>
Portada, sin texto: <el protagonista de hoy, de frente o de tres cuartos, con una expresión serena que deja ver que algo cambió en su vida>, de medio cuerpo, centrado, con la cara en la parte de arriba del cuadro, entre el 20 % y el 50 % de la altura. Luz cálida naranja que le toca la cara desde un lado, contra el azul frío del fondo. Se lee bien aunque se vea muy pequeña. No dibujes hilos, cuerdas ni líneas que crucen la imagen. Sin texto, sin letras, sin logotipos, sin marcas.
Formato: vertical 2:3 a la mayor resolución disponible.
```

---

## B. Dios oye

### Excepción de formato de redes (Dios oye), se copia en R1–R4

```text
Excepción de formato solo para esta imagen: es un arte para un carrusel de Instagram, sin texto. Formato vertical 2:3; la composición importante cabe en la franja central 4:5 (deja libre y prescindible un 8 % arriba y un 8 % abajo). Un haz de luz cálida cae desde arriba, en el centro, sobre la figura, como si alguien la escuchara. La figura queda centrada y en la mitad superior del cuadro. Todo lo demás es penumbra azul noche que se oscurece hasta casi negro (#0d1024); el tercio inferior es esa penumbra, lisa y sin objetos, para poner texto después. Imagen terminada con su fondo; sin croma, sin marcos.
```

Si sale Iris o Franco, se añade después la excepción de escena actual de su cuarto, copiada de [`../dios-oye/PERSONAJES.md`](../dios-oye/PERSONAJES.md), y su ficha literal. En el texto del prompt se repite: **«La cara no se ve.»**

### R1 · Lámina 1 · gancho (Dios oye)

```text
<Dirección común>

<Excepción de formato de redes (Dios oye)>
<Excepción de escena actual, solo si sale Iris o Franco>
Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal; normalmente el protagonista del presente del capítulo>
Arte de portada del carrusel, sin texto: <el protagonista viviendo el dolor del título, por ejemplo «Iris sentada en el borde de la cama, de espaldas, con los hombros caídos y el celular en las manos; la luz fría del celular apenas en la mejilla»>, de medio cuerpo y grande, en el centro, dentro del haz de luz cálida que cae desde arriba. Se lee bien aunque se vea muy pequeña. No dibujes ondas, líneas ni rayos marcados. Sin texto, sin letras, sin logotipos.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R2 · Lámina 3 · la historia (Dios oye)

```text
<Dirección común>

<Excepción de formato de redes (Dios oye)>
Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: <fichas literales de los personajes bíblicos de la escena>
Arte para un carrusel, sin texto: <la escena bíblica que responde al dolor, en su momento más solo, por ejemplo «Agar caminando sola por el desierto, cansada, con el manto granate movido por el viento»>, de cuerpo entero o medio cuerpo, centrada. El haz de luz cálida todavía es débil, apenas un brillo; domina la penumbra azul noche. Sobriedad: nada gráfico. Sin texto, sin letras, sin logotipos.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R3 · Lámina 4 · el giro (Dios oye)

```text
<Dirección común>

<Excepción de formato de redes (Dios oye)>
Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: <fichas literales>
Arte para un carrusel, sin texto: <el momento en que Dios ve u oye, por ejemplo «Agar sentada en el suelo, con la cara levantada hacia la luz y los ojos húmedos; junto a ella, una fuente de agua que brilla»>, centrada y de medio cuerpo, ahora plenamente dentro del haz de luz cálida que cae desde arriba. Lo celestial se sugiere solo con luz: sin alas, sin halos, sin figura. Sin texto, sin letras, sin logotipos.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R4 · Lámina 6 · la enseñanza (Dios oye)

```text
<Dirección común>

<Excepción de formato de redes (Dios oye)>
<Excepción de escena actual, solo si la imagen es del presente>
<Si sale un personaje: «Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal>»>
Arte para un carrusel, sin texto, sobrio y tranquilo, para acompañar una frase que se va a leer encima: <un objeto o un gesto sencillo que une el relato y el presente, por ejemplo «un odre de cuero lleno de agua apoyado en una piedra junto a una fuente, en la noche»>, pequeño, en el centro, iluminado por el haz de luz cálida. Mucho espacio vacío de penumbra azul noche alrededor. Sin texto, sin letras, sin logotipos.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### R5 · Lámina 8 · invitación final (Dios oye)

Siempre Iris o Franco (el protagonista del capítulo), en una pose nueva, de espaldas o en perfil perdido.

```text
<Dirección común>

Excepción de formato solo para esta imagen: es la lámina final de un carrusel de Instagram, sin texto. Formato vertical 2:3; la composición importante cabe en la franja central 4:5 (deja libre y prescindible un 8 % arriba y un 8 % abajo). El personaje ocupa solo la mitad izquierda del cuadro, de medio cuerpo, desde la mitad de la altura hacia abajo, iluminado por un haz de luz cálida que cae desde arriba; su lado derecho se funde con la penumbra. La mitad derecha y el tercio superior son penumbra azul noche casi negra (#0d1024), lisa y sin objetos, para poner después un celular, textos e íconos. Imagen terminada con su fondo; sin croma, sin marcos.
<Excepción de escena actual del cuarto del protagonista, copiada de PERSONAJES.md>
Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal de Iris o Franco>
Arte, sin texto: <el protagonista en una pose nueva de invitación, de tres cuartos de espaldas o de perfil perdido, girado hacia el espacio vacío de la derecha y señalándolo con la mano abierta (o con un gesto de bienvenida)>. Las manos vacías: sin celular, sin pantallas, sin objetos en la mano. Se lee bien aunque se vea pequeña. Sin texto, sin letras, sin logotipos. La cara no se ve.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### AP · Portada de la app (Dios oye)

```text
<Dirección común>

Excepción de formato solo para esta imagen: es la portada vertical de un video en una app, sin texto. Formato vertical 2:3; la composición importante cabe en la franja central 3:4 (deja libre y prescindible un 6 % arriba y un 6 % abajo). Un haz de luz cálida cae desde arriba, en el centro, sobre la figura. Los bordes izquierdo y derecho se funden de forma pareja en azul noche casi negro, liso (#0d1024), para extender la imagen a los lados después. La mitad inferior es esa penumbra, lisa y sin objetos, porque ahí la app escribe el título. Arriba a la derecha, sin nada importante (ahí va un botón). Imagen terminada con su fondo; sin croma, sin marcos.
<Excepción de escena actual, solo si sale Iris o Franco>
Personaje: el de la imagen adjunta, con el mismo diseño. Ficha: <ficha literal>
Portada, sin texto: <la figura del relato o el protagonista (de espaldas), por ejemplo «Agar de medio cuerpo, con la cara levantada hacia la luz»>, centrada, con la cara o la figura entre el 20 % y el 50 % de la altura, dentro del haz de luz. Se lee bien aunque se vea muy pequeña. Sin texto, sin letras, sin logotipos.
Formato: vertical 2:3 a la mayor resolución disponible.
```

---

## Revisión rápida antes de guardar (para `$ismv-artes`)

- Sin texto, letras, números, logotipos, hilos ni ondas dibujadas.
- La figura y la cara en la parte de arriba, y la zona de texto lisa y oscura.
- Los personajes son los de la base adjunta (misma cara, ropa y paleta). Iris y Franco, sin cara visible.
- En AP: bordes laterales fundidos en el color del programa; la mitad de abajo, libre.
- En R5: el personaje solo en la mitad izquierda, con las manos vacías (sin celular), y la mitad derecha lisa.
- Si falla claramente, regenera hasta dos veces; si sigue fallando, guarda el mejor intento y anótalo en `art-inbox/hist-###/_artes-log.md`.
