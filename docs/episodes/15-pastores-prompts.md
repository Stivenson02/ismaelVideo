# HIST-015 · Prompts en orden de creación

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Historia:** [`15-pastores.md`](15-pastores.md) · **Checklist:** [`15-pastores-recursos.md`](15-pastores-recursos.md) · **Voz:** [`15-pastores-voz.md`](15-pastores-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md)

**Versión 1 (2026-11-27), formato v2.** Eco bíblico (Reel y Short) sobre el guion v1, que sigue en `script-draft` (**pendiente de aprobación de la persona**; se prepararon los recursos el mismo día porque la persona pidió poder generar arte y voz enseguida). Cada movimiento es una **hoja de sprites** y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Todo va sobre croma liso, salvo el ángel y las huestes, que van sobre negro. Los prompts producen piezas para revisar, no arte aprobado. **24 imágenes:** 16 de prioridad A, 7 de B y 1 de C.

**Diseños compartidos que se reutilizan (no se rediseñan):** José, María y el niño son los de HIST-010. Este lote **no** genera sus bases: adjunta `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` y `art-inbox/hist-010/JMN/base.png` (José y María con el niño) y copia sus fichas literales. También adjunta el interior de Belén de HIST-009 (`art-inbox/hist-009/FNAC/full.png`) para editarlo con el niño en el pesebre, y los vecinos de HIST-010 (`art-inbox/hist-010/PUEBLO/base.png`) para una hoja nueva. La calle de HIST-010 (`art-inbox/hist-010/F1/l0.png`) y el pastorcito del pesebre de mesa (`art-inbox/hist-010/PROPS/figuras.png`) se usan tal cual, sin prompt.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes HIST-015`) lo recorra solo, de corrido y sin intervención humana:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen y ya está en orden de dependencia: nada se adjunta antes de existir. Las rutas de `hist-009` y `hist-010` ya existen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. Antes del bloque, la línea **Salida · Adjuntar · Prioridad** dice dónde guardar el PNG (ruta relativa a la raíz del repositorio; crea la carpeta si no existe) y qué imágenes adjuntar.
3. **Sin aprobaciones intermedias:** no te detengas. La persona aprueba todo el lote junto al final, o dice qué regenerar. Si rechaza una base o una escena completa, se regeneran también las piezas que la adjuntan.
4. **Revisión rápida antes de guardar** (y regenerar si falla, antes de seguir): fondo de croma liso (verde `#00FF00`; negro `#000000` solo en `ANG` y `HUESTES`), sin texto ni letras, rostros humanos con cara (nunca silueta: la silueta de luz es solo para el ángel), sin alas ni halos, sin estrella sobre Belén, cuadrícula con celdas iguales y la figura completa dentro de cada celda, misma escala en todas las celdas, y nada del sujeto del color del croma.
5. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior. **Nunca modifiques** los archivos de `art-inbox/hist-009/` ni de `art-inbox/hist-010/`: solo se adjuntan.
6. **No genera** voz, música ni efectos: los hace la persona ([`15-pastores-voz.md`](15-pastores-voz.md)). Este episodio no tiene pantallas de la app.
7. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible; en las hojas de sprites, si el generador puede ampliar, amplía ×2.
8. **Si una edición de capa** (`l0`, `l1`, `l2`) o la edición de `BELEN-N` cambia el encuadre de la escena adjunta, regénerala: debe encajar sobre el mismo lienzo.
9. Deja el registro en `art-inbox/hist-015/_artes-log.md`, como en los otros Ecos.

### Reglas de generación

