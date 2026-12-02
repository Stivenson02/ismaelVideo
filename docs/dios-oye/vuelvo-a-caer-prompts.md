# HIST-017 · Prompts en orden de creación

**Historia:** [`vuelvo-a-caer.md`](vuelvo-a-caer.md) · **Checklist:** [`vuelvo-a-caer-recursos.md`](vuelvo-a-caer-recursos.md) · **Voz:** [`vuelvo-a-caer-voz.md`](vuelvo-a-caer-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea bíblica) · **Programa:** [`README.md`](README.md) · **Personajes del presente:** [`PERSONAJES.md`](PERSONAJES.md)

**Versión 1 (2026-12-01), formato v2.** Dios oye · Cap 2, «Vuelvo a caer en lo mismo: Pedro» (16:9), sobre el guion v1 `script-approved` (enfoque A, «los dos fuegos»; Jesús sin figura). Cada movimiento es una **hoja de sprites** y los fondos salen de una **escena completa** y de dos ediciones que separan sus capas. Personajes y props van sobre croma liso. Los prompts producen piezas para revisar, no arte aprobado. **24 imágenes**: 14 de prioridad A, 8 de B y 2 de C, más **una pantalla de la app** (mockup en código).

**Lo que NO se pide, porque ya está aprobado (2026-11-27):** el protagonista del presente de este capítulo, **Franco**, ya tiene su base, su cuarto (escena y dos capas) y sus manos con el celular en `art-inbox/hist-013/`. Solo se **procesan** en preproducción (ver la tabla de entrega). De Franco se piden solo sus **dos hojas de sprites** (FR-S1 y FR-S2), adjuntando su base aprobada.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes`) lo recorra solo, de corrido y sin detenerse:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin añadir ni quitar nada.
3. **Salida:** guarda el PNG en la ruta indicada, relativa a la raíz del repositorio. Crea la carpeta si no existe.
4. **Adjuntar:** adjunta solo las imágenes de esa línea. Casi todas son de este mismo lote y ya las generaste antes. **Una es de otro lote, a propósito:** la base aprobada de Franco (`art-inbox/hist-013/characters/dios-oye/franco/base.png`), que se adjunta en FR-S1, FR-S2 y PORTADA-FR para que sea el mismo personaje. Si una fila dice «nada», no adjuntes ninguna imagen. No adjuntes ninguna otra imagen de `public/assets/` ni de otros lotes.
5. **Sin pausas:** no hay aprobaciones intermedias. La persona aprueba todo el lote al final.
6. **No sobrescribas:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toques la anterior.
7. **No generes** voz, música ni efectos. La pantalla de la app (**APP-1**) no es una imagen de IA: se hace con la réplica en código (ver su ficha).
8. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites y en los fondos, si el generador puede ampliar, amplía ×2.
9. **Revisión rápida antes de guardar:** fondo de croma liso (verde `#00FF00`), sin texto, letras, números ni logotipos; en una hoja, la cuadrícula pedida, cada figura completa dentro de su celda, a la misma escala y en la misma posición; las personas con cara (nunca en silueta), **salvo Franco, a quien nunca se le ve la cara de frente**; **ninguna figura de Jesús, ni siquiera en silueta** (en las escenas con su luz, el lugar queda vacío); en una capa, el mismo encuadre que su escena completa. Si falla claramente, regenera hasta dos veces; si sigue fallando, guarda el mejor intento y anótalo en `art-inbox/hist-017/_artes-log.md`.

## Reglas de generación

- **Dirección común:** todo prompt de generación (bases, escenas completas, hojas de sprites y portadas) empieza con la «Base común para prompts de diseño» bíblica, copiada literalmente. Las **ediciones** (las capas `…b` y `…c`) no la llevan: el estilo ya viene en la imagen adjunta.
- **Formato horizontal:** los escenarios y las portadas llevan, después de la Dirección común, una excepción de formato: la escena es horizontal (16:9) con la acción en la franja central. Los personajes siguen en 2:3 o 1:1 sobre croma.
- **Franco, protagonista del presente:** su ficha se copia literalmente de [`PERSONAJES.md`](PERSONAJES.md), la única fuente de su diseño. Si cambia allá, cambia aquí. Las imágenes suyas llevan una excepción explícita a «sin elementos modernos» que vale solo para esa imagen.
- **Fichas nuevas del episodio (Pedro y la criada del patio):** se copian sin variaciones en todos los prompts donde aparecen. Son decisiones de arte, no descripciones del texto bíblico. Pedro no debe parecerse a Abraham, a Ismael ni a otros personajes de Ismael.
- **Jesús no aparece como figura ni como silueta** (decisión de la persona, 2026-12-01). Su presencia se sugiere con luz, con el fuego, con el pan y con el pez: en el patio, la luz cálida de un portal entre los arcos; en la orilla, el fuego y la luz dorada del amanecer; en la cena, el lugar central de la mesa vacío, con luz suave. Ningún prompt pide su cuerpo, su mano ni su sombra.
- **Croma:** verde liso `#00FF00` para personajes y para las capas cercanas. Ninguna escena de este lote tiene vegetación verde saturada, así que no hace falta magenta.
- **Hojas de sprites:** celdas iguales leídas de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2 en vertical 2:3; 6 cuadros → 3 × 2 en cuadrado 1:1 (celdas 2:3). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; nada cruza a otra celda; la luz no cambia entre cuadros; el parpadeo va justo después de su cuadro.
- **Narrador único:** nadie habla en cuadro. Pedro, la criada y Franco tienen la boca cerrada en todos los cuadros; las citas y las negaciones las dice el narrador. En PE-S3, la mano sobre la boca no es un habla.
- **Nada gráfico:** el llanto de Pedro se muestra con el gesto y los hombros, sin dramatismo físico.
- **Sin ángel ni gallo en imagen:** el gallo es solo sonido.

