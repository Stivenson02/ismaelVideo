# HIST-009 · Prompts en orden de creación

**Historia:** [`09-la-familia-de-jesus.md`](09-la-familia-de-jesus.md) · **Checklist:** [`09-la-familia-de-jesus-recursos.md`](09-la-familia-de-jesus-recursos.md) · **Voz:** [`09-la-familia-de-jesus-voz.md`](09-la-familia-de-jesus-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md)

**Versión 1 (2026-11-25).** Formato v2 del documento de prompts. **25 imágenes:** 15 de prioridad A (animatic), 9 de B (video final) y 1 de C (publicación). Tamar se reutiliza de HIST-004. José, María y el niño usan las bases del lote de HIST-010. Los prompts producen piezas para revisar, no arte aprobado.

## Para un agente que genere las imágenes

Este documento lo recorre un agente con `$ismv-artes HIST-009`, de corrido y sin intervención humana:

1. **Este lote va después del de HIST-010.** Antes de empezar, comprueba que existan `art-inbox/hist-010/JOSE/base.png` y `art-inbox/hist-010/MARIA/base.png`. Si faltan, genera todo lo demás y **salta JM, JM-S1 y COVER**: anótalo en `art-inbox/hist-009/_artes-log.md` como bloqueado por HIST-010. No generes bases de José ni de María en este lote. `art-inbox/hist-010/NINO/base.png` es opcional: si existe, adjúntala donde la lista lo indica; si no, el niño se dibuja con su ficha.
2. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
3. **El prompt es exactamente el texto del bloque `text`** bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. La línea de encima dice la **Salida** (ruta del PNG desde la raíz del repositorio; crea la carpeta si no existe) y qué **Adjuntar** (imágenes ya generadas o existentes, con su ruta).
4. **Sin pausas:** no hay aprobaciones en medio. La persona revisa todo el lote al final. Si una base sale mal, se regenera después con sus hojas.
5. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior.
6. **No genera** la voz, la música ni los efectos: los hace la persona.
7. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites y en ARBOL, si el generador puede ampliar, amplía ×2.
8. **Revisión rápida** antes de guardar: fondo de croma liso donde se pide (verde `#00FF00` o magenta `#FF00FF`), sin texto ni letras, la figura completa en su celda, la misma escala en todas las celdas y ningún personaje de más. **Betsabé no aparece en ninguna imagen**, ni nadie en los tejados de la azotea de David.
9. Registra en `art-inbox/hist-009/_artes-log.md` cada imagen generada, la versión y cualquier problema.

### Reglas de generación

- **Croma:** personajes, manos y props sobre verde liso `#00FF00`, sin sombras, degradados ni suelo. La capa `l1` del campo (FC) usa magenta `#FF00FF` porque lleva vegetación. Ningún personaje ni objeto lleva ese verde. La pantalla del celular se pide **en el mismo verde**: queda transparente y la foto va debajo.
- **Escenas opacas** (FN, FOTO, ARBOL, `full` y `l0`, FNAC, COVER): sin croma, pintadas de borde a borde.
- **Prompts de generación** (bases, escenas, props, hojas, portada): llevan la Dirección común completa. Las escenas modernas (FN, FOTO, MANOS) añaden la excepción solo para ellas.
- **Prompts de edición** (capas `l0`/`l1` y TAMAR-BLINK): no repiten la Dirección común; conservan todo igual y cambian solo lo indicado.
- **Hojas de sprites:** cuadrícula de celdas iguales, de izquierda a derecha y de arriba abajo. **4 cuadros → 2 × 2 en vertical 2:3** (cada celda en 2:3, igual que la base). Mismo personaje, escala y posición en todas las celdas; medio cuerpo con un corte recto a la altura de la cadera, a la misma altura en todas. Margen verde entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. El parpadeo va justo después de su cuadro. Si un cuadro sale distinto, se regenera la hoja entera.

## Lista de generación

