# HIST-016 · Prompts en orden de creación

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Historia:** [`16-simeon-y-ana.md`](16-simeon-y-ana.md) · **Checklist:** [`16-simeon-y-ana-recursos.md`](16-simeon-y-ana-recursos.md) · **Voz:** [`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md)

**Versión 1 (2026-11-27), formato v2.** Eco bíblico (Reel y Short) sobre el guion v1 `script-draft` (**propuesta, pendiente de aprobación de la persona**; se adelantan los prompts a su pedido). Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto) y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Todo va sobre fondo de croma verde liso. Los prompts producen piezas para revisar, no arte aprobado. **22 imágenes:** 14 de prioridad A, 7 de B y 1 de C.

**Bases reutilizadas de HIST-010 (no se regeneran):** José (`art-inbox/hist-010/JOSE/base.png`), María (`art-inbox/hist-010/MARIA/base.png`) y José y María con el niño (`art-inbox/hist-010/JMN/base.png`), aprobadas por la persona el 2026-11-26. `JMN` se usa tal cual en la llegada al templo y las tres van **adjuntas como referencia** en las piezas nuevas donde aparecen José, María o el niño. Sus fichas se copian literalmente de [`10-jose-prompts.md`](10-jose-prompts.md). **El niño no tiene base propia:** sale de `JMN`.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes HIST-016`) lo recorra solo, de corrido y sin intervención humana:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen y ya está en orden de dependencia: nada se adjunta antes de existir. Las bases de HIST-010 ya existen; compruébalo antes de empezar y, si falta alguna, detente y avisa (no las regeneres aquí).
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. Antes del bloque, la línea **Salida · Adjuntar · Prioridad** dice dónde guardar el PNG (ruta relativa a la raíz del repositorio; crea la carpeta si no existe) y qué imágenes adjuntar.
3. **Sin aprobaciones intermedias:** no te detengas. La persona aprueba todo el lote junto al final, o dice qué regenerar. Si rechaza una base o una escena completa, se regeneran también las piezas que la adjuntan.
4. **Revisión rápida antes de guardar** (y regenerar si falla, antes de seguir): fondo verde `#00FF00` liso, sin texto ni letras (tampoco en el calendario ni en la Biblia), rostros humanos con cara (nunca silueta), cuadrícula con celdas iguales y la figura completa dentro de cada celda, misma escala en todas las celdas, nada del sujeto de color verde, y ningún elemento ajeno a la época en el templo (cúpulas, cruces, vitrales, bancos, estrella de David).
5. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior.
6. **No genera** voz, música ni efectos: los hace la persona ([`16-simeon-y-ana-voz.md`](16-simeon-y-ana-voz.md)). Este episodio no tiene pantallas de la app.
7. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible; en las hojas de sprites, si el generador puede ampliar, amplía ×2.
8. **Si una edición de capa** (`l0`, `l1`) cambia el encuadre de la escena completa, regénerala: las capas deben encajar entre sí sobre el mismo lienzo.

### Reglas de generación

