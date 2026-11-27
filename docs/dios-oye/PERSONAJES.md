# Dios oye · Los dos protagonistas

Ficha fija de los dos personajes del presente de **Dios oye** (decisión de la persona usuaria, 2026-11-27). **Es la única fuente de su diseño:** cada vez que un capítulo necesite algo nuevo de ellos (una hoja, un cuarto, un prop), el documento de prompts copia de aquí la ficha **tal cual** y adjunta su base aprobada. Así el agente que genera (Codex u otro) siempre tiene la misma referencia y no inventa.

> Propuesta del 2026-11-27, pendiente de aprobar. Los nombres son de trabajo y se pueden cambiar; lo que no cambia, una vez aprobado, es el diseño.

## La idea

Son **dos personas que viven su propio mundo**: no se conocen, cada una tiene su casa, su gente y su rutina. **Los dolores del programa les pasan a los dos**, porque la soledad, la culpa o el miedo no son de hombres ni de mujeres. Lo que cambia es **cómo lo vive cada uno**. Cada capítulo cuenta el dolor desde **uno de los dos**, que es el protagonista de ese capítulo; el otro puede aparecer en un plano breve, viviendo lo mismo a su manera, si el guion lo pide.

**Reglas para no caer en estereotipos:**
- Los temas se reparten por turno, no por género: a ella no le tocan los temas «de mujeres» ni a él los «de hombres».
- Lo que los distingue es su vida (con quién vive, dónde está, qué hace), no lo que sienten.
- Los dos pueden llorar, enojarse, tener miedo o sentirse solos.

**Reglas de imagen (las dos fichas):**
- **Nunca se les ve la cara de frente:** de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra. Así cualquiera se pone en su lugar.
- **Son ficción**, no testimonio: no se dice «Testimonio real» ni «Inspirado en historias reales».
- **No hablan en cuadro.** La voz es la del narrador, en segunda persona.
- No se parecen a otros personajes de Ismael (Esteban, Lucía, Rosa, los de los Ecos ni la familia de Ana).
- **Cada uno tiene su cuarto**, que es su fondo fijo (un fondo por espacio).

## Camila

**Quién es (para el guion):** 23 años. Vive en un apartamento de la ciudad con su mamá y su hermano menor; estudia por la noche y trabaja de día en una tienda. Está rodeada de gente: la familia, el trabajo, los grupos de chat. **Su forma de vivir los dolores:** por dentro, mientras todo sigue alrededor; nadie nota que algo le pasa.

**Ficha visual (se copia literal en cada prompt):**

```text
Camila: mujer joven de unos 23 años, de complexión delgada; cabello castaño oscuro, largo hasta media espalda y ondulado, recogido en una coleta baja con mechones sueltos alrededor de la cara; sudadera holgada color malva apagado con las mangas un poco largas, pantalón de pijama gris claro y calcetines blancos; una pulsera de hilo rojo en la muñeca izquierda. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: malva apagado, gris claro, azul noche y la luz fría del celular. Nada verde.
```

**Su cuarto (se copia literal en el prompt del fondo):**

```text
El cuarto de Camila: un cuarto pequeño en un apartamento de ciudad latinoamericana de hoy, de noche, con la luz apagada. Una cama individual con colcha azul oscura y un cojín malva, contra la pared del fondo pintada de rosa viejo; a la derecha, una ventana con cortina clara entreabierta por la que entra la luz azul de la noche y se ven luces lejanas de edificios; a la izquierda, una mesa de noche con una lámpara apagada, un vaso, unos cuadernos y una mochila en el suelo. Bajo la puerta entra un hilo de luz cálida del pasillo, porque en la casa hay gente despierta. El borde de la cama queda en el centro, libre para colocar a una persona sentada de espaldas.
```

## Sebastián

**Quién es (para el guion):** 26 años. Se fue de su pueblo a la ciudad por trabajo y vive solo en un cuarto alquilado; trabaja por turnos en una bodega y habla con su familia por llamadas cortas. **Su forma de vivir los dolores:** callado; cuando le preguntan, dice «estoy bien» y cambia de tema.