Con la prioridad **A** y la voz se arma el animatic. La **B** completa el video final y la **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | FN | `art-inbox/hist-009/FN/full.png` | — | A |
| 2 | FOTO | `art-inbox/hist-009/FOTO/foto.png` | — | A |
| 3 | MANOS | `art-inbox/hist-009/MANOS/base.png` | — | A |
| 4 | ARBOL | `art-inbox/hist-009/ARBOL/full.png` | — | A |
| 5 | RAHAB | `art-inbox/hist-009/RAHAB/base.png` | — | A |
| 6 | RUT | `art-inbox/hist-009/RUT/base.png` | — | A |
| 7 | DAVID | `art-inbox/hist-009/DAVID/base.png` | — | A |
| 8 | JM | `art-inbox/hist-009/JM/base.png` | `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` y, si existe, `art-inbox/hist-010/NINO/base.png` (**después de HIST-010**) | A |
| 9 | FJa | `art-inbox/hist-009/FJ/full.png` | — | A |
| 10 | FCa | `art-inbox/hist-009/FC/full.png` | — | A |
| 11 | FAa | `art-inbox/hist-009/FA/full.png` | — | A |
| 12 | MANOS-S1 | `art-inbox/hist-009/MANOS/sprite-s1.png` | `art-inbox/hist-009/MANOS/base.png` | A |
| 13 | RAHAB-S1 | `art-inbox/hist-009/RAHAB/sprite-s1.png` | `art-inbox/hist-009/RAHAB/base.png` | A |
| 14 | RUT-S1 | `art-inbox/hist-009/RUT/sprite-s1.png` | `art-inbox/hist-009/RUT/base.png` | A |
| 15 | JM-S1 | `art-inbox/hist-009/JM/sprite-s1.png` | `art-inbox/hist-009/JM/base.png` (**después de HIST-010**) | A |
| 16 | FJb | `art-inbox/hist-009/FJ/l0.png` | `art-inbox/hist-009/FJ/full.png` | B |
| 17 | FJc | `art-inbox/hist-009/FJ/l1.png` | `art-inbox/hist-009/FJ/full.png` | B |
| 18 | FCb | `art-inbox/hist-009/FC/l0.png` | `art-inbox/hist-009/FC/full.png` | B |
| 19 | FCc | `art-inbox/hist-009/FC/l1.png` | `art-inbox/hist-009/FC/full.png` | B |
| 20 | FAb | `art-inbox/hist-009/FA/l0.png` | `art-inbox/hist-009/FA/full.png` | B |
| 21 | FAc | `art-inbox/hist-009/FA/l1.png` | `art-inbox/hist-009/FA/full.png` | B |
| 22 | TAMAR-BLINK | `art-inbox/hist-009/TAMAR/blink.png` | `art-inbox/hist-004/TAMAR/base.png` (existe, HIST-004) | B |
| 23 | ROLLO | `art-inbox/hist-009/PROPS/rollo.png` | — | B |
| 24 | FNAC | `art-inbox/hist-009/FNAC/full.png` | — | B |
| 25 | COVER | `art-inbox/hist-009/COVER/cover-guia.png` | `art-inbox/hist-009/ARBOL/full.png`, `art-inbox/hist-004/TAMAR/base.png`, `art-inbox/hist-009/RAHAB/base.png`, `art-inbox/hist-009/RUT/base.png`, `art-inbox/hist-009/JM/base.png` (**después de HIST-010**) | C |

**No se generan (ya existen, HIST-004):** Tamar base `public/assets/characters/tamar/tamar-half-body-base.png`, sus cuadros `tamar-house/` y el fondo `public/assets/backgrounds/tamar-father-house/`.
**No requieren prompt:** la interfaz de recorte, los nombres, las citas, el título y la frase remate (Remotion); el símbolo de Ismael (existe); el sting (sale del audio de Mixkit); la voz, la música y los efectos.

---

## Fase 1 · Gancho y remate (escena moderna)

### FN — Sala de hoy con árbol de Navidad

**Salida:** `art-inbox/hist-009/FN/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena del gancho: se permite un entorno actual (sala de una casa de hoy, árbol de Navidad con luces, muebles de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, sin letras y sin pantallas encendidas.
Escenario: sala sencilla de una casa de hoy, de noche. Un árbol de Navidad grande ocupa el centro y la derecha del cuadro, decorado con luces pequeñas de luz cálida ámbar y esferas lisas rojas y doradas, sin adornos con letras. A la izquierda, un sofá de tela color mostaza apagado con un cojín y una lámpara de pie apagada; al fondo, una ventana con la noche azul profunda. Regalos envueltos en papel liso rojo y crema al pie del árbol. Luz principal cálida de las luces del árbol y sombras azuladas profundas en los bordes. Sin personajes. El centro del cuadro queda despejado y algo más oscuro: delante irán unas manos con un celular.
Formato: vertical 9:16 a la mayor resolución disponible. Escena completa en una sola imagen, pintada de borde a borde.
```

### FOTO — Foto familiar ilustrada, con el primo al borde

**Salida:** `art-inbox/hist-009/FOTO/foto.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena del gancho: se permite un entorno actual (sala de hoy, árbol de Navidad, ropa de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas ni letras.
Ilustración de una foto familiar de Navidad, vista de frente, como si fuera la foto completa (sin marco, sin bordes blancos y sin interfaz). Personajes inventados, con cara, que no se parecen a nadie real. Familia latina de hoy, sonriente, frente a un árbol de Navidad con luces cálidas: una abuela de cabello canoso corto y cárdigan mostaza, sentada al centro; detrás de ella, de pie, un padre de unos 40 años con barba corta y suéter azul marino, y una madre de cabello castaño oscuro ondulado y suéter rojo vino; delante, una niña de unos 7 años con dos trenzas y vestido rojo de cuello blanco, y un niño de unos 10 años con suéter gris claro.
En el borde derecho, de pie, un poco apartado del grupo y con un espacio libre vertical entre él y los demás, el primo: joven de unos 25–30 años, delgado, cabello negro corto, barba de pocos días, chaqueta de mezclilla sobre una camiseta gris, sonrisa tímida, las manos en los bolsillos. Está completo dentro de la imagen, un poco más en penumbra que el resto. Nada en su ropa ni en su gesto lo señala: es uno más de la familia, solo un poco apartado.
Luz cálida de las luces del árbol, sombras suaves. Todos miran a la cámara.
Formato: cuadrado 1:1 a la mayor resolución disponible, pintada de borde a borde.
```

