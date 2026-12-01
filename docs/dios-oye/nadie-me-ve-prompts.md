# HIST-013 · Prompts en orden de creación

**Historia:** [`nadie-me-ve.md`](nadie-me-ve.md) · **Checklist:** [`nadie-me-ve-recursos.md`](nadie-me-ve-recursos.md) · **Voz:** [`nadie-me-ve-voz.md`](nadie-me-ve-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea bíblica) · **Programa:** [`README.md`](README.md)

**Versión 1 (2026-11-27), formato v2.** Piloto de **Dios oye** (16:9) sobre el guion v1 `script-approved`. Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto) y los fondos salen de una **escena completa** y de dos ediciones que separan sus capas. Personajes y props van sobre croma liso. Los prompts producen piezas para revisar, no arte aprobado. **36 imágenes**: 26 de prioridad A, 8 de B y 2 de C, más **una pantalla de la app** (mockup en código).

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes`) lo recorra solo, de corrido y sin detenerse:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin añadir ni quitar nada.
3. **Salida:** guarda el PNG en la ruta indicada, relativa a la raíz del repositorio. Crea la carpeta si no existe.
4. **Adjuntar:** adjunta solo las imágenes de esa línea. Casi todas son de este mismo lote y ya las generaste antes. **Tres son de episodios anteriores, a propósito:** el diseño de Agar de HIST-001 (en AG), el de Abraham de HIST-002 (en AB) y la fuente de Shur de HIST-001 (en FSa). Se adjuntan como **diseño del personaje o del lugar**, para que sean los mismos. Si una fila dice «nada», no adjuntes ninguna imagen. No adjuntes ninguna otra imagen de `public/assets/`.
5. **Sin pausas:** no hay aprobaciones intermedias. La persona aprueba todo el lote al final.
6. **No sobrescribas:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toques la anterior.
7. **No generes** voz, música ni efectos. La pantalla de la app (**APP-1**) no es una imagen de IA: se hace con la réplica en código (ver su ficha).
8. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites y en los fondos, si el generador puede ampliar, amplía ×2.
9. **Revisión rápida antes de guardar:** fondo de croma liso (verde `#00FF00`, o magenta `#FF00FF` donde lo pide el prompt), sin texto, letras, números ni logotipos; en una hoja, la cuadrícula pedida, cada figura completa dentro de su celda, a la misma escala y en la misma posición; las personas con cara (nunca en silueta), **salvo Iris, a la que nunca se le ve la cara de frente**; en PRM, la pantalla del celular negra y lisa; en una capa, el mismo encuadre que su escena completa. Si falla claramente, regenera hasta dos veces; si sigue fallando, guarda el mejor intento y anótalo en `art-inbox/hist-013/_artes-log.md`.

## Reglas de generación

- **Dirección común:** todo prompt de generación (bases, escenas completas, hojas de sprites, props y miniatura) empieza con la «Base común para prompts de diseño» bíblica, copiada literalmente. Las **ediciones** (AG2 y las capas `…b`, `…c`) no la llevan: el estilo ya viene en la imagen adjunta.
- **Formato horizontal:** los escenarios y la miniatura llevan, después de la Dirección común, una excepción de formato: la escena es horizontal (16:9) con la acción en la franja central, para poder recortar también el Eco vertical. Los personajes y props siguen en 2:3 o 1:1 sobre croma.
- **Iris, protagonista del presente:** su ficha y la de su cuarto se copian literalmente de [`PERSONAJES.md`](PERSONAJES.md), la única fuente de su diseño. Si cambia allá, cambia aquí.
- **Escenas del presente** (`PR`, sus hojas, `PRM`, `FOTO` y `FH`): llevan una excepción explícita a «sin elementos modernos» que vale solo para esa imagen.
- **Croma:** verde liso `#00FF00` para personajes, props y las capas de FS, FA y FB (desierto sin vegetación verde). Magenta liso `#FF00FF` en la capa cercana del cuarto (FH). Ninguna ficha usa verde.
- **Hojas de sprites:** celdas iguales leídas de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2 en vertical 2:3; 6 cuadros → 3 × 2 en cuadrado 1:1 (celdas 2:3). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; nada cruza a otra celda; la luz no cambia entre cuadros; el parpadeo va justo después de su cuadro.
- **Narrador único:** nadie habla en cuadro. Agar, Abraham e Ismael tienen la boca cerrada en todos los cuadros; las citas las dice el narrador.
- **El ángel** no se genera: es la silueta de HIST-001 (`public/assets/characters/angel/angel-warm-backlit-silhouette.png`). En Génesis 21 no hay figura, solo luz.
- **Nada gráfico:** el llanto de Agar y la debilidad de Ismael se muestran con el gesto, sin heridas ni sufrimiento físico.

## Lista de generación

Con las filas **A**, la pantalla APP-1 y la voz se arma el animatic (las escenas completas sirven como placas fijas con movimiento de cámara). La **B** añade las capas para el parallax del video final. La **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | AG | `art-inbox/hist-013/AG/base.png` | `public/assets/characters/agar/agar-weary-traveler-full-body.png` | A |
| 2 | IS | `art-inbox/hist-013/IS/base.png` | nada | A |
| 3 | AB | `art-inbox/hist-013/AB/base.png` | `public/assets/characters/abraham/abraham-patriarch.png` | A |
| 4 | PR | `art-inbox/hist-013/PR/base.png` | nada | A |
| 5 | FHa | `art-inbox/hist-013/FH/full.png` | nada | A |
| 6 | FSa | `art-inbox/hist-013/FS/full.png` | `public/assets/backgrounds/shur-spring/shur-spring-full-scene-reference.png` | A |
| 7 | FAa | `art-inbox/hist-013/FA/full.png` | nada | A |
| 8 | FBa | `art-inbox/hist-013/FB/full.png` | nada | A |
| 9 | AG2 | `art-inbox/hist-013/AG2/base.png` | `art-inbox/hist-013/AG/base.png` | A |
| 10 | DESP | `art-inbox/hist-013/DESP/base.png` | `art-inbox/hist-013/AB/base.png`, `art-inbox/hist-013/AG2/base.png` | A |
| 11 | AGIS | `art-inbox/hist-013/AGIS/base.png` | `art-inbox/hist-013/AG2/base.png`, `art-inbox/hist-013/IS/base.png` | A |
| 12 | AG-S1 | `art-inbox/hist-013/AG/sprite-s1.png` | `art-inbox/hist-013/AG/base.png` | A |
| 13 | AG-S2 | `art-inbox/hist-013/AG/sprite-s2.png` | `art-inbox/hist-013/AG/base.png` | A |
| 14 | AG-S3 | `art-inbox/hist-013/AG/sprite-s3.png` | `art-inbox/hist-013/AG/base.png` | A |
| 15 | AG-S4 | `art-inbox/hist-013/AG/sprite-s4.png` | `art-inbox/hist-013/AG/base.png` | A |
| 16 | AG2-S1 | `art-inbox/hist-013/AG2/sprite-s1.png` | `art-inbox/hist-013/AG2/base.png` | A |
| 17 | AG2-S2 | `art-inbox/hist-013/AG2/sprite-s2.png` | `art-inbox/hist-013/AG2/base.png` | A |
| 18 | AG2-S3 | `art-inbox/hist-013/AG2/sprite-s3.png` | `art-inbox/hist-013/AG2/base.png` | A |
| 19 | IS-S1 | `art-inbox/hist-013/IS/sprite-s1.png` | `art-inbox/hist-013/IS/base.png` | A |
| 20 | AB-S1 | `art-inbox/hist-013/AB/sprite-s1.png` | `art-inbox/hist-013/AB/base.png` | A |
| 21 | DESP-S1 | `art-inbox/hist-013/DESP/sprite-s1.png` | `art-inbox/hist-013/DESP/base.png` | A |
| 22 | AGIS-S1 | `art-inbox/hist-013/AGIS/sprite-s1.png` | `art-inbox/hist-013/AGIS/base.png` | A |
| 23 | PR-S1 | `art-inbox/hist-013/PR/sprite-s1.png` | `art-inbox/hist-013/PR/base.png` | A |
| 24 | PR-S2 | `art-inbox/hist-013/PR/sprite-s2.png` | `art-inbox/hist-013/PR/base.png` | A |
| 25 | PRM | `art-inbox/hist-013/PROPS/iris-manos-celular.png` | `art-inbox/hist-013/PR/base.png` | A |
| 26 | FOTO | `art-inbox/hist-013/PROPS/foto-grupo.png` | `art-inbox/hist-013/PR/base.png` | A |
| 27 | FHb | `art-inbox/hist-013/FH/l0.png` | `art-inbox/hist-013/FH/full.png` | B |
| 28 | FHc | `art-inbox/hist-013/FH/l1.png` | `art-inbox/hist-013/FH/full.png` | B |
| 29 | FSb | `art-inbox/hist-013/FS/l0.png` | `art-inbox/hist-013/FS/full.png` | B |
| 30 | FSc | `art-inbox/hist-013/FS/l1.png` | `art-inbox/hist-013/FS/full.png` | B |
| 31 | FAb | `art-inbox/hist-013/FA/l0.png` | `art-inbox/hist-013/FA/full.png` | B |
| 32 | FAc | `art-inbox/hist-013/FA/l1.png` | `art-inbox/hist-013/FA/full.png` | B |
| 33 | FBb | `art-inbox/hist-013/FB/l0.png` | `art-inbox/hist-013/FB/full.png` | B |
| 34 | FBc | `art-inbox/hist-013/FB/l1.png` | `art-inbox/hist-013/FB/full.png` | B |
| 35 | PORTADA-AG | `art-inbox/hist-013/PORTADA/agar.png` | `art-inbox/hist-013/AG/base.png` | C |
| 36 | PORTADA-IR | `art-inbox/hist-013/PORTADA/iris.png` | `art-inbox/hist-013/PR/base.png` | C |
| 37 | APP-1 | `art-inbox/hist-013/APP/lectura-genesis-16.png` | — (mockup en código) | A |

