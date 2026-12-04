# HIST-018 · Prompts en orden de creación

> **Guion v1 aprobado por la persona el 2026-12-03 («Apruebo el guion»).**

**Historia:** [`18-los-ciegos-y-el-elefante.md`](18-los-ciegos-y-el-elefante.md) · **Checklist:** [`18-los-ciegos-y-el-elefante-recursos.md`](18-los-ciegos-y-el-elefante-recursos.md) · **Voz:** [`18-los-ciegos-y-el-elefante-voz.md`](18-los-ciegos-y-el-elefante-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea bíblica)

**Versión 1 (2026-12-03), formato v2.** Eco (Reel y Short) con la fábula de los seis ciegos como gancho y 1 Co 13:9-12 como historia bíblica. Cada movimiento es una **hoja de sprites** y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Los prompts producen piezas para revisar, no arte aprobado. **25 imágenes:** 17 de prioridad A, 7 de B y 1 de C. No hay pantallas de la app. Todo es nuevo: los personajes de esta historia no existen en la biblioteca.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes HIST-018`) lo recorra solo, de corrido y sin detenerse:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen. Las bases (filas 1 a 6) van primero porque otras filas las adjuntan.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin añadir ni quitar nada.
3. **Salida:** guarda el PNG en la ruta indicada, relativa a la raíz del repositorio. Crea la carpeta si no existe.
4. **Adjuntar:** adjunta solo las imágenes de esa línea, ya generadas en este lote. Si una fila dice «nada», no adjuntes ninguna imagen. No adjuntes imágenes de `public/assets/concepts/` ni de otros episodios.
5. **Sin pausas:** no hay aprobaciones intermedias. La persona aprueba todo el lote al final.
6. **No sobrescribas:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toques la anterior.
7. **No generes** voz, música ni efectos.
8. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites, si el generador puede ampliar, amplía ×2.
9. **Revisión rápida antes de guardar:** fondo de croma liso (verde `#00FF00`; magenta `#FF00FF` solo en las ediciones `SABANAc` y `CORINTOc`), sin texto, letras, números ni logotipos (el papiro y el espejo no llevan signos); en una hoja, la cuadrícula pedida, cada figura completa dentro de su celda, a la misma escala y en la misma posición; **los ciegos con los ojos cerrados, rostros distintos entre sí y sin caricatura**; cada ciego con el mismo rostro y ropa de su base; **la hoja de un ciego no dibuja el elefante** (solo el gesto de la mano); el elefante completo y legible en su base, sin adornos; en una capa, el mismo encuadre que su escena completa. Si falla claramente, regenera hasta dos veces; si sigue fallando, guarda el mejor intento y anótalo en `art-inbox/hist-018/_artes-log.md`.

## Reglas de generación

