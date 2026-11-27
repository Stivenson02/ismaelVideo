# HIST-008 · Prompts en orden de creación

**Historia:** [`08-zaqueo.md`](08-zaqueo.md) · **Checklist:** [`08-zaqueo-recursos.md`](08-zaqueo-recursos.md) · **Voz:** [`08-zaqueo-voz.md`](08-zaqueo-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea bíblica)

**Versión 1 (2026-11-25), formato v2.** Eco bíblico (Reel y Short) sobre el guion v1 `script-approved`. Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto) y los fondos salen de una **escena completa** y de dos ediciones que separan sus capas. Personajes y props van sobre croma liso. Los prompts producen piezas para revisar, no arte aprobado. **30 imágenes**: 18 de prioridad A, 11 de B y 1 de C. No hay pantallas de la app.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes`) lo recorra solo, de corrido y sin detenerse:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin añadir ni quitar nada.
3. **Salida:** guarda el PNG en la ruta indicada, relativa a la raíz del repositorio. Crea la carpeta si no existe.
4. **Adjuntar:** adjunta solo las imágenes de esa línea; todas son de este mismo lote y ya las generaste antes. Si una fila dice «nada», no adjuntes ninguna imagen. No adjuntes imágenes de `public/assets/concepts/` ni de otros episodios.
5. **Sin pausas:** no hay aprobaciones intermedias. La persona aprueba todo el lote al final.
6. **No sobrescribas:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toques la anterior.
7. **No generes** voz, música ni efectos.
8. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites, si el generador puede ampliar, amplía ×2.
9. **Revisión rápida antes de guardar:** fondo de croma liso (verde `#00FF00`, o magenta `#FF00FF` donde lo pide el prompt), sin texto, letras, números ni logotipos; en una hoja, la cuadrícula pedida, cada figura completa dentro de su celda, a la misma escala y en la misma posición; las personas con cara (nunca en silueta); en una capa, el mismo encuadre que su escena completa. Si falla claramente, regenera hasta dos veces; si sigue fallando, guarda el mejor intento y anótalo en `art-inbox/hist-008/_artes-log.md`.

## Reglas de generación

- **Dirección común:** todo prompt de generación (bases, escenas completas, hojas de sprites, prop y portada) empieza con la «Base común para prompts de diseño» bíblica, copiada literalmente. Las **ediciones de capas** (`…b`, `…c`) no la llevan: el estilo ya viene en la imagen adjunta.
- **Escenas modernas** (`FN` y `MANO`, la cena de Navidad de hoy): llevan, después de la Dirección común, una excepción explícita a «sin elementos modernos» que vale solo para esa imagen.
- **Croma:** verde liso `#00FF00` para personajes, el prop y la capa de la casa de Zaqueo. Magenta liso `#FF00FF` en las capas con vegetación verde (mesa de Navidad con árbol, calle con palmeras, sicómoro y vista desde el árbol). Ninguna ficha usa verde.
- **Hojas de sprites:** celdas iguales leídas de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2 en vertical 2:3; 6 cuadros → 3 × 2 en cuadrado 1:1 (celdas 2:3). La multitud es la excepción: su base es cuadrada y su hoja 2 × 2 va en un lienzo 1:1, con celdas cuadradas como la base. Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; nada cruza a otra celda; la luz no cambia entre cuadros; el parpadeo va justo después de su cuadro.
- **Narrador único:** nadie habla en cuadro. Jesús y Zaqueo tienen la boca cerrada o apenas entreabierta en todos los cuadros; sus palabras las dice el narrador.
- **Jesús** se dibuja con cara, sobrio, como persona del relato: sin halo, sin resplandor y sin rasgos sobrenaturales. Su ficha se repite idéntica en cada prompt donde aparece.
- **Gente:** toda persona lleva cara, sencilla e inventada, sin parecido con nadie real; nunca silueta.

## Lista de generación