- **Dirección común bíblica** completa y literal en cada prompt de generación (bases, escenas completas, hojas, ángel, huestes y portada). Las ediciones de capas y de `BELEN-N` no la llevan: el estilo ya viene en la imagen adjunta.
- **Escena moderna** (portería y vigilante): sus prompts añaden una excepción explícita a «sin elementos modernos» que vale solo para esa escena. Las escenas bíblicas no la llevan.
- **Fichas fijas** de los pastores, el vigilante, José, María y el niño, repetidas idénticas en cada prompt donde aparecen (ver [`15-pastores-recursos.md`](15-pastores-recursos.md#2-fichas-de-personaje)). Las de José, María y el niño son copia literal de HIST-010.
- **Croma:** verde liso `#00FF00` para personajes y capas; negro `#000000` en `ANG` y `HUESTES`, que se componen como luz (mezcla «screen»), sin recorte. El campo es de pasto seco color paja: nada verde. Ninguna ficha usa verde.
- **Hojas de sprites:** celdas iguales, de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2: en vertical 2:3 cuando la base es 2:3 (vigilante) y en cuadrado 1:1 con celdas cuadradas cuando la base es 1:1 (grupos). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; sin bordes, números ni texto; la luz no cambia entre cuadros (noche, la luz del ángel y el amanecer se agregan en la animación). Si un cuadro sale raro, se regenera la hoja entera.
- **Narrador único:** nadie habla en cuadro. Bocas cerradas o en sonrisa; en «alaban», alegría con la boca entreabierta como gesto fijo.
- **Seres santos como luz:** el ángel es una presencia luminosa sin rostro, sin alas y sin halo; la multitud de las huestes celestiales es un cielo de luces, nunca figuras aladas. Sin estrella de Belén (es de Mateo 2, no de este relato).

## Lista de generación

Con las filas **A** y la voz se arma el animatic. La **B** completa el video final y la **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | PAST | `art-inbox/hist-015/PAST/base.png` | — | A |
| 2 | VIG | `art-inbox/hist-015/VIG/base.png` | — | A |
| 3 | JMP | `art-inbox/hist-015/JMP/base.png` | `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png`, `art-inbox/hist-010/JMN/base.png` | A |
| 4 | PASTL | `art-inbox/hist-015/PASTL/base.png` | `art-inbox/hist-015/PAST/base.png` | A |
| 5 | PASTA | `art-inbox/hist-015/PASTA/base.png` | `art-inbox/hist-015/PAST/base.png` | A |
| 6 | ANG | `art-inbox/hist-015/ANG/presencia.png` | — | A |
| 7 | FVa | `art-inbox/hist-015/FV/full.png` | — | A |
| 8 | FCa | `art-inbox/hist-015/FC/full.png` | — | A |
| 9 | BELEN-N | `art-inbox/hist-015/BELEN/full.png` | `art-inbox/hist-009/FNAC/full.png`, `art-inbox/hist-010/JMN/base.png` | A |
| 10 | FVd | `art-inbox/hist-015/FV/l2.png` | `art-inbox/hist-015/FV/full.png` | A |
| 11 | VIG-S1 | `art-inbox/hist-015/VIG/sprite-s1.png` | `art-inbox/hist-015/VIG/base.png` | A |
| 12 | VIG-S2 | `art-inbox/hist-015/VIG/sprite-s2.png` | `art-inbox/hist-015/VIG/base.png` | A |
| 13 | PAST-S1 | `art-inbox/hist-015/PAST/sprite-s1.png` | `art-inbox/hist-015/PAST/base.png` | A |
| 14 | PAST-S2 | `art-inbox/hist-015/PAST/sprite-s2.png` | `art-inbox/hist-015/PAST/base.png` | A |
| 15 | PAST-S3 | `art-inbox/hist-015/PAST/sprite-s3.png` | `art-inbox/hist-015/PAST/base.png` | A |
| 16 | PUEBLO-M | `art-inbox/hist-015/PUEBLO/sprite-m.png` | `art-inbox/hist-010/PUEBLO/base.png` | A |
| 17 | HUESTES | `art-inbox/hist-015/HUESTES/luces.png` | — | B |
| 18 | FVb | `art-inbox/hist-015/FV/l0.png` | `art-inbox/hist-015/FV/full.png` | B |
| 19 | FVc | `art-inbox/hist-015/FV/l1.png` | `art-inbox/hist-015/FV/full.png` | B |
| 20 | FCb | `art-inbox/hist-015/FC/l0.png` | `art-inbox/hist-015/FC/full.png` | B |
| 21 | FCc | `art-inbox/hist-015/FC/l1.png` | `art-inbox/hist-015/FC/full.png` | B |
| 22 | PASTL-S1 | `art-inbox/hist-015/PASTL/sprite-s1.png` | `art-inbox/hist-015/PASTL/base.png` | B |
| 23 | JMP-S1 | `art-inbox/hist-015/JMP/sprite-s1.png` | `art-inbox/hist-015/JMP/base.png` | B |
| 24 | COVER | `art-inbox/hist-015/COVER/cover-guia.png` | `art-inbox/hist-015/PAST/base.png` | C |

Sin la prioridad B, el animatic usa: `FV/full.png` como placa con el escritorio `FV/l2.png` encima del vigilante; `FC/full.png` como placa opaca (sin parallax), con gradación para la noche, la luz del ángel y el amanecer; partículas de luz animadas en Remotion en lugar de `HUESTES`; la base `PASTL` con balanceo y paneo en lugar de `PASTL-S1`; y la base `JMP` con respiración en lugar de `JMP-S1`. No se sustituye nada con imágenes inventadas.

---

## Fase 1 · Bases de personaje

### PAST — Base de los tres pastores

**Salida:** `art-inbox/hist-015/PAST/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: tres pastores inventados, sin nombre, de medio cuerpo, juntos en un grupo, con un corte recto a la altura de la cadera, con caras claras y legibles (ojos, cejas y boca), nunca siluetas ni rostros en sombra. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Composición: el pastor principal al centro, un poco más adelante, sosteniendo su cayado; el pastor mayor a la izquierda del cuadro y el pastor joven a la derecha. Los tres miran al frente y un poco hacia abajo, como quien vigila el rebaño de noche, tranquilos y atentos, labios cerrados. Rasgos claros y fáciles de repetir: es la base de varias hojas.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### VIG — Base del vigilante de hoy

**Salida:** `art-inbox/hist-015/VIG/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la portería de un conjunto residencial de hoy, un vigilante con ropa de trabajo actual, un escritorio, una lámpara de escritorio, edificios, luces de Navidad y fuegos artificiales lejanos), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas, insignias ni logotipos en ningún objeto ni en la ropa.
Personaje: El vigilante: hombre de unos 50 años, piel trigueña, cabello negro corto con canas en las sienes, bigote canoso, cejas gruesas, gesto cansado y amable; chaqueta de trabajo azul marino lisa, sin logotipos, insignias ni letras, sobre una camisa gris clara; reloj de pulsera sencillo.
Pose: sentado, medio cuerpo con un corte recto a la altura de la cintura (allí irá delante un escritorio); cuerpo en tres cuartos, girado levemente hacia la izquierda del cuadro; los antebrazos apoyados hacia delante como sobre una mesa que no se dibuja; mirada hacia la izquierda del cuadro, gesto cansado y amable, labios cerrados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### JMP — María y José arrodillados junto al pesebre (diseños de HIST-010)

**Salida:** `art-inbox/hist-015/JMP/base.png` · **Adjuntar:** `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png`, `art-inbox/hist-010/JMN/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas; no cambies sus rostros, cabellos, colores ni ropa. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Composición: los dos arrodillados, vistos de cuerpo entero de rodillas, en tres cuartos, mirando hacia abajo y a la derecha del cuadro, hacia un pesebre que no se dibuja (quedará a su derecha). María adelante, más cerca de la cámara, con las manos juntas sobre el regazo y una mirada serena y tierna; José detrás de ella, un poco más alto, con una mano apoyada en el hombro de María y gesto protector. Labios cerrados. El borde derecho del cuadro queda libre, en verde liso, para el pesebre.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### PASTL — Los pastores de perfil, caminando deprisa

**Salida:** `art-inbox/hist-015/PASTL/base.png` · **Adjuntar:** `art-inbox/hist-015/PAST/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies sus rostros, cabellos, colores ni ropa. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Pose: los tres de cuerpo entero, de perfil, caminando deprisa hacia la derecha del cuadro, uno detrás de otro y un poco escalonados: el pastor joven delante, casi corriendo; el pastor principal en medio, con el cayado en la mano; el pastor mayor detrás, apurando el paso. Los rostros de perfil se ven claros, con gesto ilusionado y decidido; labios cerrados. Los pies sobre una misma línea imaginaria en la parte inferior del cuadro.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### PASTA — Los pastores arrodillados ante el niño

**Salida:** `art-inbox/hist-015/PASTA/base.png` · **Adjuntar:** `art-inbox/hist-015/PAST/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies sus rostros, cabellos, colores ni ropa. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Pose: los tres arrodillados en el suelo, vistos de espaldas en tres cuartos desde atrás y a la izquierda, mirando hacia la derecha del cuadro y un poco hacia abajo, hacia algo que no se dibuja (un pesebre). Se ven sus perfiles con claridad, con gesto de asombro y ternura, labios cerrados. El pastor mayor sostiene su capucha contra el pecho; el pastor principal apoya el cayado en el suelo; el pastor joven, un poco más adelante, se inclina para ver mejor. La figura ocupa la mitad inferior del cuadro, como un primer plano.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### ANG — El ángel del Señor (presencia de luz, sin alas ni halo)

**Salida:** `art-inbox/hist-015/ANG/presencia.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Ser celestial (el ángel del Señor que se presenta a unos pastores de noche), representado con sobriedad y reverencia: una presencia luminosa, alta y de pie, suspendida en el aire, sugerida solo como una silueta de luz cálida blanca y dorada, de bordes suaves que se deshacen en resplandor. De la figura cae hacia abajo un cono amplio de luz suave, como si iluminara el suelo debajo de ella. Sin rostro ni rasgos definidos, sin alas, sin halo, sin rasgos de querubín, sin trompetas y sin figura humana detallada; los hombros y una túnica larga apenas insinuados por la luz. La figura ocupa el tercio superior y el centro del cuadro, de cuerpo entero, con margen oscuro alrededor.
Fondo: negro liso #000000 en toda la imagen, sin estrellas, sin suelo y sin degradados más allá del resplandor propio de la figura (se compone como luz sobre la escena, sin recorte).
Formato: vertical 2:3 a la mayor resolución disponible.
```

## Fase 2 · Escenas completas

Lienzos calculados en [`15-pastores-recursos.md`](15-pastores-recursos.md#4-lienzo-de-los-fondos). Las capas (`l0`, `l1`, `l2`) son ediciones de estas escenas.

### FVa — FV escena completa · portería de hoy, de noche (gancho y bucle)

**Salida:** `art-inbox/hist-015/FV/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la portería de un conjunto residencial de hoy, un vigilante con ropa de trabajo actual, un escritorio, una lámpara de escritorio, edificios, luces de Navidad y fuegos artificiales lejanos), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas, insignias ni logotipos en ningún objeto ni en la ropa.
Escenario: la caseta de vigilancia de la portería de un conjunto residencial de hoy, de noche, vista desde dentro. En la mitad inferior, un escritorio sencillo de madera clara que cruza el cuadro de lado a lado, con una lámpara de escritorio encendida a la izquierda, un termo y una taza; el centro y la derecha del escritorio quedan libres (allí irá después una pequeña figura). Detrás del escritorio, espacio libre para un hombre sentado de medio cuerpo. En la pared del fondo, una ventana grande de vidrio: afuera se ven edificios de apartamentos con ventanas encendidas y cálidas, guirnaldas de pequeñas luces doradas de Navidad y, en el cielo azul noche profundo, fuegos artificiales dorados lejanos y pequeños. Luz cálida de la lámpara dentro de la caseta, sombras azul noche. Sin personas. Sin plantas ni objetos verdes. Sin pantallas con texto, sin carteles, sin marcas.
Paleta: azul noche profundo, ámbar, dorado y maderas claras.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1320 × 2112). Escena completa en una sola imagen.
```

### FCa — FC escena completa · campo de los pastores cerca de Belén, de noche

**Salida:** `art-inbox/hist-015/FC/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un campo de pastoreo en las colinas cerca de Belén, de noche. En la mitad inferior, pasto seco color paja, rocas grandes y un redil bajo de piedra; un rebaño de ovejas color crudo, algunas dormidas y otras de pie; a la izquierda, una fogata pequeña de leña con brasas cálidas. Al fondo, en una colina lejana, las casas bajas de un pueblo antiguo con algunas luces cálidas en las ventanas. La mitad superior del cuadro es un cielo nocturno azul profundo, amplio, con muchas estrellas pequeñas y sin ninguna estrella grande ni destacada. Luz cálida de la fogata a la izquierda y luz azul fría de la noche en el resto. Sin personas. Sin árboles ni pasto verde.
Espacio libre: junto a la fogata, en el tercio inferior, para un grupo de tres hombres de medio cuerpo; y a lo ancho del campo, un sendero de tierra que va de izquierda a derecha hacia el pueblo.
Paleta: azul noche, paja, ocres, piedra gris y el naranja de la fogata.
Formato: vertical 2:3 a la mayor resolución disponible (lienzo final 1680 × 2520; mínimo 1576 × 2516). Escena completa en una sola imagen.
```

### BELEN-N — Interior de Belén con el niño en el pesebre (edición de la escena de HIST-009)

**Salida:** `art-inbox/hist-015/BELEN/full.png` · **Adjuntar:** `art-inbox/hist-009/FNAC/full.png` (la escena que se edita, primera), `art-inbox/hist-010/JMN/base.png` (solo para el diseño del niño) · **Prioridad:** A

```text
Edita la primera imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: dentro del pesebre de piedra de la derecha, sobre la paja, añade al niño recién nacido acostado, envuelto en pañales de lino color crema, dormido, con el rostro pequeño y sereno visible; idéntico en diseño al niño que José sostiene en la segunda imagen adjunta. Una luz cálida suave cae sobre el niño desde la lámpara del nicho.
Todo lo demás (paredes, lámpara, vasijas, ventana con el cielo y el pueblo, suelo y vigas) queda idéntico y en su lugar. Sin personas aparte del niño. Sin estrella grande en el cielo de la ventana.
Entrega una sola imagen, sin texto, a la mayor resolución disponible.
```

## Fase 3 · Capa del escritorio (edición de la escena completa)

### FVd — FV primer plano · el escritorio

**Salida:** `art-inbox/hist-015/FV/l2.png` · **Adjuntar:** `art-inbox/hist-015/FV/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: todo se sustituye por verde liso #00FF00 excepto el escritorio del primer plano con la lámpara, el termo y la taza que tiene encima.
El escritorio queda idéntico, con el mismo tamaño y en la misma posición del lienzo.
Entrega una sola imagen, sin texto.
```

## Fase 4 · Hojas de sprites de prioridad A

### VIG-S1 — Hoja S1 · el turno (mira el reloj → mira afuera → sonrisa cansada)

**Salida:** `art-inbox/hist-015/VIG/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-015/VIG/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la portería de un conjunto residencial de hoy, un vigilante con ropa de trabajo actual, un escritorio, una lámpara de escritorio, edificios, luces de Navidad y fuegos artificiales lejanos), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas, insignias ni logotipos en ningún objeto ni en la ropa.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: El vigilante: hombre de unos 50 años, piel trigueña, cabello negro corto con canas en las sienes, bigote canoso, cejas gruesas, gesto cansado y amable; chaqueta de trabajo azul marino lisa, sin logotipos, insignias ni letras, sobre una camisa gris clara; reloj de pulsera sencillo.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, sentado, medio cuerpo, centrado, con un corte recto a la altura de la cintura a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. levanta la muñeca izquierda y mira su reloj de pulsera, con las cejas un poco levantadas
2. baja el brazo y mira hacia la izquierda del cuadro, hacia una ventana que no se dibuja, con gesto nostálgico
3. sonrisa cansada y resignada, con los hombros un poco caídos, labios cerrados
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### VIG-S2 — Hoja S2 · el bucle (mira el pastorcito → sonríe → mira afuera)