- **Dirección común:** todo prompt de generación (bases, escenas completas, hojas de sprites y portada) empieza con la «Base común para prompts de diseño» bíblica, copiada literalmente. Las **ediciones** (filas 18 a 24) no la llevan: el estilo ya viene en la imagen adjunta.
- **Fichas fijas** de los seis ciegos, de Pablo y del elefante, repetidas idénticas en cada prompt donde aparecen (ver [`18-los-ciegos-y-el-elefante-recursos.md`](18-los-ciegos-y-el-elefante-recursos.md#2-fichas-de-personaje)). Ninguna usa verde.
- **Croma:** verde liso `#00FF00` para personajes y props; magenta `#FF00FF` solo en las dos ediciones que recortan el cielo y el fondo de un escenario (`SABANAc`, `CORINTOc`). Las escenas completas no llevan croma.
- **Hojas de sprites:** celdas iguales leídas de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2 en vertical 2:3 (celdas 2:3); la hoja de los seis ciegos es 2 × 2 en cuadrado 1:1 (celdas 1:1). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto; la luz no cambia entre cuadros (la luz de la lámpara de Pablo y el atardecer se agregan en la animación).
- **Narrador único:** nadie habla en cuadro. Los ciegos y Pablo tienen la boca cerrada en todos los cuadros; la discusión se ve solo en los gestos, y las citas las dice el narrador.
- **Lo que tocan los ciegos no se dibuja** en sus hojas: solo el gesto de la mano y del cuerpo. En Remotion se colocan sobre el elefante (que es una pieza aparte) alineando la mano con la pata, la trompa o el colmillo.
- **Ciegos con dignidad:** ojos cerrados, rostros distintos, ropa sencilla de colores terrosos; sin bastones, vendas, turbantes ni rasgos de caricatura, y sin referencia a ningún pueblo o religión concretos.
- **Pablo:** la Biblia no lo describe; la ficha es una decisión de arte (ver recursos §2). Nadie del lote se parece a personajes de otros episodios.

## Lista de generación

Con las filas **A** y la voz se arma el animatic (las escenas completas sirven como placas fijas con push-in). La **B** añade las capas para el parallax y tres detalles nítidos del elefante para los primeros planos. La **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|

| 1 | CIEGO-A | `art-inbox/hist-018/CIEGOS/a-base.png` | nada | A |
| 2 | CIEGO-B | `art-inbox/hist-018/CIEGOS/b-base.png` | `art-inbox/hist-018/CIEGOS/a-base.png` (solo para igualar el estilo del trazo; el rostro y la ropa son distintos) | A |
| 3 | CIEGO-C | `art-inbox/hist-018/CIEGOS/c-base.png` | `art-inbox/hist-018/CIEGOS/a-base.png` (solo para igualar el estilo del trazo; el rostro y la ropa son distintos) | A |
| 4 | PABLO | `art-inbox/hist-018/PABLO/base.png` | nada | A |
| 5 | GRUPO | `art-inbox/hist-018/CIEGOS/grupo-base.png` | `art-inbox/hist-018/CIEGOS/a-base.png`, `art-inbox/hist-018/CIEGOS/b-base.png`, `art-inbox/hist-018/CIEGOS/c-base.png` | A |
| 6 | ELEFANTE | `art-inbox/hist-018/ELEFANTE/base.png` | nada | A |
| 7 | SABANA | `art-inbox/hist-018/SABANA/full.png` | nada | A |
| 8 | CORINTO | `art-inbox/hist-018/CORINTO/full.png` | nada | A |
| 9 | PABLOCUARTO | `art-inbox/hist-018/CUARTO/full.png` | nada | A |
| 10 | CIEGO-A-S1 | `art-inbox/hist-018/CIEGOS/a-sprite-s1.png` | `art-inbox/hist-018/CIEGOS/a-base.png` | A |
| 11 | CIEGO-B-S1 | `art-inbox/hist-018/CIEGOS/b-sprite-s1.png` | `art-inbox/hist-018/CIEGOS/b-base.png` | A |
| 12 | CIEGO-C-S1 | `art-inbox/hist-018/CIEGOS/c-sprite-s1.png` | `art-inbox/hist-018/CIEGOS/c-base.png` | A |
| 13 | GRUPO-S1 | `art-inbox/hist-018/CIEGOS/grupo-sprite-s1.png` | `art-inbox/hist-018/CIEGOS/grupo-base.png` | A |
| 14 | PABLO-S1 | `art-inbox/hist-018/PABLO/sprite-s1.png` | `art-inbox/hist-018/PABLO/base.png` | A |
| 15 | PABLO-S2 | `art-inbox/hist-018/PABLO/sprite-s2.png` | `art-inbox/hist-018/PABLO/base.png` | A |
| 16 | CARTA | `art-inbox/hist-018/CARTA/full.png` | nada | A |
| 17 | ESPEJO-S1 | `art-inbox/hist-018/PABLO/espejo-sprite-s1.png` | `art-inbox/hist-018/PABLO/base.png` | A |
| 18 | SABANAb | `art-inbox/hist-018/SABANA/l0.png` | `art-inbox/hist-018/SABANA/full.png` | B |
| 19 | SABANAc | `art-inbox/hist-018/SABANA/l1.png` | `art-inbox/hist-018/SABANA/full.png` | B |
| 20 | CORINTOb | `art-inbox/hist-018/CORINTO/l0.png` | `art-inbox/hist-018/CORINTO/full.png` | B |
| 21 | CORINTOc | `art-inbox/hist-018/CORINTO/l1.png` | `art-inbox/hist-018/CORINTO/full.png` | B |
| 22 | ELE-PATA | `art-inbox/hist-018/ELEFANTE/pata.png` | `art-inbox/hist-018/ELEFANTE/base.png` | B |
| 23 | ELE-TROMPA | `art-inbox/hist-018/ELEFANTE/trompa.png` | `art-inbox/hist-018/ELEFANTE/base.png` | B |
| 24 | ELE-COLMILLO | `art-inbox/hist-018/ELEFANTE/colmillo.png` | `art-inbox/hist-018/ELEFANTE/base.png` | B |
| 25 | COVER | `art-inbox/hist-018/COVER/cover-guia.png` | `art-inbox/hist-018/CIEGOS/a-base.png`, `art-inbox/hist-018/ELEFANTE/base.png` | C |

**No requieren prompt:** los textos en pantalla (título, «Fábula de los seis ciegos», «1 Corintios», referencias y frase remate), la escritura sobre el papiro, el polvo, la luz y el destello (Remotion); el símbolo de Ismael (existe); el sting; la voz (la graba la persona), la música y los efectos. El **«plano vacío del desierto»** del tramo 8 reutiliza `SABANA` sin figuras.

Sin la prioridad B, el animatic usa `SABANA/full.png` y `CORINTO/full.png` como placas fijas con push-in (sin parallax) y acerca el elefante completo con zoom en lugar de los detalles `ELE-…`. No se sustituye nada con imágenes inventadas.

---


## Fase 1 · Bases de personaje

### CIEGO-A — Base del Ciego A (el del árbol)

**Salida:** `art-inbox/hist-018/CIEGOS/a-base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Ciego A: hombre mayor de complexión robusta, de unos sesenta años, piel morena, cabello y barba cortos y blancos, rostro amable y arrugado, ojos cerrados con los párpados hundidos; túnica de lino crudo color terracota apagado con un cinturón de cuerda y un manto corto color arena sobre los hombros; sandalias.
Pose: de pie, cuerpo entero, en tres cuartos, girado levemente hacia la derecha del cuadro, el rostro algo levantado como quien escucha; los brazos sueltos a los lados, las palmas relajadas; expresión serena y curiosa, labios cerrados. Personaje de diseño de referencia: rasgos claros y fáciles de repetir.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### CIEGO-B — Base del Ciego B (el de la serpiente)

**Salida:** `art-inbox/hist-018/CIEGOS/b-base.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/a-base.png` (solo para igualar el estilo del trazo; el rostro y la ropa son distintos) · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Ciego B: hombre delgado de unos cuarenta años, piel morena clara, cabello negro corto y bigote fino, rostro alargado y atento, ojos cerrados; túnica larga de lino gris azulado apagado con un cinturón de tela oscura; sandalias. No se parece al Ciego A de la imagen adjunta: solo comparte el estilo de dibujo.
Pose: de pie, cuerpo entero, en tres cuartos, girado levemente hacia la derecha del cuadro, el rostro algo levantado como quien escucha; los brazos sueltos a los lados, las palmas relajadas; expresión atenta, labios cerrados. Personaje de diseño de referencia: rasgos claros y fáciles de repetir.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### CIEGO-C — Base del Ciego C (el de la lanza)

**Salida:** `art-inbox/hist-018/CIEGOS/c-base.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/a-base.png` (solo para igualar el estilo del trazo; el rostro y la ropa son distintos) · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Ciego C: hombre joven y alto, de unos veinticinco años, piel morena oscura, cabello negro rizado muy corto, sin barba, rostro franco, ojos cerrados; túnica de lino color ocre mostaza apagado con un manto marrón tostado sobre un hombro; sandalias. No se parece al Ciego A de la imagen adjunta: solo comparte el estilo de dibujo.
Pose: de pie, cuerpo entero, en tres cuartos, girado levemente hacia la derecha del cuadro, el rostro algo levantado como quien escucha; los brazos sueltos a los lados, las palmas relajadas; expresión franca y decidida, labios cerrados. Personaje de diseño de referencia: rasgos claros y fáciles de repetir.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### PABLO — Base de Pablo (sentado ante la mesa, escribiendo)

**Salida:** `art-inbox/hist-018/PABLO/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Pablo: hombre de unos cincuenta años, complexión delgada y firme, rostro curtido y sereno, nariz recta, ojos oscuros y atentos, frente amplia con entradas, cabello corto gris oscuro y barba corta gris, piel morena clara; túnica de lino crudo con un manto marrón tierra sobre los hombros; manos fuertes de artesano.
Pose: sentado detrás de una mesa baja de madera clara, en tres cuartos, girado levemente hacia la izquierda del cuadro; se ve de la cabeza al borde de la mesa y la mesa completa en la parte inferior. Sobre la mesa: una hoja de papiro en blanco, un tintero de barro y una lámpara de aceite pequeña encendida a la derecha. La mano derecha sostiene una pluma de caña apoyada sobre el papiro, a punto de escribir; la mirada baja hacia el papiro; expresión serena y concentrada, labios cerrados. La luz cálida de la lámpara ilumina el rostro desde abajo a la derecha. Personaje de diseño de referencia: rasgos claros y fáciles de repetir. El papiro va completamente en blanco, sin signos ni letras.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### GRUPO — Base de los seis ciegos juntos

**Salida:** `art-inbox/hist-018/CIEGOS/grupo-base.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/a-base.png`, `art-inbox/hist-018/CIEGOS/b-base.png`, `art-inbox/hist-018/CIEGOS/c-base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: seis hombres ciegos, de pie en fila, de izquierda a derecha: el primero es el Ciego A, el segundo el Ciego B y el tercero el Ciego C, iguales a las tres imágenes adjuntas (no cambies su rostro, cabello, ropa ni colores); después los tres nuevos. Fichas: Ciego A: hombre mayor de complexión robusta, de unos sesenta años, piel morena, cabello y barba cortos y blancos, rostro amable y arrugado, ojos cerrados con los párpados hundidos; túnica de lino crudo color terracota apagado con un cinturón de cuerda y un manto corto color arena sobre los hombros; sandalias. Ciego B: hombre delgado de unos cuarenta años, piel morena clara, cabello negro corto y bigote fino, rostro alargado y atento, ojos cerrados; túnica larga de lino gris azulado apagado con un cinturón de tela oscura; sandalias. Ciego C: hombre joven y alto, de unos veinticinco años, piel morena oscura, cabello negro rizado muy corto, sin barba, rostro franco, ojos cerrados; túnica de lino color ocre mostaza apagado con un manto marrón tostado sobre un hombro; sandalias. Ciego D: hombre calvo de unos cincuenta años, barba negra espesa, piel morena clara, ojos cerrados; túnica de lino color chocolate apagado con un cinturón claro; sandalias. Ciego E: hombre de unos cincuenta y cinco años, cabello gris largo recogido en una coleta, piel morena, rostro afilado, ojos cerrados; túnica de lino color crema con un manto rojo ladrillo apagado; sandalias. Ciego F: hombre bajo y rechoncho de unos cuarenta y cinco años, cabello oscuro rizado, barba corta, piel morena clara, ojos cerrados; túnica de lino gris humo con un cinturón de cuerda; sandalias.
Pose: los seis de pie, cuerpo entero, muy juntos y de frente a la cámara, con los brazos sueltos y el rostro levemente levantado; todos con una expresión de curiosidad tranquila, labios cerrados; las seis figuras completas, sin que ninguna tape el rostro de otra. Personajes de diseño de referencia: rasgos claros y distintos entre sí.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: horizontal 3:2 a la mayor resolución disponible; si el generador no la ofrece, cuadrado 1:1.
```

### ELEFANTE — Base del elefante (cuerpo entero, de perfil)

**Salida:** `art-inbox/hist-018/ELEFANTE/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Elefante asiático macho adulto, calmo y majestuoso: piel gris cálida con arrugas y tonos pardos, orejas medianas, dos colmillos de marfil cortos y curvados hacia arriba, ojos pequeños y serenos, una cola con un mechón corto, la trompa relajada, colgando y curvándose suavemente. Sin adornos, sin pintura, sin mantas ni monturas, sin parecido con elefantes de películas conocidas.
Pose: de perfil, cuerpo entero y las cuatro patas visibles, mirando hacia la izquierda del cuadro, de pie y quieto, con la cabeza ligeramente baja; ocupa casi todo el ancho de la imagen, con un margen pequeño de croma alrededor. Luz cálida dorada de atardecer desde la derecha, con sombras suaves azul violáceo en el vientre y bajo las patas. Personaje de diseño de referencia: debe verse completo y legible; las patas, la trompa y los colmillos deben quedar claros para ampliarlos después.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 2 · Escenas completas

Lienzos calculados en [`18-los-ciegos-y-el-elefante-recursos.md`](18-los-ciegos-y-el-elefante-recursos.md#4-lienzo-de-los-fondos). Las capas son ediciones de su escena completa.

### SABANA — SABANA escena completa · claro de tierra seca al atardecer

**Salida:** `art-inbox/hist-018/SABANA/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un claro amplio de tierra seca y arena rojiza al atardecer, sin personas ni animales. El suelo ocupa el tercio inferior, liso y despejado en el centro, para que pisen figuras y un elefante grande. A lo lejos, a la derecha, una sola acacia de copa plana, seca y baja, y colinas bajas en el horizonte; unas pocas piedras y matas secas de tonos ocre y olivo apagado cerca de los bordes. Cielo amplio de atardecer, ámbar y rosa pálido hacia el horizonte, azul violáceo arriba. Luz cálida dorada baja desde la derecha, con sombras largas suaves hacia la izquierda. Nada de agua, edificios ni caminos. Ninguna marca, letra ni objeto moderno.
Paleta: ocre, ámbar, terracota, rosa pálido, olivo apagado y azul violáceo.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560). Escena completa en una sola imagen.
```

### CORINTO — CORINTO escena completa · la plaza dividida

**Salida:** `art-inbox/hist-018/CORINTO/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: la plaza principal de una ciudad griega del siglo I (Corinto) a media tarde: suelo de losas de piedra clara, una columnata baja con arcos sencillos y columnas de piedra detrás, y un edificio de piedra al fondo, con un cielo claro de tarde. En el plano medio, cuatro grupos pequeños de hombres separados entre sí, de pie y de espaldas o de perfil, cada uno de ellos vuelto hacia su propio grupo y dándole la espalda a los otros, gesticulando con los brazos como en una discusión: dos o tres hombres por grupo, con túnicas sencillas de lino en colores apagados distintos; caras sencillas y poco detalladas. Sin soldados, sin mujeres ni niños, sin carteles, letras, estatuas con rostro detallado ni objetos modernos. El centro de la plaza queda libre, con espacio para un paneo. Luz cálida y dorada desde la izquierda, con sombras suaves azul violáceo.
Paleta: piedra clara, crema, ocre, terracota apagado, azul cielo pálido y tonos de lino.
Formato: vertical 3:4 a la mayor resolución disponible (lienzo final 1680 × 2240). Escena completa en una sola imagen.
```

### PABLOCUARTO — PABLOCUARTO escena completa · el cuarto donde Pablo escribe

**Salida:** `art-inbox/hist-018/CUARTO/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un cuarto sencillo de piedra y adobe de noche, visto de frente, sin personas: una pared de adobe color arena con una ventana pequeña y estrecha arriba a la izquierda que deja ver un cielo azul noche con una estrella; a la derecha, un estante de madera clavado a la pared con tres rollos de papiro y una vasija de barro; en el suelo, una estera de junco; en el centro, un espacio de pared lisa y suelo despejado, de ancho suficiente para una mesa baja con un hombre sentado (no la dibujes). Un haz suave de luz azul de luna entra por la ventana y cae sobre el suelo; el resto del cuarto se ve en penumbra cálida de ámbar, como si hubiera una lámpara de aceite fuera del cuadro, al centro. Sin letras, signos ni objetos modernos.
Paleta: arena, ocre, marrón tierra, ámbar y azul noche.
Formato: vertical 3:4 a la mayor resolución disponible (lienzo final 1680 × 2240). Escena completa en una sola imagen.
```

## Fase 3 · Hojas de sprites y props

### CIEGO-A-S1 — Hoja S1 del Ciego A · «un árbol» (tantea → toca → abraza → asiente)

**Salida:** `art-inbox/hist-018/CIEGOS/a-sprite-s1.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/a-base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Ciego A: hombre mayor de complexión robusta, de unos sesenta años, piel morena, cabello y barba cortos y blancos, rostro amable y arrugado, ojos cerrados con los párpados hundidos; túnica de lino crudo color terracota apagado con un cinturón de cuerda y un manto corto color arena sobre los hombros; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, centrado, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Ojos cerrados y labios cerrados en todos los cuadros.
Importante: lo que toca el personaje no se dibuja; solo se ve el gesto de la mano y del cuerpo, para colocarlo después sobre otra imagen.
Cuadros:
1. igual a la imagen adjunta, pero con el brazo derecho adelantado, la palma hacia abajo y los dedos extendidos, tanteando el aire hacia la derecha del cuadro; el pie derecho adelante
2. la palma derecha apoyada hacia delante, a la altura del pecho, contra una superficie invisible a su derecha; el cuerpo inclinado un poco hacia ella (no dibujes ningún objeto ni animal)
3. las dos manos apoyadas contra esa superficie invisible, una más arriba que la otra, como abrazando un tronco; la cabeza ladeada, con una expresión de certeza y asombro
4. igual al cuadro 3 con la cabeza inclinada hacia delante en un gesto de asentir, satisfecho, con una sonrisa serena de labios cerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### CIEGO-B-S1 — Hoja S1 del Ciego B · «una serpiente» (tantea → agarra → sigue → asiente)

**Salida:** `art-inbox/hist-018/CIEGOS/b-sprite-s1.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/b-base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Ciego B: hombre delgado de unos cuarenta años, piel morena clara, cabello negro corto y bigote fino, rostro alargado y atento, ojos cerrados; túnica larga de lino gris azulado apagado con un cinturón de tela oscura; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, centrado, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Ojos cerrados y labios cerrados en todos los cuadros.
Importante: lo que toca el personaje no se dibuja; solo se ve el gesto de la mano y del cuerpo, para colocarlo después sobre otra imagen.
Cuadros:
1. igual a la imagen adjunta, pero con el brazo derecho adelantado a la altura de la cintura, la palma hacia un lado y los dedos extendidos, tanteando el aire hacia la derecha del cuadro
2. la mano derecha se cierra suavemente alrededor de algo largo y blando que cuelga delante de él, a la altura de la cintura (no dibujes nada); la cabeza levemente echada hacia atrás, sorprendida
3. la mano sigue ese algo imaginario hacia abajo en una curva ondulante, con el cuerpo inclinado hacia delante y una expresión de asombro y cautela
4. igual al cuadro 2 con un gesto firme de asentir: el mentón hacia abajo, convencido, labios cerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### CIEGO-C-S1 — Hoja S1 del Ciego C · «una lanza» (tantea → alza el brazo → palpa → asiente)

**Salida:** `art-inbox/hist-018/CIEGOS/c-sprite-s1.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/c-base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Ciego C: hombre joven y alto, de unos veinticinco años, piel morena oscura, cabello negro rizado muy corto, sin barba, rostro franco, ojos cerrados; túnica de lino color ocre mostaza apagado con un manto marrón tostado sobre un hombro; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, centrado, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Ojos cerrados y labios cerrados en todos los cuadros.
Importante: lo que toca el personaje no se dibuja; solo se ve el gesto de la mano y del cuerpo, para colocarlo después sobre otra imagen.
Cuadros:
1. igual a la imagen adjunta, con el brazo derecho adelantado y algo levantado, tanteando el aire hacia arriba y a la derecha del cuadro
2. el brazo derecho estirado hacia arriba y a la derecha, con la palma abierta, tocando por primera vez algo duro y liso (no dibujes nada); la cabeza levantada, sorprendida
3. los dedos de la mano derecha recorren hacia arriba la longitud de algo largo, duro y puntiagudo imaginario; el torso estirado hacia arriba, con una expresión de asombro
4. igual al cuadro 3, con la mano ahora firme, y la cabeza inclinada hacia delante en un gesto de asentir, decidido, labios cerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### GRUPO-S1 — Hoja S1 de los seis ciegos · «se pelearon» (escuchan → discuten → señalan → gritan)

**Salida:** `art-inbox/hist-018/CIEGOS/grupo-sprite-s1.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/grupo-base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los seis ciegos de la imagen adjunta; no cambies el rostro, cabello, ropa ni colores de ninguno. Fichas: Ciego A: hombre mayor de complexión robusta, de unos sesenta años, piel morena, cabello y barba cortos y blancos, rostro amable y arrugado, ojos cerrados con los párpados hundidos; túnica de lino crudo color terracota apagado con un cinturón de cuerda y un manto corto color arena sobre los hombros; sandalias. Ciego B: hombre delgado de unos cuarenta años, piel morena clara, cabello negro corto y bigote fino, rostro alargado y atento, ojos cerrados; túnica larga de lino gris azulado apagado con un cinturón de tela oscura; sandalias. Ciego C: hombre joven y alto, de unos veinticinco años, piel morena oscura, cabello negro rizado muy corto, sin barba, rostro franco, ojos cerrados; túnica de lino color ocre mostaza apagado con un manto marrón tostado sobre un hombro; sandalias. Ciego D: hombre calvo de unos cincuenta años, barba negra espesa, piel morena clara, ojos cerrados; túnica de lino color chocolate apagado con un cinturón claro; sandalias. Ciego E: hombre de unos cincuenta y cinco años, cabello gris largo recogido en una coleta, piel morena, rostro afilado, ojos cerrados; túnica de lino color crema con un manto rojo ladrillo apagado; sandalias. Ciego F: hombre bajo y rechoncho de unos cuarenta y cinco años, cabello oscuro rizado, barba corta, piel morena clara, ojos cerrados; túnica de lino gris humo con un cinturón de cuerda; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1). Los mismos seis, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, formando un grupo cerrado en semicírculo, vueltos unos hacia otros, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Ojos cerrados y labios cerrados en todos los cuadros: la discusión se ve solo en los gestos.
Cuadros:
1. los seis quietos, con los brazos sueltos y los rostros vueltos hacia el centro, como escuchándose
2. los seis con los brazos levantados y las manos abiertas, cada uno hacia un compañero distinto, en plena discusión
3. cuatro de ellos señalan con un dedo el centro del grupo y los otros dos cruzan los brazos con el ceño fruncido
4. los seis con un puño en alto y la cabeza echada hacia atrás, discutiendo con fuerza
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PABLO-S1 — Hoja S1 de Pablo · escribe (escribe → continúa → se detiene → parpadeo)

**Salida:** `art-inbox/hist-018/PABLO/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-018/PABLO/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pablo: hombre de unos cincuenta años, complexión delgada y firme, rostro curtido y sereno, nariz recta, ojos oscuros y atentos, frente amplia con entradas, cabello corto gris oscuro y barba corta gris, piel morena clara; túnica de lino crudo con un manto marrón tierra sobre los hombros; manos fuertes de artesano.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, centrado, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Ojos cerrados y labios cerrados en todos los cuadros.
La cuadrícula incluye siempre la mesa, el papiro (sin signos), el tintero y la lámpara de la base, idénticos en todos los cuadros. Labios cerrados. En lugar de «cuerpo entero», cada cuadro muestra a Pablo sentado, de la cabeza a la mesa completa.
Cuadros:
1. igual a la imagen adjunta: sentado ante la mesa, la pluma apoyada sobre el papiro, la mirada baja
2. la pluma se desplaza un poco hacia la derecha sobre el papiro, como escribiendo; la mirada sigue la punta
3. levanta la pluma del papiro y la sostiene en el aire; la mirada sigue baja, pensativa, con el entrecejo apenas fruncido
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PABLO-S2 — Hoja S2 de Pablo · levanta la mirada (papiro → levanta la cabeza → mira lejos → parpadeo)

**Salida:** `art-inbox/hist-018/PABLO/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-018/PABLO/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pablo: hombre de unos cincuenta años, complexión delgada y firme, rostro curtido y sereno, nariz recta, ojos oscuros y atentos, frente amplia con entradas, cabello corto gris oscuro y barba corta gris, piel morena clara; túnica de lino crudo con un manto marrón tierra sobre los hombros; manos fuertes de artesano.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, centrado, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Ojos cerrados y labios cerrados en todos los cuadros.
La cuadrícula incluye siempre la mesa, el papiro (sin signos), el tintero y la lámpara de la base, idénticos en todos los cuadros. Labios cerrados. En lugar de «cuerpo entero», cada cuadro muestra a Pablo sentado, de la cabeza a la mesa completa.
Cuadros:
1. igual a la imagen adjunta, con la pluma en reposo sobre el tintero y la mirada baja hacia el papiro
2. levanta la cabeza despacio; la mirada empieza a subir, con los ojos todavía a medias hacia la mesa
3. la cabeza levantada y la mirada puesta lejos, hacia la izquierda y arriba del cuadro, con una expresión serena, sabia y un poco conmovida; las manos descansan sobre la mesa
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### CARTA — CARTA escena completa · el papiro en blanco (primer plano)

**Salida:** `art-inbox/hist-018/CARTA/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Primer plano cenital de una hoja de papiro color paja, de bordes irregulares y fibras visibles, extendida sobre una mesa de madera clara; ocupa el centro del cuadro y la superficie está totalmente en blanco, sin signos, letras ni manchas de tinta. A la derecha, una pluma de caña con la punta oscura y un tintero de barro; arriba a la izquierda, el borde de una lámpara de aceite encendida, que da una luz cálida y dorada con sombras suaves azul noche hacia la derecha. Sin personas ni manos. El tercio superior del cuadro queda libre de objetos.
Paleta: paja, ocre, madera clara, ámbar y azul noche.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560). Escena completa en una sola imagen.
```

### ESPEJO-S1 — Hoja del espejo de bronce · «por espejo, oscuramente» (empañado → se aclara)

**Salida:** `art-inbox/hist-018/PABLO/espejo-sprite-s1.png` · **Adjuntar:** `art-inbox/hist-018/PABLO/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Prop: un espejo de mano de bronce pulido, redondo, con un mango corto y un borde sencillo, apoyado de pie sobre una pequeña base de madera, visto de frente. Es un espejo antiguo: la superficie es de metal bruñido, no de vidrio nítido. Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo espejo, a la misma escala y en la misma posición en todas las celdas, centrado, con la base sobre la misma línea. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz exterior no cambia: solo cambia lo que se ve en la superficie del espejo.
Usa la imagen adjunta (Pablo) solo para el rostro del reflejo. Ficha: Pablo: hombre de unos cincuenta años, complexión delgada y firme, rostro curtido y sereno, nariz recta, ojos oscuros y atentos, frente amplia con entradas, cabello corto gris oscuro y barba corta gris, piel morena clara; túnica de lino crudo con un manto marrón tierra sobre los hombros; manos fuertes de artesano.
Cuadros:
1. la superficie opaca, oscura y empañada, con solo una mancha tenue y cálida de luz en el centro, sin forma
2. la superficie un poco menos empañada: la mancha se alarga en un óvalo borroso que sugiere un rostro, sin rasgos
3. la superficie casi clara: un rostro de hombre se insinúa con ojos y barba apenas definidos, todavía borroso y con un velo de bruma en los bordes
4. la superficie clara y brillante: el rostro sereno de Pablo, el de la imagen adjunta, nítido, mirando de frente, con un destello cálido en el borde del bronce
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 4 · Prioridad B (video final: capas y detalles del elefante)