Sin la prioridad B, el animatic usa cada `full.png` como placa fija (con push-in y paneos, sin parallax).

---

## Fase 1 · Bases de personaje

### AG — Base de Agar (Génesis 16)

**Salida:** `art-inbox/hist-013/AG/base.png` · **Adjuntar:** `public/assets/characters/agar/agar-weary-traveler-full-body.png` · **Prioridad:** A

Uso: Diseño de Agar para todo el episodio. La imagen adjunta es su diseño en HIST-001: se usa como **diseño del personaje**, no como referencia de estilo.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la mujer de la imagen adjunta; conserva su diseño, su cara, su vestuario y sus colores, redibujada como pieza limpia para animar. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Pose: de pie, de tres cuartos hacia la derecha, medio cuerpo con un corte recto a la altura de la cadera; expresión cansada y contenida; boca cerrada; brazos relajados a los lados. Sin el resplandor ni el fondo oscuro de la imagen adjunta.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### IS — Base de Ismael adolescente

**Salida:** `art-inbox/hist-013/IS/base.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Ismael en Génesis 21.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Ismael: muchacho de unos 15 o 16 años, delgado y de piernas largas, piel morena cálida, cabello negro rizado y abundante con una cinta de tela color óxido en la frente, sin barba (solo una sombra de bozo), ojos oscuros; túnica corta de lino crema gastado, manto de lana azul índigo apagado cruzado sobre un hombro, faja de cuerda y sandalias. Paleta: crema, índigo apagado, óxido y piel cálida. Nada verde.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión seria y cansada; boca cerrada; brazos relajados a los lados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### AB — Base de Abraham (Génesis 21)

**Salida:** `art-inbox/hist-013/AB/base.png` · **Adjuntar:** `public/assets/characters/abraham/abraham-patriarch.png` · **Prioridad:** A

Uso: Abraham en la despedida. La imagen adjunta es su diseño en HIST-002: se usa como **diseño del personaje**.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el hombre de la imagen adjunta; conserva su diseño, su cara, su vestuario y sus colores, redibujado como pieza limpia para animar. Ficha: Abraham: anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde.
Pose: de pie, de tres cuartos hacia la izquierda, medio cuerpo con un corte recto a la altura de la cadera; expresión preocupada y triste; boca cerrada; brazos relajados a los lados. Sin el resplandor ni el fondo oscuro de la imagen adjunta.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### PR — Base de Iris (protagonista de la serie)

**Salida:** `art-inbox/hist-013/PR/base.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Base de **Iris**, protagonista de la serie (ficha fija en [`PERSONAJES.md`](PERSONAJES.md)). Se ve de espaldas: la cara nunca aparece de frente.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: Iris: mujer joven de unos 23 años, de complexión delgada; cabello castaño oscuro, largo hasta media espalda y ondulado, recogido en una coleta baja con mechones sueltos alrededor de la cara; sudadera holgada color gris azulado apagado con las mangas un poco largas, pantalón de pijama gris claro y calcetines blancos; en la muñeca izquierda, una pulsera tejida de hilos de colores (rojo, naranja, amarillo, azul y violeta, sin verde), el único color vivo de su ropa. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris azulado, gris claro, azul noche, la luz fría del celular y los colores de la pulsera. Nada verde.
Pose: sentada en el borde de una cama, vista de espaldas y un poco de lado (tres cuartos de espaldas), medio cuerpo con un corte recto a la altura de la cadera; los hombros algo caídos; sostiene un celular con las dos manos frente al pecho, con la pantalla hacia su cara, de modo que no se ve la pantalla; la luz fría del celular ilumina apenas el borde de la mejilla y la mano. La cara no se ve.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```


## Fase 2 · Escenarios (escenas completas)

Las capas (`l0`, `l1`) se piden en la fase 5, como ediciones de cada escena completa. Lienzos calculados en [`nadie-me-ve-recursos.md`](nadie-me-ve-recursos.md) §4.

### FHa — El cuarto de Iris (de la serie), escena completa

**Salida:** `art-inbox/hist-013/FH/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Gancho (H1–H5), regreso al presente (C6, T3) y cierre (R1). **Fondo fijo de Iris** (texto de [`PERSONAJES.md`](PERSONAJES.md)). Capas: l0 pared y ventana (p 0,5) · l1 cama y mesa de noche (p 1,0). Croma de las capas: magenta.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Escenario: El cuarto de Iris: un cuarto pequeño en un apartamento de ciudad latinoamericana de hoy, de noche, con la luz apagada. Una cama individual con colcha azul oscura y un cojín gris, contra la pared del fondo pintada de rosa viejo; a la derecha, una ventana con cortina clara entreabierta por la que entra la luz azul de la noche y se ven luces lejanas de edificios, y del marco de la ventana cuelga de un hilo un cristal tallado transparente, pequeño; a la izquierda, una mesa de noche con una lámpara apagada, un vaso, unos cuadernos y una mochila en el suelo. Bajo la puerta entra un hilo de luz cálida del pasillo, porque en la casa hay gente despierta. El borde de la cama queda en el centro, libre para colocar a una persona sentada de espaldas.
Sin personas. Luz azul nocturna con sombras profundas y el acento de luz propio del cuarto.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 2400 × 1600; mínimo 2316 × 1276). Escena completa en una sola imagen
```

### FSa — Camino y fuente de Shur, escena completa (16:9)

**Salida:** `art-inbox/hist-013/FS/full.png` · **Adjuntar:** `public/assets/backgrounds/shur-spring/shur-spring-full-scene-reference.png` · **Prioridad:** A

Uso: Primera historia (B1, B5–B10) y «Lo que dice el texto» (T1). Es el mismo lugar de HIST-001, rehecho en horizontal: la imagen adjunta es **referencia de diseño del lugar**. Capas: l0 cielo y montes (p 0,3) · l1 camino, rocas y fuente (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: el mismo lugar de la imagen adjunta, rehecho como escena horizontal y más ancha: un camino de tierra anaranjada que serpentea por el desierto de Shur entre rocas redondeadas, hacia montes violetas bajo un cielo de amanecer violeta y naranja con nubes planas. En el centro del cuadro, junto a unas rocas grandes, una fuente: un chorro pequeño de agua que cae sobre una poza de agua turquesa. A la izquierda, el camino largo y vacío por donde se llega; delante de la poza, un espacio de suelo despejado para colocar después a una mujer sentada de medio cuerpo; a la derecha de la poza, espacio despejado para una figura de pie a contraluz. Sin personas. Luz cálida del amanecer con sombras profundas.
Paleta: naranja tierra, ocre, violeta, turquesa del agua y luz dorada.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 2880 × 1920; mínimo 2616 × 1256). Escena completa en una sola imagen
```

### FAa — Campamento de Abram, escena completa

