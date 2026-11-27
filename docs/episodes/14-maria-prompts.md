# HIST-014 · Prompts en orden de creación

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Historia:** [`14-maria.md`](14-maria.md) · **Checklist:** [`14-maria-recursos.md`](14-maria-recursos.md) · **Voz:** [`14-maria-voz.md`](14-maria-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea bíblica)

**Versión 1 (2026-11-27), formato v2.** Eco bíblico (Reel y Short) sobre el guion v1 en `script-draft` — **propuesta, pendiente de aprobación de la persona**; se prepara ya porque la persona pidió empezar artes y voz hoy. Si el guion cambia, se revisan las filas afectadas. Cada movimiento es una **hoja de sprites** y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Los prompts producen piezas para revisar, no arte aprobado. **17 imágenes:** 10 de prioridad A, 6 de B y 1 de C. No hay pantallas de la app.

**Reutilizado de `HIST-010` (no se genera aquí):** la base de **María** (`art-inbox/hist-010/MARIA/base.png`, aprobada el 2026-11-26), que se adjunta en las piezas de María, y la **calle de Nazaret** (`art-inbox/hist-010/F1/l0.png`), que se usa sola en P3a. José, el niño y `JMN` no aparecen en este Eco. **Gabriel** es nuevo.

## Para un agente que genere las imágenes

El documento está pensado para que un agente (`$ismv-artes HIST-014`) lo recorra solo, de corrido y sin detenerse:

1. **Antes de empezar**, comprueba que exista `art-inbox/hist-010/MARIA/base.png`. Si falta, genera todo lo demás y **salta MARIAC, MARIAC-S1, MARIAC-S2, MARIA-S1, MARIA-S2 y COVER**; anótalo en `art-inbox/hist-014/_artes-log.md` como bloqueado por HIST-010. **No generes otra base de María.**
2. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
3. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin añadir ni quitar nada.
4. **Salida:** guarda el PNG en la ruta indicada, relativa a la raíz del repositorio. Crea la carpeta si no existe.
5. **Adjuntar:** adjunta solo las imágenes de esa línea: las de este lote (ya generadas antes) y la base de María de `art-inbox/hist-010/`. Si una fila dice «nada», no adjuntes ninguna imagen. No adjuntes imágenes de `public/assets/concepts/` ni de otros episodios, salvo esa base de María.
6. **Sin pausas:** no hay aprobaciones intermedias. La persona aprueba todo el lote al final.
7. **No sobrescribas:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toques la anterior.
8. **No generes** voz, música ni efectos.
9. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible. En las hojas de sprites, si el generador puede ampliar, amplía ×2.
10. **Revisión rápida antes de guardar:** fondo de croma liso (verde `#00FF00`; negro `#000000` solo en `LUZ`), sin texto, letras, números ni logotipos (las páginas del cuaderno, en blanco); en una hoja, la cuadrícula pedida, cada figura completa dentro de su celda, a la misma escala y en la misma posición; María con su mismo rostro y ropa de la base adjunta; **Gabriel sin alas, sin halo y sin resplandor pintado alrededor**; en una capa, el mismo encuadre que su escena completa. Si falla claramente, regenera hasta dos veces; si sigue fallando, guarda el mejor intento y anótalo en `art-inbox/hist-014/_artes-log.md`.

## Reglas de generación