### MANOS — Manos con el celular (base)

**Salida:** `art-inbox/hist-009/MANOS/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena del gancho: se permite un celular actual y ropa de hoy, con el mismo lenguaje 2D, luz y paleta del episodio. El celular no tiene interfaz, letras ni marca.
Manos de hoy: manos de una persona adulta joven, piel morena clara, uñas cortas sin pintar, puños de un suéter tejido color vino apagado; celular de carcasa gris oscuro lisa, sin logotipo.
Inserto en primer plano, desde el punto de vista de quien sostiene el celular: dos manos sostienen un celular en vertical, de frente a la cámara y recto, sin perspectiva ni inclinación. La pantalla, rectangular y completa dentro del cuadro, es un rectángulo liso del mismo verde #00FF00 del fondo, sin interfaz, sin reflejos y sin letras; el marco del celular, gris oscuro, la rodea por completo. La mano derecha sostiene el borde derecho, con el pulgar descansando al costado de la pantalla sin taparla; la mano izquierda sostiene el celular por debajo. El celular ocupa el centro del cuadro, cerca de la mitad de su altura; las muñecas salen por el borde inferior. Luz cálida suave desde la derecha, como de luces de Navidad.
Fondo: verde croma liso y uniforme #00FF00 en todo el lienzo, sin sombras, sin degradados y sin suelo. Nada de las manos, la ropa ni el marco del celular es verde.
Formato: vertical 2:3 a la mayor resolución disponible. Es el diseño de referencia de su hoja.
```

### MANOS-S1 — El pulgar recorta y deshace (4 cuadros, planos G1 y P7)

**Salida:** `art-inbox/hist-009/MANOS/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-009/MANOS/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena del gancho: se permite un celular actual y ropa de hoy, con el mismo lenguaje 2D, luz y paleta del episodio. El celular no tiene interfaz, letras ni marca.
Hoja de sprites de animación 2D: 4 cuadros de las mismas manos con el mismo celular de la referencia, en una cuadrícula de 2 columnas × 2 filas con celdas iguales, leídas de izquierda a derecha y de arriba abajo. En todos los cuadros: mismo diseño, piel, puños de suéter color vino apagado, celular gris oscuro, colores, trazo, luz y escala que la referencia; el celular está en la misma posición, recto y de frente, centrado en su celda, con la pantalla como un rectángulo liso verde #00FF00, sin interfaz. La mano izquierda no se mueve. Solo cambian el pulgar y los dedos de la mano derecha. Margen verde entre celdas; nada cruza a otra celda. Sin bordes, líneas, números ni texto.
1 reposo: el pulgar derecho descansa al costado de la pantalla, sin taparla;
2 el pulgar derecho toca la esquina inferior derecha de la pantalla;
3 el pulgar derecho arrastró esa esquina en diagonal hacia el centro de la pantalla y queda apoyado sobre ella;
4 el pulgar derecho levantado, separado un poco de la pantalla, encima de la esquina inferior derecha.
Fondo: verde croma liso y uniforme #00FF00 en toda la hoja, sin sombras ni degradados.
Formato: vertical 2:3 a la mayor resolución disponible.
```

---

## Fase 2 · El árbol de la genealogía

### ARBOL — Pergamino con el árbol familiar y medallones vacíos

**Salida:** `art-inbox/hist-009/ARBOL/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Un pergamino antiguo grande, extendido y visto de frente, que ocupa toda la imagen de borde a borde, color crema tostado con manchas suaves de edad y bordes laterales un poco irregulares y oscurecidos. Sobre el pergamino, dibujado con trazo sencillo de tinta sepia y toques de ocre y oro apagado, un árbol familiar: raíces que se abren en el borde inferior, un tronco que sube por el centro y ramas que se extienden hacia los dos lados a lo largo de toda la altura.
Sobre las ramas, unos 15 medallones circulares del mismo tamaño, cada uno con un marco fino de oro apagado y el interior vacío, liso, de un tono de pergamino un poco más oscuro, sin rostros, sin dibujos y sin símbolos. Están repartidos desde abajo hasta arriba, alternando a la izquierda y a la derecha del tronco, bien separados entre sí y unidos por las ramas. Cada medallón mide cerca de una sexta parte del ancho de la imagen. En la copa, arriba al centro, un medallón final más grande, también vacío, con un marco algo más ornamentado.
Sin letras, sin nombres, sin números y sin ningún signo escrito: los nombres se agregan después. Luz cálida suave desde arriba y sombras profundas hacia los bordes del pergamino.
Formato: vertical 9:16 a la mayor resolución disponible; si el generador puede ampliar, amplía ×2. Imagen opaca, sin croma.
```