## Lista de generación

Con las filas **A**, la pantalla APP-1 y la voz se arma el animatic (las escenas completas sirven como placas fijas con movimiento de cámara). La **B** añade las capas para el parallax del video final. La **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | PE | `art-inbox/hist-017/PE/base.png` | nada | A |
| 2 | CR | `art-inbox/hist-017/CR/base.png` | nada | A |
| 3 | FPa | `art-inbox/hist-017/FP/full.png` | nada | A |
| 4 | FCa | `art-inbox/hist-017/FC/full.png` | nada | A |
| 5 | FLa | `art-inbox/hist-017/FL/full.png` | nada | A |
| 6 | FOa | `art-inbox/hist-017/FO/full.png` | nada | A |
| 7 | FR-S1 | `art-inbox/hist-017/FR/sprite-s1.png` | `art-inbox/hist-013/characters/dios-oye/franco/base.png` | A |
| 8 | FR-S2 | `art-inbox/hist-017/FR/sprite-s2.png` | `art-inbox/hist-013/characters/dios-oye/franco/base.png` | A |
| 9 | PE-S1 | `art-inbox/hist-017/PE/sprite-s1.png` | `art-inbox/hist-017/PE/base.png` | A |
| 10 | PE-S2 | `art-inbox/hist-017/PE/sprite-s2.png` | `art-inbox/hist-017/PE/base.png` | A |
| 11 | PE-S3 | `art-inbox/hist-017/PE/sprite-s3.png` | `art-inbox/hist-017/PE/base.png` | A |
| 12 | PE-S4 | `art-inbox/hist-017/PE/sprite-s4.png` | `art-inbox/hist-017/PE/base.png` | A |
| 13 | PE-S5 | `art-inbox/hist-017/PE/sprite-s5.png` | `art-inbox/hist-017/PE/base.png` | A |
| 14 | CR-S1 | `art-inbox/hist-017/CR/sprite-s1.png` | `art-inbox/hist-017/CR/base.png` | A |
| 15 | FPb | `art-inbox/hist-017/FP/l0.png` | `art-inbox/hist-017/FP/full.png` | B |
| 16 | FPc | `art-inbox/hist-017/FP/l1.png` | `art-inbox/hist-017/FP/full.png` | B |
| 17 | FCb | `art-inbox/hist-017/FC/l0.png` | `art-inbox/hist-017/FC/full.png` | B |
| 18 | FCc | `art-inbox/hist-017/FC/l1.png` | `art-inbox/hist-017/FC/full.png` | B |
| 19 | FLb | `art-inbox/hist-017/FL/l0.png` | `art-inbox/hist-017/FL/full.png` | B |
| 20 | FLc | `art-inbox/hist-017/FL/l1.png` | `art-inbox/hist-017/FL/full.png` | B |
| 21 | FOb | `art-inbox/hist-017/FO/l0.png` | `art-inbox/hist-017/FO/full.png` | B |
| 22 | FOc | `art-inbox/hist-017/FO/l1.png` | `art-inbox/hist-017/FO/full.png` | B |
| 23 | PORTADA-PE | `art-inbox/hist-017/PORTADA/pedro.png` | `art-inbox/hist-017/PE/base.png` | C |
| 24 | PORTADA-FR | `art-inbox/hist-017/PORTADA/franco.png` | `art-inbox/hist-013/characters/dios-oye/franco/base.png` | C |
| 25 | APP-1 | `art-inbox/hist-017/APP/lectura-juan-21.png` | — (mockup en código) | A |

Sin la prioridad B, el animatic usa cada `full.png` como placa fija (con push-in y paneos, sin parallax).

---

## Fase 1 · Bases de personaje

### PE — Base de Pedro