**Salida:** `art-inbox/hist-013/FA/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Las dos historias (B2–B4 de día; C1–C2 con luz de madrugada, que se cambia en Remotion). Lleva la altura del corte vertical del Eco. Capas: l0 cielo y montes (p 0,3) · l1 tiendas y suelo (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: el campamento de un pastor rico en el desierto del Néguev, en tiempos antiguos, a media mañana. Tiendas grandes de pelo de cabra, oscuras, sostenidas con palos y cuerdas, sobre un suelo de tierra y piedras; algunas vasijas de barro, un fuego apagado con piedras alrededor, cuerdas y odres colgados. Al fondo, colinas peladas color arena y un cielo claro con calima. En la entrada de la tienda más grande, a la izquierda y en el plano medio, dos figuras pequeñas pintadas dentro de la escena, con caras sencillas, nunca en silueta: un hombre mayor de barba canosa con manto terracota y una mujer madura con manto azul apagado sobre la cabeza, que hablan entre ellos. El centro del cuadro, en primer término, queda despejado para colocar después a una persona de medio cuerpo. Luz cálida de mañana con sombras profundas bajo las tiendas.
Paleta: negro pardo de las tiendas, arena, ocre, terracota y azul apagado.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 3072 × 2048; mínimo 2316 × 2096 por el recorte vertical). Escena completa en una sola imagen
```

### FBa — Desierto de Beerseba, escena completa

**Salida:** `art-inbox/hist-013/FB/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Toda la segunda historia (C3–C10) y T2. Lleva la altura del corte vertical del Eco. La fuente va pequeña y escondida entre rocas a la derecha: se descubre con un paneo. Capas: l0 cielo y dunas lejanas (p 0,3) · l1 suelo, arbusto, rocas y fuente (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: el desierto de Beerseba en tiempos antiguos, a media tarde, con sol duro. Una llanura de tierra clara y piedras, con dunas bajas y colinas peladas al fondo bajo un cielo pálido, casi blanco por el calor. A la izquierda del centro, un arbusto seco y espinoso, gris y pardo, sin hojas verdes, que da una sombra pequeña sobre el suelo, con espacio debajo para un muchacho sentado. En el centro, suelo abierto y despejado para colocar después a una mujer sentada de medio cuerpo. A la derecha del centro, a menos de un tercio del ancho del arbusto, un grupo de rocas grandes y, entre ellas, medio escondida, una fuente pequeña de agua clara que brilla apenas: se ve si uno mira, pero no llama la atención. Sin personas. Luz cálida y dura con sombras cortas y profundas.
Paleta: arena clara, ocre, gris pardo, blanco cálido del cielo y un brillo azul pálido del agua.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 3072 × 2048; mínimo 2916 × 2096). Escena completa en una sola imagen
```


## Fase 3 · Agar mayor y las parejas

### AG2 — Base de Agar mayor (Génesis 21), edición de AG

**Salida:** `art-inbox/hist-013/AG2/base.png` · **Adjuntar:** `art-inbox/hist-013/AG/base.png` · **Prioridad:** A

Uso: Edición de la base AG: la misma mujer, unos quince años después. Es una **edición**: no lleva la Dirección común.

```text
Edita la imagen adjunta para crear la misma mujer, unos quince años mayor. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, pose, estilo de dibujo, trazos, luz, el diseño del vestuario y el fondo verde liso #00FF00.
Cambia solo: la edad y el desgaste. Líneas finas junto a los ojos, algunas canas en las sienes, rostro un poco más delgado y curtido por el sol; el manto granate más deslavado, el velo y la túnica más gastados y con polvo del camino en el borde. Expresión cansada.
La cara sigue siendo la misma mujer: no cambies sus rasgos, solo envejécela.
Entrega una sola imagen, sin texto.
```

### DESP — Abraham y Agar en la despedida, base de pareja

**Salida:** `art-inbox/hist-013/DESP/base.png` · **Adjuntar:** `art-inbox/hist-013/AB/base.png`, `art-inbox/hist-013/AG2/base.png` · **Prioridad:** A

Uso: Base del plano C2. Abraham a la izquierda, Agar (mayor) a la derecha.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: Abraham: anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde.
Pose: los dos de pie, frente a frente, de perfil a tres cuartos, medio cuerpo con un corte recto a la altura de la cadera. Abraham a la izquierda, con un odre de cuero lleno de agua en las dos manos, a la altura del pecho, a punto de dárselo; una pequeña bolsa de tela con pan cuelga ya del hombro de Agar. Agar a la derecha, con la mirada baja. Los dos con expresión triste y contenida; bocas cerradas. Hay un espacio claro entre los dos.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### AGIS — Agar le da de beber a Ismael, base de pareja

**Salida:** `art-inbox/hist-013/AGIS/base.png` · **Adjuntar:** `art-inbox/hist-013/AG2/base.png`, `art-inbox/hist-013/IS/base.png` · **Prioridad:** A