- **Dirección común:** todo prompt de generación (bases, escenas completas, hojas de sprites, luz y portada) empieza con la «Base común para prompts de diseño» bíblica, copiada literalmente. Las **ediciones de capas** (`FCb`, `FCc`, `FCd`) no la llevan: el estilo ya viene en la imagen adjunta.
- **Escena moderna** (`FH`, `MANO-S1`, `MANO-S2`: el escritorio de hoy): llevan, después de la Dirección común, una excepción explícita a «sin elementos modernos» que vale solo para esa imagen. Las escenas bíblicas no la llevan.
- **Fichas fijas** de María, Gabriel y la mano, repetidas idénticas en cada prompt donde aparecen (ver [`14-maria-recursos.md`](14-maria-recursos.md#2-fichas-de-personaje)). La de María es la de `HIST-010`, copiada literal.
- **Croma:** verde liso `#00FF00` para personajes, manos y capas; negro `#000000` en `LUZ`, que se compone como luz (mezcla «screen»), sin recorte. Ninguna ficha usa verde y la casa de María no tiene plantas.
- **Hojas de sprites:** celdas iguales leídas de izquierda a derecha y de arriba abajo. 4 cuadros → 2 × 2 en vertical 2:3 (celdas 2:3). Mismo personaje, misma escala y misma posición en todas las celdas; margen de croma entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto; la luz no cambia entre cuadros (atardecer y la luz de Gabriel se agregan en la animación); el parpadeo va justo después de su cuadro. Si un cuadro sale raro, se regenera la hoja entera.
- **Narrador único:** nadie habla en cuadro. María y Gabriel tienen la boca cerrada en todos los cuadros; el narrador dice las citas.
- **Gabriel** (decisión de arte, ver recursos §2): un varón alto de rostro sereno y rasgos sencillos, vestido de lino marfil y recortado por una luz cálida desde atrás. **Sin alas, sin halo, sin aureola, sin resplandor pintado alrededor** (el resplandor lo pone Remotion con `LUZ`), sin armadura ni rasgos de querubín.

## Lista de generación

Con las filas **A** y la voz se arma el animatic (las escenas completas sirven como placas fijas con push-in). La **B** añade las capas para el parallax, la luz de Gabriel y dos hojas para el video final. La **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad |
|---|---|---|---|---|
| 1 | GAB | `art-inbox/hist-014/GAB/base.png` | nada | A |
| 2 | MARIAC | `art-inbox/hist-014/MARIAC/base.png` | `art-inbox/hist-010/MARIA/base.png` (existe, HIST-010) | A |
| 3 | FHa | `art-inbox/hist-014/FH/full.png` | nada | A |
| 4 | FCa | `art-inbox/hist-014/FC/full.png` | nada | A |
| 5 | GABE | `art-inbox/hist-014/GAB/espalda.png` | `art-inbox/hist-014/GAB/base.png` | A |
| 6 | GAB-S1 | `art-inbox/hist-014/GAB/sprite-s1.png` | `art-inbox/hist-014/GAB/base.png` | A |
| 7 | MARIA-S1 | `art-inbox/hist-014/MARIA/sprite-s1.png` | `art-inbox/hist-010/MARIA/base.png` (existe, HIST-010) | A |
| 8 | MARIAC-S1 | `art-inbox/hist-014/MARIAC/sprite-s1.png` | `art-inbox/hist-014/MARIAC/base.png` | A |
| 9 | MARIAC-S2 | `art-inbox/hist-014/MARIAC/sprite-s2.png` | `art-inbox/hist-014/MARIAC/base.png` | A |
| 10 | MANO-S1 | `art-inbox/hist-014/PROPS/mano-s1.png` | nada | A |
| 11 | FCb | `art-inbox/hist-014/FC/l0.png` | `art-inbox/hist-014/FC/full.png` | B |
| 12 | FCc | `art-inbox/hist-014/FC/l1.png` | `art-inbox/hist-014/FC/full.png` | B |
| 13 | FCd | `art-inbox/hist-014/FC/l2.png` | `art-inbox/hist-014/FC/full.png` | B |
| 14 | LUZ | `art-inbox/hist-014/LUZ/luz.png` | nada | B |
| 15 | MARIA-S2 | `art-inbox/hist-014/MARIA/sprite-s2.png` | `art-inbox/hist-010/MARIA/base.png` (existe, HIST-010) | B |
| 16 | MANO-S2 | `art-inbox/hist-014/PROPS/mano-s2.png` | `art-inbox/hist-014/PROPS/mano-s1.png` | B |
| 17 | COVER | `art-inbox/hist-014/COVER/cover-guia.png` | `art-inbox/hist-014/MARIAC/base.png` | C |

**No se generan (reutilizados):** la base de María `art-inbox/hist-010/MARIA/base.png` y la calle de Nazaret `art-inbox/hist-010/F1/l0.png` (o su alternativa `l0-v2.png`, según cuál apruebe la persona en HIST-010).
**No requieren prompt:** los textos en pantalla, la letra manuscrita del cuaderno y el «Sí» (Remotion); el símbolo de Ismael (existe); el sting; la voz, la música y los efectos.

Sin la prioridad B, el animatic usa `FC/full.png` como placa fija con push-in (sin parallax); la luz detrás de Gabriel como degradado animado en Remotion; la base de María sostenida con respiración en lugar de `MARIA-S2`; y, en el bucle final, los cuadros 1–2 de `MANO-S1` (escribe) en lugar de `MANO-S2`. No se sustituye nada con imágenes inventadas.

---

## Fase 1 · Bases de personaje

### GAB — Base del ángel Gabriel (de pie, cuerpo entero)

**Salida:** `art-inbox/hist-014/GAB/base.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: Gabriel: ángel con apariencia de varón, alto y de complexión serena, de edad indefinida; rostro sobrio de rasgos sencillos y nobles, piel morena cálida, cabello oscuro corto, sin barba, mirada tranquila y bondadosa; túnica larga de lino blanco marfil, sin adornos, con un manto del mismo tono que cae de los hombros; sandalias sencillas de cuero claro. Una luz cálida dorada lo recorta desde atrás: una línea fina de luz en el contorno de los hombros, el cabello y la túnica, y el frente en una penumbra suave que deja ver el rostro. Sin alas, sin halo, sin aureola, sin resplandor alrededor de la figura, sin armadura, sin rasgos de querubín. Paleta: marfil, oro pálido y piel morena cálida.
Pose: de pie, cuerpo entero, en tres cuartos, girado levemente hacia la derecha del cuadro, cabeza y mirada hacia la derecha del cuadro; las manos juntas delante, a la altura de la cintura; expresión serena y amable, labios cerrados. Personaje de diseño de referencia: rasgos claros y fáciles de repetir.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### MARIAC — Primer plano de María (desde su base de HIST-010)

**Salida:** `art-inbox/hist-014/MARIAC/base.png` · **Adjuntar:** `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su rostro, cabello, velo, colores ni ropa. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Encuadre: primer plano de la cabeza y los hombros, con un corte recto a la altura del pecho; cuerpo en tres cuartos, girada levemente hacia la izquierda del cuadro, cabeza y mirada hacia la izquierda del cuadro; expresión serena y atenta, labios cerrados. El rostro ocupa el centro del tercio medio del cuadro, con margen verde encima del velo.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

## Fase 2 · Escenas completas

Lienzos calculados en [`14-maria-recursos.md`](14-maria-recursos.md#4-lienzo-de-los-fondos). Las capas de `FC` son ediciones de su escena completa.

### FHa — FH escena completa · escritorio de noche visto desde arriba (gancho y bucle)

**Salida:** `art-inbox/hist-014/FH/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (un escritorio de hoy visto desde arriba, un cuaderno, un lápiz, una taza, una guirnalda de pequeñas luces de Navidad y la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto; las páginas del cuaderno van en blanco.
Escenario: un escritorio de madera cálida visto exactamente desde arriba (plano cenital), de noche. En el centro del cuadro, un cuaderno abierto, plano y de frente a la cámara, con las dos páginas en blanco color crema, sin líneas, sin letras y sin dibujos; ocupa el tercio central del cuadro. A la izquierda del cuaderno, una Biblia cerrada de tapas oscuras, lisas, sin letras ni adornos. Arriba a la derecha, una taza de cerámica color terracota. Una guirnalda de pequeñas luces cálidas de Navidad, con cable oscuro, recorre el borde superior y baja por el lado izquierdo del escritorio. Luz cálida y dorada de una lámpara que queda fuera del cuadro, a la izquierda, con sombras suaves azul noche hacia la derecha. Sin lápiz y sin personas: el tercio inferior derecho queda libre, sobre la madera, para que entre una mano.
Paleta: maderas cálidas, crema, ámbar, dorado, terracota y azul noche profundo.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1256 × 2096). Escena completa en una sola imagen.
```

### FCa — FC escena completa · casa de María en Nazaret (tarde)

**Salida:** `art-inbox/hist-014/FC/full.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior sencillo de una casa de Nazaret, una sola habitación de piedra clara y adobe, por la tarde. En el tercio izquierdo del cuadro, una puerta de madera abierta de par en par, alta y bien visible, por la que se ve un patio de tierra con un muro bajo de piedra y el cielo de la tarde en dorado y rosa pálido, sin árboles ni plantas. En la pared del fondo, a la derecha, una ventana pequeña y alta con un haz de luz cálida que cae en diagonal. En la pared, un estante de madera con cuencos de barro; junto a la pared derecha, un cesto de mimbre con paños de lino color crudo doblados. En primer plano, en la esquina inferior izquierda, un taburete bajo de madera y dos vasijas de barro, que tapan apenas el borde de la puerta. Luz cálida y suave que entra por la puerta y por la ventana; sombras pardas y violáceas en los rincones. Sin personas. Sin plantas ni objetos verdes.
Espacio libre: en el vano de la puerta, para una figura alta de pie de cuerpo entero; y del centro a la derecha del cuadro, para una mujer de medio cuerpo.
Paleta: piedra clara, ocres, arena, barro, dorado de la tarde y sombras violáceas; distinta de la habitación nocturna de José.
Formato: vertical 3:4 a la mayor resolución disponible (lienzo final 1680 × 2240; mínimo 1631 × 2120). Escena completa en una sola imagen.
```

## Fase 3 · Otro ángulo y hojas de sprites de prioridad A

### GABE — Gabriel de espaldas, caminando (calle de Nazaret)

**Salida:** `art-inbox/hist-014/GAB/espalda.png` · **Adjuntar:** `art-inbox/hist-014/GAB/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su cabello, colores, proporciones ni ropa. Ficha: Gabriel: ángel con apariencia de varón, alto y de complexión serena, de edad indefinida; rostro sobrio de rasgos sencillos y nobles, piel morena cálida, cabello oscuro corto, sin barba, mirada tranquila y bondadosa; túnica larga de lino blanco marfil, sin adornos, con un manto del mismo tono que cae de los hombros; sandalias sencillas de cuero claro. Una luz cálida dorada lo recorta desde atrás: una línea fina de luz en el contorno de los hombros, el cabello y la túnica, y el frente en una penumbra suave que deja ver el rostro. Sin alas, sin halo, sin aureola, sin resplandor alrededor de la figura, sin armadura, sin rasgos de querubín. Paleta: marfil, oro pálido y piel morena cálida.
Pose: de espaldas a la cámara, cuerpo entero, caminando con paso tranquilo hacia el fondo, un poco girado hacia la derecha del cuadro; no se ve el rostro; el manto cae recto desde los hombros. La línea de luz cálida en el contorno sigue igual.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible.
```

### GAB-S1 — Hoja S1 · «no temas» (manos juntas → abre la mano → la extiende)

**Salida:** `art-inbox/hist-014/GAB/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-014/GAB/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Gabriel: ángel con apariencia de varón, alto y de complexión serena, de edad indefinida; rostro sobrio de rasgos sencillos y nobles, piel morena cálida, cabello oscuro corto, sin barba, mirada tranquila y bondadosa; túnica larga de lino blanco marfil, sin adornos, con un manto del mismo tono que cae de los hombros; sandalias sencillas de cuero claro. Una luz cálida dorada lo recorta desde atrás: una línea fina de luz en el contorno de los hombros, el cabello y la túnica, y el frente en una penumbra suave que deja ver el rostro. Sin alas, sin halo, sin aureola, sin resplandor alrededor de la figura, sin armadura, sin rasgos de querubín. Paleta: marfil, oro pálido y piel morena cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, centrado, con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. igual a la imagen adjunta: de pie, las manos juntas delante, mirada serena hacia la derecha del cuadro
2. separa las manos; la mano derecha empieza a abrirse, con la palma hacia arriba, a la altura de la cintura
3. extiende la mano derecha abierta hacia la derecha del cuadro, con la palma hacia arriba, en un gesto suave que tranquiliza; la cabeza levemente inclinada, mirada bondadosa
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MARIA-S1 — Hoja S1 · llega el ángel (el paño → levanta la mirada → se inquieta)

**Salida:** `art-inbox/hist-014/MARIA/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su diseño. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma persona, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros. Vestido sencillo y recatado; nada del vientre se marca.
Cuadros:
1. sostiene con las dos manos, a la altura de la cintura, un paño de lino color crudo doblado; la mirada baja hacia el paño, tranquila
2. levanta la cabeza y mira hacia la izquierda del cuadro, hacia alguien que entra; el paño sigue en sus manos; sorpresa contenida
3. sigue mirando hacia la izquierda; aprieta el paño contra el pecho, las cejas se juntan apenas, inquieta y desconcertada, sin miedo exagerado
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MARIAC-S1 — Hoja S1 · la pregunta (piensa → levanta los ojos → escucha)

**Salida:** `art-inbox/hist-014/MARIAC/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-014/MARIAC/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su diseño. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma persona, a la misma escala y en la misma posición en todas las celdas, primer plano de la cabeza y los hombros, con un corte recto a la altura del pecho a la misma altura en todas las celdas; los ojos a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. la mirada baja, hacia abajo a la izquierda, pensando; cejas apenas juntas
2. levanta los ojos hacia la izquierda del cuadro, hacia quien le habla, con una pregunta sincera en la mirada: cejas levemente alzadas, gesto honesto, sin miedo
3. igual al cuadro 2 con los ojos cerrados (parpadeo)
4. sigue mirando hacia la izquierda, escucha con atención; el gesto se suaviza, más tranquila
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MARIAC-S2 — Hoja S2 · el sí (inclina la cabeza → levanta la mirada → sonríe)

**Salida:** `art-inbox/hist-014/MARIAC/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-014/MARIAC/base.png` · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su diseño. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma persona, a la misma escala y en la misma posición en todas las celdas, primer plano de la cabeza y los hombros, con un corte recto a la altura del pecho a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros.
Cuadros:
1. los ojos cerrados y la cabeza levemente inclinada hacia adelante, en un gesto humilde de aceptación
2. abre los ojos y levanta la mirada hacia la izquierda del cuadro, serena y decidida
3. sostiene la mirada hacia la izquierda con una sonrisa leve, con los labios cerrados; paz en el rostro
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S1 — Hoja de la mano que escribe y duda (gancho)

**Salida:** `art-inbox/hist-014/PROPS/mano-s1.png` · **Adjuntar:** nada · **Prioridad:** A

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (un escritorio de hoy visto desde arriba, un cuaderno, un lápiz, una taza, una guirnalda de pequeñas luces de Navidad y la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto; las páginas del cuaderno van en blanco.
Ficha de la mano: mano derecha joven de piel trigueña, dedos delgados y uñas cortas sin pintar, con el puño de la manga de un suéter de punto color mostaza apagado; sostiene un lápiz de madera natural sin letras ni marcas.
Inserto: vista exactamente desde arriba (cenital), como si la mano escribiera sobre una hoja que no se dibuja. La mano y la manga entran siempre desde el borde inferior derecho de la celda. Luz cálida desde la izquierda.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano, a la misma escala en todas las celdas; en los cuadros 1 a 3 la punta del lápiz está en el centro de la celda. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. escribe: la punta del lápiz apoyada en el centro de la celda, la mano relajada en posición de escribir
2. se detiene: levanta apenas el lápiz, la punta queda suspendida sobre el mismo punto
3. duda: los dedos se tensan alrededor del lápiz y la mano se retira un poco hacia abajo a la derecha
4. suelta el lápiz, que queda acostado en diagonal en el centro de la celda; la mano se retira hasta el borde inferior derecho, abierta y quieta
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

## Fase 4 · Capas de fondo (ediciones de la escena completa)

### FCb — FC capa lejana · el patio y el cielo por la puerta (opaca)

**Salida:** `art-inbox/hist-014/FC/l0.png` · **Adjuntar:** `art-inbox/hist-014/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: elimina todo el interior de la casa, la pared con la puerta, el taburete y las vasijas, y pinta solo lo que se ve por la puerta (el patio de tierra, el muro bajo de piedra y el cielo de la tarde), extendido a todo el lienzo, sin huecos y sin personas.
Entrega una sola imagen, sin texto.
```

### FCc — FC plano medio · la habitación

**Salida:** `art-inbox/hist-014/FC/l1.png` · **Adjuntar:** `art-inbox/hist-014/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: lo que se ve a través de la puerta (el patio, el muro y el cielo) se sustituye por verde liso #00FF00; y el taburete y las dos vasijas del primer plano se eliminan, pintando detrás el suelo y el borde de la puerta que tapaban.
Las paredes, la puerta abierta, la ventana con su haz de luz, el estante y el cesto quedan idénticos y en su lugar.
Entrega una sola imagen, sin texto.
```

### FCd — FC primer plano · el taburete y las vasijas

**Salida:** `art-inbox/hist-014/FC/l2.png` · **Adjuntar:** `art-inbox/hist-014/FC/full.png` · **Prioridad:** B

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los trazos, los colores y la luz. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: todo se sustituye por verde liso #00FF00 excepto el taburete bajo de madera y las dos vasijas de barro de la esquina inferior izquierda.
El taburete y las vasijas quedan idénticos, con el mismo tamaño y en la misma posición del lienzo.
Entrega una sola imagen, sin texto.
```

## Fase 5 · Prioridad B (video final) y portada

### LUZ — Luz de Gabriel (sobre negro, se compone como luz)

**Salida:** `art-inbox/hist-014/LUZ/luz.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Efecto de luz, sin figura: un resplandor cálido blanco y dorado, alto y de forma vertical, más intenso en el centro y de bordes suaves que se deshacen hacia los lados, con unas pocas partículas de polvo luminoso flotando. Es la luz que se pondrá detrás de una figura de pie: deja el centro del cuadro como un óvalo vertical de luz, de arriba abajo. Sin rostro, sin figura humana, sin alas, sin halo, sin rayos geométricos.
Fondo: negro liso #000000 en toda la imagen, sin estrellas, sin suelo y sin degradados más allá del resplandor (se compone como luz sobre la escena, sin recorte).
Formato: vertical 2:3 a la mayor resolución disponible.
```

### MARIA-S2 — Hoja S2 · el ángel se fue (mira a la puerta → manos al pecho → paz)

**Salida:** `art-inbox/hist-014/MARIA/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-010/MARIA/base.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: la de la imagen adjunta; no cambies su diseño. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma persona, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros. Labios cerrados en todos los cuadros. Vestido sencillo y recatado; nada del vientre se marca.
Cuadros:
1. igual a la imagen adjunta: las manos juntas delante, mirando hacia la izquierda del cuadro, hacia una puerta que ya quedó vacía
2. lleva las manos juntas al pecho, sin dejar de mirar hacia la izquierda
3. baja la mirada con calma, con una sonrisa leve; paz en el rostro
4. igual al cuadro 3 con los ojos cerrados (parpadeo)
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### MANO-S2 — Hoja de la mano que vuelve y escribe «sí» (bucle final)

**Salida:** `art-inbox/hist-014/PROPS/mano-s2.png` · **Adjuntar:** `art-inbox/hist-014/PROPS/mano-s1.png` · **Prioridad:** B

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Excepción aprobada solo para esta escena moderna del gancho y del bucle final: se permite un entorno actual (un escritorio de hoy visto desde arriba, un cuaderno, un lápiz, una taza, una guirnalda de pequeñas luces de Navidad y la mano y la manga de una persona de hoy), con el mismo lenguaje 2D, luz y paleta del episodio. Sin marcas, letras, etiquetas ni logotipos en ningún objeto; las páginas del cuaderno van en blanco.
Mano y lápiz: los de la imagen adjunta, idénticos en diseño, colores, escala y luz. Ficha de la mano: mano derecha joven de piel trigueña, dedos delgados y uñas cortas sin pintar, con el puño de la manga de un suéter de punto color mostaza apagado; sostiene un lápiz de madera natural sin letras ni marcas.
Inserto: vista exactamente desde arriba (cenital), como en la imagen adjunta. La mano y la manga entran siempre desde el borde inferior derecho de la celda.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma mano, a la misma escala en todas las celdas; el lápiz empieza acostado en diagonal en el centro de la celda, igual que en el cuarto cuadro de la imagen adjunta. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. la mano vuelve desde el borde inferior derecho y toma el lápiz acostado
2. escribe con calma, con la punta del lápiz un poco por debajo del centro de la celda
3. levanta el lápiz, terminado; la mano relajada
4. deja el lápiz acostado junto al centro y la mano queda abierta y apoyada, en calma, en la parte inferior derecha
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### COVER — Portada guía vertical

**Salida:** `art-inbox/hist-014/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-014/MARIAC/base.png` · **Prioridad:** C

Ilustración completa, sin croma. La portada final (título, «Lucas 1» y símbolo oficial de Ismael) se compone después en Remotion; no se genera texto dentro del arte.

```text
Dirección común = Animación 2D minimalista de recortes, apariencia de ilustración tradicional hecha con formas planas y capas separables. Atmósfera bíblica cinematográfica, misteriosa y emotiva, contraste de sombras profundas con acentos de luz cálida. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime, sin texto, sin letras, sin logotipos, sin elementos modernos. Mantener coherencia visual con las imágenes de referencia.

Personaje: María, la de la imagen adjunta; no cambies su diseño. Ficha: María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
Portada guía vertical: María en primer plano, de la cabeza a los hombros, en la mitad inferior del cuadro, girada hacia la izquierda; levanta la mirada hacia una luz cálida dorada que entra desde la izquierda y le ilumina el rostro; gesto sereno, una pregunta sincera en los ojos y paz, labios cerrados. Interior sencillo de piedra y adobe de Nazaret por la tarde, en penumbra violácea detrás de ella. No se ve ninguna figura de ángel: solo la luz. El tercio superior queda despejado, oscuro y liso, sin elementos, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible. Es una imagen guía de publicación, no capas.
```

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-014/<carpeta>/`. Destinos en `public/assets/`. Para el animatic sin capas, el comando `layers` con solo `full.png` deja la escena escalada (`<escenario>-full-reference.png`) como placa fija. María y Gabriel van en carpetas sin número de episodio porque se pueden volver a usar (María ya es compartida con HIST-009 y HIST-010); las hojas propias de este Eco llevan `hist-014` en la ruta para no chocar con las de HIST-010.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| MARIA (reutilizada) | `art-inbox/hist-010/MARIA/base.png` | `characters/maria/` | `python tools/ismv_prep.py key art-inbox/hist-010/MARIA/base.png --out public/assets/characters/maria` (el mismo comando de HIST-010; se corre una sola vez, en el episodio que llegue primero a preproducción: HIST-014 se publica antes) |
| F1-l0 (reutilizada) | `art-inbox/hist-010/F1/l0.png` (o `l0-v2.png`) | `backgrounds/nazaret-taller-jose/` (capa l0) | `python tools/ismv_prep.py layers art-inbox/hist-010/F1 public/assets/backgrounds/nazaret-taller-jose --size 1620x2160 --depths 0.4,1,1.3` (comando de HIST-010; una sola vez). HIST-014 usa solo la capa l0, con gradación de tarde |
| FH | `FH/full.png` | `backgrounds/hist-014-escritorio-noche/` | `python tools/ismv_prep.py layers art-inbox/hist-014/FH public/assets/backgrounds/hist-014-escritorio-noche --size 1440x2560` (solo `full.png`: placa fija) |
| FC | `FC/full.png`, `l0.png`, `l1.png`, `l2.png` | `backgrounds/nazaret-casa-maria/` | `python tools/ismv_prep.py layers art-inbox/hist-014/FC public/assets/backgrounds/nazaret-casa-maria --size 1680x2240 --depths 0.4,1,1.3` (con solo `full.png`, se copia como placa opaca) |
| GAB | `GAB/base.png` | `characters/gabriel/` | `python tools/ismv_prep.py key art-inbox/hist-014/GAB/base.png --out public/assets/characters/gabriel` |
| GABE | `GAB/espalda.png` | `characters/gabriel/` | `python tools/ismv_prep.py key art-inbox/hist-014/GAB/espalda.png --out public/assets/characters/gabriel` |
| MARIAC | `MARIAC/base.png` | `characters/maria/primer-plano/` | `python tools/ismv_prep.py key art-inbox/hist-014/MARIAC/base.png --out public/assets/characters/maria/primer-plano` |
| GAB-S1 | `GAB/sprite-s1.png` | `characters/gabriel/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/GAB/sprite-s1.png public/assets/characters/gabriel/s1 --grid 2x2 --names quieto,abre,extiende,extiende-blink` |
| MARIA-S1 | `MARIA/sprite-s1.png` | `characters/maria/hist-014/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/MARIA/sprite-s1.png public/assets/characters/maria/hist-014/s1 --grid 2x2 --names pano,mira,inquieta,inquieta-blink` |
| MARIAC-S1 | `MARIAC/sprite-s1.png` | `characters/maria/primer-plano/s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/MARIAC/sprite-s1.png public/assets/characters/maria/primer-plano/s1 --grid 2x2 --names piensa,pregunta,pregunta-blink,escucha` |
| MARIAC-S2 | `MARIAC/sprite-s2.png` | `characters/maria/primer-plano/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/MARIAC/sprite-s2.png public/assets/characters/maria/primer-plano/s2 --grid 2x2 --names inclina,levanta,sonrie,sonrie-blink` |
| MANO-S1 | `PROPS/mano-s1.png` | `props/hist-014/mano-s1/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/PROPS/mano-s1.png public/assets/props/hist-014/mano-s1 --grid 2x2 --names escribe,detiene,duda,suelta` (si la hoja de QA muestra saltos, `--no-stabilize`: la mano entra y sale del cuadro) |
| LUZ | `LUZ/luz.png` | `characters/gabriel/luz-hist-014.png` | Sin recorte: se copia tal cual y se compone con mezcla «screen» detrás de Gabriel |
| MARIA-S2 | `MARIA/sprite-s2.png` | `characters/maria/hist-014/s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/MARIA/sprite-s2.png public/assets/characters/maria/hist-014/s2 --grid 2x2 --names mira,pecho,paz,paz-blink` |
| MANO-S2 | `PROPS/mano-s2.png` | `props/hist-014/mano-s2/` | `python tools/ismv_prep.py sprites art-inbox/hist-014/PROPS/mano-s2.png public/assets/props/hist-014/mano-s2 --grid 2x2 --names toma,escribe,levanta,reposa` (igual que MANO-S1, con `--no-stabilize` si hace falta) |
| COVER | `COVER/cover-guia.png` | `concepts/episodes/maria/instagram-cover-guide.png` | Copia; no se procesa. La portada final (1080 × 1920) se compone en Remotion con el título, «Lucas 1» y el símbolo oficial |

**Reutilizado, sin prompt:** el sting corto `public/assets/audio/sfx/ismael-outro-sting-short.wav` y el símbolo `public/assets/brand/ismael-symbol-light-variant.png`. Los textos en pantalla y la letra manuscrita del cuaderno se componen en Remotion.

Cuando la persona apruebe el lote (y el guion), el siguiente paso es `$ismv-preproduccion HIST-014`.