Con las filas **A** y la voz se arma el animatic (las escenas completas sirven como placas fijas con push-in). La **B** añade las capas para el parallax y dos hojas secundarias para el video final. La **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | ZQ | `art-inbox/hist-008/ZQ/base.png` | nada | A |
| 2 | JE | `art-inbox/hist-008/JE/base.png` | nada | A |
| 3 | MUL | `art-inbox/hist-008/MUL/base.png` | nada | A |
| 4 | FNa | `art-inbox/hist-008/FN/full.png` | nada | A |
| 5 | FJa | `art-inbox/hist-008/FJ/full.png` | nada | A |
| 6 | FSa | `art-inbox/hist-008/FS/full.png` | nada | A |
| 7 | FPa | `art-inbox/hist-008/FP/full.png` | nada | A |
| 8 | FCa | `art-inbox/hist-008/FC/full.png` | nada | A |
| 9 | ZQE | `art-inbox/hist-008/ZQ/espalda.png` | `art-inbox/hist-008/ZQ/base.png` | A |
| 10 | MULE | `art-inbox/hist-008/MUL/espalda.png` | `art-inbox/hist-008/MUL/base.png` | A |
| 11 | PAR | `art-inbox/hist-008/PAR/base.png` | `art-inbox/hist-008/JE/base.png`, `art-inbox/hist-008/ZQ/base.png` | A |
| 12 | ZQ-S1 | `art-inbox/hist-008/ZQ/sprite-s1.png` | `art-inbox/hist-008/ZQ/base.png` | A |
| 13 | ZQ-S2 | `art-inbox/hist-008/ZQ/sprite-s2.png` | `art-inbox/hist-008/ZQ/base.png` | A |
| 14 | ZQ-S3 | `art-inbox/hist-008/ZQ/sprite-s3.png` | `art-inbox/hist-008/ZQ/base.png` | A |
| 15 | ZQ-S4 | `art-inbox/hist-008/ZQ/sprite-s4.png` | `art-inbox/hist-008/ZQ/base.png` | A |
| 16 | JE-S1 | `art-inbox/hist-008/JE/sprite-s1.png` | `art-inbox/hist-008/JE/base.png` | A |
| 17 | MUL-S1 | `art-inbox/hist-008/MUL/sprite-s1.png` | `art-inbox/hist-008/MUL/base.png` | A |
| 18 | MANO | `art-inbox/hist-008/PROPS/mano-plato.png` | nada | A |
| 19 | FNb | `art-inbox/hist-008/FN/l0.png` | `art-inbox/hist-008/FN/full.png` | B |
| 20 | FNc | `art-inbox/hist-008/FN/l1.png` | `art-inbox/hist-008/FN/full.png` | B |
| 21 | FJb | `art-inbox/hist-008/FJ/l0.png` | `art-inbox/hist-008/FJ/full.png` | B |
| 22 | FJc | `art-inbox/hist-008/FJ/l1.png` | `art-inbox/hist-008/FJ/full.png` | B |
| 23 | FSb | `art-inbox/hist-008/FS/l0.png` | `art-inbox/hist-008/FS/full.png` | B |
| 24 | FSc | `art-inbox/hist-008/FS/l1.png` | `art-inbox/hist-008/FS/full.png` | B |
| 25 | FPb | `art-inbox/hist-008/FP/l0.png` | `art-inbox/hist-008/FP/full.png` | B |
| 26 | FPc | `art-inbox/hist-008/FP/l1.png` | `art-inbox/hist-008/FP/full.png` | B |
| 27 | FCb | `art-inbox/hist-008/FC/l0.png` | `art-inbox/hist-008/FC/full.png` | B |
| 28 | FCc | `art-inbox/hist-008/FC/l1.png` | `art-inbox/hist-008/FC/full.png` | B |
| 29 | PAR-S1 | `art-inbox/hist-008/PAR/sprite-s1.png` | `art-inbox/hist-008/PAR/base.png` | B |
| 30 | COVER | `art-inbox/hist-008/COVER/cover-guia.png` | `art-inbox/hist-008/ZQ/base.png`, `art-inbox/hist-008/FS/full.png` | C |

Sin la prioridad B, el animatic usa cada `full.png` como placa fija (con push-in, sin parallax) y el plano de la cena en casa de Zaqueo con la base `PAR` sostenida con respiración.

---

## Fase 1 · Bases de personaje

### ZQ — Base de Zaqueo

**Salida:** `art-inbox/hist-008/ZQ/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión seria y algo ansiosa; boca cerrada; brazos relajados a los lados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### JE — Base de Jesús

**Salida:** `art-inbox/hist-008/JE/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Jesús: hombre adulto de unos 30 años, piel morena oliva, cabello castaño oscuro ondulado hasta los hombros, barba corta y cuidada, mirada cálida y serena; túnica larga de lino crudo con faja marrón y manto granate apagado sobre un hombro; sandalias. Sin halo.
Representación sobria, como una persona más del relato: sin halo, sin resplandor alrededor de la cabeza, sin luz sobrenatural y sin rasgos idealizados.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión serena y cálida; boca cerrada; brazos relajados a los lados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### MUL — Base de la gente de Jericó

**Salida:** `art-inbox/hist-008/MUL/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: Gente de Jericó (cuatro personas inventadas, con caras sencillas y expresivas, nunca en silueta, sin parecido con nadie real): un hombre mayor de barba gris larga, con turbante blanco roto y túnica parda; una mujer adulta con manto azul índigo apagado sobre la cabeza y túnica gris; un hombre joven de barba corta negra, con túnica mostaza apagado y faja marrón; y una mujer mayor con pañuelo terracota en la cabeza y túnica ocre. Pieles morena oliva y trigueña, variadas. Ropa sencilla, sin joyas. Paleta: tierras, arena, índigo apagado, mostaza y terracota. Nada verde.
Pose: los cuatro de pie, de frente, muy juntos, en dos filas escalonadas: el hombre mayor y la mujer del manto índigo delante; el hombre joven y la mujer mayor detrás, asomando entre los hombros de los de delante. Medio cuerpo, con un corte recto a la altura de la cadera de los de delante. Miran al frente con expectación, como esperando a que alguien pase por la calle; bocas cerradas.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible
```

## Fase 2 · Escenarios (escenas completas)