### SABANAb — SABANA capa lejana · cielo y horizonte (opaca)

**Salida:** `art-inbox/hist-018/SABANA/l0.png` · **Adjuntar:** `art-inbox/hist-018/SABANA/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina el suelo del primer y segundo plano, las piedras y las matas, y pinta solo el cielo, las colinas del horizonte y la acacia lejana, con un tramo de tierra a lo lejos que llega hasta abajo del lienzo, sin huecos y sin personas.

Entrega una sola imagen, sin texto.
```

### SABANAc — SABANA primer plano · el suelo (con recorte)

**Salida:** `art-inbox/hist-018/SABANA/l1.png` · **Adjuntar:** `art-inbox/hist-018/SABANA/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: el cielo, las colinas y la acacia lejana se sustituyen por magenta liso #FF00FF; el suelo de tierra, las piedras y las matas del frente quedan idénticos y en su lugar.
El borde donde la tierra toca el horizonte queda limpio y bien definido, sin mezcla con el magenta.
Entrega una sola imagen, sin texto.
```

### CORINTOb — CORINTO capa lejana · el cielo y el edificio del fondo (opaca)

**Salida:** `art-inbox/hist-018/CORINTO/l0.png` · **Adjuntar:** `art-inbox/hist-018/CORINTO/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina las losas del suelo, los cuatro grupos de hombres y la columnata cercana, y pinta solo el cielo y el edificio de piedra del fondo, con un tramo de suelo de losas hasta abajo del lienzo, sin huecos y sin personas.

Entrega una sola imagen, sin texto.
```