- **Dirección común bíblica** completa y literal en cada prompt de generación (bases, escenas completas, props, hojas y portada). Las ediciones de capas no la llevan: el estilo ya viene en la imagen adjunta.
- **Escena moderna** (casa de hoy, calendario, manos y Biblia): sus prompts añaden una excepción explícita a «sin elementos modernos» que vale solo para esa escena. Las escenas bíblicas no la llevan.
- **Fichas fijas** de Simeón, Ana, la gente del templo y la mano (nuevas) y de José, María y el niño (copiadas de HIST-010), repetidas idénticas en cada prompt donde aparecen (ver [`16-simeon-y-ana-recursos.md`](16-simeon-y-ana-recursos.md#2-fichas-de-personaje)).
- **El niño tiene unos cuarenta días:** se añade esa línea aparte, sin cambiar su ficha.
- **Croma:** verde liso `#00FF00` para personajes, props y capas. Ninguna ficha ni escena usa verde (el templo es de piedra; la casa no tiene plantas).
- **Hojas de sprites:** celdas iguales, de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2: en vertical 2:3 cuando la base es 2:3 (Simeón, Simeón con el niño, Ana, manos), y en cuadrado 1:1 con celdas cuadradas cuando la base es 1:1 (grupos). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; sin bordes, números ni texto; la luz no cambia entre cuadros (la luz del Espíritu, el sol del atrio y la mañana se agregan en la animación). El parpadeo va justo después de su cuadro. Si un cuadro sale raro, se regenera la hoja entera.
- **Narrador único:** nadie habla en cuadro. Simeón y Ana tienen los labios cerrados en todos los cuadros (como mucho, una sonrisa).
- **Sobriedad:** el Espíritu Santo no se dibuja (es luz en la animación); el templo es sobrio, de piedra clara, sin elementos de otras épocas; María, recatada.

## Lista de generación

Con las filas **A**, la base `JMN` de HIST-010 y la voz se arma el animatic. La **B** completa el video final y la **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | SIM | `art-inbox/hist-016/SIM/base.png` | — | A |
| 2 | ANA | `art-inbox/hist-016/ANA/base.png` | — | A |
| 3 | SIMB | `art-inbox/hist-016/SIMB/base.png` | `art-inbox/hist-016/SIM/base.png`, `art-inbox/hist-010/JMN/base.png` | A |
| 4 | SIMN | `art-inbox/hist-016/SIMN/base.png` | `art-inbox/hist-016/SIMB/base.png`, `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` | A |
| 5 | GENTE | `art-inbox/hist-016/GENTE/base.png` | — | A |
| 6 | FTa | `art-inbox/hist-016/FT/full.png` | — | A |
| 7 | FMa | `art-inbox/hist-016/FM/full.png` | — | A |
| 8 | CAL | `art-inbox/hist-016/PROPS/calendario.png` | — | A |
| 9 | SIM-S1 | `art-inbox/hist-016/SIM/sprite-s1.png` | `art-inbox/hist-016/SIM/base.png` | A |
| 10 | SIM-S2 | `art-inbox/hist-016/SIM/sprite-s2.png` | `art-inbox/hist-016/SIM/base.png` | A |
| 11 | SIMB-S1 | `art-inbox/hist-016/SIMB/sprite-s1.png` | `art-inbox/hist-016/SIMB/base.png` | A |
| 12 | ANA-S1 | `art-inbox/hist-016/ANA/sprite-s1.png` | `art-inbox/hist-016/ANA/base.png` | A |
| 13 | MANO-S1 | `art-inbox/hist-016/PROPS/mano-s1.png` | `art-inbox/hist-016/PROPS/calendario.png` | A |
| 14 | MANO-S2 | `art-inbox/hist-016/PROPS/mano-s2.png` | `art-inbox/hist-016/PROPS/mano-s1.png` | A |
| 15 | FTb | `art-inbox/hist-016/FT/l0.png` | `art-inbox/hist-016/FT/full.png` | B |
| 16 | FTc | `art-inbox/hist-016/FT/l1.png` | `art-inbox/hist-016/FT/full.png` | B |
| 17 | FMb | `art-inbox/hist-016/FM/l0.png` | `art-inbox/hist-016/FM/full.png` | B |
| 18 | FMc | `art-inbox/hist-016/FM/l1.png` | `art-inbox/hist-016/FM/full.png` | B |
| 19 | SIMN-S1 | `art-inbox/hist-016/SIMN/sprite-s1.png` | `art-inbox/hist-016/SIMN/base.png` | B |
| 20 | ANA-S2 | `art-inbox/hist-016/ANA/sprite-s2.png` | `art-inbox/hist-016/ANA/base.png` | B |
| 21 | GENTE-S1 | `art-inbox/hist-016/GENTE/sprite-s1.png` | `art-inbox/hist-016/GENTE/base.png` | B |
| 22 | COVER | `art-inbox/hist-016/COVER/cover-guia.png` | `art-inbox/hist-016/SIMB/base.png` | C |

Sin la prioridad B, el animatic usa: las escenas completas `FT/full.png` y `FM/full.png` como placas opacas (sin parallax); la base estática de `SIMN` con respiración en lugar de `SIMN-S1`; los cuadros 3–4 de `ANA-S1` en lugar de `ANA-S2`; y la base de `GENTE` con respiración en lugar de `GENTE-S1`. No se sustituye nada con imágenes inventadas.

---

## Fase 1 · Bases de personaje

### SIM — Base de Simeón

**Salida:** `art-inbox/hist-016/SIM/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias.
Pose: de pie, medio cuerpo con un corte recto a la altura de la cadera; cuerpo en tres cuartos, girado levemente hacia la derecha del cuadro, cabeza y mirada hacia la derecha del cuadro, a lo lejos; expresión serena y paciente, labios cerrados; las manos juntas delante, a la altura de la cintura. Personaje de diseño de referencia: rasgos claros y fáciles de repetir. Barba corta, nunca larga; el manto crema siempre le cubre la cabeza.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### ANA — Base de Ana

**Salida:** `art-inbox/hist-016/ANA/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Ana: mujer muy anciana, menuda y delgada, un poco encorvada, rostro pequeño y alargado con muchas arrugas finas, piel morena clara tostada, ojos oscuros grandes, vivos y brillantes, nariz pequeña, sonrisa serena; cabello blanco que asoma sobre la frente bajo un velo largo de lana color ciruela apagado; túnica sencilla color gris piedra claro, sin adornos ni joyas; manos delgadas y huesudas; sandalias.
Pose: de pie, medio cuerpo con un corte recto a la altura de la cadera; cuerpo en tres cuartos, girada levemente hacia la derecha del cuadro, cabeza y mirada hacia la derecha del cuadro; expresión serena y atenta, labios cerrados; las manos juntas delante del pecho, como quien acaba de orar. Personaje de diseño de referencia: rasgos claros y fáciles de repetir.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### SIMB — Base de Simeón con el niño en brazos

**Salida:** `art-inbox/hist-016/SIMB/base.png` · **Adjuntar:** `art-inbox/hist-016/SIM/base.png`, `art-inbox/hist-010/JMN/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: Simeón es el hombre anciano de la primera imagen adjunta; no cambies su rostro, barba, colores ni ropa. El niño es el de la segunda imagen adjunta (el bebé envuelto en pañales que sostiene José); no cambies su diseño. Fichas: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
En este episodio el niño tiene unos cuarenta días: igual de pequeño, con la carita un poco más despierta.
Pose: Simeón de pie, medio cuerpo con un corte recto a la altura de la cadera, en tres cuartos hacia la derecha del cuadro; sostiene al niño en brazos, acunado contra su pecho con los dos brazos, y lo mira con ternura y asombro sereno; labios cerrados. Solo Simeón y el niño: José y María no aparecen. El rostro del niño se ve pequeño y despierto entre los pañales.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### SIMN — Base de Simeón con el niño, José y María a su lado

**Salida:** `art-inbox/hist-016/SIMN/base.png` · **Adjuntar:** `art-inbox/hist-016/SIMB/base.png`, `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas; no cambies sus rostros, cabellos, barbas, colores ni ropa. La primera es Simeón con el niño en brazos; la segunda, José; la tercera, María. Fichas: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias. José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
En este episodio el niño tiene unos cuarenta días: igual de pequeño, con la carita un poco más despierta.
Composición: los tres de medio cuerpo, con un corte recto a la altura de la cadera. Simeón al centro, de frente en tres cuartos, sostiene al niño en brazos y lo mira; María a la izquierda del cuadro y José a la derecha, un paso más atrás, los dos miran a Simeón y al niño, maravillados, con las manos cerca del pecho. Labios cerrados. María, recatada. Los tres ocupan el centro del cuadro, con margen verde alrededor.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

### GENTE — Base de la gente del templo

**Salida:** `art-inbox/hist-016/GENTE/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: cuatro personas inventadas que están en el atrio del templo: un hombre de mediana edad, calvo en la coronilla, con barba castaña corta y túnica color piedra con manto azul pizarra oscuro; una mujer joven con velo color arena rosado y túnica terracota oscuro; un muchacho de unos quince años, sin barba, de cabello negro rizado, con túnica color crudo; y una mujer de mediana edad con velo color rojo óxido apagado y túnica parda clara. Pieles morena oliva y trigueña, variadas; caras sencillas, legibles y expresivas, nunca siluetas; ropa sencilla, sin joyas.
Pose: de medio cuerpo, juntos en un grupo cercano, con un corte recto a la altura de la cadera; todos miran hacia la izquierda del cuadro, hacia alguien que les habla, con atención y curiosidad amable; labios cerrados. Sin objetos en las manos.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible.
```

## Fase 2 · Escenas completas

Lienzos calculados en [`16-simeon-y-ana-recursos.md`](16-simeon-y-ana-recursos.md#4-lienzo-de-los-fondos). Las capas (`l0`, `l1`) son ediciones de estas escenas.

### FTa — FT escena completa · atrio del templo de Herodes por la mañana

**Salida:** `art-inbox/hist-016/FT/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: un atrio del templo de Jerusalén en tiempos de Herodes, por la mañana, sobrio y monumental. En el tercio superior, al fondo y en lo alto, la fachada del santuario: un edificio alto de piedra blanca con un gran pórtico rectangular y algunos remates dorados, recortado contra un cielo de mañana azul pálido con nubes doradas suaves. En el centro y abajo, un patio amplio de losas de piedra clara, vacío en su mayor parte. A la derecha, una puerta monumental de bronce, alta y abierta, sobre unos escalones anchos y semicirculares de piedra. A la izquierda, en primer término, una columnata con columnas de piedra clara y un techo plano de vigas de cedro, con sombra fresca debajo. Algunas personas pequeñas y lejanas, con caras sencillas, cruzan el patio cerca de la puerta; sin animales en primer término. Luz cálida y baja de la mañana que entra en diagonal y deja sombras largas. Sin plantas ni objetos verdes. Sin cúpulas, sin arcos ojivales, sin cruces, sin vitrales, sin bancos, sin estatuas, sin estrellas de David, sin candelabros en el patio.
Espacio libre: bajo la columnata, a la izquierda, para personas de medio cuerpo; en el centro del patio, para un grupo; y en el vano de la puerta, para una pareja.
Paleta: piedra clara color hueso y arena, bronce oscuro, madera de cedro, dorado suave, azul pálido del cielo y sombras pardas y violáceas.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1620 × 2880; mínimo 1576 × 2716). Escena completa en una sola imagen.
```

### FMa — FM escena completa · casa de hoy en enero (gancho y remate)

**Salida:** `art-inbox/hist-016/FM/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del remate: se permite un entorno actual (el rincón de una casa de hoy, un calendario de pared, una Biblia sobre una mesa y las manos y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, números, etiquetas ni logotipos en ningún objeto.
Escenario: el rincón sencillo de una casa de hoy, temprano en una mañana fría de enero. En la mitad superior, una pared lisa pintada de color crema gastado con un clavo pequeño a la altura de los ojos, a la izquierda del centro, sin nada colgado (allí irá después un calendario); a la derecha, una ventana con marco de madera blanca por la que entra un rayo de sol de amanecer, con el cielo azul pálido y rosado afuera. En la mitad inferior, una mesa de madera de tablas, vista un poco desde arriba, vacía, con espacio libre al centro (allí irán después unas manos y una Biblia) y una taza de cerámica sencilla color terracota en una esquina. Luz fría y azulada en la pared con un acento cálido y dorado del sol que cruza en diagonal. Sin personas. Sin plantas ni objetos verdes.
Paleta: crema, madera cálida, azul pálido de la mañana, dorado del sol y terracota.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1296 × 2516). Escena completa en una sola imagen.
```

## Fase 3 · Prop del calendario

### CAL — Calendario de pared en blanco

**Salida:** `art-inbox/hist-016/PROPS/calendario.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del remate: se permite un entorno actual (el rincón de una casa de hoy, un calendario de pared, una Biblia sobre una mesa y las manos y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, números, etiquetas ni logotipos en ningún objeto.
Prop: un calendario de pared de papel mate, visto de frente, colgado de un cordel fino. En la mitad superior, una ilustración sencilla de un amanecer dorado sobre colinas color arena y ocre; en la mitad inferior, una cuadrícula de casillas vacías de líneas grises finas, sin números, sin letras, sin nombres de meses ni de días, sin marcas. Papel blanco hueso con una leve sombra en el borde. El calendario ocupa el centro del cuadro, con margen verde alrededor.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

## Fase 4 · Hojas de sprites de prioridad A

### SIM-S1 — Hoja S1 · espera y escucha

**Salida:** `art-inbox/hist-016/SIM/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-016/SIM/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. igual a la imagen adjunta: mira a lo lejos hacia la derecha del cuadro, sereno y paciente, con las manos juntas a la altura de la cintura
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. cierra los ojos y alza un poco el rostro, como quien escucha algo en silencio; las manos siguen juntas
4. abre los ojos y mira de nuevo hacia la derecha, con una esperanza serena y una leve sonrisa
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### SIM-S2 — Hoja S2 · los ve llegar (frente → ve → reconoce → extiende las manos)

**Salida:** `art-inbox/hist-016/SIM/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-016/SIM/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. mira al frente, tranquilo, con las manos juntas a la altura de la cintura
2. gira la cabeza hacia la derecha del cuadro y abre los ojos, sorprendido, como quien ve llegar a alguien
3. reconoce lo que ve: el rostro se ilumina con alegría contenida y se lleva una mano al pecho
4. extiende las dos manos abiertas hacia la derecha del cuadro, con ternura, como quien va a recibir algo muy valioso
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### SIMB-S1 — Hoja S1 · el cántico (mira al niño → alza el rostro → paz → vuelve a mirarlo)

**Salida:** `art-inbox/hist-016/SIMB/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-016/SIMB/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
En este episodio el niño tiene unos cuarenta días: igual de pequeño, con la carita un poco más despierta.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. El niño no se mueve en los brazos. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. igual a la imagen adjunta: Simeón mira al niño en sus brazos con ternura y asombro
2. alza el rostro hacia arriba con los ojos cerrados, bendiciendo a Dios, con el niño en brazos
3. igual al cuadro 2 con una sonrisa serena de paz, sin abrir la boca
4. vuelve a mirar al niño, sonriendo con los ojos húmedos de alegría, sin lágrimas que caen
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ANA-S1 — Hoja S1 · llega y da gracias

**Salida:** `art-inbox/hist-016/ANA/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-016/ANA/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Ana: mujer muy anciana, menuda y delgada, un poco encorvada, rostro pequeño y alargado con muchas arrugas finas, piel morena clara tostada, ojos oscuros grandes, vivos y brillantes, nariz pequeña, sonrisa serena; cabello blanco que asoma sobre la frente bajo un velo largo de lana color ciruela apagado; túnica sencilla color gris piedra claro, sin adornos ni joyas; manos delgadas y huesudas; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. llega: mira hacia la derecha del cuadro, atenta, con las manos juntas delante del pecho
2. ve algo maravilloso: abre mucho los ojos, con asombro alegre, y separa un poco las manos
3. da gracias: alza el rostro hacia arriba con los ojos cerrados y las manos abiertas a la altura del pecho, con las palmas hacia arriba
4. baja la mirada al frente con una sonrisa serena y feliz, las manos de nuevo juntas
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S1 — Hoja de la mano que cuelga el calendario (gancho)

**Salida:** `art-inbox/hist-016/PROPS/mano-s1.png` · **Adjuntar:** `art-inbox/hist-016/PROPS/calendario.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del remate: se permite un entorno actual (el rincón de una casa de hoy, un calendario de pared, una Biblia sobre una mesa y las manos y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, números, etiquetas ni logotipos en ningún objeto.
Calendario: el de la imagen adjunta, idéntico en diseño y colores, sin números ni letras. Ficha de la mano: mano de un adulto mayor de unos 60 años, piel trigueña con algunas arrugas y manchas suaves, nudillos marcados, uñas cortas, un anillo de matrimonio sencillo de oro opaco en el anular, y el puño de un suéter de lana gris jaspeado.
Inserto: la mano derecha cuelga el calendario por su cordel en un clavo pequeño de una pared que no se dibuja. El clavo es un punto pequeño gris oscuro en el centro del tercio superior de cada celda, en el mismo lugar en todas las celdas. La mano entra siempre desde el borde derecho de la celda.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano y el mismo calendario, a la misma escala en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la mano sostiene el calendario por el cordel, un poco por debajo y a la derecha del clavo
2. la mano sube el calendario y engancha el cordel en el clavo
3. el calendario ya cuelga del clavo, derecho; los dedos sueltan el cordel
4. la mano sale por el borde derecho, solo se ven las puntas de los dedos; el calendario queda colgado solo, en el mismo lugar
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S2 — Hoja de las manos que abren la Biblia y se juntan (remate)

**Salida:** `art-inbox/hist-016/PROPS/mano-s2.png` · **Adjuntar:** `art-inbox/hist-016/PROPS/mano-s1.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del remate: se permite un entorno actual (el rincón de una casa de hoy, un calendario de pared, una Biblia sobre una mesa y las manos y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, números, etiquetas ni logotipos en ningún objeto.
Manos: las de la persona de la imagen adjunta, idénticas (mismo anillo, misma manga). Ficha de la mano: mano de un adulto mayor de unos 60 años, piel trigueña con algunas arrugas y manchas suaves, nudillos marcados, uñas cortas, un anillo de matrimonio sencillo de oro opaco en el anular, y el puño de un suéter de lana gris jaspeado.
Inserto: vista un poco desde arriba, una Biblia de tapas de cuero marrón oscuro gastado, sin letras, cruces ni marcas en la tapa, apoyada sobre una superficie que no se dibuja; sus páginas color marfil tienen renglones grises finos que sugieren texto, sin letras legibles. Las dos manos entran desde el borde inferior de la celda. La Biblia está en el mismo lugar y a la misma escala en todas las celdas, en la mitad inferior.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Las mismas manos y la misma Biblia, a la misma escala en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la Biblia cerrada; la mano derecha levanta la tapa para abrirla
2. la Biblia abierta por la mitad; las dos manos descansan a los lados, sobre las páginas
3. las dos manos se juntan sobre las páginas abiertas, con los dedos entrelazados, en oración
4. igual al cuadro 3, con los dedos un poco más apretados, en calma
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 5 · Prioridad B (video final)

### FTb — FT capa lejana · cielo y fachada del santuario (opaca)

**Salida:** `art-inbox/hist-016/FT/l0.png` · **Adjuntar:** `art-inbox/hist-016/FT/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina la columnata, la puerta de bronce con sus escalones, el patio enlosado y las personas, y pinta detrás la continuación del cielo de mañana y de la fachada de piedra blanca del santuario y sus muros, extendidos a todo el lienzo, sin huecos y sin personas.
El cielo y la fachada del santuario quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### FTc — FT plano medio · patio, columnata y puerta

**Salida:** `art-inbox/hist-016/FT/l1.png` · **Adjuntar:** `art-inbox/hist-016/FT/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: el cielo y la fachada del santuario de la parte de arriba se sustituyen por verde liso #00FF00.
El patio, la columnata, la puerta de bronce con sus escalones, los muros cercanos y las personas lejanas quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### FMb — FM capa lejana · pared y ventana (opaca)

**Salida:** `art-inbox/hist-016/FM/l0.png` · **Adjuntar:** `art-inbox/hist-016/FM/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina la mesa y la taza del primer plano y pinta detrás la continuación de la pared color crema y el suelo, extendidos a todo el lienzo, sin huecos.
La pared, el clavo, la ventana y el rayo de sol quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### FMc — FM primer plano · la mesa

**Salida:** `art-inbox/hist-016/FM/l1.png` · **Adjuntar:** `art-inbox/hist-016/FM/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: todo se sustituye por verde liso #00FF00 excepto la mesa de madera con la taza.
La mesa y la taza quedan idénticas, con el mismo tamaño y en la misma posición del lienzo.
Entrega una sola imagen, sin texto.
```

### SIMN-S1 — Hoja de José y María, maravillados

**Salida:** `art-inbox/hist-016/SIMN/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-016/SIMN/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Fichas: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias. José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias. María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
En este episodio el niño tiene unos cuarenta días: igual de pequeño, con la carita un poco más despierta.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Simeón y el niño no se mueven. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. igual a la imagen adjunta: José y María miran a Simeón y al niño, maravillados
2. José y María se miran entre sí, asombrados
3. José y María miran al niño, sonriendo con ternura
4. igual al cuadro 3 con los ojos cerrados de José y de María (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ANA-S2 — Hoja S2 · habla del niño a los que esperaban

**Salida:** `art-inbox/hist-016/ANA/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-016/ANA/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Ana: mujer muy anciana, menuda y delgada, un poco encorvada, rostro pequeño y alargado con muchas arrugas finas, piel morena clara tostada, ojos oscuros grandes, vivos y brillantes, nariz pequeña, sonrisa serena; cabello blanco que asoma sobre la frente bajo un velo largo de lana color ciruela apagado; túnica sencilla color gris piedra claro, sin adornos ni joyas; manos delgadas y huesudas; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros; no se anima la boca.
Cuadros:
1. igual a la imagen adjunta, mirando hacia la derecha del cuadro, hacia unas personas que no se dibujan
2. con la mano derecha abierta señala con suavidad hacia atrás, hacia la izquierda del cuadro, donde está el niño, sin dejar de mirar a la derecha
3. sonríe con entusiasmo, los ojos brillantes, la mano abierta a la altura del pecho
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### GENTE-S1 — Hoja de la gente del templo que escucha

**Salida:** `art-inbox/hist-016/GENTE/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-016/GENTE/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de la imagen adjunta; no cambies su diseño. Ficha: cuatro personas inventadas que están en el atrio del templo: un hombre de mediana edad, calvo en la coronilla, con barba castaña corta y túnica color piedra con manto azul pizarra oscuro; una mujer joven con velo color arena rosado y túnica terracota oscuro; un muchacho de unos quince años, sin barba, de cabello negro rizado, con túnica color crudo; y una mujer de mediana edad con velo color rojo óxido apagado y túnica parda clara. Pieles morena oliva y trigueña, variadas; caras sencillas, legibles y expresivas, nunca siluetas; ropa sencilla, sin joyas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda cuadrada (1:1), con la misma proporción que la imagen adjunta. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. igual a la imagen adjunta: escuchan atentos, mirando hacia la izquierda del cuadro
2. se miran unos a otros, sorprendidos y curiosos
3. vuelven a mirar a la izquierda y sonríen con esperanza
4. igual al cuadro 3 con los ojos cerrados de todos (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 6 · Portada (prioridad C)

### COVER — Portada guía vertical

**Salida:** `art-inbox/hist-016/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-016/SIMB/base.png` · **Prioridad:** C

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personajes: Simeón y el niño, los de la imagen adjunta; no cambies su diseño. Fichas: Simeón: hombre anciano de unos 70 años, bajo y de complexión robusta, rostro redondo y bondadoso, mejillas llenas, piel morena oscura cálida, ojos pequeños color café claro con arrugas de sonrisa, cejas blancas finas, barba blanca corta, redondeada y bien recortada, con bigote blanco; manto de lana color crema que le cubre la cabeza y los hombros, con flecos de hilo azul en las esquinas; túnica larga color ocre dorado apagado con un cinturón de tela marrón oscuro; sandalias. El niño: recién nacido envuelto en pañales de lino color crema.
En este episodio el niño tiene unos cuarenta días: igual de pequeño, con la carita un poco más despierta.
Portada guía vertical: Simeón de medio cuerpo en la mitad inferior del cuadro, con el niño en brazos acunado contra su pecho; alza el rostro con los ojos cerrados y una sonrisa de paz, labios cerrados. Detrás, desenfocado, el atrio de piedra clara del templo con columnas, y un rayo de luz cálida de la mañana que cae sobre los dos. El tercio superior queda despejado, con un cielo pálido liso, sin elementos, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible. Es una imagen guía de publicación, no capas.
```

La portada final se compone después en Remotion con el título, «Lucas 2» y el símbolo oficial de Ismael; no se genera texto dentro del arte.

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-016/<carpeta>/`. Destinos en `public/assets/`. Para el animatic sin capas, el comando `layers` con solo `full.png` deja la escena escalada como placa fija.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| JMN (reutilizada) | `art-inbox/hist-010/JMN/base.png` | `characters/jose-maria-nino/` | Si HIST-010 aún no la procesó: `python tools/ismv_prep.py key art-inbox/hist-010/JMN/base.png --out public/assets/characters/jose-maria-nino` (mismo comando que la tabla de HIST-010; no se duplica) |
| SIM | `SIM/base.png` | `characters/hist-016/simeon/` | `python tools/ismv_prep.py key art-inbox/hist-016/SIM/base.png --out public/assets/characters/hist-016/simeon` |
| ANA | `ANA/base.png` | `characters/hist-016/ana/` | `python tools/ismv_prep.py key art-inbox/hist-016/ANA/base.png --out public/assets/characters/hist-016/ana` |
| SIMB | `SIMB/base.png` | `characters/hist-016/simeon-nino/` | `python tools/ismv_prep.py key art-inbox/hist-016/SIMB/base.png --out public/assets/characters/hist-016/simeon-nino` |
| SIMN | `SIMN/base.png` | `characters/hist-016/simeon-familia/` | `python tools/ismv_prep.py key art-inbox/hist-016/SIMN/base.png --out public/assets/characters/hist-016/simeon-familia` |
| GENTE | `GENTE/base.png` | `characters/hist-016/gente/` | `python tools/ismv_prep.py key art-inbox/hist-016/GENTE/base.png --out public/assets/characters/hist-016/gente` |
| FT | `FT/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-016-templo/` | `python tools/ismv_prep.py layers art-inbox/hist-016/FT public/assets/backgrounds/hist-016-templo --size 1620x2880 --depths 0.4,1` (con solo `full.png`, se copia como placa opaca) |
| FM | `FM/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-016-casa-enero/` | `python tools/ismv_prep.py layers art-inbox/hist-016/FM public/assets/backgrounds/hist-016-casa-enero --size 1440x2560 --depths 0.6,1` (con solo `full.png`, se copia como placa opaca) |
| CAL | `PROPS/calendario.png` | `props/hist-016/` | `python tools/ismv_prep.py key art-inbox/hist-016/PROPS/calendario.png --out public/assets/props/hist-016` |
| SIM-S1 | `SIM/sprite-s1.png` | `characters/hist-016/simeon/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/SIM/sprite-s1.png public/assets/characters/hist-016/simeon/s1 --grid 2x2 --names mira,mira-blink,escucha,esperanza` |
| SIM-S2 | `SIM/sprite-s2.png` | `characters/hist-016/simeon/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/SIM/sprite-s2.png public/assets/characters/hist-016/simeon/s2 --grid 2x2 --names frente,ve,reconoce,extiende` |
| SIMB-S1 | `SIMB/sprite-s1.png` | `characters/hist-016/simeon-nino/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/SIMB/sprite-s1.png public/assets/characters/hist-016/simeon-nino/s1 --grid 2x2 --names mira,alza,paz,vuelve` |
| ANA-S1 | `ANA/sprite-s1.png` | `characters/hist-016/ana/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/ANA/sprite-s1.png public/assets/characters/hist-016/ana/s1 --grid 2x2 --names llega,asombro,gracias,sonrie` |
| MANO-S1 | `PROPS/mano-s1.png` | `props/hist-016/mano-s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/PROPS/mano-s1.png public/assets/props/hist-016/mano-s1 --grid 2x2 --names sostiene,engancha,suelta,sale` (si el calendario salta entre cuadros: añadir `--no-stabilize`) |
| MANO-S2 | `PROPS/mano-s2.png` | `props/hist-016/mano-s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/PROPS/mano-s2.png public/assets/props/hist-016/mano-s2 --grid 2x2 --names abre,apoya,junta,sostiene` |
| SIMN-S1 | `SIMN/sprite-s1.png` | `characters/hist-016/simeon-familia/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/SIMN/sprite-s1.png public/assets/characters/hist-016/simeon-familia/s1 --grid 2x2 --names miran,se-miran,sonrien,sonrien-blink` |
| ANA-S2 | `ANA/sprite-s2.png` | `characters/hist-016/ana/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/ANA/sprite-s2.png public/assets/characters/hist-016/ana/s2 --grid 2x2 --names vuelve,senala,sonrie,sonrie-blink` |
| GENTE-S1 | `GENTE/sprite-s1.png` | `characters/hist-016/gente/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-016/GENTE/sprite-s1.png public/assets/characters/hist-016/gente/s1 --grid 2x2 --names escuchan,se-miran,sonrien,sonrien-blink` |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/simeon-y-ana/instagram-cover-guide.png` | Copia; no se procesa. La portada final (1080 × 1920) se compone en Remotion |

**Reutilizado, sin prompt:** la base `JMN` de HIST-010 (llegada al templo), el sting corto `public/assets/audio/sfx/ismael-outro-sting-short.wav` y el símbolo `public/assets/brand/ismael-symbol-light-variant.png`. La luz del Espíritu Santo, el barrido de luz y los textos en pantalla se componen en Remotion.

Cuando lleguen y se aprueben las imágenes (y el guion), el siguiente paso es `$ismv-preproduccion HIST-016`.