Las capas (`l0`, `l1`) se piden más abajo, en la fase 5, como ediciones de cada escena completa. Lienzos calculados en [`08-zaqueo-recursos.md`](08-zaqueo-recursos.md) §4.

### FNa — Mesa de Navidad de hoy, escena completa

**Salida:** `art-inbox/hist-008/FN/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: gancho (M1) y bucle final (M9). Capas: l0 pared del fondo con el árbol y la ventana (p 0,5) · l1 mesa y sillas (p 1,0). Croma de las capas: magenta (hay árbol de Navidad).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (mesa y sillas de comedor, vajilla, copas, luces de Navidad y árbol de Navidad). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin celulares, sin pantallas, sin marcas y sin letras.
Escenario: el comedor de una casa latinoamericana de hoy, de noche, en la cena de Navidad. Una mesa de comedor larga con mantel crema y un camino de mesa rojo vino, puesta con platos blancos servidos, copas, velas encendidas y una fuente de comida en el centro. Vista desde detrás de una silla vacía, a la altura de una persona de pie y un poco desde arriba, mirando a lo largo de la mesa. La silla vacía, de madera, está en primer término, centrada en el tercio inferior del cuadro, de espaldas a la cámara; delante de ella, sobre el mantel, no hay plato: un hueco claro y vacío en la mesa, bien visible. Las demás sillas, a los lados de la mesa, tienen su plato servido, pero no hay personas. Al fondo, una pared cálida con luces de Navidad colgadas, un árbol de Navidad con luces cálidas a la derecha y una ventana con la noche azul. Luz cálida de velas y luces, con sombras profundas azuladas. Sin personas.
Paleta: crema, rojo vino, dorado cálido, madera y azul noche; el árbol en verde apagado.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1236 × 2216). Escena completa en una sola imagen
```

### FJa — Calle de Jericó, escena completa

**Salida:** `art-inbox/hist-008/FJ/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: puente (P2), conflicto (P3a, P3b) y murmuración (P6a). Capas: l0 cielo, montes y muralla lejana (p 0,3) · l1 calle, casas y palmeras (p 1,0). Croma de las capas: magenta (palmeras).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: la calle principal de Jericó antigua, por la mañana. Una calle ancha de tierra apisonada que se aleja hacia el fondo, con casas de adobe y piedra color arena y ocre de techos planos a los dos lados, algunas puertas de madera y toldos de tela sencillos, palmeras datileras detrás de las casas y, al fondo, la muralla baja de la ciudad y los montes pelados del desierto bajo un cielo claro con calima dorada. Sin personas. El centro de la calle queda despejado, desde el tercio medio hasta el borde inferior, para colocar un grupo de gente de medio cuerpo y un personaje delante. Luz de mañana cálida con sombras profundas.
Paleta: arena, ocre, terracota, azul cielo pálido y verde apagado de las palmeras.
Formato: vertical 2:3 a la mayor resolución disponible (lienzo final 1600 × 2400; mínimo 1576 × 2116). Escena completa en una sola imagen
```

### FSa — El sicómoro visto desde abajo, escena completa

**Salida:** `art-inbox/hist-008/FS/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Zaqueo trepa (P4) y su reacción en lo alto (P5b, P6b); fondo de la portada. Capas: l0 cielo (p 0,3) · l1 sicómoro y techos (p 1,0). Croma de las capas: magenta (hojas).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un sicómoro grande junto a una calle de Jericó antigua, visto desde abajo en contrapicado, por la mañana. El tronco grueso, corto y nudoso, de corteza gris parda, sube desde abajo a la izquierda y se abre en ramas anchas y bajas; una rama gruesa de corteza gris parda, sin hojas en su tramo central, cruza el cuadro en horizontal a media altura, desde el tronco hasta cerca del borde derecho. Más arriba, la copa de hojas anchas y redondeadas de verde apagado, con pequeños higos pegados a las ramas, y huecos por donde se ve el cielo claro de mañana. Abajo, en las dos esquinas, el borde de techos planos de adobe. Sin personas. El espacio por encima y por debajo de la rama horizontal queda despejado para un personaje de cuerpo entero que trepa.
Paleta: gris pardo, verde apagado, arena, azul cielo pálido y luz dorada de mañana.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1236 × 2316). Escena completa en una sola imagen
```

### FPa — La calle vista desde lo alto del árbol, escena completa

**Salida:** `art-inbox/hist-008/FP/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Jesús se detiene, mira hacia arriba y llama (P5a, P5c), visto desde donde está Zaqueo. Capas: l0 suelo y gente (p 1,0) · l1 ramas y hojas del primer término (p 1,3). Croma de las capas: magenta (hojas).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: una calle de Jericó antigua vista desde lo alto de un árbol, en picado casi cenital, por la mañana. Suelo de tierra apisonada con piedras sueltas y manchas de sombra de hojas; en el centro del cuadro, un claro despejado y bien iluminado, donde se colocará después un hombre de medio cuerpo visto desde arriba. En los bordes izquierdo y derecho, gente de Jericó vista desde arriba, cortada por el borde del cuadro: cabezas, hombros y caras sencillas que miran hacia arriba con curiosidad, con mantos y túnicas de color tierra, índigo apagado y terracota; nunca siluetas. En primer término, por arriba y por los dos lados, ramas de corteza gris parda y hojas anchas de verde apagado del sicómoro, algo más oscuras, enmarcan la vista como si se mirara desde la copa. Luz de mañana cálida que cae sobre el claro del centro.
Paleta: tierra, arena, gris pardo, verde apagado e índigo apagado, con luz dorada en el centro.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1228 × 2068). Escena completa en una sola imagen
```