### CORINTOc — CORINTO plano medio · las losas, la columnata y los grupos (con recorte)

**Salida:** `art-inbox/hist-018/CORINTO/l1.png` · **Adjuntar:** `art-inbox/hist-018/CORINTO/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: el cielo y el edificio del fondo se sustituyen por magenta liso #FF00FF; la columnata, el suelo de losas y los cuatro grupos de hombres quedan idénticos y en su lugar.
Los bordes de las columnas y de los hombres quedan limpios y bien definidos, sin mezcla con el magenta.
Entrega una sola imagen, sin texto.
```

### ELE-PATA — ELEFANTE detalle · pata (primer plano nítido)

**Salida:** `art-inbox/hist-018/ELEFANTE/pata.png` · **Adjuntar:** `art-inbox/hist-018/ELEFANTE/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: acerca el encuadre hasta mostrar solo la pata delantera y el pecho del elefante: piel gruesa y arrugada, la rodilla y la uña, y un trozo de sombra bajo el vientre; cubre casi todo el cuadro, vertical 2:3, con un pequeño margen de croma.
Es el mismo elefante: el mismo diseño, color de piel, luz y estilo, solo que más cerca y con más detalle. Fondo: verde liso #00FF00 en toda la imagen, sin suelo ni sombras.
Entrega una sola imagen, sin texto.
```