---

## Fase 3 · Personajes bíblicos (bases)

### RAHAB — Base de Rahab con el cordón escarlata

**Salida:** `art-inbox/hist-009/RAHAB/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje — Rahab: mujer adulta de unos 30 años, de Jericó, piel morena cálida, ojos oscuros firmes y cejas definidas, cabello negro ondulado recogido bajo un pañuelo azul pizarra apagado; túnica larga de manga larga color ocre azafrán, cerrada hasta el cuello, con faja marrón tierra y manto marrón tierra sobre los hombros; una pulsera sencilla de cobre. Vestida con modestia, gesto digno y decidido, nunca sensualizada.
Objeto: sostiene con ambas manos, frente al pecho, un cordón trenzado color escarlata intenso, enrollado de forma suelta, con un extremo que cuelga.
Pose: medio cuerpo, en 3/4 hacia la izquierda del cuadro, mirada hacia la lejanía a la izquierda, expresión serena y firme. Luz cálida de atardecer desde la izquierda.
Fondo: verde croma liso y uniforme #00FF00 en todo el lienzo, sin sombras, sin degradados y sin suelo. Nada del personaje es verde.
Formato: vertical 2:3 a la mayor resolución disponible. Figura cortada a la altura de la cadera en el borde inferior y centrada. Líneas limpias y rostro bien definido: es el diseño de referencia de su hoja.
```

### RUT — Base de Rut con las espigas

**Salida:** `art-inbox/hist-009/RUT/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje — Rut: mujer joven de unos 20–25 años, moabita, piel morena clara cálida, rostro redondeado y amable, ojos castaños, cabello castaño oscuro en una trenza larga que asoma bajo un pañuelo color arena; túnica sencilla color rojo teja apagado con faja beige y las mangas recogidas para trabajar. Gesto sereno y humilde, con dignidad.
Objeto: abraza contra el pecho, con ambos brazos, un manojo de espigas de cebada doradas.
Pose: medio cuerpo, frontal con leve giro 3/4 hacia la derecha, la cabeza un poco inclinada mirando las espigas, expresión tranquila. Luz dorada de final de tarde desde la derecha.
Fondo: verde croma liso y uniforme #00FF00 en todo el lienzo, sin sombras, sin degradados y sin suelo. Nada del personaje ni de las espigas es verde.
Formato: vertical 2:3 a la mayor resolución disponible. Figura cortada a la altura de la cadera en el borde inferior y centrada. Líneas limpias y rostro bien definido: es el diseño de referencia de su hoja.
```

### DAVID — David de espaldas, cabizbajo

**Salida:** `art-inbox/hist-009/DAVID/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje — David: rey de Israel, hombre adulto de unos 50 años, visto de espaldas: cabello castaño oscuro con canas, ondulado hasta la nuca, corona sencilla y fina de oro sin piedras; túnica larga color púrpura apagado y manto azul profundo con un borde dorado sencillo que cae de los hombros. Hombros caídos y cabeza inclinada hacia abajo. No se le ve la cara.
Pose: medio cuerpo, completamente de espaldas a la cámara, la cabeza inclinada hacia abajo como quien mira el suelo, los brazos caídos a los lados, quieto, con peso de arrepentimiento. Contraluz cálido de atardecer que dibuja un borde de luz rojiza en los hombros y en la corona; la espalda en sombra.
Solo él, sin ninguna otra figura.
Fondo: verde croma liso y uniforme #00FF00 en todo el lienzo, sin sombras, sin degradados y sin suelo. Nada del personaje es verde.
Formato: vertical 2:3 a la mayor resolución disponible. Figura cortada a la altura de la cadera en el borde inferior y centrada.
```

### JM — José y María con el niño (grupo)