**Salida:** `art-inbox/hist-015/VIG/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-015/VIG/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (la portería de un conjunto residencial de hoy, un vigilante con ropa de trabajo actual, un escritorio, una lámpara de escritorio, edificios, luces de Navidad y fuegos artificiales lejanos), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas, insignias ni logotipos en ningún objeto ni en la ropa.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: El vigilante: hombre de unos 50 años, piel trigueña, cabello negro corto con canas en las sienes, bigote canoso, cejas gruesas, gesto cansado y amable; chaqueta de trabajo azul marino lisa, sin logotipos, insignias ni letras, sobre una camisa gris clara; reloj de pulsera sencillo.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, sentado, medio cuerpo, centrado, con un corte recto a la altura de la cintura a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. mira hacia abajo y al frente, a algo pequeño sobre una mesa que no se dibuja, con gesto pensativo
2. sonríe apenas, con ternura, labios cerrados, la mirada todavía baja
3. levanta la mirada hacia la izquierda del cuadro, hacia una ventana que no se dibuja; gesto sereno y en paz, con una sonrisa leve
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PAST-S1 — Hoja S1 · velan y llega la luz (calma → temor)

**Salida:** `art-inbox/hist-015/PAST/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-015/PAST/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos tres personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. velan tranquilos, igual a la imagen adjunta; el pastor mayor se frota las manos como para calentarlas
2. igual al cuadro 1 con los ojos cerrados de los tres (parpadeo)
3. los tres alzan la cabeza de golpe y miran hacia arriba, sorprendidos, con los ojos muy abiertos
4. retroceden con temor: el pastor mayor se cubre los ojos con el antebrazo, el pastor principal levanta una mano para protegerse de una luz que no se dibuja, el pastor joven se encoge detrás de él; labios cerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PAST-S2 — Hoja S2 · escuchan al ángel (temor → asombro → alegría)