### FCa — Casa de Zaqueo al atardecer, escena completa

**Salida:** `art-inbox/hist-008/FC/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Zaqueo da la mitad de sus bienes (P7) y Jesús sentado en su casa (P8). Capas: l0 lo que se ve por el arco (p 0,4) · l1 sala (p 1,0). Croma de las capas: verde (sin plantas).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior de la casa de un hombre rico de Jericó antigua, al atardecer. Sala amplia de muros de piedra encalada color crema; al fondo, un arco abierto por el que se ven un cielo de atardecer anaranjado y techos planos lejanos, sin árboles ni plantas. Tapices de lana con dibujos geométricos sencillos en rojo apagado y azul cobalto en las paredes, cojines grandes en el suelo junto a una mesa baja de madera oscura abajo a la izquierda, una lámpara de aceite de barro encendida sobre la mesa y, a la derecha, un cofre de madera con herrajes de bronce, abierto, con monedas de plata y bronce que brillan. Sin personas. Espacio libre en el centro para un hombre de pie de medio cuerpo y, junto a la mesa baja, para dos personas sentadas de medio cuerpo. Luz cálida de lámpara y de atardecer, con sombras profundas. Sin plantas ni objetos verdes.
Paleta: crema, ocre, rojo apagado, azul cobalto apagado, bronce y naranja de atardecer.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1326 × 2096). Escena completa en una sola imagen
```

## Fase 3 · Otros ángulos y la pareja de la casa

### ZQE — Zaqueo de espaldas

**Salida:** `art-inbox/hist-008/ZQ/espalda.png` · **Adjuntar:** `art-inbox/hist-008/ZQ/base.png` · **Prioridad:** A

Uso: puente (P2), en el borde de la multitud. Imagen sostenida, no se anima por cuadros.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta, mismo diseño y misma ropa, ahora visto de espaldas. Ficha: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Pose: de espaldas a la cámara, medio cuerpo con un corte recto a la altura de la cadera; la cabeza un poco levantada y girada apenas hacia la derecha, como intentando ver por encima de la gente que tiene delante; se ven la nuca, el cabello rizado, el manto ciruela sobre los hombros y un poco del perfil de la mejilla y la barba.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### MULE — La gente de Jericó de espaldas, con un hueco

**Salida:** `art-inbox/hist-008/MUL/espalda.png` · **Adjuntar:** `art-inbox/hist-008/MUL/base.png` · **Prioridad:** A