Uso: Base del plano C10.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde. Ficha: Ismael: muchacho de unos 15 o 16 años, delgado y de piernas largas, piel morena cálida, cabello negro rizado y abundante con una cinta de tela color óxido en la frente, sin barba (solo una sombra de bozo), ojos oscuros; túnica corta de lino crema gastado, manto de lana azul índigo apagado cruzado sobre un hombro, faja de cuerda y sandalias. Paleta: crema, índigo apagado, óxido y piel cálida. Nada verde.
Pose: Ismael sentado en el suelo a la izquierda, de perfil a tres cuartos, débil, con la espalda algo encorvada; Agar arrodillada a la derecha, frente a él, sosteniendo con las dos manos un odre de cuero lleno de agua, cerca de su boca, sin tocarla todavía. Plano medio de los dos, con un corte recto bajo las rodillas de Agar. Expresión de Agar: preocupada y tierna; Ismael con los ojos entrecerrados. Bocas cerradas.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```


## Fase 4 · Hojas de sprites y props de prioridad A

### AG-S1 — Hoja S1 · Agar en el campamento

**Salida:** `art-inbox/hist-013/AG/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/AG/base.png` · **Prioridad:** A

Uso: B2, B3 y B4. Lleva un cántaro de barro al hombro.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De tres cuartos hacia la derecha, como en la imagen adjunta, con un cántaro de barro sostenido sobre el hombro izquierdo con una mano, igual en todos los cuadros. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. mira hacia abajo, cansada, los ojos bajos
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta apenas la cabeza y mira de reojo hacia la derecha, con dureza: cejas bajas y labios apretados
4. vuelve a bajar la vista, seria y herida
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AG-S2 — Hoja S2 · Agar huye por el desierto

**Salida:** `art-inbox/hist-013/AG/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-013/AG/base.png` · **Prioridad:** A

Uso: B5. Cuerpo entero de lado, caminando hacia la izquierda; los pies quedan casi ocultos por la túnica (no es un ciclo de caminata: el desplazamiento lo hace la cámara).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, de perfil, caminando hacia la izquierda, con los pies apoyados en el mismo lugar de cada celda y casi ocultos por el borde de la túnica. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. camina con la cabeza baja, cansada, el manto apretado contra el cuerpo
2. gira la cabeza para mirar atrás por encima del hombro, con miedo
3. vuelve la vista al frente y se lleva una mano al vientre
4. sigue caminando con la mano en el vientre, decidida y cansada
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AG-S3 — Hoja S3 · Agar en la fuente oye su nombre

**Salida:** `art-inbox/hist-013/AG/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-013/AG/base.png` · **Prioridad:** A

Uso: B6, B7 y B8. Sentada en el suelo junto a la poza, de tres cuartos hacia la derecha (hacia donde estará el ángel).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales (tres columnas y dos filas), leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas: sentada en el suelo con las piernas recogidas de lado, de tres cuartos hacia la derecha, encuadrada de la cabeza a las rodillas, con el borde inferior de la celda cortando a la misma altura en todas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. rendida: la cabeza baja, los hombros caídos, las manos sueltas en el regazo
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta la cabeza de golpe hacia la derecha, como si alguien la llamara
4. sorpresa: ojos muy abiertos, cejas altas, una mano en el pecho
5. escucha con atención, la cabeza un poco inclinada, todavía con la mano en el pecho
6. responde con la mirada baja y triste, sin abrir la boca, la mano baja al vientre
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AG-S4 — Hoja S4 · Agar oye la promesa y mira arriba

**Salida:** `art-inbox/hist-013/AG/sprite-s4.png` · **Adjuntar:** `art-inbox/hist-013/AG/base.png` · **Prioridad:** A

Uso: B9 y B10. El mismo encuadre de S3 (sentada); el cambio de hoja cae en un corte.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas: sentada en el suelo con las piernas recogidas de lado, de tres cuartos hacia la derecha, encuadrada de la cabeza a las rodillas, con el borde inferior de la celda cortando a la misma altura en todas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. alivio: los ojos brillantes con lágrimas suaves, una sonrisa muy leve, la mano en el vientre
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta la cara hacia arriba y a la derecha, con asombro sereno
4. serena, con las dos manos sobre el pecho y la mirada hacia arriba, en paz
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AG2-S1 — Hoja S1 · Agar mayor y el odre vacío

**Salida:** `art-inbox/hist-013/AG2/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/AG2/base.png` · **Prioridad:** A

Uso: C3. Medio cuerpo, de tres cuartos hacia la izquierda; el odre cuelga del hombro.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De tres cuartos hacia la izquierda, con un odre de cuero colgado del hombro por una correa. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. camina cansada, con la mano en la correa del odre, la mirada al frente
2. toma el odre con las dos manos y lo sacude: está vacío y flácido; preocupación
3. baja el odre vacío, los hombros caen
4. gira la cabeza hacia la derecha, hacia el muchacho que no se ve, con angustia contenida
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AG2-S2 — Hoja S2 · Agar mayor llora lejos

**Salida:** `art-inbox/hist-013/AG2/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-013/AG2/base.png` · **Prioridad:** A

Uso: C4 y C5. Sentada en el suelo, de perfil hacia la izquierda (de espaldas al muchacho). Nada gráfico: el dolor está en el gesto.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas: sentada en el suelo con las rodillas recogidas, de perfil hacia la izquierda, encuadrada de la cabeza a los pies, con el odre vacío en el suelo a su lado. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. mira al suelo, abatida, los brazos sobre las rodillas
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. se cubre la cara con las dos manos
4. con la cara cubierta, los hombros encogidos y la espalda curvada por el llanto
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AG2-S3 — Hoja S3 · Agar mayor alza la vista y ve la fuente

**Salida:** `art-inbox/hist-013/AG2/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-013/AG2/base.png` · **Prioridad:** A

Uso: C8 y C9. El mismo encuadre de S2; el cambio de hoja cae en un corte.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales (tres columnas y dos filas), leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas: sentada en el suelo con las rodillas recogidas, de perfil hacia la izquierda, encuadrada de la cabeza a los pies, con el odre vacío en el suelo a su lado. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. baja las manos de la cara despacio; los ojos húmedos
2. alza la vista hacia arriba, como si oyera algo
3. escucha, quieta, con los labios cerrados y la cara levantada
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
5. gira la cabeza hacia la derecha, por encima del hombro
6. asombro: ojos muy abiertos y una mano que se adelanta hacia la derecha
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### IS-S1 — Hoja S1 · Ismael bajo el arbusto

**Salida:** `art-inbox/hist-013/IS/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/IS/base.png` · **Prioridad:** A

Uso: C4 y C7. Sentado en el suelo con la espalda apoyada (el arbusto lo pone el fondo FB).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Ismael: muchacho de unos 15 o 16 años, delgado y de piernas largas, piel morena cálida, cabello negro rizado y abundante con una cinta de tela color óxido en la frente, sin barba (solo una sombra de bozo), ojos oscuros; túnica corta de lino crema gastado, manto de lana azul índigo apagado cruzado sobre un hombro, faja de cuerda y sandalias. Paleta: crema, índigo apagado, óxido y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas: sentado en el suelo con las piernas dobladas y la espalda apoyada hacia atrás, de tres cuartos hacia la derecha, encuadrado de la cabeza a los pies. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. débil, con la cabeza caída hacia el pecho y los ojos cerrados
2. abre los ojos apenas y los vuelve a cerrar (parpadeo lento)
3. levanta la cabeza con esfuerzo
4. mira hacia arriba, con los ojos entrecerrados por la luz
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AB-S1 — Hoja S1 · Abraham preocupado

**Salida:** `art-inbox/hist-013/AB/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/AB/base.png` · **Prioridad:** A

Uso: C1.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Abraham: anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De tres cuartos hacia la izquierda, como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. preocupado, con el ceño fruncido, mirando a lo lejos
2. cierra los ojos con dolor
3. baja la vista, triste
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### DESP-S1 — Hoja S1 · la despedida

**Salida:** `art-inbox/hist-013/DESP/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/DESP/base.png` · **Prioridad:** A

Uso: C2.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Ficha: Abraham: anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos dos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas: Abraham a la izquierda, Agar a la derecha. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. Abraham sostiene el odre de cuero lleno con las dos manos frente a Agar; ella mira al suelo
2. Abraham le pone el odre sobre el hombro izquierdo; ella sostiene la correa
3. los dos se miran un momento, tristes
4. Agar se da vuelta hacia la derecha para irse, de tres cuartos de espaldas; Abraham baja las manos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### AGIS-S1 — Hoja S1 · Agar le da de beber a Ismael

**Salida:** `art-inbox/hist-013/AGIS/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/AGIS/base.png` · **Prioridad:** A

Uso: C10.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde. Ficha: Ismael: muchacho de unos 15 o 16 años, delgado y de piernas largas, piel morena cálida, cabello negro rizado y abundante con una cinta de tela color óxido en la frente, sin barba (solo una sombra de bozo), ojos oscuros; túnica corta de lino crema gastado, manto de lana azul índigo apagado cruzado sobre un hombro, faja de cuerda y sandalias. Paleta: crema, índigo apagado, óxido y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos dos personajes, a la misma escala y en la misma posición en todas las celdas: Ismael sentado a la izquierda, Agar arrodillada a la derecha, encuadrados como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. Agar acerca el odre lleno a la boca de Ismael
2. Ismael bebe del odre, con los ojos cerrados; ella lo sostiene
3. Agar le pone una mano en la cabeza; él baja el odre
4. se miran con alivio, una sonrisa leve en los dos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PR-S1 — Hoja S1 · Iris y el chat sin respuesta (de la serie)

**Salida:** `art-inbox/hist-013/PR/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/PR/base.png` · **Prioridad:** A

Uso: H1, H2, H5 y C6. De espaldas: la cara nunca se ve.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Iris: mujer joven de unos 23 años, de complexión delgada; cabello castaño oscuro, largo hasta media espalda y ondulado, recogido en una coleta baja con mechones sueltos alrededor de la cara; sudadera holgada color gris azulado apagado con las mangas un poco largas, pantalón de pijama gris claro y calcetines blancos; en la muñeca izquierda, una pulsera tejida de hilos de colores (rojo, naranja, amarillo, azul y violeta, sin verde), el único color vivo de su ropa. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris azulado, gris claro, azul noche, la luz fría del celular y los colores de la pulsera. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Sentada en el borde de una cama, vista tres cuartos de espaldas, como en la imagen adjunta. La cara no se ve en ningún cuadro. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. mira el celular que sostiene con las dos manos frente al pecho; la luz fría le toca la mejilla
2. baja el celular al regazo; la luz queda abajo
3. inclina la cabeza hacia abajo, los hombros caídos
4. gira apenas la cabeza hacia la derecha, hacia una ventana que no se ve, sin mostrar la cara
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PR-S2 — Hoja S2 · Iris levanta el celular (de la serie)

**Salida:** `art-inbox/hist-013/PR/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-013/PR/base.png` · **Prioridad:** A

Uso: T3 y R1. El mismo encuadre de S1; el cambio de hoja cae en un corte.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Iris: mujer joven de unos 23 años, de complexión delgada; cabello castaño oscuro, largo hasta media espalda y ondulado, recogido en una coleta baja con mechones sueltos alrededor de la cara; sudadera holgada color gris azulado apagado con las mangas un poco largas, pantalón de pijama gris claro y calcetines blancos; en la muñeca izquierda, una pulsera tejida de hilos de colores (rojo, naranja, amarillo, azul y violeta, sin verde), el único color vivo de su ropa. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris azulado, gris claro, azul noche, la luz fría del celular y los colores de la pulsera. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Sentada en el borde de una cama, vista tres cuartos de espaldas, como en la imagen adjunta. La cara no se ve en ningún cuadro. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. el celular en el regazo, la cabeza baja
2. levanta el celular con las dos manos
3. lo mira, con el celular frente al pecho; la luz le toca la mejilla
4. los hombros se relajan y la espalda se endereza un poco, todavía mirando el celular
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PRM — Manos de Iris con el celular (de la serie)

**Salida:** `art-inbox/hist-013/PROPS/iris-manos-celular.png` · **Adjuntar:** `art-inbox/hist-013/PR/base.png` · **Prioridad:** A

Uso: Insertos del chat (H1, R1), de la foto (H4) y apoyo de la app. Remotion pone el contenido sobre la pantalla negra.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Prop: las manos del personaje de la imagen adjunta, con las mangas de la sudadera gris azulado apagado y la pulsera de hilos de colores en la muñeca izquierda, sosteniendo un celular moderno sin marcas, vistas por encima de su hombro derecho en un plano cerrado. El celular queda de frente a la cámara, centrado y grande, ocupando casi la mitad del alto del cuadro, con la pantalla completamente negra y lisa, rectangular, sin reflejos, sin iconos y sin contenido. Se ve un poco del hombro y de la cama abajo, desenfocados. La luz fría sale de la pantalla hacia los dedos.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### FOTO — Foto del grupo con el personaje en la orilla

**Salida:** `art-inbox/hist-013/PROPS/foto-grupo.png` · **Adjuntar:** `art-inbox/hist-013/PR/base.png` · **Prioridad:** A

Uso: H4. Va dentro de la pantalla de PRM. Las caras son sencillas e inventadas.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Prop: una foto de grupo de hoy, como la que se ve en un celular, en formato horizontal: seis jóvenes amigos inventados, con caras sencillas y expresivas, nunca en silueta, sin parecido con nadie real, abrazados y sonriendo a la cámara en una reunión de noche, con ropa actual de colores variados (sin verde) y luces cálidas de fondo. En el borde derecho de la foto, cortada por el marco, está la joven de la imagen adjunta, con la sudadera gris azulado apagado: se le ve solo la mitad del cuerpo, de perfil perdido, mirando hacia otro lado, sin abrazar a nadie. Nadie la mira. Sin texto ni marcas.
Formato: horizontal 3:2 a la mayor resolución disponible. La foto ocupa toda la imagen, sin marco de celular.
```