**Salida:** `art-inbox/hist-009/JM/base.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` y, si existe, `art-inbox/hist-010/NINO/base.png` · **Prioridad:** A · **Solo después de HIST-010**

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Las imágenes adjuntas son los diseños aprobados de José y de María (y del niño, si va adjunto): conserva idénticos sus rostros, peinados, ropa, colores y trazo.
Personaje — José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
Personaje — María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Personaje — El niño: recién nacido envuelto en pañales de lino color crema.
Composición: grupo de medio cuerpo. María, a la izquierda del cuadro y en 3/4 hacia la derecha, sostiene al niño en sus brazos a la altura del pecho. José, a la derecha y un poco detrás, en 3/4 hacia la izquierda, apoya la mano izquierda sobre el hombro de María. Los dos miran al niño con ternura serena. Luz cálida de lámpara desde la izquierda que ilumina al niño y los rostros; sombras profundas hacia la derecha.
Fondo: verde croma liso y uniforme #00FF00 en todo el lienzo, sin sombras, sin degradados y sin suelo. Nada de los personajes es verde.
Formato: vertical 2:3 a la mayor resolución disponible. Grupo cortado a la altura de la cadera en el borde inferior y centrado. Rostros bien definidos: es el diseño de referencia de su hoja.
```

---

## Fase 4 · Escenarios (escenas completas)

### FJa — Muralla de Jericó al atardecer

**Salida:** `art-inbox/hist-009/FJ/full.png` · **Adjuntar:** nada · **Prioridad:** A

Lienzo final 1368 × 2432 (9:16). Capas: l0 cielo y llanura (p 0,3) · l1 muralla (p 1,0).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: la muralla de la antigua Jericó al atardecer, vista desde abajo y un poco de lado. Un muro alto de piedra y adobe color arena ocupa la mitad derecha del cuadro de arriba abajo; en lo alto, una casa sencilla construida sobre la muralla, con una ventana pequeña de marco de madera. A la izquierda, cielo de atardecer ámbar que pasa a violeta y, abajo, la llanura del Jordán con palmeras lejanas en tonos oliva apagados y montes azulados en el horizonte. Sin personajes. La parte inferior central, delante del muro, queda despejada para una mujer de medio cuerpo.
Paleta: arenas y ocres en sombra, cielo ámbar y violeta, luz cálida rasante.
Formato: vertical 9:16 a la mayor resolución disponible. Escena completa en una sola imagen.
```

### FCa — Campo de cebada en Belén

**Salida:** `art-inbox/hist-009/FC/full.png` · **Adjuntar:** nada · **Prioridad:** A

Lienzo final 1512 × 2016 (3:4). Capas: l0 cielo, colinas y aldea (p 0,3) · l1 campo (p 1,0).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un campo de cebada madura color dorado en los alrededores de Belén, al final de la tarde. La cebada ocupa toda la mitad inferior del cuadro, con algunas gavillas atadas a la izquierda. Al fondo, colinas suaves con olivos de tono gris oliva apagado y una aldea lejana de casas bajas de piedra; cielo cálido de tarde, dorado y rosado. Sin vegetación verde intensa: la cebada es dorada y los olivos gris oliva. Sin personajes. El centro del cuadro queda despejado para una mujer de medio cuerpo.
Paleta: dorados, ocres y rosados suaves, sombras violáceas.
Formato: vertical 3:4 a la mayor resolución disponible. Escena completa en una sola imagen.
```

### FAa — Azotea del palacio al atardecer

**Salida:** `art-inbox/hist-009/FA/full.png` · **Adjuntar:** nada · **Prioridad:** A

Lienzo final 1224 × 2176 (9:16). Capas: l0 cielo y ciudad (p 0,3) · l1 azotea y parapeto (p 1,0).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: la azotea plana de un palacio de piedra en la antigua Jerusalén, al atardecer. El suelo de la azotea ocupa el tercio inferior; un parapeto bajo de piedra cruza el cuadro a media altura, de lado a lado. Más allá del parapeto, abajo y lejos, los tejados planos de la ciudad en sombra violácea, sin ninguna figura humana en los tejados, patios ni ventanas. Cielo de atardecer rojizo apagado que se apaga hacia el violeta. Ambiente quieto y melancólico. Sin personajes. El centro queda despejado para un hombre de medio cuerpo, de espaldas, junto al parapeto.
Paleta: rojos y violetas apagados, piedra en sombra, una línea de luz cálida en el borde del parapeto.
Formato: vertical 9:16 a la mayor resolución disponible. Escena completa en una sola imagen.
```

---

## Fase 5 · Hojas de sprites

### RAHAB-S1 — Mira la llanura y luego a cámara (4 cuadros, plano P4b)