**Ficha visual (se copia literal en cada prompt):**

```text
Sebastián: hombre joven de unos 26 años, de complexión media y hombros anchos; cabello negro corto, rapado a los lados y un poco más largo arriba; barba corta de pocos días que se nota en el contorno de la mandíbula; sudadera con capucha gris carbón, pantalón de sudadera negro y medias oscuras; un reloj sencillo de correa negra en la muñeca izquierda. Nunca se le ve la cara de frente: siempre de espaldas, de tres cuartos de espaldas o de perfil perdido en sombra, con la luz del celular apenas en la mejilla. Paleta: gris carbón, negro, azul noche y la luz fría del celular. Nada verde.
```

**Su cuarto (se copia literal en el prompt del fondo):**

```text
El cuarto de Sebastián: un cuarto alquilado pequeño y casi vacío en una casa de ciudad latinoamericana de hoy, de noche, con la luz apagada. Una cama sencilla con una cobija gris y una sola almohada, contra una pared blanca algo manchada; a la izquierda, una maleta abierta en el suelo con ropa doblada y unas botas de trabajo; a la derecha, una ventana pequeña que da a un patio interior, por la que entra la luz naranja de un farol. No hay cuadros ni adornos. Todo está en silencio. El borde de la cama queda en el centro, libre para colocar a una persona sentada de espaldas.
```

## Prompts de creación

Plantillas para los documentos de prompts de cada capítulo. Se copian completas, con la ficha del personaje en el lugar marcado. La «Dirección común» es la «Base común para prompts de diseño» de [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md), copiada literalmente.

**Excepciones que llevan todas las imágenes de los protagonistas** (van justo después de la Dirección común):

```text
Excepción solo para esta imagen: es una escena actual, así que aquí sí se permiten elementos modernos de una casa de hoy (cama, colcha, mesa de noche, lámpara apagada, ropa actual y un celular). Se conservan el mismo lenguaje 2D de recortes, la luz y la paleta. Sin marcas, sin letras y sin pantallas con contenido visible.
```

En los fondos, además:

```text
Excepción de formato solo para esta imagen: es una escena horizontal para un video 16:9. La composición se lee en un cuadro horizontal, con la acción principal en una franja central de un tercio del ancho, para poder recortar también un cuadro vertical.
```

### Base (una sola vez por personaje)

Adjuntar: nada. Salida: `art-inbox/hist-###/<ID>/base.png`.

```text
<Dirección común>

<Excepción de escena actual>
Personaje: <ficha visual>
Pose: <sentado o sentada, según el personaje> en el borde de una cama, <visto o vista> de espaldas y un poco de lado (tres cuartos de espaldas), medio cuerpo con un corte recto a la altura de la cadera; los hombros algo caídos; sostiene un celular con las dos manos frente al pecho, con la pantalla hacia su cara, de modo que no se ve la pantalla; la luz fría del celular ilumina apenas el borde de la mejilla y la mano. La cara no se ve.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### Hoja de sprites (cada gesto nuevo)

Adjuntar: la base aprobada (`public/assets/characters/dios-oye/<nombre>/base.png` cuando ya exista; si no, la del mismo lote).

```text
<Dirección común>

<Excepción de escena actual>
Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: <ficha visual>
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. <Pose y lugar>. La cara no se ve en ningún cuadro. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Boca cerrada en todos los cuadros.
Cuadros:
1. <cuadro>
2. <cuadro>
3. <cuadro>
4. <cuadro>
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

Para 6 cuadros: «cuadrícula de 3 × 2 celdas iguales (tres columnas y dos filas)» y formato «cuadrado 1:1».

### Su cuarto (una sola vez por personaje)

Adjuntar: nada. Las capas `l0` (pared y ventana, p 0,5) y `l1` (cama y mesa, p 1,0, con magenta `#FF00FF`) se piden como ediciones, igual que en cualquier fondo.