**Salida:** `art-inbox/hist-017/PE/base.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Pedro en todo el episodio (la cena, el patio, la barca y la orilla). Es un personaje nuevo: no parte de ninguna imagen de episodios anteriores y no debe parecerse a Abraham, a Ismael ni a otros personajes de Ismael.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Pose: de pie, de tres cuartos hacia la derecha, medio cuerpo con un corte recto a la altura de la cadera; expresión seria y firme, de mirada franca; boca cerrada; los brazos relajados a los lados, con las manos grandes visibles.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### CR — Base de la criada del patio

**Salida:** `art-inbox/hist-017/CR/base.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: la criada que reconoce a Pedro junto al fuego (Historia 1). Personaje secundario, con cara sencilla y expresiva, nunca en silueta.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: La criada del patio: mujer joven de unos 20 años, piel morena clara, cabello oscuro recogido bajo un pañuelo azul grisáceo, túnica sencilla color arcilla con las mangas arremangadas, cara sencilla y expresiva. Paleta: arcilla, azul grisáceo, piel cálida. Nada verde.
Pose: de pie, de tres cuartos hacia la izquierda, medio cuerpo con un corte recto a la altura de la cadera; expresión atenta y curiosa; boca cerrada; los brazos relajados a los lados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```


## Fase 2 · Escenarios (escenas completas)

Las capas (`l0`, `l1`) se piden en la fase 4, como ediciones de cada escena completa. El cuarto de Franco **no se pide**: ya está aprobado y se procesa. Lienzos calculados en [`vuelvo-a-caer-recursos.md`](vuelvo-a-caer-recursos.md).

### FPa — El patio del sumo sacerdote, de noche, escena completa

**Salida:** `art-inbox/hist-017/FP/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Historia 1 (la noche del patio: las tres negaciones, el gallo, la mirada y el llanto). **Jesús no aparece**: «vuelto el Señor, miró a Pedro» se sugiere con la luz cálida del portal del fondo, vacío de figuras. Capas: l0 muros, arcos, portal y cielo (p 0,3) · l1 suelo, brasero, banca y columnas cercanas (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: el patio interior de la casa de un sumo sacerdote en Jerusalén, en tiempos antiguos, de noche y con frío. Un patio amplio de piedra clara apagada, con el suelo de lajas irregulares, rodeado por muros de piedra y, al fondo, una arcada de tres arcos bajos. En el arco del centro hay un portal abierto del que sale una luz cálida y dorada, suave, que cae hacia el patio y es la única luz fuerte del fondo; el portal está vacío, sin ninguna figura ni sombra de persona. En el centro del cuadro, en primer término, un brasero bajo de piedra con brasas rojas y anaranjadas, sin llamas altas, que ilumina el suelo alrededor. A la izquierda del brasero, una banca larga de piedra con espacio libre para colocar después a un hombre sentado; a la derecha del brasero, suelo despejado para colocar después a una mujer de pie. Al fondo, a los lados de la arcada, tres o cuatro siervos y guardias pequeños, de pie en grupos junto a los muros, con caras sencillas, nunca en silueta, sin parecido con nadie real, que se calientan las manos o charlan. Cielo nocturno azul oscuro con unas pocas estrellas, visible sobre los muros. Sin personas en primer plano. Luz fría azul noche con sombras profundas y el acento cálido de las brasas y del portal.
Paleta: azul noche, gris piedra, naranja brasa y dorado cálido del portal.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 3072 × 2048; mínimo 2316 × 1276). Escena completa en una sola imagen
```

### FCa — La sala de la cena, escena completa

**Salida:** `art-inbox/hist-017/FC/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Historia 1, la cena donde Jesús le dice a Pedro que había rogado por él (Lc 22:31–34). **Jesús no aparece**: su lugar en la mesa queda vacío, con luz suave. Capas: l0 pared del fondo, ventana y noche (p 0,5) · l1 mesa, cojines, lámparas y suelo (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: una sala alta de una casa de Jerusalén, en tiempos antiguos, de noche, preparada para una cena. Una sala de paredes de adobe encalado y suelo de lajas, con una mesa baja y larga en el centro, rodeada de cojines y alfombras en el suelo; sobre la mesa, panes planos y redondos en una bandeja de barro, una copa sencilla de barro, algunos platos y una jarra. A los lados, dos lámparas de aceite de barro sobre soportes, con llama pequeña y cálida. Al fondo, una ventana pequeña y arqueada por la que se ve la noche azul y una luz lejana de la ciudad. En el centro de la mesa, el lugar de honor está vacío: un cojín y un espacio libre sobre el que cae una luz cálida y suave, sin ninguna figura, mano ni sombra de persona. A cada lado del lugar vacío, cojines con espacio libre para colocar después a un hombre sentado de medio cuerpo. Sin personas. Luz cálida de lámparas con sombras profundas y la noche azul en la ventana.
Paleta: encalado crema, terracota, azul noche, dorado cálido de las lámparas y marrón de la madera.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 2400 × 1600; mínimo 2316 × 1276). Escena completa en una sola imagen
```

### FLa — El lago de Galilea antes del amanecer, escena completa

**Salida:** `art-inbox/hist-017/FL/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Historia 2, la noche de pesca sin nada y la red llena que Pedro reconoce (Jn 21:1–8). Es un lugar distinto del de la orilla con el fuego (FOa). La barca y los discípulos son pequeños; Pedro (PE-S4) entra en plano medio sobre esta escena. Capas: l0 cielo, neblina, orilla lejana y lago lejano (p 0,3) · l1 barca, discípulos y agua cercana (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: el lago de Galilea en tiempos antiguos, antes del amanecer, en calma. Aguas tranquilas de color gris azulado que reflejan un cielo que apenas empieza a aclararse en el horizonte, con una franja tenue de rosa y ámbar. Al fondo, una orilla lejana de colinas bajas medio ocultas por la neblina. En el plano medio, a la izquierda del centro, una barca de pesca de madera de tamaño pequeño a mediano, con la vela recogida y redes de cáñamo tendidas sobre la borda, y cuatro discípulos pequeños dentro de ella, vistos de espaldas y con ropa sencilla de lino y mantos de lana de colores apagados, con la cabeza y los hombros bien dibujados, nunca en silueta, que recogen una red vacía. En el centro del cuadro y delante de la barca, el agua queda despejada y lisa, con espacio libre para colocar después a un hombre de medio cuerpo. Sin vegetación. Sin figuras en la orilla. Luz fría y suave de antes del amanecer con sombras profundas y un único acento cálido en el horizonte.
Paleta: gris azulado, azul lago apagado, rosa pálido, ámbar tenue y marrón de la madera.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 2880 × 1920; mínimo 2616 × 1256). Escena completa en una sola imagen
```

### FOa — La orilla con el fuego de brasas al amanecer, escena completa

**Salida:** `art-inbox/hist-017/FO/full.png` · **Adjuntar:** nada · **Prioridad:** A

Uso: Historia 2, el desayuno en la orilla y las tres preguntas (Jn 21:9–19); también «Lo que dice el texto». **Sin ninguna figura**: Jesús está presente por el fuego, el pez, el pan y la luz dorada del amanecer. Capas: l0 cielo, lago y horizonte (p 0,3) · l1 guijarros, fuego, pez, pan, cesto y paño (p 1,0). Croma de las capas: verde.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Escenario: la orilla del lago de Galilea en tiempos antiguos, al amanecer. Una playa de guijarros claros y arena gris que baja hacia el agua calmada. En el centro del cuadro, un fuego de brasas rojas y anaranjadas sobre un círculo de piedras, con una rejilla de ramas sobre las brasas en la que hay un pez asado, y junto a él, sobre una piedra plana, unos panes redondos y planos; a un lado, un cesto de mimbre y un paño de lino doblado. A la izquierda del fuego, un trecho de guijarros despejado y libre para colocar después a un hombre sentado de medio cuerpo; a la derecha del fuego, un espacio vacío iluminado por la luz del amanecer, sin ninguna figura, mano ni sombra de persona. Al fondo, el lago en calma refleja un cielo de amanecer dorado y rosa, con una franja de luz sobre el horizonte, y una orilla lejana de colinas bajas. Sin personas, sin barcas en primer plano y sin vegetación. Luz cálida y dorada con sombras largas y suaves.
Paleta: dorado, ámbar, rosa pálido, gris perla de los guijarros, azul lago apagado y naranja brasa.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 2880 × 1920; mínimo 2616 × 1256). Escena completa en una sola imagen
```