Uso: puente (P2). El hueco del centro rima con la silla vacía del gancho (match cut). Imagen sostenida.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta, mismo diseño y misma ropa, ahora vistos de espaldas. Ficha: Gente de Jericó (cuatro personas inventadas, con caras sencillas y expresivas, nunca en silueta, sin parecido con nadie real): un hombre mayor de barba gris larga, con turbante blanco roto y túnica parda; una mujer adulta con manto azul índigo apagado sobre la cabeza y túnica gris; un hombre joven de barba corta negra, con túnica mostaza apagado y faja marrón; y una mujer mayor con pañuelo terracota en la cabeza y túnica ocre. Pieles morena oliva y trigueña, variadas. Ropa sencilla, sin joyas. Paleta: tierras, arena, índigo apagado, mostaza y terracota. Nada verde.
Pose: los cuatro de espaldas a la cámara, de pie en una sola fila, medio cuerpo con un corte recto a la altura de la cadera, todos a la misma altura: dos a la izquierda y dos a la derecha, hombro con hombro, y en el centro un hueco vacío del ancho de una persona. El hombre mayor gira la cabeza de perfil y mira de reojo hacia atrás, con el ceño fruncido; se le ve la cara. Los demás miran hacia delante.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible
```

### PAR — Jesús y Zaqueo sentados en la casa

**Salida:** `art-inbox/hist-008/PAR/base.png` · **Adjuntar:** `art-inbox/hist-008/JE/base.png`, `art-inbox/hist-008/ZQ/base.png` · **Prioridad:** A

Uso: revelación (P8). En el animatic se sostiene con respiración; en el video final se anima con `PAR-S1`.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los dos de las imágenes adjuntas, con su mismo diseño y su misma ropa. Fichas: Jesús: hombre adulto de unos 30 años, piel morena oliva, cabello castaño oscuro ondulado hasta los hombros, barba corta y cuidada, mirada cálida y serena; túnica larga de lino crudo con faja marrón y manto granate apagado sobre un hombro; sandalias. Sin halo. Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Jesús, sobrio, como una persona más del relato: sin halo, sin resplandor y sin luz sobrenatural.
Pose: los dos sentados en el suelo, uno frente al otro en tres cuartos, medio cuerpo; una mesa baja de madera oscura en primer término ocupa el borde inferior de la imagen y les tapa la cintura. Jesús a la izquierda, mirando a Zaqueo con serenidad y calidez; Zaqueo a la derecha, mirando a Jesús emocionado, con la mano derecha sobre el pecho. Bocas cerradas.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

## Fase 4 · Hojas de sprites de prioridad A y el prop

### ZQ-S1 — Hoja S1 · se empina para ver (conflicto)

**Salida:** `art-inbox/hist-008/ZQ/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-008/ZQ/base.png` · **Prioridad:** A

Uso: P3a (cuadros 1–2) y P3b (cuadros 1–4).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, de frente, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. mira al frente y un poco hacia arriba, ansioso, con las cejas levantadas
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. se estira para ver por encima de alguien: estira el cuello, sube los hombros y levanta la barbilla, con esfuerzo; el corte de la cadera queda a la misma altura que en los demás cuadros
4. vuelve a su postura, frustrado: ceño fruncido, labios apretados y hombros caídos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ZQ-S2 — Hoja S2 · trepa al sicómoro

**Salida:** `art-inbox/hist-008/ZQ/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-008/ZQ/base.png` · **Prioridad:** A

Uso: P4. Cuerpo entero visto desde abajo; la rama va dibujada en la hoja para que las manos la agarren de verdad.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño, ahora de cuerpo entero y visto un poco desde abajo (contrapicado suave). Ficha: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. En cada celda hay la misma rama gruesa de sicómoro, de corteza gris parda y sin hojas, que cruza la celda en horizontal en el tercio superior, sin tocar los bordes de la celda; la rama es idéntica y está en la misma posición en todas las celdas. El mismo personaje, a la misma escala en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. cuelga de la rama agarrado con las dos manos, los pies en el aire, mirando hacia arriba con esfuerzo
2. sube una rodilla hasta la rama, apretando los labios
3. se impulsa y pasa el cuerpo por encima de la rama, apoyado sobre el vientre
4. sentado a horcajadas sobre la rama, se asoma hacia abajo con expectación
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ZQ-S3 — Hoja S3 · en lo alto: sorpresa → alegría

**Salida:** `art-inbox/hist-008/ZQ/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-008/ZQ/base.png` · **Prioridad:** A

Uso: P5b (cuadros 1–3, cuando oye su nombre) y P6b (cuadros 3–4, «bajó feliz»).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño, ahora sentado en lo alto de un árbol y visto un poco desde abajo; el árbol no se dibuja, solo el personaje. Ficha: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cintura a la misma altura en todas las celdas; mira hacia abajo, a la izquierda de la imagen. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. mira hacia abajo con curiosidad, boca cerrada
2. sorpresa: cejas muy arriba, ojos muy abiertos y boca apenas entreabierta
3. se lleva la mano derecha al pecho, incrédulo, como preguntando si es a él; boca cerrada
4. sonrisa grande de alegría con la boca cerrada; se inclina hacia delante, listo para bajar
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ZQ-S4 — Hoja S4 · da la mitad de sus bienes

**Salida:** `art-inbox/hist-008/ZQ/sprite-s4.png` · **Adjuntar:** `art-inbox/hist-008/ZQ/base.png` · **Prioridad:** A

Uso: P7.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, de frente, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. de pie y erguido, con la mano derecha sobre el pecho, emocionado y decidido
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. adelanta la mano derecha abierta, con la palma hacia arriba, en un gesto de dar; la mano izquierda baja al costado
4. sostiene la mano abierta; sonrisa generosa con los ojos brillantes
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### JE-S1 — Hoja S1 · Jesús, visto desde el árbol, se detiene, mira arriba y llama

**Salida:** `art-inbox/hist-008/JE/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-008/JE/base.png` · **Prioridad:** A

Uso: P5a (cuadros 1–4) y P5c (cuadros 5–6), sobre la escena FP.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Jesús: hombre adulto de unos 30 años, piel morena oliva, cabello castaño oscuro ondulado hasta los hombros, barba corta y cuidada, mirada cálida y serena; túnica larga de lino crudo con faja marrón y manto granate apagado sobre un hombro; sandalias. Sin halo.
Representación sobria, como una persona más del relato: sin halo, sin resplandor y sin luz sobrenatural.
Visto desde arriba, en picado: la cámara está en lo alto de un árbol y él está abajo, en la calle. Medio cuerpo, escorzado desde arriba, con un corte recto a la altura de la cadera.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, centrado, con el corte de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. camina mirando al frente: desde arriba se ven sobre todo el cabello, la frente y los hombros; el rostro apenas se ve
2. se detiene y empieza a levantar la cabeza; ya se le ven los ojos
3. mira hacia arriba, directo a la cámara, con el rostro completo, sereno y cálido
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
5. sonríe con calidez y levanta la mano derecha con la palma hacia arriba, llamando con un gesto suave
6. mantiene la mano alzada y la sonrisa, mirando a la cámara
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MUL-S1 — Hoja S1 · la gente mira de reojo y murmura

**Salida:** `art-inbox/hist-008/MUL/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-008/MUL/base.png` · **Prioridad:** A

Uso: P3a (cuadro 1, «despreciado por todos») y P6a (cuadros 2–4, «Todos murmuraban»).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño ni su colocación. Ficha: Gente de Jericó (cuatro personas inventadas, con caras sencillas y expresivas, nunca en silueta, sin parecido con nadie real): un hombre mayor de barba gris larga, con turbante blanco roto y túnica parda; una mujer adulta con manto azul índigo apagado sobre la cabeza y túnica gris; un hombre joven de barba corta negra, con túnica mostaza apagado y faja marrón; y una mujer mayor con pañuelo terracota en la cabeza y túnica ocre. Pieles morena oliva y trigueña, variadas. Ropa sencilla, sin joyas. Paleta: tierras, arena, índigo apagado, mostaza y terracota. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), como la imagen adjunta. Los cuatro personajes en cada celda, en las mismas dos filas escalonadas de la imagen adjunta, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con el corte de la cadera de los de delante a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. los cuatro miran de reojo hacia el lado izquierdo de la imagen, con desaprobación y el ceño fruncido
2. la mujer del manto índigo se tapa la boca con la mano y le cuchichea al oído al hombre mayor; los otros dos siguen mirando hacia el lado izquierdo de la imagen
3. el hombre joven y la mujer mayor señalan con el dedo hacia el lado izquierdo de la imagen, molestos
4. el hombre mayor niega con la cabeza y cruza los brazos; los demás murmuran entre sí con disgusto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO — Hoja de la mano que pone un plato (escena moderna)

**Salida:** `art-inbox/hist-008/PROPS/mano-plato.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: bucle final (M9), sobre la mesa de Navidad, frente a la silla vacía. El cuadro 4 deja el plato solo, ya puesto.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es un detalle de una escena actual, así que aquí sí se permiten una manga de suéter de hoy y una vajilla moderna. Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin celulares, sin pantallas, sin marcas y sin letras.
Prop: la mano derecha de una persona adulta, de piel morena clara, con la manga de un suéter color rojo vino, que pone un plato llano blanco de cerámica con un borde dorado fino, vacío y limpio, sobre una mesa. Vista desde arriba en tres cuartos, como mira una mesa una persona de pie. No se dibujan la mesa ni el mantel: solo la mano, la manga y el plato. Luz cálida de velas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano y el mismo plato, a la misma escala en todas las celdas. En los cuadros 3 y 4 el plato está apoyado exactamente en la misma posición, en la mitad inferior de la celda. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la mano entra desde arriba a la derecha sosteniendo el plato, todavía en alto
2. el plato baja, casi apoyado, un poco por encima de su posición final
3. el plato queda apoyado en su posición final; la mano todavía lo sostiene por el borde
4. la mano ya no está: solo queda el plato, apoyado en la misma posición que en el cuadro 3
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 5 · Capas de fondo (ediciones de las escenas completas)

