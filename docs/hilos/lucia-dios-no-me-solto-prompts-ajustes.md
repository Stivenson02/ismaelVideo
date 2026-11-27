# HIST-006 · Prompts de los ajustes del `review-01` (Fase 8)

**Historia:** [`lucia-dios-no-me-solto.md`](lucia-dios-no-me-solto.md) · **Prompts de la primera tanda:** [`lucia-dios-no-me-solto-prompts.md`](lucia-dios-no-me-solto-prompts.md) · **Revisión:** [`lucia-dios-no-me-solto-review-01.md`](lucia-dios-no-me-solto-review-01.md) · **Plan:** [`../plans/HIST-006-plan.md`](../plans/HIST-006-plan.md) · **Universo:** [`UNIVERSO.md`](UNIVERSO.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md)

**Versión 1 (2026-11-26).** Después de ver el animatic `review-01` (5158 cuadros), la persona usuaria pidió cuatro ajustes que necesitan arte nuevo. Este documento reúne **todos los prompts** de esos ajustes, listos para que un agente (Codex u otro con generador de imágenes) los genere de corrido. **24 imágenes** (una es opcional). Producen piezas para revisar, no arte aprobado. Todo lo que ya existe (Lucía, la tía, los fondos F1 a F7, la puerta, la cartilla…) **no cambia**.

**Estado (2026-11-27):** Codex generó las 23 imágenes de prioridad A (la opcional `LJP` no se generó); F10 se repitió tres veces porque el generador añadía una joven en primer plano y se pidió una edición sin ella (`full-v4`). Todo se procesó y se usa en el animatic `review-02`.

## Qué se pidió y qué se crea

| Pedido de la persona usuaria | Qué se crea | Imágenes |
|---|---|---|
| **P2 (0:04 a 0:14)** muestra diez segundos una misma escena mientras ella cuenta que nació en un pueblo y la llevaban a la iglesia. Mejor: la misma calle, pero **la familia caminando hacia la iglesia**; la niña **se transforma** en adolescente (15–16) y luego en la joven adulta de siempre, que **se da la vuelta y mira al frente** (le da la espalda a la iglesia) mientras los padres, de espaldas, entran a la iglesia | Calle vacía y **ciclos de caminata** (hojas de sprites) de la familia, de los padres y de Lucía | Fase 8A: 7 (+ 1 opcional) |
| «Fui de iglesia en iglesia, y a otra y a otra»: se usa **el mismo fondo** para la católica y la cristiana. Mejor: **otros modelos de iglesia** y un **interior distinto para la mega iglesia** (la del final) | Interior del auditorio de la mega iglesia, un salón de barrio y una capilla tradicional | Fase 8B: 9 |
| En una de esas iglesias, un **destello de la iglesia de Esteban** (capítulo 1), con **Esteban predicando de fondo** (Lucía lo conoce y fue a esa iglesia; es real) | **Recursos nuevos de Esteban** (no se reutilizan los de HIST-007): el interior de su iglesia y dos hojas de él predicando con emoción detrás de un atril | Fase 8C: 5 |
| El **novio** y el **esposo** se parecen mucho a Esteban joven y puede confundir al unirse las piezas | Dos artes nuevos del mismo hombre a dos edades, con otro rostro y otro peinado | Fase 8D: 2 |

## Para un agente que genere las imágenes

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. Cada bloque dice antes su **Salida** (dónde guardar el PNG, relativo a la raíz del repositorio; crea la carpeta si no existe) y qué **Adjuntar** (imágenes que ya existen, o que generó antes en este lote, con su ruta). Las imágenes de `art-inbox/hist-006/ADJUNTAR/` y de `art-inbox/hist-007/` ya están.
3. **Sin aprobaciones en medio:** se genera todo de corrido y la persona aprueba al final, o dice cuáles mejorar. Si una pieza sale mal (otra ropa, otra escala, un cuadro raro), **regenera la hoja completa**; no mezcles cuadros de hojas distintas.
4. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior.
5. **Formato:** el que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites, si el generador puede ampliar, ampliar ×2.
6. **Revisión rápida** antes de guardar: croma liso (verde `#00FF00`; magenta `#FF00FF` solo en `F6V-b`), sin texto ni letras, la figura completa dentro de su celda y **la misma escala y la misma posición en todas las celdas**.
7. **Referencias de estilo:** no se adjuntan (el generador copia sus caras). Los adjuntos de cada fila son solo de continuidad (ropa, arquitectura, personaje).

## Reglas de las hojas de caminata (nuevas en esta fase)