## Fase 3 · Hojas de sprites

Las hojas de Franco son de la serie: se reutilizan en sus capítulos pares. Los cambios de hoja de un mismo personaje caen en un corte.

### FR-S1 — Hoja S1 · Franco y el celular (de la serie)

**Salida:** `art-inbox/hist-017/FR/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-013/characters/dios-oye/franco/base.png` · **Prioridad:** A

Uso: el gancho (el mensaje que escribe y borra) y el regreso al presente. De espaldas: la cara nunca se ve. La ventana de su cuarto queda a la derecha. El mensaje se compone en Remotion: el celular nunca muestra contenido.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, cobija, maleta, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Franco: hombre joven de unos 26 años, de complexión media y hombros anchos; cabello negro corto, rapado a los lados y un poco más largo arriba; barba corta de pocos días que se nota en el contorno de la mandíbula; sudadera con capucha gris carbón, pantalón de sudadera negro y medias oscuras; un reloj sencillo de correa negra en la muñeca izquierda. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris carbón, negro, azul noche y la luz fría del celular. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Sentado en el borde de una cama, visto tres cuartos de espaldas y un poco de lado, como en la imagen adjunta. La cara no se ve en ningún cuadro. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. mira el celular que sostiene con las dos manos frente al pecho; la luz fría le toca la mejilla
2. baja el celular al regazo; la luz queda abajo
3. inclina la cabeza hacia abajo, los hombros caídos
4. gira apenas la cabeza hacia la derecha, hacia una ventana que no se ve, sin mostrar la cara
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### FR-S2 — Hoja S2 · Franco levanta el celular (de la serie)

**Salida:** `art-inbox/hist-017/FR/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-013/characters/dios-oye/franco/base.png` · **Prioridad:** A

Uso: la lectura en la app (Juan 21) y el cierre. El mismo encuadre de S1; el cambio de hoja cae en un corte.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, cobija, maleta, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Franco: hombre joven de unos 26 años, de complexión media y hombros anchos; cabello negro corto, rapado a los lados y un poco más largo arriba; barba corta de pocos días que se nota en el contorno de la mandíbula; sudadera con capucha gris carbón, pantalón de sudadera negro y medias oscuras; un reloj sencillo de correa negra en la muñeca izquierda. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris carbón, negro, azul noche y la luz fría del celular. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Sentado en el borde de una cama, visto tres cuartos de espaldas y un poco de lado, como en la imagen adjunta. La cara no se ve en ningún cuadro. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. el celular en el regazo, la cabeza baja
2. levanta el celular con las dos manos
3. lo mira, con el celular frente al pecho; la luz le toca la mejilla
4. los hombros se relajan y la espalda se endereza un poco, todavía mirando el celular
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PE-S1 — Hoja S1 · Pedro en la cena

**Salida:** `art-inbox/hist-017/PE/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-017/PE/base.png` · **Prioridad:** A