**Salida:** `art-inbox/hist-009/RAHAB/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-009/RAHAB/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Hoja de sprites de animación 2D: 4 cuadros del mismo personaje de la referencia (Rahab, con el cordón escarlata en las manos), en una cuadrícula de 2 columnas × 2 filas con celdas iguales, leídas de izquierda a derecha y de arriba abajo. En todos los cuadros: mismo diseño, ropa, pañuelo, cordón, colores, trazo, luz, escala y pose del cuerpo que la referencia (medio cuerpo en 3/4, el cordón sostenido con ambas manos frente al pecho), centrada en su celda y con un corte recto a la altura de la cadera, a la misma altura en todas las celdas. Solo cambian la cabeza, la mirada y la cara. Vestida con modestia, gesto digno, nunca sensualizada. Margen verde entre celdas; nada cruza a otra celda. Sin bordes, líneas, números ni texto.
1 mira hacia la lejanía a la izquierda, expresión serena y firme;
2 igual que el 1, con los ojos cerrados (parpadeo);
3 gira la cabeza y mira de frente a la cámara, expresión firme con una calma digna, boca cerrada;
4 igual que el 3, con los ojos cerrados (parpadeo).
Fondo: verde croma liso y uniforme #00FF00 en toda la hoja, sin sombras ni degradados.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### RUT-S1 — Levanta la mirada de las espigas (4 cuadros, plano P4c)

**Salida:** `art-inbox/hist-009/RUT/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-009/RUT/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Hoja de sprites de animación 2D: 4 cuadros del mismo personaje de la referencia (Rut, con el manojo de espigas de cebada), en una cuadrícula de 2 columnas × 2 filas con celdas iguales, leídas de izquierda a derecha y de arriba abajo. En todos los cuadros: mismo diseño, ropa, pañuelo, trenza, espigas, colores, trazo, luz, escala y pose del cuerpo que la referencia (las espigas abrazadas contra el pecho), centrada en su celda y con un corte recto a la altura de la cadera, a la misma altura en todas las celdas. Solo cambian la cabeza, la mirada y la cara. Margen verde entre celdas; nada cruza a otra celda. Sin bordes, líneas, números ni texto.
1 la cabeza un poco inclinada, mira las espigas, expresión tranquila;
2 la cabeza empieza a levantarse y la mirada sube hacia el frente;
3 cabeza erguida, mira de frente a la cámara con una sonrisa leve y serena;
4 igual que el 3, con los ojos cerrados (parpadeo).
Fondo: verde croma liso y uniforme #00FF00 en toda la hoja, sin sombras ni degradados.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### JM-S1 — José y María con el niño (4 cuadros, plano P6b)

**Salida:** `art-inbox/hist-009/JM/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-009/JM/base.png` · **Prioridad:** A · **Solo después de HIST-010**

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Hoja de sprites de animación 2D: 4 cuadros del mismo grupo de la referencia (José y María con el niño en brazos de María), en una cuadrícula de 2 columnas × 2 filas con celdas iguales, leídas de izquierda a derecha y de arriba abajo. En todos los cuadros: mismos diseños, ropa, colores, trazo, luz, escala y pose de los cuerpos que la referencia (María sostiene al niño; la mano de José sobre el hombro de María), el grupo centrado en su celda y con un corte recto a la altura de la cadera, a la misma altura en todas las celdas. El niño no cambia. Solo cambian las cabezas, las miradas y las caras de José y María. Margen verde entre celdas; nada cruza a otra celda. Sin bordes, líneas, números ni texto.
1 los dos miran al niño con ternura serena;
2 igual que el 1, los dos con los ojos cerrados (parpadeo);
3 María levanta la mirada hacia José y José la mira a ella; los dos con una sonrisa leve;
4 igual que el 3, con una sonrisa un poco más abierta y cálida, boca cerrada.
Fondo: verde croma liso y uniforme #00FF00 en toda la hoja, sin sombras ni degradados.
Formato: vertical 2:3 a la mayor resolución disponible.
```

---

## Fase 6 · Prioridad B

### FJb — Jericó, capa lejana (opaca)

**Salida:** `art-inbox/hist-009/FJ/l0.png` · **Adjuntar:** `art-inbox/hist-009/FJ/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta para separar la capa más lejana. Conserva el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Elimina la muralla y la casa sobre ella. En su lugar pinta solo lo que quedaría detrás: el cielo de atardecer ámbar y violeta, la llanura con palmeras lejanas y los montes azulados, extendidos a todo el lienzo hasta el borde inferior, sin huecos.
Entrega una sola imagen, sin texto.
```

### FJc — Jericó, muralla

**Salida:** `art-inbox/hist-009/FJ/l1.png` · **Adjuntar:** `art-inbox/hist-009/FJ/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta para separar la capa media. Conserva EXACTAMENTE igual el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz de la muralla, la casa y la ventana.
Cambia solo: sustituye el cielo, la llanura, las palmeras y los montes lejanos por verde liso #00FF00. La muralla y la casa quedan idénticas.
Entrega una sola imagen, sin texto.
```

### FCb — Campo, capa lejana (opaca)

**Salida:** `art-inbox/hist-009/FC/l0.png` · **Adjuntar:** `art-inbox/hist-009/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta para separar la capa más lejana. Conserva el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Elimina el campo de cebada y las gavillas. Pinta solo el cielo de tarde, las colinas con olivos y la aldea lejana, y continúa las colinas hasta el borde inferior, sin huecos.
Entrega una sola imagen, sin texto.
```

### FCc — Campo de cebada

**Salida:** `art-inbox/hist-009/FC/l1.png` · **Adjuntar:** `art-inbox/hist-009/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta para separar la capa del campo. Conserva EXACTAMENTE igual el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz de la cebada y las gavillas.
Cambia solo: sustituye el cielo, las colinas, los olivos y la aldea por magenta liso #FF00FF. El borde superior de la cebada queda idéntico, con sus espigas.
Entrega una sola imagen, sin texto.
```

### FAb — Azotea, capa lejana (opaca)

**Salida:** `art-inbox/hist-009/FA/l0.png` · **Adjuntar:** `art-inbox/hist-009/FA/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta para separar la capa más lejana. Conserva el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Elimina el suelo de la azotea y el parapeto. Pinta solo el cielo de atardecer y los tejados lejanos de la ciudad, sin ninguna figura humana, y continúa los tejados hasta el borde inferior, sin huecos.
Entrega una sola imagen, sin texto.
```

### FAc — Azotea y parapeto

**Salida:** `art-inbox/hist-009/FA/l1.png` · **Adjuntar:** `art-inbox/hist-009/FA/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta para separar la capa cercana. Conserva EXACTAMENTE igual el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz del suelo de la azotea y del parapeto.
Cambia solo: sustituye el cielo y los tejados de la ciudad, todo lo que se ve más allá del parapeto, por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### TAMAR-BLINK — Parpadeo de Tamar a resolución completa (edición de HIST-004)