Estas imágenes son **ediciones**: adjunta la escena completa indicada y envía el prompt tal cual. No llevan la Dirección común.

### FNb — FN capa lejana (opaca)

**Salida:** `art-inbox/hist-008/FN/l0.png` · **Adjuntar:** `art-inbox/hist-008/FN/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina la mesa, el mantel, la vajilla, las velas, la fuente de comida y todas las sillas, también la silla vacía. Pinta solo lo que quedaría detrás: la pared del fondo con las luces de Navidad, el árbol de Navidad, la ventana con la noche y el suelo del comedor, extendidos a todo el lienzo hasta el borde inferior, sin huecos.
Entrega una sola imagen, sin texto.
```

### FNc — FN mesa y sillas

**Salida:** `art-inbox/hist-008/FN/l1.png` · **Adjuntar:** `art-inbox/hist-008/FN/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: la pared del fondo, las luces colgadas, el árbol de Navidad y la ventana se sustituyen por magenta liso #FF00FF. La mesa, el mantel, la vajilla, las velas, la fuente de comida, las sillas y la silla vacía quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FJb — FJ capa lejana (opaca)

**Salida:** `art-inbox/hist-008/FJ/l0.png` · **Adjuntar:** `art-inbox/hist-008/FJ/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina la calle, las casas, las puertas, los toldos y las palmeras. Pinta solo lo que quedaría detrás: el cielo con la calima, los montes lejanos y la muralla baja del fondo, y debajo de ellos más muralla y tierra lejana hasta el borde inferior. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

### FJc — FJ calle, casas y palmeras

**Salida:** `art-inbox/hist-008/FJ/l1.png` · **Adjuntar:** `art-inbox/hist-008/FJ/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo, los montes lejanos y la muralla del fondo se sustituyen por magenta liso #FF00FF. La calle, las casas, las puertas, los toldos y las palmeras quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FSb — FS capa lejana (opaca)

**Salida:** `art-inbox/hist-008/FS/l0.png` · **Adjuntar:** `art-inbox/hist-008/FS/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina el sicómoro entero (tronco, ramas, hojas e higos) y los techos de las esquinas. Pinta solo el cielo claro de mañana con su calima dorada, extendido a todo el lienzo, de borde a borde, sin huecos.
Entrega una sola imagen, sin texto.
```

### FSc — FS sicómoro y techos

**Salida:** `art-inbox/hist-008/FS/l1.png` · **Adjuntar:** `art-inbox/hist-008/FS/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: todo el cielo, también el que se ve entre las hojas, se sustituye por magenta liso #FF00FF. El tronco, las ramas, la rama horizontal, las hojas, los higos y los techos quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FPb — FP suelo y gente (opaca)