Uso: la cena (Lc 22:31–34): Pedro promete ir con Jesús hasta lo que sea y no cree lo que oye. Mira hacia la derecha, donde queda el lugar vacío de la mesa, que tiene una luz suave fuera de cuadro.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De tres cuartos hacia la derecha, como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. firme y decidido: el mentón en alto, la mirada franca y seria, el pecho erguido
2. mira hacia la derecha, hacia una luz suave fuera de cuadro, con extrañeza: las cejas un poco juntas
3. incredulidad: las cejas altas, los ojos muy abiertos, la cabeza un poco echada hacia atrás
4. baja la vista, pensativo y serio, con la mirada en el suelo
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PE-S2 — Hoja S2 · Pedro junto al fuego del patio

**Salida:** `art-inbox/hist-017/PE/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-017/PE/base.png` · **Prioridad:** A

Uso: la noche del patio (Lc 22:54–60): sentado junto al fuego, las tres negaciones y el gallo. Boca cerrada en todos los cuadros: lo que dijo lo cuenta el narrador. El fuego queda a la derecha.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales (tres columnas y dos filas), leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, encuadrado de la cabeza a las rodillas, con el borde inferior de la celda cortando a la misma altura en todas. Sentado en una banca de piedra, de tres cuartos hacia la derecha (hacia donde estará el fuego), con las manos juntas entre las rodillas, como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. rígido, mirando las brasas, con los hombros tensos y una expresión contenida
2. mira de reojo hacia la derecha, inquieto, con las cejas tensas
3. miedo: se cubre un poco con el manto, los ojos abiertos y la mirada baja
4. gira la cabeza hacia la izquierda, apartándose del fuego, con el ceño fruncido: niega, sin abrir la boca
5. mira hacia atrás por encima del hombro, alerta, como quien oye algo a lo lejos
6. queda helado: la mirada fija y abierta, los hombros quietos, sin respirar
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PE-S3 — Hoja S3 · Pedro, la mirada y el llanto

**Salida:** `art-inbox/hist-017/PE/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-017/PE/base.png` · **Prioridad:** A

Uso: Lc 22:61–62, «vuelto el Señor, miró a Pedro» y «lloró amargamente». Pedro mira hacia una luz entre los arcos (a la derecha, fuera de cuadro): no hay figura. Llora con el gesto y los hombros, sin exagerar.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales (tres columnas y dos filas), leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De pie. Los cinco primeros cuadros, de tres cuartos hacia la derecha, como en la imagen adjunta; el sexto cuadro, de espaldas, con el mismo encuadre y la misma escala. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. se queda quieto, de pie, mirando hacia la derecha, hacia una luz que no se ve, con los ojos muy abiertos
2. igual al cuadro 1 con los ojos cerrados (parpadeo lento)
3. baja la cabeza, derrotado, con los ojos cerrados y el ceño dolido
4. se lleva una mano grande a la boca, con los ojos húmedos, quieto
5. llora: la cabeza baja, los hombros caídos y las lágrimas en la mejilla, la mano en la cara
6. se aleja, visto de espaldas, con los hombros caídos y el manto sobre uno de ellos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PE-S4 — Hoja S4 · Pedro en la barca

**Salida:** `art-inbox/hist-017/PE/sprite-s4.png` · **Adjuntar:** `art-inbox/hist-017/PE/base.png` · **Prioridad:** A

Uso: Jn 21:3–8, la noche sin pescar y el reconocimiento («Es el Señor»). Mira hacia la derecha, hacia la orilla.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De pie en una barca de pesca, de tres cuartos hacia la derecha, con una red de pesca de cáñamo, vacía y mojada, colgando de las dos manos, igual en todos los cuadros. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. cansado, con los hombros caídos y la mirada baja, sosteniendo la red vacía
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta la cabeza y mira hacia la orilla, a la derecha, con los ojos entrecerrados
4. reconocimiento y sorpresa: los ojos y las cejas muy abiertos, la cabeza erguida, la red se le escurre de las manos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PE-S5 — Hoja S5 · Pedro junto al fuego de la orilla

**Salida:** `art-inbox/hist-017/PE/sprite-s5.png` · **Adjuntar:** `art-inbox/hist-017/PE/base.png` · **Prioridad:** A

Uso: Jn 21:15–19, las tres preguntas junto al fuego. Mira hacia la derecha, donde queda el lugar vacío y la luz del amanecer: no hay figura. Boca cerrada: la voz es del narrador.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales (tres columnas y dos filas), leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, encuadrado de la cabeza a las rodillas, con el borde inferior de la celda cortando a la misma altura en todas. Sentado en el suelo junto a un fuego, de tres cuartos hacia la derecha (hacia donde queda la luz), con las manos sobre las rodillas, como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. baja la vista con vergüenza, la mirada en las brasas, los hombros caídos
2. levanta la mirada hacia la derecha, hacia la luz, serio y atento: escucha la pregunta
3. se entristece: los ojos brillantes, el ceño dolido, la mirada firme en la luz
4. responde con firmeza: la mirada fija, el mentón un poco alzado, la boca cerrada
5. serenidad y alivio: los hombros bajan, el rostro se suaviza, una sonrisa muy leve con la boca cerrada
6. mira hacia adelante, hacia la luz, en paz y decidido, con la espalda erguida
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### CR-S1 — Hoja S1 · La criada reconoce a Pedro