**Salida:** `art-inbox/hist-009/TAMAR/blink.png` · **Adjuntar:** `art-inbox/hist-004/TAMAR/base.png` (existe) · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, manto, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: los ojos quedan cerrados, con los párpados bajados de forma natural y relajada.
La cabeza, las cejas, la boca, el cuello, las manos y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### ROLLO — Vara con el pergamino enrollado

**Salida:** `art-inbox/hist-009/PROPS/rollo.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Un rodillo de pergamino antiguo, horizontal y visto de frente: un cilindro de pergamino color crema tostado enrollado alrededor de una vara de madera oscura, con remates torneados sencillos que sobresalen en los dos extremos. Ocupa casi todo el ancho de la imagen, recto, sin inclinación. Sin letras ni signos. Luz cálida suave desde arriba.
Fondo: verde croma liso y uniforme #00FF00, sin sombras ni degradados.
Formato: horizontal 16:9 a la mayor resolución disponible.
```

### FNAC — Interior humilde de Belén de noche

**Salida:** `art-inbox/hist-009/FNAC/full.png` · **Adjuntar:** nada · **Prioridad:** B

Lienzo final 1224 × 2176 (9:16), capa única.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: interior humilde de piedra de una casa antigua de Belén, de noche. A la izquierda, una lámpara de aceite encendida en un nicho de la pared da una luz dorada cálida que llena el centro; a la derecha, un pesebre de piedra con un poco de paja y, al fondo, una abertura con el cielo azul noche y algunas estrellas. Sombras profundas en los bordes. Sin personajes. El centro del cuadro queda despejado y bien iluminado para un grupo de medio cuerpo.
Paleta: dorados y ocres cálidos, azules nocturnos profundos.
Formato: vertical 9:16 a la mayor resolución disponible. Escena completa en una sola imagen.
```

---

## Fase 7 · Prioridad C

### COVER — Portada vertical (imagen guía)

**Salida:** `art-inbox/hist-009/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-009/ARBOL/full.png`, `art-inbox/hist-004/TAMAR/base.png`, `art-inbox/hist-009/RAHAB/base.png`, `art-inbox/hist-009/RUT/base.png`, `art-inbox/hist-009/JM/base.png` · **Prioridad:** C · **Solo después de HIST-010**

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Las imágenes adjuntas son el pergamino del árbol familiar y los diseños aprobados de Tamar, Rahab, Rut, y de José y María con el niño: conserva idénticos sus rostros, ropa y colores.
Composición: el pergamino con el árbol familiar llena la imagen. En el medallón grande de la copa, iluminado con una luz cálida dorada, José y María con el niño, de medio cuerpo. Más abajo, en tres medallones, los retratos de busto de Tamar (ropa de viuda, manto índigo sobre la cabeza), Rahab (pañuelo azul pizarra, el cordón escarlata) y Rut (pañuelo arena, espigas de cebada), con una luz cálida suave. Un cuarto medallón, entre ellos, queda vacío y en sombra. Los demás medallones, vacíos y tenues. Rostros dignos y serenos. Sin letras ni nombres.
Formato: vertical 9:16 a la mayor resolución disponible. Deja libre el tercio superior (pergamino liso y en penumbra, sin medallones) para componer después el título y el símbolo oficial de Ismael. Es una imagen guía de publicación, no capas.
```