### ELE-TROMPA — ELEFANTE detalle · trompa (primer plano nítido)

**Salida:** `art-inbox/hist-018/ELEFANTE/trompa.png` · **Adjuntar:** `art-inbox/hist-018/ELEFANTE/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: acerca el encuadre hasta mostrar solo la trompa colgando y curvándose desde la boca hasta casi tocar el suelo, con parte de la cara y un ojo pequeño detrás; cubre casi todo el cuadro, vertical 2:3, con un pequeño margen de croma.
Es el mismo elefante: el mismo diseño, color de piel, luz y estilo, solo que más cerca y con más detalle. Fondo: verde liso #00FF00 en toda la imagen, sin suelo ni sombras.
Entrega una sola imagen, sin texto.
```

### ELE-COLMILLO — ELEFANTE detalle · colmillo (primer plano nítido)

**Salida:** `art-inbox/hist-018/ELEFANTE/colmillo.png` · **Adjuntar:** `art-inbox/hist-018/ELEFANTE/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: acerca el encuadre hasta mostrar solo el colmillo curvo de marfil y la base de la trompa junto a la boca, con parte de la cara y un ojo pequeño; cubre casi todo el cuadro, vertical 2:3, con un pequeño margen de croma.
Es el mismo elefante: el mismo diseño, color de piel, luz y estilo, solo que más cerca y con más detalle. Fondo: verde liso #00FF00 en toda la imagen, sin suelo ni sombras.
Entrega una sola imagen, sin texto.
```