**Salida:** `art-inbox/hist-017/CR/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-017/CR/base.png` · **Prioridad:** A

Uso: Lc 22:56–57, la criada que lo mira a la luz de las brasas. Pedro está a su izquierda, sentado junto al fuego.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su diseño. Ficha: La criada del patio: mujer joven de unos 20 años, piel morena clara, cabello oscuro recogido bajo un pañuelo azul grisáceo, túnica sencilla color arcilla con las mangas arremangadas, cara sencilla y expresiva. Paleta: arcilla, azul grisáceo, piel cálida. Nada verde.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. De pie, de tres cuartos hacia la izquierda (hacia donde estará Pedro), como en la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. mira de frente al fuego, atenta, con los ojos bajos y la luz de las brasas en la cara
2. lo reconoce: entrecierra los ojos, inclina un poco la cabeza y levanta una mano hacia la izquierda para señalarlo
3. insiste: se adelanta, el dedo extendido hacia la izquierda y el ceño firme
4. se cruza de brazos, segura de lo que vio, con la barbilla alta
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```


## Fase 4 · Capas de fondo (ediciones de las escenas completas)

Estas imágenes son **ediciones**: adjunta la escena completa indicada y envía el prompt tal cual. No llevan la Dirección común. Todas las capas de un fondo comparten lienzo y coordenadas.

### FPb — FP capa lejana (opaca)

**Salida:** `art-inbox/hist-017/FP/l0.png` · **Adjuntar:** `art-inbox/hist-017/FP/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina el brasero con sus brasas, la banca, las lajas del suelo y todo lo que está en primer plano. Pinta solo lo que quedaría detrás: los muros de piedra, la arcada con el portal de luz cálida (vacío, sin figuras), los siervos y guardias pequeños del fondo y el cielo nocturno con sus estrellas; el suelo del fondo queda como una franja de piedra, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FPc — FP capa cercana

**Salida:** `art-inbox/hist-017/FP/l1.png` · **Adjuntar:** `art-inbox/hist-017/FP/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: los muros del fondo, la arcada, el portal de luz, los siervos y guardias pequeños y el cielo nocturno se sustituyen por verde liso #00FF00. Las lajas del suelo, el brasero con sus brasas y la banca de piedra quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FCb — FC capa lejana (opaca)

**Salida:** `art-inbox/hist-017/FC/l0.png` · **Adjuntar:** `art-inbox/hist-017/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina la mesa con todo lo que tiene encima, los cojines, las alfombras, las lámparas con sus soportes y el suelo cercano. Pinta solo lo que quedaría detrás: la pared de adobe encalado de la sala, la ventana arqueada con la noche azul y la luz lejana, y el suelo de lajas del fondo; la pared queda lisa en el centro, sin el resplandor del lugar vacío de la mesa, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FCc — FC capa cercana

**Salida:** `art-inbox/hist-017/FC/l1.png` · **Adjuntar:** `art-inbox/hist-017/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: la pared del fondo, la ventana y la noche de afuera se sustituyen por verde liso #00FF00. La mesa con el pan, la copa, los platos y la jarra, el lugar vacío con su luz suave, los cojines, las alfombras, las lámparas de aceite con sus soportes y el suelo cercano quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FLb — FL capa lejana (opaca)

**Salida:** `art-inbox/hist-017/FL/l0.png` · **Adjuntar:** `art-inbox/hist-017/FL/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina la barca, las redes, los cuatro discípulos y el agua cercana. Pinta solo lo que quedaría detrás: el cielo que apenas se aclara con su franja rosa y ámbar, la neblina, las colinas de la orilla lejana y el agua calmada del lago, con sus reflejos, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FLc — FL capa cercana

**Salida:** `art-inbox/hist-017/FL/l1.png` · **Adjuntar:** `art-inbox/hist-017/FL/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo, la neblina, las colinas de la orilla lejana y el agua lejana, desde el horizonte hasta una franja de agua justo detrás de la barca se sustituyen por verde liso #00FF00. La barca de pesca con sus redes y los cuatro discípulos, y el agua cercana que rodea la barca y llena el primer plano quedan idénticos.
Entrega una sola imagen, sin texto.
```

### FOb — FO capa lejana (opaca)