**Salida:** `art-inbox/hist-008/FP/l0.png` · **Adjuntar:** `art-inbox/hist-008/FP/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina las ramas y las hojas del sicómoro que enmarcan la vista en primer término. Pinta lo que quedaría detrás: el suelo de tierra con sus piedras y sombras y la gente de los bordes, extendidos a todo el lienzo, sin huecos. El claro del centro queda igual.
Entrega una sola imagen, sin texto.
```

### FPc — FP ramas y hojas de primer término

**Salida:** `art-inbox/hist-008/FP/l1.png` · **Adjuntar:** `art-inbox/hist-008/FP/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el suelo, el claro del centro y la gente de los bordes se sustituyen por magenta liso #FF00FF. Las ramas y las hojas del sicómoro del primer término quedan idénticas.
Entrega una sola imagen, sin texto.
```

### FCb — FC capa lejana (opaca)

**Salida:** `art-inbox/hist-008/FC/l0.png` · **Adjuntar:** `art-inbox/hist-008/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina toda la sala (muros, arco, tapices, cojines, mesa, lámpara y cofre). Pinta solo lo que se ve por el arco: el cielo de atardecer anaranjado y los techos planos lejanos, extendidos a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FCc — FC sala

**Salida:** `art-inbox/hist-008/FC/l1.png` · **Adjuntar:** `art-inbox/hist-008/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: lo que se ve a través del arco (el cielo y los techos lejanos) se sustituye por verde liso #00FF00. Toda la sala queda idéntica.
Entrega una sola imagen, sin texto.
```

## Fase 6 · Hoja de prioridad B y portada

### PAR-S1 — Hoja S1 · Jesús y Zaqueo en la casa

**Salida:** `art-inbox/hist-008/PAR/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-008/PAR/base.png` · **Prioridad:** B

Uso: P8.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño ni su colocación. Fichas: Jesús: hombre adulto de unos 30 años, piel morena oliva, cabello castaño oscuro ondulado hasta los hombros, barba corta y cuidada, mirada cálida y serena; túnica larga de lino crudo con faja marrón y manto granate apagado sobre un hombro; sandalias. Sin halo. Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
Jesús, sobrio, como una persona más del relato: sin halo, sin resplandor y sin luz sobrenatural.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los dos personajes en cada celda, sentados uno frente al otro en tres cuartos como en la imagen adjunta (Jesús a la izquierda, Zaqueo a la derecha), con la misma mesa baja en primer término en el borde inferior, a la misma escala y en la misma posición en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Bocas cerradas en todos los cuadros.
Cuadros:
1. Jesús mira a Zaqueo con serenidad; Zaqueo lo mira emocionado, con la mano derecha en el pecho
2. igual al cuadro 1 con los ojos de los dos cerrados (parpadeo)
3. Jesús sonríe con calidez y asiente apenas; Zaqueo baja la mirada, conmovido, con los ojos húmedos
4. Zaqueo levanta la mirada y sonríe con alegría; Jesús mantiene la sonrisa
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### COVER — Portada guía

**Salida:** `art-inbox/hist-008/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-008/ZQ/base.png`, `art-inbox/hist-008/FS/full.png` · **Prioridad:** C

Ilustración completa, sin croma. La portada final (título y símbolo oficial de Ismael) se compone después en Remotion; no se genera texto dentro del arte.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Portada guía vertical: Zaqueo, el hombre de la primera imagen adjunta, con su mismo diseño y su misma ropa, sentado en una rama gruesa del sicómoro de la segunda imagen adjunta, de medio cuerpo, en el tercio inferior del cuadro, visto un poco desde abajo; se asoma entre las hojas anchas y mira hacia abajo a la izquierda con asombro y esperanza, mientras la luz cálida de la mañana le ilumina la cara. Ficha: Zaqueo: hombre adulto de unos 40–45 años, bajo de estatura y algo robusto, con proporciones normales de adulto, sin rasgos caricaturescos ni exagerados; piel morena oliva, rostro redondeado, barba negra corta y bien recortada, cabello negro rizado y corto con entradas, cejas espesas y ojos oscuros vivos. Ropa rica: túnica larga azul cobalto profundo con bordado dorado en el cuello y los puños, faja ancha color mostaza dorada, manto corto color ciruela sobre los hombros, un anillo de oro en la mano derecha y sandalias de cuero. Paleta: azul cobalto, dorado, ciruela y piel cálida. Nada verde.
El tercio superior del cuadro queda despejado, solo con cielo claro y algunas hojas en los bordes, para el título. Una sola imagen, sin zona de croma. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible
```

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-008/<carpeta>/`. Destinos en `public/assets/`. Para el animatic sin capas, el comando `layers` con solo `full.png` deja la escena escalada (`<escenario>-full-reference.png`) como placa fija.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| FN | `FN/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-008-mesa-navidad/` | `python tools/ismv_prep.py layers art-inbox/hist-008/FN public/assets/backgrounds/hist-008-mesa-navidad --size 1440x2560 --depths 0.5,1` |
| FJ | `FJ/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-008-calle-jerico/` | `python tools/ismv_prep.py layers art-inbox/hist-008/FJ public/assets/backgrounds/hist-008-calle-jerico --size 1600x2400 --depths 0.3,1` |
| FS | `FS/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-008-sicomoro/` | `python tools/ismv_prep.py layers art-inbox/hist-008/FS public/assets/backgrounds/hist-008-sicomoro --size 1440x2560 --depths 0.3,1` |
| FP | `FP/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-008-desde-el-arbol/` | `python tools/ismv_prep.py layers art-inbox/hist-008/FP public/assets/backgrounds/hist-008-desde-el-arbol --size 1440x2560 --depths 1,1.3` |
| FC | `FC/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-008-casa-zaqueo/` | `python tools/ismv_prep.py layers art-inbox/hist-008/FC public/assets/backgrounds/hist-008-casa-zaqueo --size 1440x2560 --depths 0.4,1` |
| ZQ | `ZQ/base.png` | `characters/hist-008/zaqueo/` | `python tools/ismv_prep.py key art-inbox/hist-008/ZQ/base.png --out public/assets/characters/hist-008/zaqueo` |
| ZQE | `ZQ/espalda.png` | `characters/hist-008/zaqueo/` | `python tools/ismv_prep.py key art-inbox/hist-008/ZQ/espalda.png --out public/assets/characters/hist-008/zaqueo` |
| JE | `JE/base.png` | `characters/hist-008/jesus/` | `python tools/ismv_prep.py key art-inbox/hist-008/JE/base.png --out public/assets/characters/hist-008/jesus` |
| MUL | `MUL/base.png` | `characters/hist-008/multitud/` | `python tools/ismv_prep.py key art-inbox/hist-008/MUL/base.png --out public/assets/characters/hist-008/multitud` |
| MULE | `MUL/espalda.png` | `characters/hist-008/multitud/` | `python tools/ismv_prep.py key art-inbox/hist-008/MUL/espalda.png --out public/assets/characters/hist-008/multitud` |
| PAR | `PAR/base.png` | `characters/hist-008/jesus-zaqueo/` | `python tools/ismv_prep.py key art-inbox/hist-008/PAR/base.png --out public/assets/characters/hist-008/jesus-zaqueo` |
| ZQ-S1 | `ZQ/sprite-s1.png` | `characters/hist-008/zaqueo/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/ZQ/sprite-s1.png public/assets/characters/hist-008/zaqueo/s1 --grid 2x2 --names ansioso,parpadeo,empina,frustrado` |
| ZQ-S2 | `ZQ/sprite-s2.png` | `characters/hist-008/zaqueo/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/ZQ/sprite-s2.png public/assets/characters/hist-008/zaqueo/s2 --grid 2x2 --names cuelga,rodilla,impulsa,sentado` |
| ZQ-S3 | `ZQ/sprite-s3.png` | `characters/hist-008/zaqueo/s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/ZQ/sprite-s3.png public/assets/characters/hist-008/zaqueo/s3 --grid 2x2 --names mira,sorpresa,yo,alegria` |
| ZQ-S4 | `ZQ/sprite-s4.png` | `characters/hist-008/zaqueo/s4/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/ZQ/sprite-s4.png public/assets/characters/hist-008/zaqueo/s4 --grid 2x2 --names pecho,parpadeo,abre,da` |
| JE-S1 | `JE/sprite-s1.png` | `characters/hist-008/jesus/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/JE/sprite-s1.png public/assets/characters/hist-008/jesus/s1 --grid 3x2 --names camina,levanta,mira,parpadeo,llama,sostiene` |
| MUL-S1 | `MUL/sprite-s1.png` | `characters/hist-008/multitud/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/MUL/sprite-s1.png public/assets/characters/hist-008/multitud/s1 --grid 2x2 --names reojo,cuchichean,senalan,niegan` |
| PAR-S1 | `PAR/sprite-s1.png` | `characters/hist-008/jesus-zaqueo/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/PAR/sprite-s1.png public/assets/characters/hist-008/jesus-zaqueo/s1 --grid 2x2 --names miran,parpadeo,asiente,sonrien` |
| MANO | `PROPS/mano-plato.png` | `props/hist-008/mano-plato/` | `python tools/ismv_prep.py sprites art-inbox/hist-008/PROPS/mano-plato.png public/assets/props/hist-008/mano-plato --grid 2x2 --names entra,baja,apoya,plato` |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/zaqueo/` | Sin preproducción: guía; la portada final se compone en Remotion con «Lucas 19», el título y el símbolo oficial |

Cuando la persona apruebe el lote, el siguiente paso es `$ismv-preproduccion HIST-008`.