**Salida:** `art-inbox/hist-015/PAST/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-015/PAST/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos tres personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. miran hacia arriba todavía con temor, las manos a medio bajar, escuchando
2. asombro: las manos bajan, las cejas se levantan, la boca entreabierta de sorpresa, los ojos fijos hacia arriba
3. alegría serena: miran hacia arriba con una sonrisa, el pastor joven se lleva una mano al pecho
4. igual al cuadro 3 con los ojos cerrados de los tres (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PAST-S3 — Hoja S3 · vuelven glorificando a Dios

**Salida:** `art-inbox/hist-015/PAST/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-015/PAST/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos tres personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas; los brazos y los cayados levantados pueden ocupar la parte superior de la celda, sin salirse. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. alegres, se miran entre ellos con una sonrisa amplia, labios cerrados
2. el pastor principal levanta el cayado; el pastor joven alza los dos brazos; el pastor mayor junta las manos y mira al cielo
3. alaban a Dios mirando hacia arriba, con alegría, la boca entreabierta en una sonrisa (gesto fijo, no hablan)
4. igual al cuadro 3 con los ojos cerrados de los tres (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PUEBLO-M — Hoja de los vecinos que se maravillan (diseño de HIST-010)

**Salida:** `art-inbox/hist-015/PUEBLO/sprite-m.png` · **Adjuntar:** `art-inbox/hist-010/PUEBLO/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los cinco vecinos de la imagen adjunta; no cambies sus rostros, cabellos, colores ni ropa: un hombre mayor con barba gris y turbante sencillo color arena; un hombre de mediana edad con barba negra y túnica parda; una mujer mayor con manto pardo oscuro sobre la cabeza; una mujer joven con velo color mostaza apagado; y un hombre joven con túnica corta color ocre. Caras sencillas y legibles, nunca siluetas.
Cambia solo la actitud: ya no murmuran ni desaprueban; escuchan una noticia buena y se maravillan.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos cinco personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. escuchan con atención, mirando hacia la izquierda del cuadro, hacia alguien que les cuenta algo; gesto curioso y amable
2. se maravillan: cejas levantadas, ojos abiertos, la mujer mayor se lleva una mano a la boca, el hombre joven sonríe
3. se miran entre ellos, asombrados y contentos, labios cerrados
4. igual al cuadro 3 con los ojos cerrados de los cinco (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 5 · Prioridad B (video final)

### HUESTES — La multitud de las huestes celestiales (luces, sin figuras)

**Salida:** `art-inbox/hist-015/HUESTES/luces.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

La multitud de las huestes celestiales que alaban a Dios, representada con sobriedad solo como luz y presencia: decenas de destellos de luz cálida blanca y dorada, de distintos tamaños, agrupados en bandas curvas que suben y se abren hacia lo alto como un coro, con un resplandor suave que los une. Sin figuras, sin siluetas humanas, sin alas, sin halos, sin rostros, sin instrumentos y sin ninguna estrella grande destacada. Las luces llenan sobre todo la mitad superior del cuadro y se desvanecen hacia abajo.
Fondo: negro liso #000000 en toda la imagen, sin suelo y sin degradados más allá del resplandor propio de las luces (se compone como luz sobre el cielo de la escena, sin recorte).
Formato: vertical 9:16 a la mayor resolución disponible.
```

### FVb — FV capa lejana · el exterior por la ventana (opaca)

**Salida:** `art-inbox/hist-015/FV/l0.png` · **Adjuntar:** `art-inbox/hist-015/FV/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina toda la caseta, el escritorio y la ventana, y pinta solo lo que se ve afuera (los edificios con ventanas encendidas, las luces de Navidad y el cielo azul noche con los fuegos artificiales lejanos), extendido a todo el lienzo, sin huecos y sin personas.
Entrega una sola imagen, sin texto.
```

### FVc — FV plano medio · la caseta sin el escritorio

**Salida:** `art-inbox/hist-015/FV/l1.png` · **Adjuntar:** `art-inbox/hist-015/FV/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: lo que se ve a través de la ventana (los edificios, las luces y el cielo) se sustituye por verde liso #00FF00; y el escritorio del primer plano se elimina, pintando detrás el suelo y la parte baja de la pared de la caseta que el escritorio tapaba.
Las paredes, el marco de la ventana y la luz de la lámpara sobre la pared quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### FCb — FC capa lejana · cielo, colinas y el pueblo lejano (opaca)

**Salida:** `art-inbox/hist-015/FC/l0.png` · **Adjuntar:** `art-inbox/hist-015/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina el campo del primer plano (el pasto, las rocas, el redil, las ovejas y la fogata) y pinta en su lugar la continuación de las colinas lejanas en penumbra, de modo que queden solo el cielo con estrellas, las colinas y el pueblo lejano con sus luces, extendidos a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FCc — FC plano medio · el campo con el redil, las ovejas y la fogata

**Salida:** `art-inbox/hist-015/FC/l1.png` · **Adjuntar:** `art-inbox/hist-015/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: el cielo, las colinas lejanas y el pueblo del fondo se sustituyen por verde liso #00FF00.
El campo, el pasto seco, las rocas, el redil, las ovejas, el sendero y la fogata quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### PASTL-S1 — Hoja S1 · ciclo de pasos rápidos

**Salida:** `art-inbox/hist-015/PASTL/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-015/PASTL/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos tres personajes de perfil, caminando deprisa hacia la derecha del cuadro, a la misma escala y en la misma posición en todas las celdas, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros (un ciclo de paso que se repite):
1. pierna derecha adelante, brazos en oposición, el cayado hacia delante
2. piernas juntas, el cuerpo en lo más alto del paso
3. pierna izquierda adelante, brazos en oposición
4. piernas juntas, el cuerpo en lo más alto del paso
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### JMP-S1 — Hoja S1 · María y José junto al pesebre

**Salida:** `art-inbox/hist-015/JMP/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-015/JMP/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos dos personajes arrodillados, a la misma escala y en la misma posición en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. igual a la imagen adjunta: los dos miran hacia abajo y a la derecha, hacia el pesebre que no se dibuja
2. María levanta la mirada hacia la izquierda del cuadro, hacia alguien que llega, con una sonrisa serena; José sigue mirando al pesebre
3. María baja otra vez la mirada, pensativa y en paz, con una mano sobre el pecho; José la mira a ella
4. igual al cuadro 3 con los ojos cerrados de los dos (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 6 · Portada (prioridad C)

### COVER — Portada guía vertical

**Salida:** `art-inbox/hist-015/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-015/PAST/base.png` · **Prioridad:** C

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso. Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara. Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.
Portada guía vertical: los tres pastores de medio cuerpo en la mitad inferior del cuadro, en un campo de pasto seco de noche, con algunas ovejas color crudo a sus pies; miran hacia arriba con asombro y el rostro iluminado por una luz cálida blanca y dorada que baja del cielo. Sobre ellos, una presencia de luz alta y suave, sin alas, sin halo y sin rostro, que se deshace en resplandor. El tercio superior queda despejado, oscuro y liso, sin elementos ni estrella grande, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible. Es una imagen guía de publicación, no capas.
```

La portada final se compone después en Remotion con el título, «Lucas 2» y el símbolo oficial de Ismael; no se genera texto dentro del arte.

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-015/<carpeta>/`. Destinos en `public/assets/`. Para el animatic sin capas, el comando `layers` con solo `full.png` deja la escena escalada (`<escenario>-full-reference.png`) como placa fija. Las piezas reutilizadas de HIST-009 y HIST-010 se procesan con los comandos de sus propios documentos si todavía no lo están; aquí solo se copian a la carpeta de este episodio cuando hace falta.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| PAST | `PAST/base.png` | `characters/hist-015/pastores/` | `python tools/ismv_prep.py key art-inbox/hist-015/PAST/base.png --out public/assets/characters/hist-015/pastores` |
| VIG | `VIG/base.png` | `characters/hist-015/vigilante/` | `python tools/ismv_prep.py key art-inbox/hist-015/VIG/base.png --out public/assets/characters/hist-015/vigilante` |
| JMP | `JMP/base.png` | `characters/hist-015/jose-maria-pesebre/` | `python tools/ismv_prep.py key art-inbox/hist-015/JMP/base.png --out public/assets/characters/hist-015/jose-maria-pesebre` |
| PASTL | `PASTL/base.png` | `characters/hist-015/pastores/camino/` | `python tools/ismv_prep.py key art-inbox/hist-015/PASTL/base.png --out public/assets/characters/hist-015/pastores/camino` |
| PASTA | `PASTA/base.png` | `characters/hist-015/pastores/` | `python tools/ismv_prep.py key art-inbox/hist-015/PASTA/base.png --out public/assets/characters/hist-015/pastores` |
| ANG | `ANG/presencia.png` | `characters/angel/angel-luz-hist-015.png` | Sin recorte: se copia tal cual y se compone con mezcla «screen» sobre la escena |
| FV | `FV/full.png`, `l0.png`, `l1.png`, `l2.png` | `backgrounds/hist-015-porteria/` | `python tools/ismv_prep.py layers art-inbox/hist-015/FV public/assets/backgrounds/hist-015-porteria --size 1440x2560 --depths 0.4,1,1.2` (en el animatic, solo `full.png` y `l2.png`: el escritorio va delante del vigilante) |
| FC | `FC/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-015-campo-pastores/` | `python tools/ismv_prep.py layers art-inbox/hist-015/FC public/assets/backgrounds/hist-015-campo-pastores --size 1680x2520 --depths 0.3,1` (con solo `full.png`, se copia como placa opaca) |
| BELEN-N | `BELEN/full.png` | `backgrounds/hist-015-belen-pesebre/` | `python tools/ismv_prep.py layers art-inbox/hist-015/BELEN public/assets/backgrounds/hist-015-belen-pesebre --size 1224x2176` (capa única, placa opaca) |
| CALLE | `CALLE/full.png` (copia de `art-inbox/hist-010/F1/l0.png`, sin prompt) | `backgrounds/hist-015-calle-amanecer/` | Copiar primero: `mkdir -p art-inbox/hist-015/CALLE && cp art-inbox/hist-010/F1/l0.png art-inbox/hist-015/CALLE/full.png`; después `python tools/ismv_prep.py layers art-inbox/hist-015/CALLE public/assets/backgrounds/hist-015-calle-amanecer --size 1620x2160` |
| FIG (pastor) | `art-inbox/hist-010/PROPS/figuras.png` (sin prompt) | `props/hist-010/figuras/` | El de HIST-010: `python tools/ismv_prep.py sheet art-inbox/hist-010/PROPS/figuras.png public/assets/props/hist-010/figuras --names nino,maria,pastor,jose` (se usa solo la celda `pastor`) |
| VIG-S1 | `VIG/sprite-s1.png` | `characters/hist-015/vigilante/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/VIG/sprite-s1.png public/assets/characters/hist-015/vigilante/s1 --grid 2x2 --names reloj,afuera,cansado,cansado-blink` |
| VIG-S2 | `VIG/sprite-s2.png` | `characters/hist-015/vigilante/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/VIG/sprite-s2.png public/assets/characters/hist-015/vigilante/s2 --grid 2x2 --names mira-figura,sonrie,ventana,ventana-blink` |
| PAST-S1 | `PAST/sprite-s1.png` | `characters/hist-015/pastores/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/PAST/sprite-s1.png public/assets/characters/hist-015/pastores/s1 --grid 2x2 --names velan,velan-blink,alzan,temor` |
| PAST-S2 | `PAST/sprite-s2.png` | `characters/hist-015/pastores/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/PAST/sprite-s2.png public/assets/characters/hist-015/pastores/s2 --grid 2x2 --names escuchan,asombro,alegria,alegria-blink` |
| PAST-S3 | `PAST/sprite-s3.png` | `characters/hist-015/pastores/s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/PAST/sprite-s3.png public/assets/characters/hist-015/pastores/s3 --grid 2x2 --names alegres,alzan,alaban,alaban-blink` |
| PUEBLO-M | `PUEBLO/sprite-m.png` | `characters/hist-015/pueblo-maravillado/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/PUEBLO/sprite-m.png public/assets/characters/hist-015/pueblo-maravillado --grid 2x2 --names escuchan,maravillan,se-miran,se-miran-blink` |
| HUESTES | `HUESTES/luces.png` | `characters/angel/huestes-luz-hist-015.png` | Sin recorte: se copia tal cual y se compone con mezcla «screen» sobre el cielo |
| PASTL-S1 | `PASTL/sprite-s1.png` | `characters/hist-015/pastores/camino/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/PASTL/sprite-s1.png public/assets/characters/hist-015/pastores/camino/s1 --grid 2x2 --names paso1,alto1,paso2,alto2 --no-align` |
| JMP-S1 | `JMP/sprite-s1.png` | `characters/hist-015/jose-maria-pesebre/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-015/JMP/sprite-s1.png public/assets/characters/hist-015/jose-maria-pesebre/s1 --grid 2x2 --names miran,maria-levanta,maria-guarda,maria-guarda-blink` |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/pastores/instagram-cover-guide.png` | Copia; no se procesa. La portada final (1080 × 1920) se compone en Remotion |

**Reutilizado, sin prompt:** la calle `art-inbox/hist-010/F1/l0.png` (como CALLE), el pastorcito de `art-inbox/hist-010/PROPS/figuras.png`, el sting corto `public/assets/audio/sfx/ismael-outro-sting-short.wav` y el símbolo `public/assets/brand/ismael-symbol-light-variant.png`. Las bases de José, María y el niño (`art-inbox/hist-010/JOSE/`, `MARIA/`, `JMN/`), el interior `art-inbox/hist-009/FNAC/full.png` y los vecinos `art-inbox/hist-010/PUEBLO/base.png` solo se adjuntan como referencia. Los textos en pantalla se componen en Remotion.

Cuando lleguen y se aprueben las imágenes, el siguiente paso es `$ismv-preproduccion HIST-015`.