**Salida:** `art-inbox/hist-017/FO/l0.png` · **Adjuntar:** `art-inbox/hist-017/FO/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: elimina los guijarros de la playa, el fuego con su rejilla, el pez, los panes, el cesto, el paño y las piedras. Pinta solo lo que quedaría detrás: el cielo de amanecer dorado y rosa con su franja de luz, el lago en calma con sus reflejos y la orilla lejana de colinas bajas, extendidos hasta el borde inferior del lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### FOc — FO capa cercana

**Salida:** `art-inbox/hist-017/FO/l1.png` · **Adjuntar:** `art-inbox/hist-017/FO/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo, el lago, el horizonte y la orilla lejana se sustituyen por verde liso #00FF00. Los guijarros de la playa, el fuego de brasas con su rejilla y el pez, los panes sobre la piedra, el cesto, el paño doblado y las piedras del círculo quedan idénticos.
Entrega una sola imagen, sin texto.
```


## Fase 5 · Arte de portada (dos opciones)

### PORTADA-PE — Arte de portada · Pedro ante las brasas

**Salida:** `art-inbox/hist-017/PORTADA/pedro.png` · **Adjuntar:** `art-inbox/hist-017/PE/base.png` · **Prioridad:** C

Uso: opción 1 de portada del Cap 2: el arte del relato. Sigue la plantilla de [`PORTADAS.md`](PORTADAS.md); el texto, la onda y el símbolo se componen en Remotion (miniatura de YouTube y portada de la app). Pedro con la cara en perfil perdido, parcialmente en sombra, pero con cara (no es una silueta). Jesús no aparece: la luz es la del amanecer.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Personaje: el hombre de la imagen adjunta, con el mismo diseño. Ficha: Pedro: hombre de unos 35 años, complexión fuerte y hombros anchos de pescador, piel morena curtida por el sol, cabello negro rizado corto y barba negra corta y tupida, ojos oscuros de mirada franca; túnica de lino crudo con un manto de lana marrón terroso sobre un hombro, faja de cuerda y sandalias de cuero; manos grandes y callosas. Paleta: crudo, marrón terroso, azul lago apagado y piel curtida. Nada verde.
Arte de portada, sin texto: Pedro, sentado junto a un fuego de brasas, visto de perfil perdido con la cara levantada hacia la luz dorada del amanecer, con los ojos húmedos y una expresión de alguien a quien acaban de buscar, en el centro exacto del cuadro, de medio cuerpo y grande, iluminado por un haz de luz cálida que cae desde arriba, como si alguien lo escuchara. La cara o la figura queda en la mitad superior del cuadro. Todo lo demás es penumbra azul noche que se oscurece hacia los dos bordes laterales hasta casi negro (#0d1024), lisa y sin objetos en el tercio izquierdo y en el tercio derecho, para poner texto después. Se lee bien aunque se vea muy pequeña. Sin texto, sin letras, sin logotipos.
Formato: horizontal 16:9 a la mayor resolución disponible.
```

### PORTADA-FR — Arte de portada · Franco en la luz

**Salida:** `art-inbox/hist-017/PORTADA/franco.png` · **Adjuntar:** `art-inbox/hist-013/characters/dios-oye/franco/base.png` · **Prioridad:** C