## Fase 5 · Capas de fondo (ediciones de las escenas completas)

Estas imágenes son **ediciones**: adjunta la escena completa indicada y envía el prompt tal cual. No llevan la Dirección común.

### FHb — FH capa lejana (opaca)

**Salida:** `art-inbox/hist-013/FH/l0.png` · **Adjuntar:** `art-inbox/hist-013/FH/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina la cama, la almohada, la colcha y la mesa de noche con todo lo que tiene encima. Pinta solo lo que quedaría detrás: la pared del cuarto, la ventana con la cortina y la noche, y el suelo, extendidos a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FHc — FH capa cercana

**Salida:** `art-inbox/hist-013/FH/l1.png` · **Adjuntar:** `art-inbox/hist-013/FH/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: la pared, la ventana, la cortina y la noche de afuera se sustituyen por magenta liso #FF00FF. La cama, la almohada, la colcha, la mesa de noche con sus objetos y el suelo cercano quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FSb — FS capa lejana (opaca)

**Salida:** `art-inbox/hist-013/FS/l0.png` · **Adjuntar:** `art-inbox/hist-013/FS/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina el camino, las rocas, la fuente, la poza y todo el suelo del desierto. Pinta solo lo que quedaría detrás: el cielo del amanecer con sus nubes y los montes violetas, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FSc — FS capa cercana

**Salida:** `art-inbox/hist-013/FS/l1.png` · **Adjuntar:** `art-inbox/hist-013/FS/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo, las nubes y los montes lejanos se sustituyen por verde liso #00FF00. El camino, las rocas, la fuente, la poza y el suelo del desierto quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FAb — FA capa lejana (opaca)

**Salida:** `art-inbox/hist-013/FA/l0.png` · **Adjuntar:** `art-inbox/hist-013/FA/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina las tiendas, las personas, las vasijas, el fuego, los odres y todo el suelo del campamento. Pinta solo lo que quedaría detrás: el cielo con calima y las colinas color arena, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FAc — FA capa cercana

**Salida:** `art-inbox/hist-013/FA/l1.png` · **Adjuntar:** `art-inbox/hist-013/FA/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo y las colinas lejanas se sustituyen por verde liso #00FF00. Las tiendas, las dos personas, las vasijas, el fuego apagado, los odres y el suelo quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FBb — FB capa lejana (opaca)

**Salida:** `art-inbox/hist-013/FB/l0.png` · **Adjuntar:** `art-inbox/hist-013/FB/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina el arbusto, las rocas, la fuente y todo el suelo de la llanura. Pinta solo lo que quedaría detrás: el cielo pálido, las dunas bajas y las colinas del fondo, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FBc — FB capa cercana

**Salida:** `art-inbox/hist-013/FB/l1.png` · **Adjuntar:** `art-inbox/hist-013/FB/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo, las dunas lejanas y las colinas del fondo se sustituyen por verde liso #00FF00. El suelo, el arbusto seco, las rocas y la fuente quedan idénticos.
Entrega una sola imagen, sin texto.
```


## Fase 6 · Arte de portada (dos opciones)

### PORTADA-AG — Arte de portada · Agar en la luz

**Salida:** `art-inbox/hist-013/PORTADA/agar.png` · **Adjuntar:** `art-inbox/hist-013/AG/base.png` · **Prioridad:** C

Uso: Opción 1 de portada del Cap 1: el arte del relato. Sigue la plantilla de [`PORTADAS.md`](PORTADAS.md); el texto, la onda y el símbolo se componen en Remotion (miniatura de YouTube y portada de la app).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Personaje: la mujer de la imagen adjunta, con el mismo diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Arte de portada, sin texto: Agar, sentada sola en el suelo del desierto, con la cara levantada hacia arriba, los ojos húmedos y una expresión de alguien que por fin se siente vista, en el centro exacto del cuadro, de medio cuerpo y grande, iluminado por un haz de luz cálida que cae desde arriba, como si alguien lo escuchara. La cara o la figura queda en la mitad superior del cuadro. Todo lo demás es penumbra azul noche que se oscurece hacia los dos bordes laterales hasta casi negro (#0d1024), lisa y sin objetos en el tercio izquierdo y en el tercio derecho, para poner texto después. Se lee bien aunque se vea muy pequeña. Sin texto, sin letras, sin logotipos.
Formato: horizontal 16:9 a la mayor resolución disponible.
```

### PORTADA-IR — Arte de portada · Iris en la luz

**Salida:** `art-inbox/hist-013/PORTADA/iris.png` · **Adjuntar:** `art-inbox/hist-013/PR/base.png` · **Prioridad:** C