- **Seis cuadros que forman un ciclo:** el cuadro 6 enlaza con el 1 sin salto. En Remotion se repite a 12 fps (cada dibujo 2 o 3 cuadros), así que la caminata dura unos 30 cuadros por vuelta.
- **Camina en el sitio:** el personaje o el grupo **no avanza** dentro de la celda (como sobre una cinta). El avance y el empequeñecerse por la distancia los da la cámara y la escala en Remotion.
- **Cuerpo entero con los pies a la vista**, sobre la misma línea horizontal en todas las celdas.
- **Grupos (tres figuras): celdas horizontales 3:2**, en una cuadrícula de **2 columnas × 3 filas** sobre un lienzo cuadrado 1:1. **Lucía sola: celdas verticales 2:3**, en **3 × 2** sobre un lienzo cuadrado, como las otras hojas de seis cuadros. En los dos casos, `--grid` del comando de preproducción es *columnas × filas* (`2x3` y `3x2`).
- Los tres grupos (`TN`, `TA`, `PA`) usan **la misma escala y las mismas posiciones de los padres** (padre a ~30 %, madre a ~70 %): así el paso de una hoja a otra es un fundido sin salto.
- Todo lo demás de las [reglas de hojas de sprites](lucia-dios-no-me-solto-prompts.md#reglas-de-las-hojas-de-sprites) sigue igual.

## Lista de generación

Todas son prioridad **A** (hacen falta para el animatic corregido, `review-02`); la `LJP` es opcional.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | F6V-a | `art-inbox/hist-006/F6V/full.png` | `art-inbox/hist-006/F6/full.png` | A |
| 2 | F6V-b | `art-inbox/hist-006/F6V/l1.png` | `art-inbox/hist-006/F6V/full.png` | A |
| 3 | TN | `art-inbox/hist-006/P2/trio-nina.png` | `art-inbox/hist-006/ADJUNTAR/familia-pueblo.png` | A |
| 4 | TA | `art-inbox/hist-006/P2/trio-adolescente.png` | `art-inbox/hist-006/P2/trio-nina.png` y `art-inbox/hist-006/LJ/base.png` | A |
| 5 | PA | `art-inbox/hist-006/P2/padres.png` | `art-inbox/hist-006/P2/trio-nina.png` | A |
| 6 | LJE | `art-inbox/hist-006/P2/lj-espaldas.png` | `art-inbox/hist-006/LJ/base.png` | A |
| 7 | LJF | `art-inbox/hist-006/P2/lj-frente.png` | `art-inbox/hist-006/LJ/base.png` | A |
| 8 | LJP | `art-inbox/hist-006/P2/lj-perfil.png` | `art-inbox/hist-006/LJ/base.png` | B (opcional) |
| 9 | F8a | `art-inbox/hist-006/F8/full.png` | `art-inbox/hist-006/F2/full.png` | A |
| 10 | F8b | `art-inbox/hist-006/F8/l0.png` | `art-inbox/hist-006/F8/full.png` | A |
| 11 | F8c | `art-inbox/hist-006/F8/l1.png` | `art-inbox/hist-006/F8/full.png` | A |
| 12 | F9a | `art-inbox/hist-006/F9/full.png` | — | A |
| 13 | F9b | `art-inbox/hist-006/F9/l0.png` | `art-inbox/hist-006/F9/full.png` | A |
| 14 | F9c | `art-inbox/hist-006/F9/l1.png` | `art-inbox/hist-006/F9/full.png` | A |
| 15 | F10a | `art-inbox/hist-006/F10/full.png` | — | A |
| 16 | F10b | `art-inbox/hist-006/F10/l0.png` | `art-inbox/hist-006/F10/full.png` | A |
| 17 | F10c | `art-inbox/hist-006/F10/l1.png` | `art-inbox/hist-006/F10/full.png` | A |
| 18 | F11a | `art-inbox/hist-006/F11/full.png` | `art-inbox/hist-006/ADJUNTAR/esteban-iglesia-exterior.png` y `art-inbox/hist-006/ADJUNTAR/esteban-iglesia-interior-boda.png` | A |
| 19 | F11b | `art-inbox/hist-006/F11/l0.png` | `art-inbox/hist-006/F11/full.png` | A |
| 20 | F11c | `art-inbox/hist-006/F11/l1.png` | `art-inbox/hist-006/F11/full.png` | A |
| 21 | EP-PR1 | `art-inbox/hist-006/EP/sprite-predica1.png` | `art-inbox/hist-007/EP/base.png` | A |
| 22 | EP-PR2 | `art-inbox/hist-006/EP/sprite-predica2.png` | `art-inbox/hist-007/EP/base.png` y `art-inbox/hist-006/EP/sprite-predica1.png` | A |
| 23 | EL-J3 | `art-inbox/hist-006/PROPS/el-j-v3.png` | — | A |
| 24 | EL-M3 | `art-inbox/hist-006/PROPS/el-m-v3.png` | `art-inbox/hist-006/PROPS/el-j-v3.png` | A |

---

## Fase 8A · El camino a la iglesia (P2, la infancia que se va)

La calle del pueblo (F6) queda **vacía** y los personajes caminan encima como sprites. Los tres adultos de espaldas siguen la ropa de la familia que ya está dibujada dentro de F6 (se adjunta recortada en `ADJUNTAR/familia-pueblo.png`). Las hojas de grupo son **horizontales** (celdas 3:2) para que quepan los tres; las de Lucía sola son verticales (2:3). Todas son **ciclos de caminata de 6 cuadros** que se repiten sin salto; el grupo **camina en el sitio** (sin avanzar dentro de la celda): el avance lo da la cámara en Remotion.

### F6V-a — Calle del pueblo vacía (escena completa)

**Salida:** `art-inbox/hist-006/F6V/full.png` · **Adjuntar:** `art-inbox/hist-006/F6/full.png` · **Prioridad:** A

La capa lejana (`l0`, montañas y cielo) **no se vuelve a pedir**: se reutiliza la de F6.

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz de las casas, la calle empedrada, la iglesia del fondo, las montañas y el cielo, incluidas las sombras sobre el empedrado.
Cambia solo: elimina las tres personas (el hombre, la mujer y la niña) y pinta en su lugar el empedrado y las sombras que habría debajo y alrededor de ellas, continuos y sin huecos. La calle queda totalmente vacía: sin personas, animales ni objetos nuevos.
Entrega una sola imagen, sin texto.
```

### F6V-b — Calle vacía · plano medio (`l1`)

**Salida:** `art-inbox/hist-006/F6V/l1.png` · **Adjuntar:** `art-inbox/hist-006/F6V/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: las casas, la calle, la iglesia, la luz y el estilo.
Cambia solo: las montañas y el cielo se sustituyen por magenta liso #FF00FF.
Entrega una sola imagen, sin texto.
```

### TN — Trío · la niña de la mano de sus padres (caminan hacia la iglesia)

**Salida:** `art-inbox/hist-006/P2/trio-nina.png` · **Adjuntar:** `art-inbox/hist-006/ADJUNTAR/familia-pueblo.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personajes: la familia de la imagen adjunta, sin cambiar su ropa ni su aspecto. Fichas: el padre: hombre adulto, cabello castaño oscuro corto, saco de domingo marrón (color chocolate) con pantalón caqui y zapatos marrones; piel trigueña; la niña (unos 6 años): cabello castaño oscuro ondulado hasta los hombros con un lazo crema, vestido crema de manga corta con falda de vuelo, calcetines blancos y zapatos marrones; piel trigueña; la madre: mujer adulta, cabello castaño oscuro recogido en un moño bajo, vestido midi color terracota con un cinturón fino y falda de vuelo, un bolso crema colgado del hombro y zapatos marrones de tacón bajo; piel trigueña. Son personajes inventados: no se parecen a ninguna persona real ni a nadie conocido.
Hoja de sprites de 6 cuadros: cuadrícula de 2 columnas × 3 filas de celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 3:2 (horizontal). Los tres, vistos de espaldas, de cuerpo entero y caminando alejándose de la cámara: el padre a la izquierda de la celda, la niña en el centro y la madre a la derecha, a unos 30 %, 50 % y 70 % del ancho de la celda. La niña va de la mano de los dos: con cada mano sostiene la mano de un adulto. Los adultos miden el 78 % de la altura de la celda y los pies del grupo quedan sobre la misma línea horizontal, al 88 % de la altura de la celda. El grupo camina en el sitio: no se desplaza dentro de la celda y la misma posición se repite en todas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (ciclo de caminata; la niña da pasos pequeños y vivos y un saltito en los cuadros 3 y 6):
1. paso con la pierna derecha adelante (contacto), los brazos balanceándose en sentido contrario
2. el peso cae sobre la pierna derecha, el cuerpo en su punto más bajo y el pie izquierdo empieza a despegarse
3. la pierna izquierda pasa junto a la derecha, el cuerpo en su punto más alto
4. paso con la pierna izquierda adelante (contacto)
5. el peso cae sobre la pierna izquierda, el cuerpo en su punto más bajo y el pie derecho empieza a despegarse
6. la pierna derecha pasa junto a la izquierda, el cuerpo en su punto más alto; el cuadro siguiente sería el 1: el ciclo se repite sin salto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### TA — Trío · la adolescente se queda un paso atrás

**Salida:** `art-inbox/hist-006/P2/trio-adolescente.png` · **Adjuntar:** `art-inbox/hist-006/P2/trio-nina.png` y `art-inbox/hist-006/LJ/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personajes: los padres de la primera imagen adjunta, idénticos (misma ropa, misma escala y mismas posiciones: el padre a ~30 % y la madre a ~70 % del ancho de la celda), y la hija ya adolescente; de la segunda imagen adjunta solo se toma el color del cabello y de la piel. Fichas: el padre: hombre adulto, cabello castaño oscuro corto, saco de domingo marrón (color chocolate) con pantalón caqui y zapatos marrones; piel trigueña; la madre: mujer adulta, cabello castaño oscuro recogido en un moño bajo, vestido midi color terracota con un cinturón fino y falda de vuelo, un bolso crema colgado del hombro y zapatos marrones de tacón bajo; piel trigueña; la misma niña a los 15–16 años: más alta (le llega al hombro a la madre), cabello castaño oscuro ondulado y largo hasta media espalda, suelto y sin lazo, sudadera ligera gris azulada con capucha baja, jeans oscuros y zapatillas blancas; piel trigueña. Son personajes inventados: no se parecen a ninguna persona real ni a nadie conocido.
Hoja de sprites de 6 cuadros: cuadrícula de 2 columnas × 3 filas de celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 3:2 (horizontal). Los tres, vistos de espaldas, de cuerpo entero y caminando alejándose de la cámara. Los padres caminan uno junto al otro, sin tomarse de la mano, con el hueco central donde antes caminaba la niña. La adolescente va en el centro, un paso detrás de ellos: sus pies quedan a un 6 % de la altura de la celda más abajo que los de los adultos y se ve un poco más grande por la perspectiva; camina con las manos en los bolsillos de la sudadera, la cabeza algo baja y los hombros caídos, arrastrando un poco los pies. Los adultos miden el 78 % de la altura de la celda y sus pies quedan al 88 % de la altura. El grupo camina en el sitio y la misma posición se repite en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (ciclo de caminata):
1. paso con la pierna derecha adelante (contacto), los brazos balanceándose en sentido contrario
2. el peso cae sobre la pierna derecha, el cuerpo en su punto más bajo y el pie izquierdo empieza a despegarse
3. la pierna izquierda pasa junto a la derecha, el cuerpo en su punto más alto
4. paso con la pierna izquierda adelante (contacto)
5. el peso cae sobre la pierna izquierda, el cuerpo en su punto más bajo y el pie derecho empieza a despegarse
6. la pierna derecha pasa junto a la izquierda, el cuerpo en su punto más alto; el cuadro siguiente sería el 1: el ciclo se repite sin salto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PA — Los padres solos, con el hueco entre ellos

**Salida:** `art-inbox/hist-006/P2/padres.png` · **Adjuntar:** `art-inbox/hist-006/P2/trio-nina.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personajes: los padres de la imagen adjunta, idénticos (misma ropa, misma escala y mismas posiciones: el padre a ~30 % y la madre a ~70 % del ancho de la celda). Fichas: el padre: hombre adulto, cabello castaño oscuro corto, saco de domingo marrón (color chocolate) con pantalón caqui y zapatos marrones; piel trigueña; la madre: mujer adulta, cabello castaño oscuro recogido en un moño bajo, vestido midi color terracota con un cinturón fino y falda de vuelo, un bolso crema colgado del hombro y zapatos marrones de tacón bajo; piel trigueña. Son personajes inventados: no se parecen a ninguna persona real ni a nadie conocido.
Hoja de sprites de 6 cuadros: cuadrícula de 2 columnas × 3 filas de celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 3:2 (horizontal). Los dos, vistos de espaldas, de cuerpo entero y caminando alejándose de la cámara, uno junto al otro, con el hueco central vacío (donde antes caminaba la niña). La mano interior de cada uno queda un poco abierta hacia ese hueco, vacía; las manos de afuera se balancean. Miden el 78 % de la altura de la celda y sus pies quedan al 88 % de la altura. Caminan en el sitio y la misma posición se repite en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (ciclo de caminata):
1. paso con la pierna derecha adelante (contacto), los brazos balanceándose en sentido contrario
2. el peso cae sobre la pierna derecha, el cuerpo en su punto más bajo y el pie izquierdo empieza a despegarse
3. la pierna izquierda pasa junto a la derecha, el cuerpo en su punto más alto
4. paso con la pierna izquierda adelante (contacto)
5. el peso cae sobre la pierna izquierda, el cuerpo en su punto más bajo y el pie derecho empieza a despegarse
6. la pierna derecha pasa junto a la izquierda, el cuerpo en su punto más alto; el cuadro siguiente sería el 1: el ciclo se repite sin salto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJE — Lucía joven de espaldas, caminando hacia la iglesia

**Salida:** `art-inbox/hist-006/P2/lj-espaldas.png` · **Adjuntar:** `art-inbox/hist-006/LJ/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3 (vertical). La misma joven, vista de espaldas, de cuerpo entero y caminando alejándose de la cámara, centrada en la celda: el cabello largo y ondulado sobre la espalda, la correa del bolso ocre cruzada por la espalda, la cabeza erguida, las manos a los costados. Mide el 80 % de la altura de la celda y sus pies quedan al 90 % de la altura. Camina en el sitio y la misma posición se repite en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (ciclo de caminata, con paso seguro y la espalda recta):
1. paso con la pierna derecha adelante (contacto), los brazos balanceándose en sentido contrario
2. el peso cae sobre la pierna derecha, el cuerpo en su punto más bajo y el pie izquierdo empieza a despegarse
3. la pierna izquierda pasa junto a la derecha, el cuerpo en su punto más alto
4. paso con la pierna izquierda adelante (contacto)
5. el peso cae sobre la pierna izquierda, el cuerpo en su punto más bajo y el pie derecho empieza a despegarse
6. la pierna derecha pasa junto a la izquierda, el cuerpo en su punto más alto; el cuadro siguiente sería el 1: el ciclo se repite sin salto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJF — Lucía joven de frente, caminando hacia la cámara, mirando al frente

**Salida:** `art-inbox/hist-006/P2/lj-frente.png` · **Adjuntar:** `art-inbox/hist-006/LJ/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3 (vertical). La misma joven, vista de frente, de cuerpo entero y caminando hacia la cámara, centrada en la celda; mira al frente (a la cámara) con una expresión serena y ensimismada, sin sonreír, como quien ya decidió algo; el bolso ocre cruzado al pecho. Mide el 80 % de la altura de la celda y sus pies quedan al 90 % de la altura. Camina en el sitio y la misma posición se repite en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (ciclo de caminata, con paso firme y la mirada siempre al frente):
1. paso con la pierna derecha adelante (contacto), los brazos balanceándose en sentido contrario
2. el peso cae sobre la pierna derecha, el cuerpo en su punto más bajo y el pie izquierdo empieza a despegarse
3. la pierna izquierda pasa junto a la derecha, el cuerpo en su punto más alto
4. paso con la pierna izquierda adelante (contacto)
5. el peso cae sobre la pierna izquierda, el cuerpo en su punto más bajo y el pie derecho empieza a despegarse
6. la pierna derecha pasa junto a la izquierda, el cuerpo en su punto más alto; el cuadro siguiente sería el 1: el ciclo se repite sin salto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJP — Lucía joven de perfil, caminando (opcional)

**Salida:** `art-inbox/hist-006/P2/lj-perfil.png` · **Adjuntar:** `art-inbox/hist-006/LJ/base.png` · **Prioridad:** B (opcional)

Solo si en la revisión se prefiere que ella **rodee** la iglesia (cruza el plano de lado) en lugar de darle la espalda y caminar hacia nosotros.

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3 (vertical). La misma joven, vista de perfil, de cuerpo entero y caminando hacia la derecha del cuadro, centrada en la celda; mira al frente con una expresión serena, sin sonreír; el bolso ocre cruzado. Mide el 80 % de la altura de la celda y sus pies quedan al 90 % de la altura. Camina en el sitio y la misma posición se repite en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (ciclo de caminata, de perfil):
1. paso con la pierna derecha adelante (contacto), los brazos balanceándose en sentido contrario
2. el peso cae sobre la pierna derecha, el cuerpo en su punto más bajo y el pie izquierdo empieza a despegarse
3. la pierna izquierda pasa junto a la derecha, el cuerpo en su punto más alto
4. paso con la pierna izquierda adelante (contacto)
5. el peso cae sobre la pierna izquierda, el cuerpo en su punto más bajo y el pie derecho empieza a despegarse
6. la pierna derecha pasa junto a la izquierda, el cuerpo en su punto más alto; el cuadro siguiente sería el 1: el ciclo se repite sin salto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 8B · Tres iglesias nuevas (P7 y P8c)

Cada una sale de una **escena completa** y de dos ediciones (`l0` lejana y `l1` plano medio), igual que F7. Ninguna nombra confesiones ni lleva letreros, símbolos de organizaciones ni letras (la cruz sencilla es el único símbolo). La gente es inventada, con ropa y rasgos sencillos, de espaldas y nunca en silueta. En todas queda **espacio libre a la derecha** para Lucía de medio cuerpo. La misa católica sigue siendo F7 y no se repite en estas.

### F8a — Iglesia muy grande · interior (el auditorio)

**Salida:** `art-inbox/hist-006/F8/full.png` · **Adjuntar:** `art-inbox/hist-006/F2/full.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior del auditorio de una iglesia inmensa, de las que llaman mega iglesias, durante un servicio. Es el interior del mismo edificio moderno de concreto claro y grandes paños de vidrio de la imagen adjunta (la fachada): una sala enorme con cientos de asientos tapizados en filas curvas que bajan hacia un escenario ancho y bajo, un balcón alto al fondo con más filas, techo alto con vigas metálicas y luces de escenario, paredes de paneles de madera clara y concreto. En el escenario, una cruz sencilla y alta de madera clara y una pantalla grande apagada a cada lado, sin imagen ni texto. Haces de luz cálida dorada y azulada cruzan el aire. Algunas decenas de personas inventadas, de espaldas, sentadas y de pie, unas pocas con los brazos levantados, con ropa de colores y rasgos sencillos, para dar escala. Perspectiva desde las filas del medio mirando al escenario. En primer plano, los respaldos de unas filas de asientos con algunas personas sentadas de espaldas. Sin letreros, sin letras, sin logotipos ni símbolos de ninguna organización. Espacio libre a la derecha y abajo para una joven de medio cuerpo.
Paleta: azules profundos, maderas claras y haces cálidos naranja y dorado.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F8b — Auditorio · capa lejana (`l0`, opaca)

**Salida:** `art-inbox/hist-006/F8/l0.png` · **Adjuntar:** `art-inbox/hist-006/F8/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina los asientos del primer plano y todas las personas. Pinta solo el escenario, la cruz, las pantallas apagadas, el balcón, el techo y las luces, completos y sin huecos, hasta el borde inferior.
Entrega una sola imagen, sin texto.
```

### F8c — Auditorio · plano medio (`l1`)

**Salida:** `art-inbox/hist-006/F8/l1.png` · **Adjuntar:** `art-inbox/hist-006/F8/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: los asientos y las personas del primer plano, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### F9a — Iglesia de barrio · salón sencillo (interior)

**Salida:** `art-inbox/hist-006/F9/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior de una iglesia de barrio muy sencilla, durante un servicio de la tarde: un salón rectangular de paredes blancas un poco desgastadas y piso de baldosa clara, con filas de sillas plásticas blancas y de colores, un estrado bajo de madera con un atril sencillo, un teclado y una guitarra apoyada contra la pared, una cruz de madera sencilla en la pared del fondo y una cortina azul detrás del estrado. Ventiladores de techo, ventanas con rejas por las que entra la luz cálida de la tarde y luz de tubos fluorescentes. Pocas personas inventadas, de espaldas, sentadas en las sillas y algunas de pie cantando con las manos levantadas, con ropa sencilla de diario y rasgos sencillos. En primer plano, los respaldos de unas sillas con una o dos personas de espaldas. Sin letreros, sin carteles con letras, sin logotipos ni símbolos de ninguna organización. Espacio libre a la derecha para una joven de medio cuerpo.
Paleta: blancos cálidos, azul de la cortina, colores vivos de las sillas y luz dorada.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F9b — Salón de barrio · capa lejana (`l0`, opaca)

**Salida:** `art-inbox/hist-006/F9/l0.png` · **Adjuntar:** `art-inbox/hist-006/F9/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina las sillas del primer plano y todas las personas. Pinta solo el salón lejano, el estrado, el teclado, la guitarra, la cruz, la cortina y las ventanas, completos y sin huecos, hasta el borde inferior.
Entrega una sola imagen, sin texto.
```

### F9c — Salón de barrio · plano medio (`l1`)

**Salida:** `art-inbox/hist-006/F9/l1.png` · **Adjuntar:** `art-inbox/hist-006/F9/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: las sillas y las personas del primer plano, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### F10a — Capilla tradicional, silenciosa (interior)

**Salida:** `art-inbox/hist-006/F10/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior de una capilla protestante tradicional, silenciosa y casi vacía, en una mañana fría: paredes blancas, techo de madera a dos aguas con vigas vistas, ventanas altas y estrechas de vidrio claro por las que entra una luz blanca y lateral, bancas de madera clara pintadas de crema a ambos lados de un pasillo de baldosa, al fondo un púlpito elevado de madera y una cruz sencilla de madera en la pared, y una mesa baja sencilla con un jarrón de flores blancas. Muy pocas personas inventadas, mayores, sentadas de espaldas y en silencio, con ropa sobria y rasgos sencillos. En primer plano, el respaldo de una banca. Sin letreros, sin letras, sin logotipos ni símbolos de ninguna organización, sin vitrales ni imágenes. Espacio libre a la derecha para una joven de medio cuerpo.
Paleta: blancos fríos, crema, azul gris sombra y un acento cálido de madera.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F10b — Capilla tradicional · capa lejana (`l0`, opaca)

**Salida:** `art-inbox/hist-006/F10/l0.png` · **Adjuntar:** `art-inbox/hist-006/F10/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina las bancas del primer plano y todas las personas. Pinta solo la capilla lejana, el púlpito, la cruz, la mesa con las flores, el techo y las ventanas, completos y sin huecos, hasta el borde inferior.
Entrega una sola imagen, sin texto.
```

### F10c — Capilla tradicional · plano medio (`l1`)

**Salida:** `art-inbox/hist-006/F10/l1.png` · **Adjuntar:** `art-inbox/hist-006/F10/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: las bancas y las personas del primer plano, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

## Fase 8C · La iglesia de Esteban (el destello del capítulo 1)

Lucía pasó por la iglesia de Esteban en su búsqueda (cruce **real**, según la persona usuaria; ver [`UNIVERSO.md`](UNIVERSO.md)). Se crean **recursos nuevos**, no los de HIST-007: el **interior** de su iglesia y **dos hojas de Esteban predicando con emoción detrás de un atril**, moviendo las manos para enseñar. La fachada de HIST-007 (`art-inbox/hist-007/F1/full.png`) es la referencia de la arquitectura y solo se reutiliza tal cual como cuadro de reconocimiento, unos cuadros antes del interior. Esteban es **el mismo personaje de siempre**: su base es `art-inbox/hist-007/EP/base.png` (un personaje que sale en varios capítulos usa siempre la misma base aprobada). En el destello se lo ve **enseñando con calidez y emoción, sin el dedo acusador**: es lo que ella vio, no un juicio.

### F11a — Iglesia pequeña de Esteban · interior

**Salida:** `art-inbox/hist-006/F11/full.png` · **Adjuntar:** `art-inbox/hist-006/ADJUNTAR/esteban-iglesia-exterior.png` y `art-inbox/hist-006/ADJUNTAR/esteban-iglesia-interior-boda.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior de la iglesia pequeña y sencilla de la primera imagen adjunta (su fachada), con el mismo estilo de arquitectura y de materiales que se ve en la segunda imagen adjunta: paredes encaladas de color crema, techo a dos aguas con vigas de madera vistas y teja, ventanas pequeñas y arqueadas de vidrio claro por las que entra una luz dorada de la tarde, piso de madera, pocas filas de bancas de madera sencillas a cada lado de un pasillo central, una cruz sencilla de madera en la pared del fondo y, al fondo, un estrado bajo de madera con un espacio libre y despejado en el centro (sin atril, sin púlpito y sin persona: ahí se agrega aparte a un pastor detrás de un atril). Algunas personas inventadas, de espaldas, sentadas en las bancas, con ropa sencilla de domingo y rasgos sencillos. En primer plano, el respaldo de una banca con una persona de espaldas. Sin letreros, sin letras, sin logotipos ni símbolos de ninguna organización. Espacio libre a la derecha para una joven de medio cuerpo.
Paleta: crema, madera cálida, dorado de la tarde y azul sombra.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F11b — Iglesia de Esteban · capa lejana (`l0`, opaca)

**Salida:** `art-inbox/hist-006/F11/l0.png` · **Adjuntar:** `art-inbox/hist-006/F11/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina las bancas del primer plano y todas las personas. Pinta solo la iglesia lejana, el estrado vacío, la cruz, el techo y las ventanas, completos y sin huecos, hasta el borde inferior.
Entrega una sola imagen, sin texto.
```

### F11c — Iglesia de Esteban · plano medio (`l1`)

**Salida:** `art-inbox/hist-006/F11/l1.png` · **Adjuntar:** `art-inbox/hist-006/F11/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: las bancas y las personas del primer plano, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### EP-PR1 — Esteban predica · enseñando con las manos

**Salida:** `art-inbox/hist-006/EP/sprite-predica1.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3 (vertical). El mismo personaje, de pie y de frente detrás de un atril de madera sencillo: se ve a Esteban de la cabeza a la cintura y el atril completo, con su base apoyada en el suelo en la parte baja de la celda (el atril le tapa el cuerpo desde la cintura; sobre el atril, una Biblia abierta de tapas oscuras). Misma escala y misma posición del conjunto en todas las celdas, centrado, con la cabeza en la parte alta de la celda y la base del atril sobre la misma línea al 92 % de la altura. Hay espacio a los lados para que se vean los brazos extendidos. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (predica con calidez y convicción, moviendo las manos para enseñar; nunca señala a nadie con el dedo):
1. mira la Biblia abierta con las dos manos apoyadas a los lados del atril, a punto de hablar
2. levanta la mirada al frente y alza la mano derecha con la palma abierta hacia arriba, explicando; la boca abierta
3. abre los dos brazos con las palmas hacia arriba, como ofreciendo lo que enseña; ceja alta y mirada cálida
4. levanta el dedo índice de la mano derecha hacia arriba, hacia el cielo (no hacia el público), con una sonrisa leve de quien da una enseñanza
5. junta las dos manos a la altura del pecho, con los dedos entrelazados, y se inclina un poco hacia adelante, explicando con cercanía
6. extiende la mano derecha hacia un lado con la palma abierta, como abarcando a la gente; la boca a medio abrir
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-PR2 — Esteban predica · con emoción

**Salida:** `art-inbox/hist-006/EP/sprite-predica2.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` y `art-inbox/hist-006/EP/sprite-predica1.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la primera imagen adjunta; no cambies su diseño. El atril, su tamaño y la posición del conjunto son los de la segunda imagen adjunta. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales en un lienzo cuadrado 1:1, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3 (vertical). El mismo personaje, de pie y de frente detrás del mismo atril de madera sencillo (se ve a Esteban de la cabeza a la cintura y el atril completo, con su base apoyada en el suelo en la parte baja de la celda). Misma escala y misma posición del conjunto en todas las celdas, centrado, con la cabeza en la parte alta de la celda y la base del atril sobre la misma línea al 92 % de la altura. Hay espacio a los lados para los brazos. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. 
Cuadros (predica con emoción; la emoción es de entrega y alegría, no de enojo, y nunca señala a nadie con el dedo):
1. cierra los ojos con una mano en el pecho, sentido, con la otra mano apoyada en el atril
2. levanta la Biblia con una mano por encima del atril, en alto, con la boca abierta y la mirada encendida
3. baja un puño cerrado sobre el atril con firmeza, con el ceño intenso y los ojos brillantes
4. abre los dos brazos en alto con la cara un poco levantada, fervoroso, con los ojos humedecidos
5. se inclina hacia adelante apoyando las dos manos en el borde del atril y mira con intensidad al público, la boca abierta hablando
6. se endereza con una sonrisa cálida y cansada, secándose la frente con el dorso de la mano
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 8D · El novio y el esposo, con otro rostro

Los de la primera tanda (`PROPS/el-j.png` y `el-m.png`) se parecen demasiado a Esteban joven (pelo negro liso, rostro alargado y delgado, piel trigueña) y confunden cuando las historias se unen. **Es el mismo hombre a dos edades** (el compañero de la universidad y el esposo de hoy), pero **otro rostro, otro peinado y otra complexión** que cualquiera de Esteban (UNIVERSO: calvo, flaco y trigueño): rostro **redondo y ancho**, cabello **rizado** castaño y complexión **fuerte**, con hoyuelos y barba. Los archivos nuevos se llaman `-v3` (ya existe un `el-j-v2.png` sin procesar de otra prueba). Al terminar, mira cada uno junto a Esteban joven (`art-inbox/hist-007/…`): si se parecen, se regenera.

### EL-J3 — El novio joven · nuevo rostro

**Salida:** `art-inbox/hist-006/PROPS/el-j-v3.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje inventado: no se parece a ninguna persona real ni a nadie conocido.
Personaje: El novio joven (compañero de la universidad, de unos 22 años): hombre latino de piel canela clara, de complexión fuerte y hombros anchos, rostro redondo y ancho con mejillas llenas, mandíbula suave y hoyuelos al sonreír, cejas gruesas y rectas, ojos color miel, cabello castaño oscuro, rizado y voluminoso, corto a los lados y más largo arriba, sombra de barba de pocos días, sonrisa amplia y pícara; camisa de franela a cuadros rojos y negros, abierta, sobre una camiseta gris claro. Paleta: rojo oscuro, negro, gris y un acento ocre. No tiene el cabello negro y liso ni el rostro delgado y alargado.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera, sonrisa amplia y pícara y mirada atenta; los brazos relajados. Aislado.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### EL-M3 — El esposo de hoy · el mismo hombre, ya señor

**Salida:** `art-inbox/hist-006/PROPS/el-m-v3.png` · **Adjuntar:** `art-inbox/hist-006/PROPS/el-j-v3.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje inventado: no se parece a ninguna persona real ni a nadie conocido.
Personaje: el de la imagen adjunta, ya señor y sin cifra de edad (es el mismo hombre; el rostro cambia por la edad y se reconoce igual): rostro redondo y ancho con mejillas llenas, hoyuelos y arrugas finas de sonrisa, cejas gruesas, ojos color miel, cabello castaño oscuro rizado y corto a los lados con canas en las sienes y algunas canas entre los rizos, barba corta, redondeada y entrecana que enmarca la sonrisa, complexión fuerte y algo robusta; camisa de lino color mostaza suave con las mangas arremangadas sobre un pantalón oscuro. Expresión tranquila y cariñosa. Paleta: mostaza suave, gris plata, marrón y azul oscuro. No tiene el cabello negro y liso ni el rostro delgado y alargado.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera, expresión tranquila y cariñosa; los brazos relajados. Aislado.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

## Dónde se usa cada pieza (propuesta para el plan)

Es una propuesta: los cuadros exactos los fija la hoja de animación de la preproducción y el plan (`plan-draft`, que la persona aprueba antes de ejecutar).

**P2 · el camino a la iglesia (143–467, voz L02).** La calle vacía (`F6V`) con la luz que se calienta en «religioso» (173).

| Cuadros | Palabras | Qué se ve |
|---|---|---|
| 143–204 | «Yo nací en un hogar religioso, en un pueblo» | La calle vacía, con un empuje lento de cámara |
| 205–330 | «Mis papás eran muy devotos y siempre me llevaban a la iglesia» | Entran los tres por abajo (`TN`): la niña de la mano, caminando hacia la iglesia y empequeñeciéndose |
| ~331–348 | «Pero cuando llegué a la adolescencia» | **Transformación 1:** fundido de ~10 cuadros de `TN` a `TA` en la misma fase del paso: la niña pasa a adolescente y se queda un paso atrás |
| 349–405 | «…la adolescencia» | `TA` sigue; el color baja un 10 % (ya previsto) |
| ~406–425 | «esas cosas de Dios dejaron de interesarme» | **Transformación 2:** `TA` se funde a `PA` (los padres, con el hueco) y a `LJE` (Lucía joven de espaldas, en el sitio de la adolescente); ella frena |
| ~426–467 | «…dejaron de interesarme» | `LJE` se funde (~8 cuadros) a `LJF`: **se da la vuelta** y camina hacia la cámara mirando al frente, creciendo; los padres siguen hasta la puerta de la iglesia y se funden con ella. Su plano final empalma con el de Lucía de P3 |

Con `LJP` (opcional) ella podría, en cambio, cruzar el plano de lado, rodeando la iglesia.

**P7 · «Fui de iglesia en iglesia» (1971–2195, voz L08).**

| Cuadros | Palabras | Fondo |
|---|---|---|
| 1971–2058 | «hambre de volver a Dios» | F2, la fachada de la iglesia muy grande (se queda) |
| 2059–2101 | «Fui a una iglesia» | **F9**, el salón de barrio |
| 2102–2124 | «y a otra» | **F10**, la capilla tradicional |
| 2125–2145 | «y a otra…» | **Destello de la iglesia de Esteban:** la fachada de HIST-007 (unos 7 cuadros, para que se reconozca) y el **interior F11 con Esteban predicando** (`EP-PR1` y `EP-PR2`, a la distancia del estrado), con Lucía en primer plano |
| 2146–2195 | «y Dios no estaba» | F2 (re-gancho, como está) |

**P8c · «En la iglesia sentí un gozo» (2910–3090, voz L11):** el interior **F8** (el auditorio) en lugar de la misa de F7; el destello cálido de «algo se alegró» pasa a ser luz de escenario. **F7** queda solo para la misa de la tía (P4 y P5).

**P6a y P10b:** `EL-J3` (el novio) y `EL-M3` (el esposo) reemplazan a los actuales, con los mismos nombres de archivo.

**Tono:** el destello de Esteban es un cruce de ida y vuelta de dos testimonios, no un juicio: se lo ve enseñando con calidez y la frase sigue siendo lo que ella sintió. Ninguna de las iglesias nuevas se nombra ni se pone por encima de otra.

## Tabla de entrega

Carpeta de entrada: `art-inbox/hist-006/<carpeta>/`. Destinos en `public/assets/`. Los comandos los corre `$ismv-preproduccion HIST-006`.

| ID | Archivo en la bandeja | Destino en `public/assets/` | Comando de preproducción |
|---|---|---|---|
| F6V | `F6V/full.png, l1.png (y l0.png = copia de `F6/l0.png`)` | `backgrounds/hist-006-pueblo-vacio/` | copiar `art-inbox/hist-006/F6/l0.png` a `art-inbox/hist-006/F6V/l0.png`; `python tools/ismv_prep.py layers art-inbox/hist-006/F6V public/assets/backgrounds/hist-006-pueblo-vacio --size 1440x2560 --depths 0.3,1` |
| TN | `P2/trio-nina.png` | `characters/hist-006/p2/trio-nina/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/P2/trio-nina.png public/assets/characters/hist-006/p2/trio-nina --grid 2x3 --prefix trio-nina --names paso1,paso2,paso3,paso4,paso5,paso6` |
| TA | `P2/trio-adolescente.png` | `characters/hist-006/p2/trio-adolescente/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/P2/trio-adolescente.png public/assets/characters/hist-006/p2/trio-adolescente --grid 2x3 --prefix trio-adolescente --names paso1,paso2,paso3,paso4,paso5,paso6` |
| PA | `P2/padres.png` | `characters/hist-006/p2/padres/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/P2/padres.png public/assets/characters/hist-006/p2/padres --grid 2x3 --prefix padres --names paso1,paso2,paso3,paso4,paso5,paso6` |
| LJE | `P2/lj-espaldas.png` | `characters/hist-006/p2/lj-espaldas/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/P2/lj-espaldas.png public/assets/characters/hist-006/p2/lj-espaldas --grid 3x2 --prefix lj-espaldas --names paso1,paso2,paso3,paso4,paso5,paso6` |
| LJF | `P2/lj-frente.png` | `characters/hist-006/p2/lj-frente/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/P2/lj-frente.png public/assets/characters/hist-006/p2/lj-frente --grid 3x2 --prefix lj-frente --names paso1,paso2,paso3,paso4,paso5,paso6` |
| LJP | `P2/lj-perfil.png (opcional)` | `characters/hist-006/p2/lj-perfil/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/P2/lj-perfil.png public/assets/characters/hist-006/p2/lj-perfil --grid 3x2 --prefix lj-perfil --names paso1,paso2,paso3,paso4,paso5,paso6` |
| F8 | `F8/full.png, l0.png, l1.png` | `backgrounds/hist-006-mega-interior/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F8 public/assets/backgrounds/hist-006-mega-interior --size 1440x2560 --depths 0.5,1` |
| F9 | `F9/full.png, l0.png, l1.png` | `backgrounds/hist-006-iglesia-barrio/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F9 public/assets/backgrounds/hist-006-iglesia-barrio --size 1440x2560 --depths 0.5,1` |
| F10 | `F10/full.png, l0.png, l1.png` | `backgrounds/hist-006-capilla/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F10 public/assets/backgrounds/hist-006-capilla --size 1440x2560 --depths 0.5,1` |
| F11 | `F11/full.png, l0.png, l1.png` | `backgrounds/hist-006-iglesia-esteban/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F11 public/assets/backgrounds/hist-006-iglesia-esteban --size 1440x2560 --depths 0.5,1` |
| EP-PR1 | `EP/sprite-predica1.png` | `characters/hist-006/esteban-predica/pr1/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/EP/sprite-predica1.png public/assets/characters/hist-006/esteban-predica/pr1 --grid 3x2 --prefix esteban-pr1 --names atiende,palma,brazos,indice,pecho,abarca` |
| EP-PR2 | `EP/sprite-predica2.png` | `characters/hist-006/esteban-predica/pr2/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/EP/sprite-predica2.png public/assets/characters/hist-006/esteban-predica/pr2 --grid 3x2 --prefix esteban-pr2 --names siente,biblia,punio,brazos,inclina,sonrie` |
| EL-J3 | `PROPS/el-j-v3.png` | `props/hist-006/ (como `el-j.png`)` | guardar antes `el-j.png` y `el-m.png` actuales como `el-j-v1.png` y `el-m-v1.png`; `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/el-j-v3.png --out public/assets/props/hist-006` y renombrar el resultado a `el-j.png` (así el código no cambia) |
| EL-M3 | `PROPS/el-m-v3.png` | `props/hist-006/ (como `el-m.png`)` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/el-m-v3.png --out public/assets/props/hist-006` y renombrar el resultado a `el-m.png` |

Cuando lleguen las imágenes, el siguiente paso es `$ismv-preproduccion HIST-006` (solo las piezas nuevas), después la revisión del plan (`plan-draft` de los ajustes) y la ejecución de un `review-02`.