Uso: opción 2 de portada del Cap 2: el protagonista. Misma plantilla. A Franco no se le ve la cara: la fuerza está en la luz y en el reloj sencillo de la muñeca.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, cobija, maleta, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
Personaje: el joven de la imagen adjunta, con el mismo diseño. Ficha: Franco: hombre joven de unos 26 años, de complexión media y hombros anchos; cabello negro corto, rapado a los lados y un poco más largo arriba; barba corta de pocos días que se nota en el contorno de la mandíbula; sudadera con capucha gris carbón, pantalón de sudadera negro y medias oscuras; un reloj sencillo de correa negra en la muñeca izquierda. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris carbón, negro, azul noche y la luz fría del celular. Nada verde.
Arte de portada, sin texto: Franco, sentado en el borde de su cama, visto de espaldas, con la cabeza un poco levantada hacia arriba y el celular apagado en el regazo, el reloj de correa negra visible en la muñeca izquierda, en el centro exacto del cuadro, de medio cuerpo y grande, iluminado por un haz de luz cálida que cae desde arriba, como si alguien lo escuchara. La cara o la figura queda en la mitad superior del cuadro. Todo lo demás es penumbra azul noche que se oscurece hacia los dos bordes laterales hasta casi negro (#0d1024), lisa y sin objetos en el tercio izquierdo y en el tercio derecho, para poner texto después. Se lee bien aunque se vea muy pequeña. Sin texto, sin letras, sin logotipos. La cara no se ve.
Formato: horizontal 16:9 a la mayor resolución disponible.
```


## Pantallas de la app (mockup)

No es una imagen de IA. `$ismv-artes` la crea con la réplica de la app en código (`src/video/brand/app/`; guía en `public/assets/brand/app-screens/README.md`) y la exporta como still.

### APP-1 — Lectura de Juan 21

- **Tipo:** lectura (el Día con el pasaje abierto).
- **Plano:** «Para estos días» (el tramo de la invitación a leer), en el celular a un lado del cuadro 16:9; al otro lado, el título y las lecturas (Lucas 22 · Juan 21) en texto grande, compuestos en Remotion. La pantalla muestra Juan 21, donde está la pregunta junto al fuego.
- **Pasaje:** `Juan 21` (como lo muestra la app), versión `RV1960`. Versículos a resaltar: **15, 16 y 17**. **No copies aquí el texto bíblico**: `$ismv-artes` lo trae de bolls.life, la fuente de la app.
- **Hora del celular:** 6:10 (de madrugada, la hora de quien lee antes de que empiece el día). **Fecha:** martes 5 de enero de 2027 (el día del estreno).
- **Still en Remotion:** `AppLecturaJuan21`.
- **Salida:** `art-inbox/hist-017/APP/lectura-juan-21.png`; al aprobarse, va a `public/assets/brand/app-screens/lectura-juan-21.png`.
- **Cuenta de demostración.** Nada de «la app te dice lo que Dios quiere para ti».

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-017/<carpeta>/`. Destinos en `public/assets/`. Para el animatic sin capas, el comando `layers` con solo `full.png` deja la escena escalada como placa fija.

**Franco: solo procesar, sin prompt** (aprobado el 2026-11-27, fuentes en `art-inbox/hist-013/`). Su carpeta de cuarto ya trae `full.png`, `l0.png` y `l1.png`.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| FR (base) | `art-inbox/hist-013/characters/dios-oye/franco/base.png` | `characters/dios-oye/franco/` | `python tools/ismv_prep.py key art-inbox/hist-013/characters/dios-oye/franco/base.png --out public/assets/characters/dios-oye/franco` |
| FRH (cuarto) | `art-inbox/hist-013/backgrounds/dios-oye-cuarto-franco/full.png`, `l0.png`, `l1.png` | `backgrounds/dios-oye-cuarto-franco/` | `python tools/ismv_prep.py layers art-inbox/hist-013/backgrounds/dios-oye-cuarto-franco public/assets/backgrounds/dios-oye-cuarto-franco --size 2400x1600 --depths 0.5,1` |
| FRM (manos) | `art-inbox/hist-013/props/dios-oye/franco-manos-celular.png` | `props/dios-oye/` | `python tools/ismv_prep.py key art-inbox/hist-013/props/dios-oye/franco-manos-celular.png --out public/assets/props/dios-oye` |
| FP | `FP/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-017-patio/` | `python tools/ismv_prep.py layers art-inbox/hist-017/FP public/assets/backgrounds/hist-017-patio --size 3072x2048 --depths 0.3,1` |
| FC | `FC/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-017-cena/` | `python tools/ismv_prep.py layers art-inbox/hist-017/FC public/assets/backgrounds/hist-017-cena --size 2400x1600 --depths 0.5,1` |
| FL | `FL/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-017-lago/` | `python tools/ismv_prep.py layers art-inbox/hist-017/FL public/assets/backgrounds/hist-017-lago --size 2880x1920 --depths 0.3,1` |
| FO | `FO/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-017-orilla/` | `python tools/ismv_prep.py layers art-inbox/hist-017/FO public/assets/backgrounds/hist-017-orilla --size 2880x1920 --depths 0.3,1` |
| PE | `PE/base.png` | `characters/hist-017/pedro/` | `python tools/ismv_prep.py key art-inbox/hist-017/PE/base.png --out public/assets/characters/hist-017/pedro` |
| CR | `CR/base.png` | `characters/hist-017/criada/` | `python tools/ismv_prep.py key art-inbox/hist-017/CR/base.png --out public/assets/characters/hist-017/criada` |
| FR-S1 | `FR/sprite-s1.png` | `characters/dios-oye/franco/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/FR/sprite-s1.png public/assets/characters/dios-oye/franco/s1 --grid 2x2 --names mira,regazo,cabeza-baja,ventana` |
| FR-S2 | `FR/sprite-s2.png` | `characters/dios-oye/franco/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/FR/sprite-s2.png public/assets/characters/dios-oye/franco/s2 --grid 2x2 --names regazo,levanta,mira,relaja` |
| PE-S1 | `PE/sprite-s1.png` | `characters/hist-017/pedro/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/PE/sprite-s1.png public/assets/characters/hist-017/pedro/s1 --grid 2x2 --names firme,mira-luz,incredulo,pensativo` |
| PE-S2 | `PE/sprite-s2.png` | `characters/hist-017/pedro/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/PE/sprite-s2.png public/assets/characters/hist-017/pedro/s2 --grid 3x2 --names rigido,reojo,miedo,niega,atras,helado` |
| PE-S3 | `PE/sprite-s3.png` | `characters/hist-017/pedro/s3/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/PE/sprite-s3.png public/assets/characters/hist-017/pedro/s3 --grid 3x2 --names quieto,parpadeo,baja,boca,llora,espaldas` |
| PE-S4 | `PE/sprite-s4.png` | `characters/hist-017/pedro/s4/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/PE/sprite-s4.png public/assets/characters/hist-017/pedro/s4 --grid 2x2 --names cansado,parpadeo,mira,reconoce` |
| PE-S5 | `PE/sprite-s5.png` | `characters/hist-017/pedro/s5/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/PE/sprite-s5.png public/assets/characters/hist-017/pedro/s5 --grid 3x2 --names verguenza,escucha,entristece,responde,sereno,adelante` |
| CR-S1 | `CR/sprite-s1.png` | `characters/hist-017/criada/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-017/CR/sprite-s1.png public/assets/characters/hist-017/criada/s1 --grid 2x2 --names mira,reconoce,insiste,brazos` |
| APP-1 | `APP/lectura-juan-21.png` | `brand/app-screens/` | Sin preproducción: still de la réplica; se compone en Remotion |
| PORTADA-PE, PORTADA-FR | `PORTADA/pedro.png`, `PORTADA/franco.png` | `concepts/dios-oye/vuelvo-a-caer/` | Sin preproducción: arte de portada; se compone con la plantilla de `PORTADAS.md` (`DiosOyeMiniatura` y `DiosOyePortadaApp`) en el cierre |

Cuando la persona apruebe el lote, el siguiente paso es `$ismv-preproduccion HIST-017`.