```text
<Dirección común>

<Excepción de formato>
<Excepción de escena actual>
Escenario: <su cuarto>
Sin personas. Luz azul nocturna con sombras profundas y el acento de luz propio del cuarto.
Formato: horizontal 3:2 a la mayor resolución disponible (lienzo final 2400 × 1600; mínimo 2316 × 1276). Escena completa en una sola imagen
```

### Sus manos con el celular (una sola vez por personaje)

Adjuntar: la base aprobada.

```text
<Dirección común>

<Excepción de escena actual>
Prop: las manos del personaje de la imagen adjunta, con <las mangas y el detalle de la muñeca de su ficha>, sosteniendo un celular moderno sin marcas, vistas por encima de su hombro derecho en un plano cerrado. El celular queda de frente a la cámara, centrado y grande, ocupando casi la mitad del alto del cuadro, con la pantalla completamente negra y lisa, rectangular, sin reflejos, sin iconos y sin contenido. Se ve un poco del hombro y de la cama abajo, desenfocados. La luz fría sale de la pantalla hacia los dedos.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

## Quién protagoniza cada capítulo

Se turnan: Camila en los impares y Sebastián en los pares. Se actualiza al aprobar cada guion.

| Cap | Dolor | Protagonista | Aparece también | Código |
|---|---|---|---|---|
| 1 | Siento que nadie me ve | **Camila** | — | HIST-013 |
| 2 | Vuelvo a caer en lo mismo | **Sebastián** | | |
| 3 | Me siento la segunda opción | **Camila** | | |
| 4 | Tengo miedo del futuro | **Sebastián** | | |
| 5 | No merezco que Dios me busque | **Camila** | | |
| 6 | No puedo perdonar a quien me hirió | **Sebastián** | | |
| 7 | Mi pasado me persigue | **Camila** | | |
| 8 | Estoy agotado y quiero rendirme | **Sebastián** | | |
| 9 | Le pido a Dios y no responde | **Camila** | | |
| 10 | No sé para qué estoy aquí | **Sebastián** | | |
| 11 | Estoy enfermo y tengo miedo | **Camila** | | |
| 12 | Estoy enojado con Dios | **Sebastián** | | |

## Lo que ya tenemos de cada uno

Inventario de piezas. **Antes de pedir algo nuevo, revisa aquí si ya existe**, y reutilízalo. Al aprobar una pieza, cambia su estado y anota la ruta.

### Camila

| Pieza | ID en el lote | Ruta aprobada | Estado | Creada en |
|---|---|---|---|---|
| Base (de espaldas, sentada con el celular) | PR | `characters/dios-oye/camila/base.png` | Pedida, sin generar | HIST-013 |
| Hoja: mira el celular → lo baja → cabeza baja → mira a la ventana | PR-S1 | `characters/dios-oye/camila/s1/` | Pedida, sin generar | HIST-013 |
| Hoja: celular en el regazo → lo levanta → lo mira → hombros relajados | PR-S2 | `characters/dios-oye/camila/s2/` | Pedida, sin generar | HIST-013 |
| Manos con el celular (pantalla negra) | PRM | `props/dios-oye/camila-manos-celular.png` | Pedida, sin generar | HIST-013 |
| Su cuarto: escena y dos capas | FH | `backgrounds/dios-oye-cuarto-camila/` | Pedido, sin generar | HIST-013 |
| Foto del grupo, ella en la orilla | FOTO | `props/hist-013/foto-grupo.png` | Pedida, sin generar | HIST-013 (solo de ese capítulo) |

### Sebastián

| Pieza | ID en el lote | Ruta aprobada | Estado | Creada en |
|---|---|---|---|---|
| Base | — | `characters/dios-oye/sebastian/base.png` | Por pedir | Cap 2 |
| Su cuarto: escena y dos capas | — | `backgrounds/dios-oye-cuarto-sebastian/` | Por pedir | Cap 2 |
| Manos con el celular | — | `props/dios-oye/sebastian-manos-celular.png` | Por pedir | Cap 2 |