---

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-009/<carpeta>/`. Destinos en `public/assets/`.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| FN | `FN/full.png` | `backgrounds/hist-009-sala-navidad/` | capa única opaca: `python tools/ismv_prep.py layers art-inbox/hist-009/FN public/assets/backgrounds/hist-009-sala-navidad --size 1224x2176 --depths 0.5` (si la herramienta exige `l0`, copiar `full.png` como `l0.png`) |
| FOTO | `FOTO/foto.png` | `props/hist-009/foto-familiar.png` | copia; no se recorta (arte opaco). Registrar en el plan la línea de recorte entre el grupo y el primo |
| MANOS | `MANOS/base.png` | `characters/hist-009/manos/` | `python tools/ismv_prep.py key art-inbox/hist-009/MANOS/base.png --out public/assets/characters/hist-009/manos` (la pantalla verde queda transparente) |
| MANOS-S1 | `MANOS/sprite-s1.png` | `characters/hist-009/manos/s1` | `python tools/ismv_prep.py sprites art-inbox/hist-009/MANOS/sprite-s1.png public/assets/characters/hist-009/manos/s1 --grid 2x2 --names reposo,toca-esquina,arrastra,pulgar-arriba` |
| ARBOL | `ARBOL/full.png` | `backgrounds/hist-009-arbol/` | capa única opaca: `python tools/ismv_prep.py layers art-inbox/hist-009/ARBOL public/assets/backgrounds/hist-009-arbol --size 1530x2720 --depths 1` (ídem si exige `l0`). Medir centro y radio de cada medallón para el plan |
| ROLLO | `PROPS/rollo.png` | `props/hist-009/` | `python tools/ismv_prep.py key art-inbox/hist-009/PROPS/rollo.png --out public/assets/props/hist-009` |
| T-BASE | (existe) `public/assets/characters/tamar/tamar-half-body-base.png` | — | ninguno |
| TAMAR-BLINK | `TAMAR/blink.png` (+ copiar `art-inbox/hist-004/TAMAR/base.png` a `art-inbox/hist-009/TAMAR/base.png`) | `characters/tamar/tamar-portrait/` | `python tools/ismv_prep.py set art-inbox/hist-009/TAMAR public/assets/characters/tamar/tamar-portrait` (parche de ojos; `regions` limitado a los ojos si hace falta) |
| RAHAB | `RAHAB/base.png` | `characters/hist-009/rahab/` | `python tools/ismv_prep.py key art-inbox/hist-009/RAHAB/base.png --out public/assets/characters/hist-009/rahab` |
| RAHAB-S1 | `RAHAB/sprite-s1.png` | `characters/hist-009/rahab/s1` | `python tools/ismv_prep.py sprites art-inbox/hist-009/RAHAB/sprite-s1.png public/assets/characters/hist-009/rahab/s1 --grid 2x2 --names lejos,lejos-blink,camara,camara-blink` |
| RUT | `RUT/base.png` | `characters/hist-009/rut/` | `python tools/ismv_prep.py key art-inbox/hist-009/RUT/base.png --out public/assets/characters/hist-009/rut` |
| RUT-S1 | `RUT/sprite-s1.png` | `characters/hist-009/rut/s1` | `python tools/ismv_prep.py sprites art-inbox/hist-009/RUT/sprite-s1.png public/assets/characters/hist-009/rut/s1 --grid 2x2 --names espigas,sube,camara,camara-blink` |
| DAVID | `DAVID/base.png` | `characters/hist-009/david/` | `python tools/ismv_prep.py key art-inbox/hist-009/DAVID/base.png --out public/assets/characters/hist-009/david` |
| JM | `JM/base.png` | `characters/hist-009/jose-maria/` | `python tools/ismv_prep.py key art-inbox/hist-009/JM/base.png --out public/assets/characters/hist-009/jose-maria` |
| JM-S1 | `JM/sprite-s1.png` | `characters/hist-009/jose-maria/s1` | `python tools/ismv_prep.py sprites art-inbox/hist-009/JM/sprite-s1.png public/assets/characters/hist-009/jose-maria/s1 --grid 2x2 --names miran-nino,parpadeo,se-miran,sonrien` |
| FJ | `FJ/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-009-jerico/` | `python tools/ismv_prep.py layers art-inbox/hist-009/FJ public/assets/backgrounds/hist-009-jerico --size 1368x2432 --depths 0.3,1` |
| FC | `FC/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-009-campo-cebada/` | `python tools/ismv_prep.py layers art-inbox/hist-009/FC public/assets/backgrounds/hist-009-campo-cebada --size 1512x2016 --depths 0.3,1` (l1 en magenta) |
| FA | `FA/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-009-azotea/` | `python tools/ismv_prep.py layers art-inbox/hist-009/FA public/assets/backgrounds/hist-009-azotea --size 1224x2176 --depths 0.3,1` |
| FNAC | `FNAC/full.png` | `backgrounds/hist-009-belen-noche/` | capa única: `python tools/ismv_prep.py layers art-inbox/hist-009/FNAC public/assets/backgrounds/hist-009-belen-noche --size 1224x2176 --depths 1` (ídem si exige `l0`) |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/la-familia-de-jesus/cover-guide.png` | copia; no se procesa |
| VOZ | 13 audios ([guion de voz](09-la-familia-de-jesus-voz.md)) | `audio/narration/09-familia-L01-gancho.mp3` … | `python tools/ismv_prep.py voz public/assets/audio/narration/09-familia-*.mp3` |

Cuando el lote esté aprobado, el siguiente paso es `$ismv-preproduccion HIST-009`.