## Fase 5 · Portada

### COVER — COVER portada guía vertical

**Salida:** `art-inbox/hist-018/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-018/CIEGOS/a-base.png`, `art-inbox/hist-018/ELEFANTE/base.png` · **Prioridad:** C

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: el Ciego A de la primera imagen adjunta y el elefante de la segunda; no cambies sus diseños. Fichas: Ciego A: hombre mayor de complexión robusta, de unos sesenta años, piel morena, cabello y barba cortos y blancos, rostro amable y arrugado, ojos cerrados con los párpados hundidos; túnica de lino crudo color terracota apagado con un cinturón de cuerda y un manto corto color arena sobre los hombros; sandalias. Elefante asiático macho adulto, calmo y majestuoso: piel gris cálida con arrugas y tonos pardos, orejas medianas, dos colmillos de marfil cortos y curvados hacia arriba, ojos pequeños y serenos, una cola con un mechón corto, la trompa relajada, colgando y curvándose suavemente. Sin adornos, sin pintura, sin mantas ni monturas, sin parecido con elefantes de películas conocidas.
Portada guía vertical: primer plano de la mano derecha del Ciego A, abierta y apoyada sobre la piel gruesa y arrugada de la pata del elefante, ocupando la mitad inferior del cuadro; se ve parte de su rostro de perfil, con los ojos cerrados y una expresión de certeza; el resto del elefante se pierde en sombra hacia arriba, de modo que nunca se ve entero. Luz cálida dorada de atardecer que entra desde la derecha y recorta la mano y el borde de la piel, con una sombra profunda azul violácea detrás. El tercio superior queda despejado, oscuro y liso, sin elementos, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible. Es una imagen guía de publicación, no capas.
```

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-018/<carpeta>/`. Destinos en `public/assets/`. Con solo `full.png`, `layers` deja la escena escalada como placa fija.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| CIEGO-A | `CIEGOS/a-base.png` | `characters/hist-018/ciego-a/` | `python tools/ismv_prep.py key art-inbox/hist-018/CIEGOS/a-base.png --out public/assets/characters/hist-018/ciego-a` |
| CIEGO-B | `CIEGOS/b-base.png` | `characters/hist-018/ciego-b/` | `python tools/ismv_prep.py key art-inbox/hist-018/CIEGOS/b-base.png --out public/assets/characters/hist-018/ciego-b` |
| CIEGO-C | `CIEGOS/c-base.png` | `characters/hist-018/ciego-c/` | `python tools/ismv_prep.py key art-inbox/hist-018/CIEGOS/c-base.png --out public/assets/characters/hist-018/ciego-c` |
| GRUPO | `CIEGOS/grupo-base.png` | `characters/hist-018/grupo/` | `python tools/ismv_prep.py key art-inbox/hist-018/CIEGOS/grupo-base.png --out public/assets/characters/hist-018/grupo` |
| PABLO | `PABLO/base.png` | `characters/pablo/` | `python tools/ismv_prep.py key art-inbox/hist-018/PABLO/base.png --out public/assets/characters/pablo` |
| ELEFANTE | `ELEFANTE/base.png` | `characters/hist-018/elefante/` | `python tools/ismv_prep.py key art-inbox/hist-018/ELEFANTE/base.png --out public/assets/characters/hist-018/elefante` |
| SABANA | `SABANA/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-018-sabana/` | `python tools/ismv_prep.py layers art-inbox/hist-018/SABANA public/assets/backgrounds/hist-018-sabana --size 1440x2560 --depths 0.4,1` |
| CORINTO | `CORINTO/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-018-corinto/` | `python tools/ismv_prep.py layers art-inbox/hist-018/CORINTO public/assets/backgrounds/hist-018-corinto --size 1680x2240 --depths 0.4,1` |
| PABLOCUARTO | `CUARTO/full.png` | `backgrounds/hist-018-cuarto-pablo/` | `python tools/ismv_prep.py layers art-inbox/hist-018/CUARTO public/assets/backgrounds/hist-018-cuarto-pablo --size 1680x2240` (solo `full.png`: placa fija) |
| CARTA | `CARTA/full.png` | `backgrounds/hist-018-carta/` | `python tools/ismv_prep.py layers art-inbox/hist-018/CARTA public/assets/backgrounds/hist-018-carta --size 1440x2560` (solo `full.png`: placa fija) |
| CIEGO-A-S1 | `CIEGOS/a-sprite-s1.png` | `characters/hist-018/ciego-a/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/CIEGOS/a-sprite-s1.png public/assets/characters/hist-018/ciego-a/s1 --grid 2x2 --names tantea,toca,abraza,asiente` |
| CIEGO-B-S1 | `CIEGOS/b-sprite-s1.png` | `characters/hist-018/ciego-b/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/CIEGOS/b-sprite-s1.png public/assets/characters/hist-018/ciego-b/s1 --grid 2x2 --names tantea,agarra,sigue,asiente` |
| CIEGO-C-S1 | `CIEGOS/c-sprite-s1.png` | `characters/hist-018/ciego-c/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/CIEGOS/c-sprite-s1.png public/assets/characters/hist-018/ciego-c/s1 --grid 2x2 --names tantea,alza,palpa,asiente` |
| GRUPO-S1 | `CIEGOS/grupo-sprite-s1.png` | `characters/hist-018/grupo/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/CIEGOS/grupo-sprite-s1.png public/assets/characters/hist-018/grupo/s1 --grid 2x2 --names escuchan,discuten,senalan,gritan` |
| PABLO-S1 | `PABLO/sprite-s1.png` | `characters/pablo/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/PABLO/sprite-s1.png public/assets/characters/pablo/s1 --grid 2x2 --names escribe,continua,detiene,detiene-blink` |
| PABLO-S2 | `PABLO/sprite-s2.png` | `characters/pablo/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/PABLO/sprite-s2.png public/assets/characters/pablo/s2 --grid 2x2 --names papiro,levanta,mira,mira-blink` |
| ESPEJO-S1 | `PABLO/espejo-sprite-s1.png` | `props/hist-018/espejo/` | `python tools/ismv_prep.py sprites art-inbox/hist-018/PABLO/espejo-sprite-s1.png public/assets/props/hist-018/espejo --grid 2x2 --names empanado,borroso,casi,nitido --no-stabilize` (cambia la superficie, no la figura) |
| ELE-PATA / TROMPA / COLMILLO | `ELEFANTE/pata.png`, `trompa.png`, `colmillo.png` | `characters/hist-018/elefante/detalle/` | `python tools/ismv_prep.py key art-inbox/hist-018/ELEFANTE/pata.png --out public/assets/characters/hist-018/elefante/detalle` (igual para `trompa.png` y `colmillo.png`) |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/ciegos-y-elefante/instagram-cover-guide.png` | Copia; no se procesa. La portada final (1080 × 1920) se compone en Remotion con el título y el símbolo oficial |

**Reutilizado, sin prompt:** el sting corto `public/assets/audio/sfx/ismael-outro-sting-short.wav` y el símbolo `public/assets/brand/ismael-symbol-light-variant.png`.

Cuando la persona apruebe el lote, el siguiente paso es `$ismv-artes HIST-018`, y después `$ismv-preproduccion HIST-018`.