Uso: Opción 2 de portada del Cap 1: la protagonista. Misma plantilla. A Iris no se le ve la cara: la fuerza está en la luz y en la pulsera de colores.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: la joven de la imagen adjunta, con el mismo diseño. Ficha: Iris: mujer joven de unos 23 años, de complexión delgada; cabello castaño oscuro, largo hasta media espalda y ondulado, recogido en una coleta baja con mechones sueltos alrededor de la cara; sudadera holgada color gris azulado apagado con las mangas un poco largas, pantalón de pijama gris claro y calcetines blancos; en la muñeca izquierda, una pulsera tejida de hilos de colores (rojo, naranja, amarillo, azul y violeta, sin verde), el único color vivo de su ropa. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris azulado, gris claro, azul noche, la luz fría del celular y los colores de la pulsera. Nada verde.
Arte de portada, sin texto: Iris, sentada en el borde de su cama, vista de espaldas, con la cabeza un poco levantada hacia arriba y el celular apagado en el regazo, la pulsera de colores visible en la muñeca, en el centro exacto del cuadro, de medio cuerpo y grande, iluminado por un haz de luz cálida que cae desde arriba, como si alguien lo escuchara. La cara o la figura queda en la mitad superior del cuadro. Todo lo demás es penumbra azul noche que se oscurece hacia los dos bordes laterales hasta casi negro (#0d1024), lisa y sin objetos en el tercio izquierdo y en el tercio derecho, para poner texto después. Se lee bien aunque se vea muy pequeña. Sin texto, sin letras, sin logotipos. La cara no se ve.
Formato: horizontal 16:9 a la mayor resolución disponible.
```

## Fase 7 · Bucles de viento (opcional, 2026-11-30)

Plantilla de [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) §8.3. El cuerpo y la cara no cambian: solo se mueven el manto, el velo y el pelo. El viento viene siempre **de la izquierda**, igual que la arena en código. B5 (AG-S2) no lleva bucle: ya camina y cambia de gesto, y el viento encima pediría parches.

### AG-V1 — Bucle de viento · Agar en Shur (B1)

**Salida:** `art-inbox/hist-013/AG/viento-base.png` · **Adjuntar:** `public/assets/characters/hist-013/agar/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta, en la misma pose, encuadre y escala; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Hoja de bucle de viento de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. En las 4 celdas el cuerpo, la cara, la expresión, las manos, los pies y la luz son EXACTAMENTE iguales, en la misma posición. Solo se mueven el manto granate, el borde del velo crema y los mechones de pelo que asoman, empujados por un viento suave del desierto que viene de la izquierda:
1. el manto ondula hacia la derecha, onda abierta; el borde del velo flota apenas
2. la onda avanza hacia la punta del manto; el borde se levanta un poco
3. el manto se recoge, onda corta cerca del cuerpo; el velo vuelve a caer
4. la onda vuelve a abrirse, lista para enlazar con el cuadro 1 sin salto
Boca cerrada. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; amplía ×2.
```

### AG-V2 — Bucle de viento · Agar serena en Shur (B10)

**Salida:** `art-inbox/hist-013/AG/viento-s4.png` · **Adjuntar:** `public/assets/characters/hist-013/agar/s4/s4-serena.png` · **Prioridad:** B

Uso: B10, desde el corte a «serena» hasta el final del plano (el tramo más largo y quieto de la primera historia).

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta, en la misma pose, encuadre y escala; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde.
Hoja de bucle de viento de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Ella está sentada en el suelo, de tres cuartos hacia la derecha, encuadrada de la cabeza a las rodillas, con el borde inferior de la celda cortando a la misma altura en todas, igual que en la imagen adjunta. En las 4 celdas el cuerpo, la cara, la expresión serena, las manos y la luz son EXACTAMENTE iguales, en la misma posición. Solo se mueven el borde del velo crema, los mechones de pelo que asoman y la parte del manto granate que cae del hombro, empujados por una brisa muy suave que viene de la izquierda:
1. el velo y el manto ondulan hacia la derecha, onda abierta
2. la onda avanza hacia el borde de la tela; un mechón se levanta un poco
3. la tela se recoge cerca del cuerpo; el mechón cae
4. la onda vuelve a abrirse, lista para enlazar con el cuadro 1 sin salto
Boca cerrada. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; amplía ×2.
```

### AG2-V1 — Bucle de viento · Agar mayor camina por Beerseba (C3)

**Salida:** `art-inbox/hist-013/AG2/viento-s1.png` · **Adjuntar:** `public/assets/characters/hist-013/agar-21/s1/s1-camina.png` · **Prioridad:** B

Uso: C3, en el tramo general antes de «sacude». El viento es más fuerte que en Shur: es la sed y la angustia.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta, en la misma pose, encuadre y escala; no cambies su diseño. Ficha: Agar: mujer adulta joven, de unos 25 años, piel morena clara y cálida, rostro ovalado de rasgos finos, ojos oscuros grandes y cejas marcadas, cabello castaño oscuro, largo y ondulado, que asoma bajo un velo de tela crema; túnica larga de lino crema con faja ancha marrón, manto rojo granate apagado que cae de los hombros, sandalias de cuero. Paleta: crema, granate apagado, marrón y piel cálida. Nada verde. Agar, unos quince años mayor: la misma mujer de la ficha anterior, con líneas finas junto a los ojos, algunas canas en las sienes, rostro más delgado y curtido por el sol; el mismo vestuario, más gastado y desteñido, con el manto granate deslavado y polvo del camino en el borde de la túnica. Nada verde.
Hoja de bucle de viento de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. En las 4 celdas el cuerpo, la cara, la expresión, las manos, los pies, lo que lleva en las manos y la luz son EXACTAMENTE iguales, en la misma posición que en la imagen adjunta. Solo se mueven el manto granate deslavado, el borde del velo y los mechones de pelo, empujados por un viento caliente y firme del desierto que viene de la izquierda:
1. el manto se abre hacia la derecha, onda amplia; el velo tira hacia atrás
2. la onda avanza hacia la punta del manto; el borde se levanta y flamea
3. el manto se recoge un instante, onda corta cerca del cuerpo
4. la onda vuelve a abrirse con fuerza, lista para enlazar con el cuadro 1 sin salto
Boca cerrada. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; amplía ×2.
```

### Procesar y usar

| ID | Comando de preproducción |
|---|---|
| AG-V1 | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG/viento-base.png public/assets/characters/hist-013/agar/viento-base --grid 2x2 --names v1,v2,v3,v4` |
| AG-V2 | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG/viento-s4.png public/assets/characters/hist-013/agar/viento-s4 --grid 2x2 --names v1,v2,v3,v4` |
| AG2-V1 | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG2/viento-s1.png public/assets/characters/hist-013/agar-21/viento-s1 --grid 2x2 --names v1,v2,v3,v4` |

Sin `--no-align`: el alineado normal fija el cuerpo y solo deja moverse la tela. QA con `preview` en bucle; si hay salto al volver a `v1`, se regenera. En Remotion: `loopCuts(frames, desde, hasta, { hold: 4 })` con `dissolve: 2` en el tramo del bucle (en B10, desde el corte a «serena»; en C3, hasta «sacude»).

## Fase 8 · Sara, Isaac y la burla (revisión del animatic, 2026-11-30)

Pedido de la persona al ver el animatic (2026-11-30): ilustrar lo que la voz cuenta en C1 y que hoy solo se oye.
- Sara con su niño Isaac.
- Ismael que se burla de Isaac mientras juegan, corriendo.
- Sara, molesta, le pide a Abraham que eche a la sierva y a su hijo, señalando hacia afuera, y Abraham la escucha con la cabeza baja.

Esto **cambia la decisión anterior** de no dibujar a Sara aparte (recursos §1): ahora la pide la persona.

**Cuidado de tono:** Sara está molesta y firme, como una madre que defiende a su hijo, pero no es una villana. No lleva gesto de odio ni caricatura. Nadie habla en cuadro: todas las bocas van cerradas, y la discusión se cuenta con el gesto y la mano.

**Ismael** es el mismo de IS, con unos 16 años. **Isaac** es un niño de unos 3 años: el texto habla del día en que fue destetado (Gn 21:8). **La burla** es una risa de adolescente que señala al pequeño, sin empujones ni golpes.

**Sara** es la misma mujer pintada en el campamento (FA), con su manto azul apagado, unos quince años mayor.
- La referencia es `art-inbox/hist-013/SA/ref-sarai.png`, un recorte de FA.
- Se adjunta como **diseño del personaje**: es una imagen de este mismo lote, no de otro episodio.

**Lista de la fase 8**, en orden; se genera de corrido, igual que el lote:

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 38 | SA | `art-inbox/hist-013/SA/base.png` | `art-inbox/hist-013/SA/ref-sarai.png` | A |
| 39 | ISA | `art-inbox/hist-013/ISA/base.png` | nada | A |
| 40 | SAIS | `art-inbox/hist-013/SAIS/base.png` | `art-inbox/hist-013/SA/base.png`, `art-inbox/hist-013/ISA/base.png` | A |
| 41 | SAIS-S1 | `art-inbox/hist-013/SAIS/sprite-s1.png` | `art-inbox/hist-013/SAIS/base.png` | A |
| 42 | JUEGO-S1 | `art-inbox/hist-013/JUEGO/sprite-s1.png` | `public/assets/characters/hist-013/ismael/base.png`, `art-inbox/hist-013/ISA/base.png` | A |
| 43 | DISC | `art-inbox/hist-013/DISC/base.png` | `art-inbox/hist-013/SA/base.png`, `public/assets/characters/hist-013/abraham/base.png` | A |
| 44 | DISC-S1 | `art-inbox/hist-013/DISC/sprite-s1.png` | `art-inbox/hist-013/DISC/base.png` | A |

### SA — Base de Sara mayor (Génesis 21)

**Salida:** `art-inbox/hist-013/SA/base.png` · **Adjuntar:** `art-inbox/hist-013/SA/ref-sarai.png` · **Prioridad:** A

Uso: diseño de Sara para SAIS y DISC.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la mujer de la imagen adjunta; conserva su diseño, su vestuario y sus colores, unos quince años mayor, redibujada como pieza limpia para animar. Ficha: Sara: anciana de unos noventa años, digna y fuerte, piel morena clara curtida, rostro alargado con arrugas suaves, ojos oscuros vivos, cabello canoso que asoma bajo un manto azul apagado que le cubre la cabeza y los hombros; túnica larga de lino crema y una faja de cuero marrón. Paleta: azul apagado, crema, marrón y piel cálida. Nada verde.
Pose: de pie, de tres cuartos hacia la derecha, medio cuerpo con un corte recto a la altura de la cadera; expresión serena; boca cerrada; manos juntas a la altura de la cintura. Sin el fondo de la imagen adjunta.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### ISA — Base de Isaac niño

**Salida:** `art-inbox/hist-013/ISA/base.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: diseño de Isaac para SAIS y JUEGO.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Isaac: niño pequeño de unos 3 años, cachetes redondos, piel morena clara y cálida, cabello castaño oscuro corto y ondulado, ojos oscuros grandes y alegres; túnica corta de lino crema con una franja azul apagado en el borde, faja de tela azul y pies descalzos. Paleta: crema, azul apagado y piel cálida. Nada verde.
Pose: de pie, de frente, cuerpo entero, sonriendo con la boca cerrada; sostiene en una mano un pequeño juguete de madera con ruedas (un animalito tallado).
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### SAIS — Sara con Isaac en brazos, base de pareja

**Salida:** `art-inbox/hist-013/SAIS/base.png` · **Adjuntar:** `art-inbox/hist-013/SA/base.png`, `art-inbox/hist-013/ISA/base.png` · **Prioridad:** A

Uso: C1, «Sara también tuvo un hijo: Isaac».

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: Sara: anciana de unos noventa años, digna y fuerte, piel morena clara curtida, rostro alargado con arrugas suaves, ojos oscuros vivos, cabello canoso que asoma bajo un manto azul apagado que le cubre la cabeza y los hombros; túnica larga de lino crema y una faja de cuero marrón. Paleta: azul apagado, crema, marrón y piel cálida. Nada verde. Ficha: Isaac: niño pequeño de unos 3 años, cachetes redondos, piel morena clara y cálida, cabello castaño oscuro corto y ondulado, ojos oscuros grandes y alegres; túnica corta de lino crema con una franja azul apagado en el borde, faja de tela azul y pies descalzos. Paleta: crema, azul apagado y piel cálida. Nada verde.
Pose: Sara de pie, de tres cuartos hacia la derecha, medio cuerpo con un corte recto a la altura de la cadera, con Isaac sentado en su brazo, apoyado en su pecho. Sara lo mira con ternura y orgullo, con una sonrisa suave; Isaac sonríe y mira hacia adelante. Bocas cerradas.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### SAIS-S1 — Hoja S1 · Sara con Isaac

**Salida:** `art-inbox/hist-013/SAIS/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/SAIS/base.png` · **Prioridad:** A

Uso: C1, «Sara también tuvo un hijo: Isaac».

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Ficha: Sara: anciana de unos noventa años, digna y fuerte, piel morena clara curtida, rostro alargado con arrugas suaves, ojos oscuros vivos, cabello canoso que asoma bajo un manto azul apagado que le cubre la cabeza y los hombros; túnica larga de lino crema y una faja de cuero marrón. Paleta: azul apagado, crema, marrón y piel cálida. Nada verde. Ficha: Isaac: niño pequeño de unos 3 años, cachetes redondos, piel morena clara y cálida, cabello castaño oscuro corto y ondulado, ojos oscuros grandes y alegres; túnica corta de lino crema con una franja azul apagado en el borde, faja de tela azul y pies descalzos. Paleta: crema, azul apagado y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas, como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Bocas cerradas en todos los cuadros.
Cuadros:
1. Sara mira a Isaac con ternura; Isaac mira hacia adelante
2. Sara le acaricia la mejilla a Isaac con la otra mano; los dos sonríen
3. Sara levanta un poco la cara, orgullosa y feliz, mirando a lo lejos; Isaac le rodea el cuello con un brazo
4. igual al cuadro 3 con los ojos de Sara cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### JUEGO-S1 — Hoja S1 · Ismael se burla de Isaac mientras juegan

**Salida:** `art-inbox/hist-013/JUEGO/sprite-s1.png` · **Adjuntar:** `public/assets/characters/hist-013/ismael/base.png`, `art-inbox/hist-013/ISA/base.png` · **Prioridad:** A

Uso: C1, «Y el día de la fiesta del niño, Sara vio a Ismael burlándose de él». La base de Ismael es de este lote y ya está aprobada.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: Ismael: muchacho de unos 15 o 16 años, delgado y de piernas largas, piel morena cálida, cabello negro rizado y abundante con una cinta de tela color óxido en la frente, sin barba (solo una sombra de bozo), ojos oscuros; túnica corta de lino crema gastado, manto de lana azul índigo apagado cruzado sobre un hombro, faja de cuerda y sandalias. Paleta: crema, índigo apagado, óxido y piel cálida. Nada verde. Ficha: Isaac: niño pequeño de unos 3 años, cachetes redondos, piel morena clara y cálida, cabello castaño oscuro corto y ondulado, ojos oscuros grandes y alegres; túnica corta de lino crema con una franja azul apagado en el borde, faja de tela azul y pies descalzos. Paleta: crema, azul apagado y piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1). En cada celda, los dos de cuerpo entero, de perfil a tres cuartos, a la misma escala y con los pies a la misma altura en todas las celdas: Isaac, pequeño, a la izquierda; Ismael, mucho más alto, a la derecha. Es un juego de niños, sin empujones ni golpes. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Bocas cerradas en todos los cuadros.
Cuadros:
1. Isaac corre riendo con su juguete de madera de ruedas; Ismael corre detrás de él, jugando
2. Isaac se tropieza y el juguete se le cae al suelo; Ismael se detiene detrás de él
3. Ismael se ríe de Isaac con burla, con una mano en la cintura y señalándolo con la otra; Isaac, en el suelo, lo mira sorprendido
4. Isaac lo mira con tristeza, con el labio apretado; Ismael sigue riéndose y le da la espalda a medias
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### DISC — Sara le pide a Abraham que eche a la sierva, base de pareja

**Salida:** `art-inbox/hist-013/DISC/base.png` · **Adjuntar:** `art-inbox/hist-013/SA/base.png`, `public/assets/characters/hist-013/abraham/base.png` · **Prioridad:** A

Uso: C1, «y le pidió a Abraham que echara a la sierva y a su hijo». La base de Abraham es de este lote y ya está aprobada.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, con el mismo diseño. Ficha: Sara: anciana de unos noventa años, digna y fuerte, piel morena clara curtida, rostro alargado con arrugas suaves, ojos oscuros vivos, cabello canoso que asoma bajo un manto azul apagado que le cubre la cabeza y los hombros; túnica larga de lino crema y una faja de cuero marrón. Paleta: azul apagado, crema, marrón y piel cálida. Nada verde. Ficha: Abraham: anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde.
Pose: los dos de pie, frente a frente, de perfil a tres cuartos, medio cuerpo con un corte recto a la altura de la cadera. Sara a la izquierda, molesta y firme, con el ceño fruncido, una mano en el pecho y la otra señalando hacia afuera, hacia la derecha del cuadro, por detrás de Abraham. Abraham a la derecha, más alto, con la cabeza baja y los hombros caídos, escuchándola con dolor. Bocas cerradas. Hay un espacio claro entre los dos. Sara no es una villana: es una madre que defiende a su hijo.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### DISC-S1 — Hoja S1 · la discusión

**Salida:** `art-inbox/hist-013/DISC/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/DISC/base.png` · **Prioridad:** A

Uso: C1, «y le pidió a Abraham que echara a la sierva y a su hijo».

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Ficha: Sara: anciana de unos noventa años, digna y fuerte, piel morena clara curtida, rostro alargado con arrugas suaves, ojos oscuros vivos, cabello canoso que asoma bajo un manto azul apagado que le cubre la cabeza y los hombros; túnica larga de lino crema y una faja de cuero marrón. Paleta: azul apagado, crema, marrón y piel cálida. Nada verde. Ficha: Abraham: anciano vigoroso de unos cien años, piel morena curtida, barba y cabello canosos y ondulados, mirada bondadosa y cansada; tocado de tela crema con una cinta marrón, túnica de lino crema, un manto ocre dorado sobre un hombro y otro terracota sobre el otro, faja de tela parda y sandalias de cuero. Paleta: crema, ocre dorado, terracota y piel curtida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas, como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Bocas cerradas en todos los cuadros.
Cuadros:
1. Sara, molesta, con las dos manos abiertas frente al pecho, como quien reclama; Abraham la mira, preocupado
2. Sara señala con firmeza hacia afuera, hacia la derecha del cuadro, con el ceño fruncido; Abraham empieza a bajar la cabeza
3. Sara sigue señalando; Abraham, con la cabeza baja y los ojos cerrados, escucha con dolor
4. igual al cuadro 3 con los ojos de Sara cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### Procesar y usar (fase 8)

| ID | Comando de preproducción |
|---|---|
| SAIS | `python tools/ismv_prep.py key art-inbox/hist-013/SAIS/base.png --out public/assets/characters/hist-013/sara-isaac` |
| SAIS-S1 | `python tools/ismv_prep.py sprites art-inbox/hist-013/SAIS/sprite-s1.png public/assets/characters/hist-013/sara-isaac/s1 --grid 2x2 --names mira,acaricia,orgullo,parpadeo` |
| JUEGO-S1 | `python tools/ismv_prep.py sprites art-inbox/hist-013/JUEGO/sprite-s1.png public/assets/characters/hist-013/juego/s1 --grid 2x2 --names corren,tropieza,burla,triste --no-align --no-stabilize` |
| DISC | `python tools/ismv_prep.py key art-inbox/hist-013/DISC/base.png --out public/assets/characters/hist-013/discusion` |
| DISC-S1 | `python tools/ismv_prep.py sprites art-inbox/hist-013/DISC/sprite-s1.png public/assets/characters/hist-013/discusion/s1 --grid 2x2 --names reclama,senala,escucha,parpadeo` |

SA e ISA son bases de diseño: no se animan, solo sirven de referencia. **JUEGO-S1 va sin alinear**, porque los dos se mueven. En Remotion, cada pose se sostiene y cambia en su palabra:
- **C1b:** SAIS-S1 en «Sara también tuvo un hijo».
- **C1c:** JUEGO-S1. `corren` en «Y el día de la fiesta», `tropieza`, y después `burla` en «Sara vio a Ismael burlándose».
- **C1d:** DISC-S1. `reclama` en «y le pidió a Abraham», `senala` en «que echara a la sierva» y `escucha` al final.
- **C2:** «A Abraham le dolió mucho», con AB-S1 (`cierra`), antes de la despedida.

## Pantallas de la app (mockup)

No es una imagen de IA. `$ismv-artes` la crea con la réplica de la app en código (`src/video/brand/app/`; guía en `public/assets/brand/app-screens/README.md`) y la exporta como still.

### APP-1 — Lectura de Génesis 16

- **Tipo:** lectura (el Día con el pasaje abierto).
- **Plano:** A1 («Para estos días»), en el celular a un lado del cuadro 16:9; al otro lado, el título y las lecturas en texto grande, compuestos en Remotion.
- **Pasaje:** `Génesis 16` (como lo muestra la app), versión `RV1960`. Versículos a resaltar: **11 y 13**. **No copies aquí el texto bíblico**: `$ismv-artes` lo trae de bolls.life, la fuente de la app.
- **Hora del celular:** 23:47 (de noche, como el gancho). **Fecha:** martes 12 de enero de 2027 (el día del estreno).
- **Still en Remotion:** `AppLecturaGenesis16`.
- **Salida:** `art-inbox/hist-013/APP/lectura-genesis-16.png`; ya aprobada, va a `public/assets/brand/app-screens/lectura-genesis-16.png`.
- **Cuenta de demostración.** Nada de «la app te dice lo que Dios quiere para ti».

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-013/<carpeta>/`. Destinos en `public/assets/`. Para el animatic sin capas, el comando `layers` con solo `full.png` deja la escena escalada como placa fija.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| FH | `FH/full.png`, `l0.png`, `l1.png` | `backgrounds/dios-oye-cuarto-iris/` | `python tools/ismv_prep.py layers art-inbox/hist-013/FH public/assets/backgrounds/dios-oye-cuarto-iris --size 2400x1600 --depths 0.5,1` |
| FS | `FS/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-013-shur/` | `python tools/ismv_prep.py layers art-inbox/hist-013/FS public/assets/backgrounds/hist-013-shur --size 2880x1920 --depths 0.3,1` |
| FA | `FA/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-013-campamento/` | `python tools/ismv_prep.py layers art-inbox/hist-013/FA public/assets/backgrounds/hist-013-campamento --size 3072x2048 --depths 0.3,1` |
| FB | `FB/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-013-beerseba/` | `python tools/ismv_prep.py layers art-inbox/hist-013/FB public/assets/backgrounds/hist-013-beerseba --size 3072x2048 --depths 0.3,1` |
| AG | `AG/base.png` | `characters/hist-013/agar/` | `python tools/ismv_prep.py key art-inbox/hist-013/AG/base.png --out public/assets/characters/hist-013/agar` |
| AG2 | `AG2/base.png` | `characters/hist-013/agar-21/` | `python tools/ismv_prep.py key art-inbox/hist-013/AG2/base.png --out public/assets/characters/hist-013/agar-21` |
| IS | `IS/base.png` | `characters/hist-013/ismael/` | `python tools/ismv_prep.py key art-inbox/hist-013/IS/base.png --out public/assets/characters/hist-013/ismael` |
| AB | `AB/base.png` | `characters/hist-013/abraham/` | `python tools/ismv_prep.py key art-inbox/hist-013/AB/base.png --out public/assets/characters/hist-013/abraham` |
| DESP | `DESP/base.png` | `characters/hist-013/despedida/` | `python tools/ismv_prep.py key art-inbox/hist-013/DESP/base.png --out public/assets/characters/hist-013/despedida` |
| AGIS | `AGIS/base.png` | `characters/hist-013/agar-ismael/` | `python tools/ismv_prep.py key art-inbox/hist-013/AGIS/base.png --out public/assets/characters/hist-013/agar-ismael` |
| PR | `PR/base.png` | `characters/dios-oye/iris/` | `python tools/ismv_prep.py key art-inbox/hist-013/PR/base.png --out public/assets/characters/dios-oye/iris` |
| AG-S1 | `AG/sprite-s1.png` | `characters/hist-013/agar/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG/sprite-s1.png public/assets/characters/hist-013/agar/s1 --grid 2x2 --names abajo,parpadeo,reojo,herida` |
| AG-S2 | `AG/sprite-s2.png` | `characters/hist-013/agar/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG/sprite-s2.png public/assets/characters/hist-013/agar/s2 --grid 2x2 --names camina,mira-atras,vientre,sigue --no-align --no-stabilize` |
| AG-S3 | `AG/sprite-s3.png` | `characters/hist-013/agar/s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG/sprite-s3.png public/assets/characters/hist-013/agar/s3 --grid 3x2 --names rendida,parpadeo,levanta,sorpresa,escucha,responde` |
| AG-S4 | `AG/sprite-s4.png` | `characters/hist-013/agar/s4/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG/sprite-s4.png public/assets/characters/hist-013/agar/s4 --grid 2x2 --names alivio,parpadeo,mira-arriba,serena` |
| AG2-S1 | `AG2/sprite-s1.png` | `characters/hist-013/agar-21/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG2/sprite-s1.png public/assets/characters/hist-013/agar-21/s1 --grid 2x2 --names camina,sacude,baja,mira` |
| AG2-S2 | `AG2/sprite-s2.png` | `characters/hist-013/agar-21/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG2/sprite-s2.png public/assets/characters/hist-013/agar-21/s2 --grid 2x2 --names abatida,parpadeo,cubre,llora` |
| AG2-S3 | `AG2/sprite-s3.png` | `characters/hist-013/agar-21/s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AG2/sprite-s3.png public/assets/characters/hist-013/agar-21/s3 --grid 3x2 --names manos,alza,escucha,parpadeo,gira,asombro` |
| IS-S1 | `IS/sprite-s1.png` | `characters/hist-013/ismael/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/IS/sprite-s1.png public/assets/characters/hist-013/ismael/s1 --grid 2x2 --names debil,parpadeo,levanta,mira-arriba` |
| AB-S1 | `AB/sprite-s1.png` | `characters/hist-013/abraham/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AB/sprite-s1.png public/assets/characters/hist-013/abraham/s1 --grid 2x2 --names preocupado,cierra,baja,parpadeo` |
| DESP-S1 | `DESP/sprite-s1.png` | `characters/hist-013/despedida/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/DESP/sprite-s1.png public/assets/characters/hist-013/despedida/s1 --grid 2x2 --names sostiene,hombro,miran,se-va` |
| AGIS-S1 | `AGIS/sprite-s1.png` | `characters/hist-013/agar-ismael/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/AGIS/sprite-s1.png public/assets/characters/hist-013/agar-ismael/s1 --grid 2x2 --names acerca,bebe,mano,alivio` |
| PR-S1 | `PR/sprite-s1.png` | `characters/dios-oye/iris/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/PR/sprite-s1.png public/assets/characters/dios-oye/iris/s1 --grid 2x2 --names mira,regazo,cabeza-baja,ventana` |
| PR-S2 | `PR/sprite-s2.png` | `characters/dios-oye/iris/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-013/PR/sprite-s2.png public/assets/characters/dios-oye/iris/s2 --grid 2x2 --names regazo,levanta,mira,relaja` |
| PRM | `PROPS/iris-manos-celular.png` | `props/dios-oye/` | `python tools/ismv_prep.py key art-inbox/hist-013/PROPS/iris-manos-celular.png --out public/assets/props/dios-oye` |
| FOTO | `PROPS/foto-grupo.png` | `props/hist-013/` | Sin recorte: es una foto opaca; copiar a `public/assets/props/hist-013/foto-grupo.png` |
| APP-1 | `APP/lectura-genesis-16.png` | `brand/app-screens/` | Sin preproducción: still de la réplica; se compone en Remotion |
| PORTADA-AG, PORTADA-IR | `PORTADA/agar.png`, `PORTADA/iris.png` | `concepts/dios-oye/nadie-me-ve/` | Sin preproducción: arte de portada; se compone con la plantilla de `PORTADAS.md` (`DiosOyeMiniatura` y `DiosOyePortadaApp`) en el cierre |

Cuando la persona apruebe el lote, el siguiente paso es `$ismv-preproduccion HIST-013`.
