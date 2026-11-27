# HIST-007 · Prompts en orden de creación (versión larga)

**Historia:** [`esteban-dejar-de-senalar.md`](esteban-dejar-de-senalar.md) · **Checklist:** [`esteban-dejar-de-senalar-recursos.md`](esteban-dejar-de-senalar-recursos.md) · **Voz:** [`esteban-dejar-de-senalar-voz.md`](esteban-dejar-de-senalar-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea de testimonios)

**Versión 2 (2026-11-23).** Se produce la **versión larga** de YouTube; los Ecos se sacan de ella cuando esté hecha, así que no hace falta ningún arte aparte. Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto), y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Todo va sobre fondo de croma liso. Los prompts producen piezas para revisar, no arte aprobado. **48 imágenes** en total, más 2 capturas reales de la app que se toman a mano.

## Para un agente que genere las imágenes

El documento está pensado para que un agente lo recorra solo:

1. **Sigue la [lista de generación](#lista-de-generación)** en su orden. Cada fila es una imagen.
2. **El prompt es exactamente el texto del bloque `text`** que va bajo el encabezado `### <ID> —` de esa fila, sin cambiar nada. Cada bloque dice antes su **Salida** (dónde guardar el PNG, relativo a la raíz del repositorio; crea la carpeta si no existe) y qué **Adjuntar** (imágenes que ya generó antes, también con su ruta).
3. **Puertas ✋:** las bases de los personajes y las escenas completas (`full`) fijan el aspecto de todo lo que depende de ellas. Si el agente corre sin supervisión, que se detenga después de las bases A y de `F2/full.png` para que la persona las apruebe, o que genere 2 o 3 variantes de cada una (`base-v1.png`, `base-v2.png`…) y deje que la persona elija y la renombre a `base.png` antes de seguir.
4. **No sobrescribe:** si la salida ya existe, guarda la nueva como `-v2`, `-v3`… y no toca la anterior.
5. **No genera** la voz ni las capturas de la app (Fase 6): esas las hace la persona.
6. **Formato:** la proporción que pide cada prompt, a la mayor resolución disponible; en las hojas de sprites, si el generador puede ampliar, ampliar ×2.
7. **Revisión rápida** antes de guardar: fondo de croma liso (verde `#00FF00`, o magenta `#FF00FF` donde lo pide el prompt), sin texto ni letras, la figura completa dentro de su celda y la misma escala en todas las celdas.

## Cómo trabajar (a mano)

1. **Primero el diseño de los personajes y una escena; apruébalos (✋) antes de seguir.** Fijan el aspecto de todo lo demás: **EP** (Esteban), **HJ** y **HA** (la hija), **ES** (la esposa), **PAREJA**, **FAM** (la familia de hoy) y la escena **F2** (el despacho).
2. **Copia cada bloque completo** y adjunta lo que indica su línea **Adjuntar**. Todos los prompts de generación llevan la **Dirección común testimonios** completa; las ediciones de capas no, porque el estilo ya viene en la imagen adjunta.
3. **Referencia de estilo (opcional):** las imágenes de `public/assets/concepts/testimonios/estilo/` muestran el estilo, pero el generador tiende a copiar sus caras; por eso los prompts no la piden. Si la usas, revisa que las caras salgan distintas.
4. **Fondo de croma:** verde liso `#00FF00` en los personajes, los props y las escenas sin vegetación. Las escenas con plantas (F1 y F5) usan magenta `#FF00FF` en sus capas. Cada ficha evita el color del croma.
5. **Una imagen por archivo**, con el nombre de su línea **Salida**. También puedes pegarlas en el chat diciendo su ID y yo las guardo.
6. **Resolución:** pide la mayor que ofrezca el generador. **Si puede ampliar, amplía cada hoja ×2:** cada cuadro es una fracción de la imagen y debería medir ~1000 px de alto o más.
7. **Personajes inventados, con cara (decisión del 2026-11-22: es animación y nada es real):** ningún personaje se parece a una persona real ni a nadie conocido (confirmado el 2026-11-23); sin nombres, marcas, letras ni logotipos en ningún arte. Las siluetas se reservan para los seres santos (Dios, ángeles); en este video no hay ninguno. Los esposos anteriores de la hija y el joven de la universidad **no se dibujan**. Los nietos son niños inventados y no se les pone edad en la voz.
8. **Momentos duros** (el maltrato, el llanto): sobriedad. Se cuentan con el rostro, la luz y una sombra en la pared (efecto de Remotion, no arte), nunca con una imagen de violencia, heridas ni golpes.

### Reglas de las hojas de sprites

- **Cuadrícula de celdas iguales**, de izquierda a derecha y de arriba abajo. **4 cuadros → 2 × 2 en vertical 2:3. 6 cuadros → 3 × 2 en cuadrado 1:1.** En los dos casos cada celda queda en proporción 2:3, igual que la base.
- **Mismo personaje, misma escala y misma posición en todas las celdas.** Medio cuerpo: corte recto a la altura de la cadera, a la misma altura en todas. En la pareja y la familia, todos los personajes del grupo en cada celda.
- **Margen verde entre celdas.** Nada cruza a otra celda. Sin bordes, líneas, números ni texto.
- **La luz no cambia** entre cuadros. La luz cálida, el atardecer o la noche se agregan en la animación.
- **Parpadeo:** el cuadro «igual al anterior con los ojos cerrados» va justo después de su cuadro.
- Si una hoja sale con un cuadro raro (otra cara, otra escala), regenérala completa. No mezcles cuadros de hojas distintas. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte.
- Un giro de cabeza o de cuerpo es otra base.

## Lista de generación

Con las filas de prioridad **A** y la voz ya se puede armar el animatic de la larga. La **B** completa el video final y la **C** es para publicar.

| # | ID | Salida | Adjuntar | Prioridad | ✋ |
|---|---|---|---|---|---|
| 1 | EP | `art-inbox/hist-007/EP/base.png` | — | A | ✋ |
| 2 | HJ | `art-inbox/hist-007/HJ/base.png` | — | A | ✋ |
| 3 | HA | `art-inbox/hist-007/HA/base.png` | — | A | ✋ |
| 4 | ES | `art-inbox/hist-007/ES/base.png` | — | A | ✋ |
| 5 | PAREJA | `art-inbox/hist-007/PAREJA/base.png` | — | A | ✋ |
| 6 | FAM | `art-inbox/hist-007/FAM/base.png` | — | A | ✋ |
| 7 | F2a | `art-inbox/hist-007/F2/full.png` | — | A | ✋ |
| 8 | F3a | `art-inbox/hist-007/F3/full.png` | — | A | ✋ |
| 9 | F4a | `art-inbox/hist-007/F4/full.png` | — | A | ✋ |
| 10 | F5a | `art-inbox/hist-007/F5/full.png` | — | A | ✋ |
| 11 | F1a | `art-inbox/hist-007/F1/full.png` | — | A | ✋ |
| 12 | F2b | `art-inbox/hist-007/F2/l0.png` | `art-inbox/hist-007/F2/full.png` | A |  |
| 13 | F2c | `art-inbox/hist-007/F2/l1.png` | `art-inbox/hist-007/F2/full.png` | A |  |
| 14 | F3b | `art-inbox/hist-007/F3/l0.png` | `art-inbox/hist-007/F3/full.png` | A |  |
| 15 | F3c | `art-inbox/hist-007/F3/l1.png` | `art-inbox/hist-007/F3/full.png` | A |  |
| 16 | F4b | `art-inbox/hist-007/F4/l0.png` | `art-inbox/hist-007/F4/full.png` | A |  |
| 17 | F4c | `art-inbox/hist-007/F4/l1.png` | `art-inbox/hist-007/F4/full.png` | A |  |
| 18 | F5b | `art-inbox/hist-007/F5/l0.png` | `art-inbox/hist-007/F5/full.png` | A |  |
| 19 | F5c | `art-inbox/hist-007/F5/l1.png` | `art-inbox/hist-007/F5/full.png` | A |  |
| 20 | F1b | `art-inbox/hist-007/F1/l0.png` | `art-inbox/hist-007/F1/full.png` | A |  |
| 21 | F1c | `art-inbox/hist-007/F1/l1.png` | `art-inbox/hist-007/F1/full.png` | A |  |
| 22 | EP-S1 | `art-inbox/hist-007/EP/sprite-s1.png` | `art-inbox/hist-007/EP/base.png` | A |  |
| 23 | EP-S3 | `art-inbox/hist-007/EP/sprite-s3.png` | `art-inbox/hist-007/EP/base.png` | A |  |
| 24 | EP-S4 | `art-inbox/hist-007/EP/sprite-s4.png` | `art-inbox/hist-007/EP/base.png` | A |  |
| 25 | EP-S7 | `art-inbox/hist-007/EP/sprite-s7.png` | `art-inbox/hist-007/EP/base.png` | A |  |
| 26 | EP-S8 | `art-inbox/hist-007/EP/sprite-s8.png` | `art-inbox/hist-007/EP/base.png` | A |  |
| 27 | EP-S9 | `art-inbox/hist-007/EP/sprite-s9.png` | `art-inbox/hist-007/EP/base.png` | A |  |
| 28 | HJ-S1 | `art-inbox/hist-007/HJ/sprite-s1.png` | `art-inbox/hist-007/HJ/base.png` | A |  |
| 29 | HA-S1 | `art-inbox/hist-007/HA/sprite-s1.png` | `art-inbox/hist-007/HA/base.png` | A |  |
| 30 | HA-S2 | `art-inbox/hist-007/HA/sprite-s2.png` | `art-inbox/hist-007/HA/base.png` | A |  |
| 31 | PAREJA-S1 | `art-inbox/hist-007/PAREJA/sprite-s1.png` | `art-inbox/hist-007/PAREJA/base.png` | A |  |
| 32 | FAM-S1 | `art-inbox/hist-007/FAM/sprite-s1.png` | `art-inbox/hist-007/FAM/base.png` | A |  |
| 33 | EJ | `art-inbox/hist-007/EJ/base.png` | — | B | ✋ |
| 34 | NN | `art-inbox/hist-007/NN/base.png` | — | B | ✋ |
| 35 | EP-S2 | `art-inbox/hist-007/EP/sprite-s2.png` | `art-inbox/hist-007/EP/base.png` | B |  |
| 36 | EP-S5 | `art-inbox/hist-007/EP/sprite-s5.png` | `art-inbox/hist-007/EP/base.png` | B |  |
| 37 | EP-S6 | `art-inbox/hist-007/EP/sprite-s6.png` | `art-inbox/hist-007/EP/base.png` | B |  |
| 38 | PAREJA-S2 | `art-inbox/hist-007/PAREJA/sprite-s2.png` | `art-inbox/hist-007/PAREJA/base.png` | B |  |
| 39 | EJ-S1 | `art-inbox/hist-007/EJ/sprite-s1.png` | `art-inbox/hist-007/EJ/base.png` | B |  |
| 40 | HJ-S2 | `art-inbox/hist-007/HJ/sprite-s2.png` | `art-inbox/hist-007/HJ/base.png` | B |  |
| 41 | ES-S1 | `art-inbox/hist-007/ES/sprite-s1.png` | `art-inbox/hist-007/ES/base.png` | B |  |
| 42 | NN-S1 | `art-inbox/hist-007/NN/sprite-s1.png` | `art-inbox/hist-007/NN/base.png` | B |  |
| 43 | ALFOMBRA | `art-inbox/hist-007/PROPS/alfombra.png` | — | B |  |
| 44 | BIBLIA | `art-inbox/hist-007/PROPS/biblia.png` | — | B |  |
| 45 | CONG | `art-inbox/hist-007/PROPS/cong.png` | — | B |  |
| 46 | PIANO | `art-inbox/hist-007/PROPS/piano.png` | — | B |  |
| 47 | BODA | `art-inbox/hist-007/PROPS/boda.png` | — | C |  |
| 48 | COVER | `art-inbox/hist-007/COVER/cover-guia.png` | `art-inbox/hist-007/EP/base.png` | C |  |

Sin la prioridad B, el animatic cubre los años de la iglesia y de la hija con las bases estáticas o con un placeholder bien visible; no se sustituye nada con imágenes inventadas.

---

## Fase 1 · Diseño de los personajes (✋ antes de seguir)

### EP — Base de Esteban ✋

**Salida:** `art-inbox/hist-007/EP/base.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión serena con un leve cansancio; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### HJ — Base de la hija joven ✋

**Salida:** `art-inbox/hist-007/HJ/base.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: La hija joven (de unos 20 años; personaje inventado, no se parece a ninguna persona real): mujer latina de piel trigueña clara, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño con reflejos miel, largo y liso, suelto sobre los hombros. Vestido sencillo de manga corta color lila apagado con un cárdigan fino color crema y aretes pequeños dorados. Paleta: lila apagado, crema, miel y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; sonrisa suave y luminosa; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### HA — Base de la hija adulta ✋

**Salida:** `art-inbox/hist-007/HA/base.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: La hija adulta (la misma mujer, ya adulta de treinta y tantos, sin cifra): rostro ovalado, ojos castaños de mirada serena, cabello castaño con reflejos miel, a la altura de los hombros y con ondas suaves, medio recogido con un pasador sencillo. Blusa de manga larga color mostaza apagado con un chaleco ligero azul marino. Paleta: mostaza apagado, azul marino, miel y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión serena y tranquila; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### ES — Base de la esposa del pastor ✋

**Salida:** `art-inbox/hist-007/ES/base.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: La esposa del pastor (mujer madura, sin cifra de edad; personaje inventado): rostro redondeado y amable, ojos castaños tranquilos, arrugas finas de sonrisa, cabello castaño con canas recogido en una trenza baja sobre el hombro. Blusa de manga larga color vino apagado con un chal ligero color gris perla. Paleta: vino apagado, gris perla, canas plateadas y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión tranquila y cariñosa; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### PAREJA — Base de la pareja aconsejada ✋

**Salida:** `art-inbox/hist-007/PAREJA/base.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: Una pareja adulta inventada que acude a pedir consejo: ella, de piel clara, cabello castaño corto y suéter azul petróleo; él, de piel morena, barba corta recortada, camisa gris y chaqueta oscura. De pie, uno al lado del otro, cercanos pero sin tocarse. Paleta: azul petróleo, gris, oscuros y pieles variadas.
Pose: los dos de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresiones atentas y algo tensas; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### FAM — Base de la familia de hoy ✋

**Salida:** `art-inbox/hist-007/FAM/base.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: La familia de hoy (tres personajes inventados, juntos, de pie, de frente, uno al lado del otro): a la izquierda un hombre adulto de piel clara y barba corta, con camisa de lino color crema; al centro un adolescente delgado de piel trigueña y cabello rizado corto, con camiseta azul claro y una sudadera gris abierta; a la derecha una niña pequeña de piel trigueña clara, con dos coletas y un vestido amarillo pálido. Paleta: crema, azul claro, gris, amarillo pálido y pieles cálidas.
Pose: los tres de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; sonrisas tranquilas y cálidas; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### EJ — Base de Esteban joven ✋

**Salida:** `art-inbox/hist-007/EJ/base.png` · **Adjuntar:** nada · **Prioridad:** B · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: Esteban joven (de unos 21 años): el mismo hombre antes de envejecer: latino de piel trigueña, delgado, rostro alargado de pómulos marcados, cabello negro corto y peinado hacia un lado, cejas oscuras, ojos castaños oscuros de mirada ilusionada. Camisa blanca de manga larga con las mangas remangadas y pantalón de vestir gris; sin corbata. Paleta: blanco roto, gris y piel trigueña cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión de ilusión tranquila; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### NN — Base del nieto de niño ✋

**Salida:** `art-inbox/hist-007/NN/base.png` · **Adjuntar:** nada · **Prioridad:** B · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: El nieto de niño (de edad escolar temprana; personaje inventado): niño latino de piel trigueña clara, cabello negro corto y algo desordenado, ojos castaños grandes. Camiseta roja apagada y una mochila azul pequeña al hombro. Paleta: rojo apagado, azul y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión tímida; las dos manos en las correas de la mochila.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```


## Fase 2 · Escenarios

Lienzo final **1440 × 2560 (9:16)**. Cálculo de cobertura: ventana de 1080 × 1920, recorrido horizontal ≤ 60 px y vertical ≤ 80 px en la capa más cercana (p 1,3) y margen de 48 px por lado, con zoom desde 1,0; da un mínimo de 1254 × 2120. Si el generador devuelve un lienzo menor que el mínimo, queda como guía y se pide extender o regenerar. Las capas (`l0`, `l1`) son **ediciones** de la escena completa ya aprobada: no llevan la Dirección común.

## F2 · Despacho pastoral (día)

Uso: El gancho, las consejerías, «lo tapé debajo de la alfombra», cómo aconseja hoy, el inserto del celular y el remate (P1, P4, P9, P17–P20). Capas: l0 ventana exterior (p 0,4) · l1 despacho (p 1,0). Croma: verde #00FF00 (ventana sin vegetación).

### F2a — F2 escena completa ✋

**Salida:** `art-inbox/hist-007/F2/full.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: el despacho sencillo de un pastor, de día: un escritorio de madera con dos sillas al frente, una estantería llena de libros sin letras, una ventana mediana con cortina clara por la que se ven un cielo pálido y edificios bajos, una cruz pequeña en la pared, una lámpara de mesa apagada y una alfombra pequeña en el suelo. Sin personas. Luz fría y neutra de la ventana con un acento cálido en el borde de los objetos. Sin plantas ni objetos verdes. Espacio libre en el centro para un hombre de medio cuerpo de pie tras el escritorio y, abajo, para dos personas de medio cuerpo.
Paleta: maderas cálidas, grises azulados y crema.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F2b — F2 capa lejana (opaca)

**Salida:** `art-inbox/hist-007/F2/l0.png` · **Adjuntar:** `art-inbox/hist-007/F2/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina todo el despacho y pinta solo lo que se ve por la ventana (cielo y edificios bajos), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### F2c — F2 plano medio

**Salida:** `art-inbox/hist-007/F2/l1.png` · **Adjuntar:** `art-inbox/hist-007/F2/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: lo que se ve a través de la ventana se sustituye por verde liso #00FF00. Todo el despacho queda idéntico.
Entrega una sola imagen, sin texto.
```

## F3 · Sala del hogar del pastor, con piano (tarde)

Uso: La hija y su piano, el llanto, la duda, los brazos cruzados y la luz que vuelve (P5–P8, P10–P12, P15). Capas: l0 ventana exterior (p 0,4) · l1 sala (p 1,0). Croma: verde #00FF00 (ventana sin vegetación).

### F3a — F3 escena completa ✋

**Salida:** `art-inbox/hist-007/F3/full.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: la sala de una casa sencilla de una familia de iglesia, de tarde: un piano vertical de madera oscura contra la pared, con la tapa levantada sobre las teclas y un banquillo; un sofá de tela en tonos tierra con cojines; una mesa baja con un mantel de crochet; un cuadro de un paisaje sin personas; una ventana grande con cortina clara por la que entra luz de tarde y se ven un cielo cálido y tejados; y una puerta de entrada a la derecha. Sin personas. Luz cálida con sombras azuladas. Sin plantas ni objetos verdes. Espacio libre en el centro para uno o dos personajes de medio cuerpo.
Paleta: maderas oscuras, tierra, crema y toques de azul suave; luz dorada de tarde.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F3b — F3 capa lejana (opaca)

**Salida:** `art-inbox/hist-007/F3/l0.png` · **Adjuntar:** `art-inbox/hist-007/F3/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina toda la sala y pinta solo lo que se ve por la ventana (cielo cálido y tejados), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### F3c — F3 plano medio

**Salida:** `art-inbox/hist-007/F3/l1.png` · **Adjuntar:** `art-inbox/hist-007/F3/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: lo que se ve a través de la ventana se sustituye por verde liso #00FF00. Toda la sala queda idéntica.
Entrega una sola imagen, sin texto.
```

## F4 · Sala desordenada de la hija (noche)

Uso: La casa en desorden, los ojos rojos y la segunda vez (P13, P14). Capas: l0 ventana con la ciudad de noche (p 0,4) · l1 sala (p 1,0). Croma: verde #00FF00 (ventana sin luces verdes).

### F4a — F4 escena completa ✋

**Salida:** `art-inbox/hist-007/F4/full.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: la sala pequeña de un apartamento, de noche, desordenada: cojines en el suelo, una cobija arrugada sobre el sofá, juguetes de niño regados, una mesa con platos y tazas sin recoger, una lámpara de pie con luz tenue y cálida, una ventana con la cortina entreabierta por la que se ven las luces de la ciudad de noche (naranja y blanco, sin verde) y una puerta de entrada a la izquierda. Sin personas. Luz fría azulada con una sola lámpara cálida. Sobrio y triste, sin suciedad exagerada. Espacio libre en el centro para dos personajes de medio cuerpo.
Paleta: azules y violetas de noche, con un solo foco naranja cálido.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F4b — F4 capa lejana (opaca)

**Salida:** `art-inbox/hist-007/F4/l0.png` · **Adjuntar:** `art-inbox/hist-007/F4/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina toda la sala y pinta solo lo que se ve por la ventana (la ciudad de noche con sus luces), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### F4c — F4 plano medio

**Salida:** `art-inbox/hist-007/F4/l1.png` · **Adjuntar:** `art-inbox/hist-007/F4/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: lo que se ve a través de la ventana se sustituye por verde liso #00FF00. Toda la sala queda idéntica.
Entrega una sola imagen, sin texto.
```

## F5 · Patio familiar de hoy (mediodía)

Uso: La familia de hoy y el cierre feliz (P16). Capas: l0 jardín y cielo (p 0,4) · l1 patio y mesa (p 1,0). Croma: magenta #FF00FF (hay plantas).

### F5a — F5 escena completa ✋

**Salida:** `art-inbox/hist-007/F5/full.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: un patio techado de una casa familiar, a mediodía soleado: una mesa larga de madera con mantel claro puesta para un almuerzo en familia, sillas, una pérgola de madera con luz dorada filtrada, macetas con plantas y un árbol frutal pequeño al fondo, y un cielo claro. Sin personas. Ambiente cálido, ordenado y festivo, pero sobrio. Espacio libre abajo al centro para tres personajes de medio cuerpo y a la derecha para otro personaje de medio cuerpo.
Paleta: ocres, crema, madera, terracota y verdes suaves; luz dorada con sombras azuladas.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F5b — F5 capa lejana (opaca)

**Salida:** `art-inbox/hist-007/F5/l0.png` · **Adjuntar:** `art-inbox/hist-007/F5/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina el patio, la mesa, las sillas, la pérgola y las macetas. Pinta solo el jardín al fondo y el cielo claro, extendidos a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

### F5c — F5 plano medio

**Salida:** `art-inbox/hist-007/F5/l1.png` · **Adjuntar:** `art-inbox/hist-007/F5/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el jardín y el cielo del fondo se sustituyen por magenta liso #FF00FF. El patio, la mesa, las sillas, la pérgola y las macetas quedan idénticos.
Entrega una sola imagen, sin texto.
```

## F1 · Iglesia pequeña (día)

Uso: Esteban joven y los años de la iglesia que crece (P2, P3). Capas: l0 cielo y casas lejanas (p 0,3) · l1 iglesia, explanada y árbol (p 1,0). Croma: magenta #FF00FF (el árbol lleva verde).

### F1a — F1 escena completa ✋

**Salida:** `art-inbox/hist-007/F1/full.png` · **Adjuntar:** nada · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: la fachada de una iglesia pequeña y sencilla de barrio, de día: paredes encaladas de color crema, techo a dos aguas de teja, una puerta doble de madera abierta de par en par, una cruz sencilla sobre la puerta, una explanada de tierra apisonada con un banco de madera y un árbol pequeño a un lado, casas bajas lejanas y cielo azul pálido con nubes suaves. Sin personas. Sin letreros, sin letras, sin logotipos. Espacio libre abajo al centro para un joven de medio cuerpo y para grupos de personas de pie.
Paleta: ocres y cremas cálidos, azul pálido y verde apagado del árbol; acento de sol naranja en el borde.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

### F1b — F1 capa lejana (opaca)

**Salida:** `art-inbox/hist-007/F1/l0.png` · **Adjuntar:** `art-inbox/hist-007/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina la iglesia, la explanada, el banco y el árbol. Pinta solo el cielo con sus nubes y las casas bajas lejanas, hasta el borde inferior. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

### F1c — F1 plano medio

**Salida:** `art-inbox/hist-007/F1/l1.png` · **Adjuntar:** `art-inbox/hist-007/F1/full.png` · **Prioridad:** A

```text
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz.
Cambia solo: el cielo y las casas lejanas se sustituyen por magenta liso #FF00FF. La iglesia, la explanada, el banco y el árbol quedan idénticos.
Entrega una sola imagen, sin texto.
```


## Fase 3 · Props

### ALFOMBRA — Alfombra con un bulto (lo que se tapa)

**Salida:** `art-inbox/hist-007/PROPS/alfombra.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: una alfombra de sala tejida en colores tierra, vista en tres cuartos desde arriba, con un bulto bajo la tela, como si algo estuviera escondido debajo. Sin letras ni dibujos reconocibles. Aislada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### BIBLIA — Biblia abierta (vista desde arriba)

**Salida:** `art-inbox/hist-007/PROPS/biblia.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: una Biblia abierta sobre una mesa, vista desde arriba, de tapas oscuras de cuero gastado, con las páginas finas llenas de líneas de texto abstractas (sin letras legibles) y una cinta marcadora. Aislada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### CONG — Hoja de la congregación que crece

**Salida:** `art-inbox/hist-007/PROPS/cong.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: una congregación de personas inventadas, genéricas y variadas (adultos, jóvenes y niños, con caras sencillas y amables, ropa sencilla de colores suaves, sin parecido con nadie real), de pie y de frente, de cuerpo entero, en una fila, sobre la misma línea de suelo. Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Las mismas personas se van sumando de un cuadro al siguiente, a la misma escala y con los pies sobre la misma línea en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Cuadros:
1. cuatro personas
2. nueve personas
3. quince personas
4. veinticinco personas, apretadas y alegres
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PIANO — Hoja de las manos en el piano

**Salida:** `art-inbox/hist-007/PROPS/piano.png` · **Adjuntar:** nada · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: las manos de una joven sobre las teclas de un piano, vistas desde arriba y un poco de frente, sin rostro y sin más cuerpo que las manos y los antebrazos (manga corta de color lila apagado). Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Las mismas manos y el mismo teclado, a la misma escala y en la misma posición en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Cuadros:
1. las dos manos reposan sobre las teclas
2. la mano izquierda baja a un acorde grave y la derecha queda arriba
3. la mano derecha sube al agudo y la izquierda se levanta un poco
4. las dos manos juntas en un acorde, con los dedos abiertos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```


## Fase 4 · Hojas de sprites

### EP-S1 — Hoja S1 · con la Biblia, señala (gancho y consejería)

**Salida:** `art-inbox/hist-007/EP/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de frente, serio, sostiene una Biblia de tapas oscuras, cerrada, con la mano izquierda a la altura del pecho; mira al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta la mano derecha con el dedo índice extendido, señalando hacia el frente; ceño firme
4. mantiene el gesto de señalar; mirada severa y segura de sí
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S3 — Hoja S3 · ve a su hija y se ablanda (llanto)

**Salida:** `art-inbox/hist-007/EP/sprite-s3.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. mira al frente con expresión neutra, apenas cansado
2. se sorprende: cejas arriba y ojos muy abiertos
3. baja los ojos con la boca entreabierta y angustia
4. el ceño se afloja y los ojos se humedecen
5. mirada baja y cálida; los hombros caen
6. cierra los ojos despacio con una expresión de ternura y arrepentimiento
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S4 — Hoja S4 · la duda («esto está mal»)

**Salida:** `art-inbox/hist-007/EP/sprite-s4.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. mira al frente con el ceño un poco fruncido, pensativo
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. aprieta los labios y baja la mirada, con culpa
4. cierra los ojos y suspira, con el mentón hacia el pecho
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S7 — Hoja S7 · Dios le abre los ojos

**Salida:** `art-inbox/hist-007/EP/sprite-s7.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. cabeza baja y ojos cerrados, los hombros hundidos
2. levanta la cabeza despacio, con los ojos todavía cerrados
3. abre los ojos despacio, con un asombro suave
4. mirada serena y luminosa, con una leve sonrisa
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S8 — Hoja S8 · hoy (sereno, escucha y ora)

**Salida:** `art-inbox/hist-007/EP/sprite-s8.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonrisa serena mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. asiente con calidez, con una sonrisa pequeña, como quien escucha
4. junta las manos a la altura del pecho, con los ojos cerrados, en oración
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S9 — Hoja S9 · lee en el celular (hoy)

**Salida:** `art-inbox/hist-007/EP/sprite-s9.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sostiene un celular con las dos manos a la altura del pecho y mira hacia él, sereno; el celular se ve por su parte trasera, lisa y sin marca, y una luz suave de pantalla ilumina un poco su rostro
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta la mirada del celular hacia el frente con una sonrisa suave, sin soltarlo
4. vuelve a mirar el celular con atención, ajustándolo un poco con una mano
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### HJ-S1 — Hoja J1 · el rostro que se apaga

**Salida:** `art-inbox/hist-007/HJ/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/HJ/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: La hija joven (de unos 20 años; personaje inventado, no se parece a ninguna persona real): mujer latina de piel trigueña clara, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño con reflejos miel, largo y liso, suelto sobre los hombros. Vestido sencillo de manga corta color lila apagado con un cárdigan fino color crema y aretes pequeños dorados. Paleta: lila apagado, crema, miel y piel cálida.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonrisa luminosa mirando al frente
2. la sonrisa se hace pequeña y la mirada baja un poco
3. expresión seria y quieta, mirando al frente sin brillo
4. mirada apagada y vacía, el rostro sin expresión
5. los ojos se humedecen y aprieta los labios
6. llanto contenido, con la boca temblorosa y la mirada baja
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### HA-S1 — Hoja A1 · llanto y perdón (la segunda vez)

**Salida:** `art-inbox/hist-007/HA/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/HA/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: La hija adulta (la misma mujer, ya adulta de treinta y tantos, sin cifra): rostro ovalado, ojos castaños de mirada serena, cabello castaño con reflejos miel, a la altura de los hombros y con ondas suaves, medio recogido con un pasador sencillo. Blusa de manga larga color mostaza apagado con un chaleco ligero azul marino. Paleta: mostaza apagado, azul marino, miel y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de frente, con los ojos enrojecidos y cansados, la mirada baja
2. levanta la mirada hacia el frente con vergüenza, los ojos húmedos
3. llora en silencio; las lágrimas se deslizan por sus mejillas
4. se cubre un instante la boca con la mano, con la mirada rota
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### HA-S2 — Hoja A2 · hoy (serena y feliz)

**Salida:** `art-inbox/hist-007/HA/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-007/HA/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: La hija adulta (la misma mujer, ya adulta de treinta y tantos, sin cifra): rostro ovalado, ojos castaños de mirada serena, cabello castaño con reflejos miel, a la altura de los hombros y con ondas suaves, medio recogido con un pasador sencillo. Blusa de manga larga color mostaza apagado con un chaleco ligero azul marino. Paleta: mostaza apagado, azul marino, miel y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonrisa serena y luminosa mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. sonríe más, mirando de lado con cariño
4. ríe suave, con los ojos entrecerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PAREJA-S1 — Hoja P1 · escuchan el consejo (gancho)

**Salida:** `art-inbox/hist-007/PAREJA/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/PAREJA/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: los de la imagen adjunta; no cambies su diseño. Ficha: Una pareja adulta inventada que acude a pedir consejo: ella, de piel clara, cabello castaño corto y suéter azul petróleo; él, de piel morena, barba corta recortada, camisa gris y chaqueta oscura. De pie, uno al lado del otro, cercanos pero sin tocarse. Paleta: azul petróleo, gris, oscuros y pieles variadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. atentos, mirando al frente, algo tensos
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. bajan la mirada, los hombros caídos
4. ella aprieta las manos delante del cuerpo y él baja la cabeza
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### FAM-S1 — Hoja F1 · la familia de hoy

**Salida:** `art-inbox/hist-007/FAM/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/FAM/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: los de la imagen adjunta; no cambies su diseño. Ficha: La familia de hoy (tres personajes inventados, juntos, de pie, de frente, uno al lado del otro): a la izquierda un hombre adulto de piel clara y barba corta, con camisa de lino color crema; al centro un adolescente delgado de piel trigueña y cabello rizado corto, con camiseta azul claro y una sudadera gris abierta; a la derecha una niña pequeña de piel trigueña clara, con dos coletas y un vestido amarillo pálido. Paleta: crema, azul claro, gris, amarillo pálido y pieles cálidas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. serenos, mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. los tres sonríen con calidez
4. ríen suavemente, con los ojos entrecerrados
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S2 — Hoja S2 · contento (sin ver lo que pasa)

**Salida:** `art-inbox/hist-007/EP/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonrisa orgullosa y tranquila, mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. mueve los ojos hacia un lado, satisfecho, con la mirada distraída
4. asiente levemente, conforme
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S5 — Hoja S5 · brazos cruzados (no estaba de acuerdo)

**Salida:** `art-inbox/hist-007/EP/sprite-s5.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. cruza los brazos sobre el pecho, mirando hacia un lado con severidad
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. aparta la cara hacia el otro lado, con rechazo
4. baja la mirada y tensa la mandíbula
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EP-S6 — Hoja S6 · alegría y sombra (llega el nieto)

**Salida:** `art-inbox/hist-007/EP/sprite-s6.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonríe con ternura, los ojos brillantes
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. la sonrisa se queda a medias y la mirada se va a lo lejos, preocupada
4. baja la cabeza, apagado
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PAREJA-S2 — Hoja P2 · escuchan en calma (hoy)

**Salida:** `art-inbox/hist-007/PAREJA/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-007/PAREJA/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: los de la imagen adjunta; no cambies su diseño. Ficha: Una pareja adulta inventada que acude a pedir consejo: ella, de piel clara, cabello castaño corto y suéter azul petróleo; él, de piel morena, barba corta recortada, camisa gris y chaqueta oscura. De pie, uno al lado del otro, cercanos pero sin tocarse. Paleta: azul petróleo, gris, oscuros y pieles variadas.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. escuchan con calma, mirando al frente, con los hombros relajados
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. ella asiente despacio, con una sonrisa leve
4. él respira hondo, más tranquilo, y la mira de reojo con cariño
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EJ-S1 — Hoja E1 · Esteban joven y su llamado

**Salida:** `art-inbox/hist-007/EJ/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/EJ/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban joven (de unos 21 años): el mismo hombre antes de envejecer: latino de piel trigueña, delgado, rostro alargado de pómulos marcados, cabello negro corto y peinado hacia un lado, cejas oscuras, ojos castaños oscuros de mirada ilusionada. Camisa blanca de manga larga con las mangas remangadas y pantalón de vestir gris; sin corbata. Paleta: blanco roto, gris y piel trigueña cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. mira hacia arriba y un poco a un lado, esperanzado, como ante una puerta que va a abrir
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. sonríe con determinación, mirando al frente
4. asiente despacio, con la mirada serena
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### HJ-S2 — Hoja J2 · escucha música (el piano)

**Salida:** `art-inbox/hist-007/HJ/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-007/HJ/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: La hija joven (de unos 20 años; personaje inventado, no se parece a ninguna persona real): mujer latina de piel trigueña clara, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño con reflejos miel, largo y liso, suelto sobre los hombros. Vestido sencillo de manga corta color lila apagado con un cárdigan fino color crema y aretes pequeños dorados. Paleta: lila apagado, crema, miel y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonrisa tranquila mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. mira hacia un lado y sonríe, como escuchando una melodía
4. cierra los ojos con una sonrisa de disfrute
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### ES-S1 — Hoja M1 · llora y consuela

**Salida:** `art-inbox/hist-007/ES/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/ES/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: La esposa del pastor (mujer madura, sin cifra de edad; personaje inventado): rostro redondeado y amable, ojos castaños tranquilos, arrugas finas de sonrisa, cabello castaño con canas recogido en una trenza baja sobre el hombro. Blusa de manga larga color vino apagado con un chal ligero color gris perla. Paleta: vino apagado, gris perla, canas plateadas y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. tranquila y cariñosa, mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. los ojos se llenan de lágrimas y aprieta los labios
4. mira hacia un lado con ternura, como consolando a alguien
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### NN-S1 — Hoja N1 · el niño con su mochila

**Salida:** `art-inbox/hist-007/NN/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/NN/base.png` · **Prioridad:** B

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: El nieto de niño (de edad escolar temprana; personaje inventado): niño latino de piel trigueña clara, cabello negro corto y algo desordenado, ojos castaños grandes. Camiseta roja apagada y una mochila azul pequeña al hombro. Paleta: rojo apagado, azul y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrado, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. tímido, mirando al frente, con las manos en las correas de la mochila
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. baja la mirada, triste y callado
4. levanta los ojos y sonríe un poquito
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```


## Fase 5 · Boda y portada

### BODA — Ilustración de una boda sencilla (se usa dos veces)

**Salida:** `art-inbox/hist-007/PROPS/boda.png` · **Adjuntar:** nada · **Prioridad:** C

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Ilustración de una boda sencilla en una iglesia pequeña: una pareja de novios inventados, vistos de espaldas, ante un altar sencillo con un arco de flores blancas, algunas personas inventadas sentadas de espaldas en las bancas, luz cálida entrando por una ventana y tonos crema y azul suave. Sin letras. Una sola imagen, sin zona de croma.
Formato: vertical 9:16 a la mayor resolución disponible
```

### COVER — Portada guía

**Salida:** `art-inbox/hist-007/COVER/cover-guia.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** C

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Portada guía vertical: Esteban (el de la imagen adjunta), de medio cuerpo, a la izquierda, mirando con serenidad hacia una luz cálida dorada que entra por una ventana a la derecha, sobre un fondo azul oscuro con acentos naranja. La parte superior queda despejada, sin elementos, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible
```

La portada final se compone después en Remotion con el título y el símbolo oficial de Ismael; no se genera texto dentro del arte.

## Fase 6 · Capturas de la app de Ismael (las toma la persona, no el agente)

Son capturas reales de la app, no imágenes generadas. Se usan en el inserto del celular de Esteban hoy (plano P18, «leo en mis mañanas»). Reglas en `docs/testimonios/README.md` («La app de Ismael en los testimonios»): cuenta de demostración, texto en RVR1960, solo funciones que existen hoy y ninguna foto, correo, saldo ni reflexión real a la vista.

| ID | Pantalla | Cómo capturarla | Archivo |
|---|---|---|---|
| APP-1 | **Lectura:** el Día con el pasaje abierto | Con la cuenta de demostración, abre `/dia/AAAA-MM-DD?leer=Santiago%201` (el enlace carga el pasaje), elige **Reina-Valera 1960** y deja visible el versículo 5 | `art-inbox/hist-007/APP/lectura-santiago-1.png` |
| APP-2 | **Guía** «Explícame este pasaje» (opcional) | En el mismo pasaje, pide la guía y captura el contexto y las preguntas | `art-inbox/hist-007/APP/guia-santiago-1.png` |

- **Pasaje:** Santiago 1:5, aprobado por la persona usuaria (2026-11-23). No toma partido en el debate del divorcio y no son palabras de Esteban. El texto en RVR1960 se comprueba al tomar la captura.
- **Captura:** vertical, pantalla completa, lo más nítida posible (por ejemplo, 390 × 844 px a escala 3×), con la versión actual del diseño. Las capturas de Play Store de octubre no sirven.
- **Dónde van:** `art-inbox/hist-007/APP/` y, ya aprobadas, `public/assets/brand/app-screens/` (compartida con la serie de Ana y con los otros testimonios).

## Tabla de entrega (preproducción)

Carpeta de entrada: `art-inbox/hist-007/<carpeta>/`. Destinos en `public/assets/`.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| F2 | `F2/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-007-despacho/` | `python tools/ismv_prep.py layers art-inbox/hist-007/F2 public/assets/backgrounds/hist-007-despacho --size 1440x2560 --depths 0.4,1` |
| F3 | `F3/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-007-sala-pastor/` | `python tools/ismv_prep.py layers art-inbox/hist-007/F3 public/assets/backgrounds/hist-007-sala-pastor --size 1440x2560 --depths 0.4,1` |
| F4 | `F4/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-007-sala-hija/` | `python tools/ismv_prep.py layers art-inbox/hist-007/F4 public/assets/backgrounds/hist-007-sala-hija --size 1440x2560 --depths 0.4,1` |
| F5 | `F5/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-007-patio-hoy/` | `python tools/ismv_prep.py layers art-inbox/hist-007/F5 public/assets/backgrounds/hist-007-patio-hoy --size 1440x2560 --depths 0.4,1` |
| F1 | `F1/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-007-iglesia-pequena/` | `python tools/ismv_prep.py layers art-inbox/hist-007/F1 public/assets/backgrounds/hist-007-iglesia-pequena --size 1440x2560 --depths 0.3,1` |
| EP | `EP/base.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py key art-inbox/hist-007/EP/base.png --out public/assets/characters/hist-007/esteban` |
| HJ | `HJ/base.png` | `characters/hist-007/hija-joven/` | `python tools/ismv_prep.py key art-inbox/hist-007/HJ/base.png --out public/assets/characters/hist-007/hija-joven` |
| HA | `HA/base.png` | `characters/hist-007/hija-adulta/` | `python tools/ismv_prep.py key art-inbox/hist-007/HA/base.png --out public/assets/characters/hist-007/hija-adulta` |
| ES | `ES/base.png` | `characters/hist-007/esposa/` | `python tools/ismv_prep.py key art-inbox/hist-007/ES/base.png --out public/assets/characters/hist-007/esposa` |
| PAREJA | `PAREJA/base.png` | `characters/hist-007/pareja/` | `python tools/ismv_prep.py key art-inbox/hist-007/PAREJA/base.png --out public/assets/characters/hist-007/pareja` |
| FAM | `FAM/base.png` | `characters/hist-007/familia-hoy/` | `python tools/ismv_prep.py key art-inbox/hist-007/FAM/base.png --out public/assets/characters/hist-007/familia-hoy` |
| EJ | `EJ/base.png` | `characters/hist-007/esteban-joven/` | `python tools/ismv_prep.py key art-inbox/hist-007/EJ/base.png --out public/assets/characters/hist-007/esteban-joven` |
| NN | `NN/base.png` | `characters/hist-007/nieto-nino/` | `python tools/ismv_prep.py key art-inbox/hist-007/NN/base.png --out public/assets/characters/hist-007/nieto-nino` |
| EP-S1 | `EP/sprite-s1.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s1.png public/assets/characters/hist-007/esteban/s1 --grid 2x2 --names sostiene,parpadeo,senala,firme` |
| EP-S3 | `EP/sprite-s3.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s3.png public/assets/characters/hist-007/esteban/s3 --grid 3x2 --names neutro,sorpresa,angustia,humedece,baja,cierra` |
| EP-S4 | `EP/sprite-s4.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s4.png public/assets/characters/hist-007/esteban/s4 --grid 2x2 --names pensativo,parpadeo,culpa,suspira` |
| EP-S7 | `EP/sprite-s7.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s7.png public/assets/characters/hist-007/esteban/s7 --grid 2x2 --names baja,levanta,abre,serena` |
| EP-S8 | `EP/sprite-s8.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s8.png public/assets/characters/hist-007/esteban/s8 --grid 2x2 --names serena,parpadeo,asiente,ora` |
| EP-S9 | `EP/sprite-s9.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s9.png public/assets/characters/hist-007/esteban/s9 --grid 2x2 --names lee,parpadeo,sonrie,ajusta` |
| HJ-S1 | `HJ/sprite-s1.png` | `characters/hist-007/hija-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/HJ/sprite-s1.png public/assets/characters/hist-007/hija-joven/s1 --grid 3x2 --names luz,pequena,seria,apagada,humedece,llora` |
| HA-S1 | `HA/sprite-s1.png` | `characters/hist-007/hija-adulta/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/HA/sprite-s1.png public/assets/characters/hist-007/hija-adulta/s1 --grid 2x2 --names cansada,verguenza,llora,rota` |
| HA-S2 | `HA/sprite-s2.png` | `characters/hist-007/hija-adulta/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/HA/sprite-s2.png public/assets/characters/hist-007/hija-adulta/s2 --grid 2x2 --names serena,parpadeo,carino,rie` |
| PAREJA-S1 | `PAREJA/sprite-s1.png` | `characters/hist-007/pareja/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PAREJA/sprite-s1.png public/assets/characters/hist-007/pareja/s1 --grid 2x2 --names atienden,parpadeo,bajan,aprietan` |
| FAM-S1 | `FAM/sprite-s1.png` | `characters/hist-007/familia-hoy/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/FAM/sprite-s1.png public/assets/characters/hist-007/familia-hoy/s1 --grid 2x2 --names serenos,parpadeo,sonrien,rien` |
| EP-S2 | `EP/sprite-s2.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s2.png public/assets/characters/hist-007/esteban/s2 --grid 2x2 --names contento,parpadeo,mira,asiente` |
| EP-S5 | `EP/sprite-s5.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s5.png public/assets/characters/hist-007/esteban/s5 --grid 2x2 --names cruza,parpadeo,aparta,tenso` |
| EP-S6 | `EP/sprite-s6.png` | `characters/hist-007/esteban/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EP/sprite-s6.png public/assets/characters/hist-007/esteban/s6 --grid 2x2 --names sonrie,parpadeo,lejos,apaga` |
| PAREJA-S2 | `PAREJA/sprite-s2.png` | `characters/hist-007/pareja/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PAREJA/sprite-s2.png public/assets/characters/hist-007/pareja/s2 --grid 2x2 --names calma,parpadeo,asiente,respira` |
| EJ-S1 | `EJ/sprite-s1.png` | `characters/hist-007/esteban-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/EJ/sprite-s1.png public/assets/characters/hist-007/esteban-joven/s1 --grid 2x2 --names ilusion,parpadeo,sonrie,asiente` |
| HJ-S2 | `HJ/sprite-s2.png` | `characters/hist-007/hija-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/HJ/sprite-s2.png public/assets/characters/hist-007/hija-joven/s2 --grid 2x2 --names sonrie,parpadeo,escucha,disfruta` |
| ES-S1 | `ES/sprite-s1.png` | `characters/hist-007/esposa/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/ES/sprite-s1.png public/assets/characters/hist-007/esposa/s1 --grid 2x2 --names tranquila,parpadeo,llora,consuela` |
| NN-S1 | `NN/sprite-s1.png` | `characters/hist-007/nieto-nino/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/NN/sprite-s1.png public/assets/characters/hist-007/nieto-nino/s1 --grid 2x2 --names timido,parpadeo,triste,sonrie` |
| ALFOMBRA | `PROPS/alfombra.png` | `props/hist-007/` | `python tools/ismv_prep.py key art-inbox/hist-007/PROPS/alfombra.png --out public/assets/props/hist-007` |
| BIBLIA | `PROPS/biblia.png` | `props/hist-007/` | `python tools/ismv_prep.py key art-inbox/hist-007/PROPS/biblia.png --out public/assets/props/hist-007` |
| CONG | `PROPS/cong.png` | `props/hist-007/cong/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PROPS/cong.png public/assets/props/hist-007/cong --grid 2x2 --names cuatro,nueve,quince,veinticinco` |
| PIANO | `PROPS/piano.png` | `props/hist-007/piano/` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PROPS/piano.png public/assets/props/hist-007/piano --grid 2x2 --names reposan,grave,agudo,acorde` |
| BODA | `PROPS/boda.png` | `concepts/testimonios/hist-007/` | Sin preproducción: ilustración completa, sin croma |
| COVER | `COVER/cover-guia.png` | `concepts/testimonios/hist-007/` | Guía; la portada final se compone en Remotion |
| APP-1, APP-2 | `APP/lectura-santiago-1.png`, `APP/guia-santiago-1.png` | `brand/app-screens/` | Sin preproducción: capturas reales; se componen en Remotion |

Cuando lleguen las imágenes, el siguiente paso es `$ismv-preproduccion HIST-007`.

---

## Fase 7 · Ajustes del review-01 (2026-11-24)

Pedidos de la persona usuaria al ver el animatic `review-01`. **Son 12 imágenes nuevas.** Se generan con el mismo método y no cambian ninguna de las 48 anteriores.

1. **La esposa joven y el paso del tiempo (P3, «conocí a mi esposa y me casé… tiempo después nació mi hija… así como crecía mi hija, crecía mi congregación»).** Se agregan:
   - la esposa joven;
   - los recién casados;
   - los dos esperando a su hija;
   - los dos ya mayores.

   Así, cuando la esposa madura aparece en el llanto (P8), ya la conocemos.
2. **Esteban narra a cámara, con la boca sincronizada.** En los tramos largos en los que solo sale él haciendo gestos, aparece **el Esteban de hoy contándonos su historia**, de frente, como en una entrevista, en el despacho de la mañana. Se pide:
   - una base en plano medio corto;
   - un parpadeo;
   - cinco formas de boca (visemas: ediciones de la base que solo cambian la boca).

   Con los tiempos por palabra de la voz, Remotion cambia la boca al ritmo de lo que dice: sincronía labial (*lip-sync*). Es una excepción pedida por la persona para HIST-007 a la regla general de no animar bocas: el narrador es el protagonista y aquí aparece hablando.

### Lista de generación (Fase 7)

| # | ID | Salida | Adjuntar | Prioridad | ✋ |
|---|---|---|---|---|---|
| 49 | ESJ | `art-inbox/hist-007/ESJ/base.png` | `art-inbox/hist-007/ES/base.png` | A | ✋ |
| 50 | PJ-S1 | `art-inbox/hist-007/PJ/sprite-s1.png` | `art-inbox/hist-007/EJ/base.png`, `art-inbox/hist-007/ESJ/base.png` | A |  |
| 51 | PJ-S2 | `art-inbox/hist-007/PJ/sprite-s2.png` | `art-inbox/hist-007/EJ/base.png`, `art-inbox/hist-007/ESJ/base.png` | A |  |
| 52 | PM-S1 | `art-inbox/hist-007/PM/sprite-s1.png` | `art-inbox/hist-007/EP/base.png`, `art-inbox/hist-007/ES/base.png` | A |  |
| 53 | EPH | `art-inbox/hist-007/EPH/base.png` | `art-inbox/hist-007/EP/base.png` | A | ✋ |
| 54 | EPH-BLINK | `art-inbox/hist-007/EPH/blink.png` | `art-inbox/hist-007/EPH/base.png` | A |  |
| 55 | EPH-ENTRE | `art-inbox/hist-007/EPH/mouth-entre.png` | `art-inbox/hist-007/EPH/base.png` | A |  |
| 56 | EPH-A | `art-inbox/hist-007/EPH/mouth-a.png` | `art-inbox/hist-007/EPH/base.png` | A |  |
| 57 | EPH-E | `art-inbox/hist-007/EPH/mouth-e.png` | `art-inbox/hist-007/EPH/base.png` | A |  |
| 58 | EPH-O | `art-inbox/hist-007/EPH/mouth-o.png` | `art-inbox/hist-007/EPH/base.png` | A |  |
| 59 | EPH-F | `art-inbox/hist-007/EPH/mouth-f.png` | `art-inbox/hist-007/EPH/base.png` | A |  |
| 60 | EPH-SERENO | `art-inbox/hist-007/EPH/face-sereno.png` | `art-inbox/hist-007/EPH/base.png` | C |  |

**Bocas:** la base ya tiene la boca cerrada (sirve para «m», «b», «p» y los silencios). Las ediciones deben cambiar **solo la boca**. Si el generador permite seleccionar una zona (pincel o *inpainting*), selecciona solo la boca: es la mejor garantía de que la cara no se redibuje.

### ESJ — Base de la esposa joven ✋

**Salida:** `art-inbox/hist-007/ESJ/base.png` · **Adjuntar:** `art-inbox/hist-007/ES/base.png` · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: la mujer de la imagen adjunta, unos treinta años más joven; conserva sus rasgos (el mismo rostro redondeado, los mismos ojos y la misma sonrisa) para que se reconozca que es la misma persona. Ficha: La esposa del pastor de joven (de unos 25 años; personaje inventado): la misma mujer de la base de la esposa, unos treinta años antes: rostro redondeado y amable, ojos castaños tranquilos, piel cálida, sin arrugas, cabello castaño oscuro largo y sin canas, recogido en una trenza baja sobre el hombro. Blusa de manga larga color vino suave con un chal ligero color crema. Paleta: vino suave, crema y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión tranquila y cariñosa, con una sonrisa suave; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### PJ-S1 — Hoja PJ1 · recién casados

**Salida:** `art-inbox/hist-007/PJ/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/EJ/base.png`, `art-inbox/hist-007/ESJ/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, juntos; no cambies sus caras ni sus peinados. Fichas: Esteban joven (de unos 21 años): el mismo hombre antes de envejecer: latino de piel trigueña, delgado, rostro alargado de pómulos marcados, cabello negro corto y peinado hacia un lado, cejas oscuras, ojos castaños oscuros de mirada ilusionada. Camisa blanca de manga larga con las mangas remangadas y pantalón de vestir gris; sin corbata. Paleta: blanco roto, gris y piel trigueña cálida. La esposa del pastor de joven (de unos 25 años; personaje inventado): la misma mujer de la base de la esposa, unos treinta años antes: rostro redondeado y amable, ojos castaños tranquilos, piel cálida, sin arrugas, cabello castaño oscuro largo y sin canas, recogido en una trenza baja sobre el hombro. Blusa de manga larga color vino suave con un chal ligero color crema. Paleta: vino suave, crema y piel cálida. Recién casados: ella con un vestido blanco sencillo de manga larga y un velo corto; él con camisa blanca y un saco gris. Ella a la izquierda y él a la derecha, hombro con hombro.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrados, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de pie juntos, sonríen al frente; ella toma el brazo de él
2. igual al cuadro 1 con los ojos cerrados de los dos (parpadeo)
3. se miran con ternura, sonriendo
4. él le rodea los hombros con el brazo y los dos sonríen al frente
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PJ-S2 — Hoja PJ2 · esperan a su hija

**Salida:** `art-inbox/hist-007/PJ/sprite-s2.png` · **Adjuntar:** `art-inbox/hist-007/EJ/base.png`, `art-inbox/hist-007/ESJ/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, juntos; no cambies sus caras ni sus peinados. Fichas: Esteban joven (de unos 21 años): el mismo hombre antes de envejecer: latino de piel trigueña, delgado, rostro alargado de pómulos marcados, cabello negro corto y peinado hacia un lado, cejas oscuras, ojos castaños oscuros de mirada ilusionada. Camisa blanca de manga larga con las mangas remangadas y pantalón de vestir gris; sin corbata. Paleta: blanco roto, gris y piel trigueña cálida. La esposa del pastor de joven (de unos 25 años; personaje inventado): la misma mujer de la base de la esposa, unos treinta años antes: rostro redondeado y amable, ojos castaños tranquilos, piel cálida, sin arrugas, cabello castaño oscuro largo y sin canas, recogido en una trenza baja sobre el hombro. Blusa de manga larga color vino suave con un chal ligero color crema. Paleta: vino suave, crema y piel cálida. Ella está embarazada de varios meses: el vientre redondo se ve claramente por encima del corte de la cadera; lleva una blusa holgada color vino suave. Él lleva su camisa blanca. Ella a la izquierda y él a la derecha.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrados, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. ella con las dos manos sobre el vientre, sonriendo al frente; él a su lado mira el vientre con ilusión
2. igual al cuadro 1 con los ojos cerrados de los dos (parpadeo)
3. se miran y sonríen
4. él pone su mano sobre la de ella, en el vientre, y los dos sonríen al frente
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### PM-S1 — Hoja PM1 · Esteban y su esposa, ya mayores

**Salida:** `art-inbox/hist-007/PM/sprite-s1.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png`, `art-inbox/hist-007/ES/base.png` · **Prioridad:** A

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personajes: los de las imágenes adjuntas, juntos; no cambies su diseño. Fichas: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas. La esposa del pastor (mujer madura, sin cifra de edad; personaje inventado): rostro redondeado y amable, ojos castaños tranquilos, arrugas finas de sonrisa, cabello castaño con canas recogido en una trenza baja sobre el hombro. Blusa de manga larga color vino apagado con un chal ligero color gris perla. Paleta: vino apagado, gris perla, canas plateadas y piel cálida. Ella a la izquierda y él a la derecha, hombro con hombro.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. Los mismos personajes, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrados, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de pie juntos, sonríen tranquilos al frente; ella toma el brazo de él
2. igual al cuadro 1 con los ojos cerrados de los dos (parpadeo)
3. ella apoya la cabeza en el hombro de él; los dos sonríen
4. se miran con cariño
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EPH — Base de Esteban narrador (plano medio corto, a cámara) ✋

**Salida:** `art-inbox/hist-007/EPH/base.png` · **Adjuntar:** `art-inbox/hist-007/EP/base.png` · **Prioridad:** A · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Esteban (pastor, hombre mayor, sin cifra de edad): hombre latino de piel trigueña (moreno claro, cálido), delgado y flaco, rostro alargado de pómulos marcados, calvo en la coronilla con apenas un poco de pelo canoso y corto a los lados, cejas canosas finas, ojos castaños oscuros de mirada bondadosa, arrugas suaves en la frente y alrededor de los ojos. Camisa celeste de manga larga con las mangas remangadas hasta el antebrazo y un chaleco de punto gris carbón; sin corbata. Paleta: celeste, gris carbón, piel trigueña cálida y canas plateadas.
Encuadre: plano medio corto, de la mitad del pecho hacia arriba, de frente; mira directo a la cámara, como si le contara su historia a alguien sentado frente a él. El rostro grande y bien definido, centrado, con espacio libre sobre la cabeza.
Expresión: serena y honesta, con un leve pesar en la mirada; boca cerrada y relajada; hombros relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EPH-BLINK — Edición de EPH · parpadeo

**Salida:** `art-inbox/hist-007/EPH/blink.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** A

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: los párpados, que quedan cerrados (parpadeo).
La boca, las cejas y la cabeza no se mueven.
Entrega una sola imagen, sin texto.
```

### EPH-ENTRE — Edición de EPH · boca entreabierta («s», «t», «d», «n»)

**Salida:** `art-inbox/hist-007/EPH/mouth-entre.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** A

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda entreabierta: los labios apenas separados y los dientes de arriba apenas visibles, como al decir «s» o «t».
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### EPH-A — Edición de EPH · boca abierta («a»)

**Salida:** `art-inbox/hist-007/EPH/mouth-a.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** A

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda abierta como al decir «a»: la mandíbula baja un poco y se ven los dientes de arriba y la lengua.
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### EPH-E — Edición de EPH · boca estirada («e», «i»)

**Salida:** `art-inbox/hist-007/EPH/mouth-e.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** A

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda estirada a los lados y entreabierta, como al decir «e» o «i», con los dientes visibles.
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### EPH-O — Edición de EPH · boca redonda («o», «u»)

**Salida:** `art-inbox/hist-007/EPH/mouth-o.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** A

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda redondeada y abierta en forma de «o», como al decir «o» o «u».
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### EPH-F — Edición de EPH · labio en los dientes («f», «v»)

**Salida:** `art-inbox/hist-007/EPH/mouth-f.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** A

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca: el labio de abajo toca los dientes de arriba, como al decir «f» o «v».
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### EPH-SERENO — Edición de EPH · sonrisa serena (después del remate)

**Salida:** `art-inbox/hist-007/EPH/face-sereno.png` · **Adjuntar:** `art-inbox/hist-007/EPH/base.png` · **Prioridad:** C

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la expresión: una sonrisa serena y suave con la boca cerrada; los ojos se suavizan un poco.
La cabeza, el pelo, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### Tabla de entrega (Fase 7)

| ID | Bandeja | Destino en `public/assets/` | Comando |
|---|---|---|---|
| ESJ | `ESJ/base.png` | `characters/hist-007/esposa-joven/` | `python tools/ismv_prep.py key art-inbox/hist-007/ESJ/base.png --out public/assets/characters/hist-007/esposa-joven` (renombrar a `esposa-joven-base.png`) |
| PJ-S1 | `PJ/sprite-s1.png` | `characters/hist-007/pareja-joven/s1` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PJ/sprite-s1.png public/assets/characters/hist-007/pareja-joven/s1 --grid 2x2 --names juntos,parpadeo,se-miran,abrazo --prefix pareja-joven-s1` |
| PJ-S2 | `PJ/sprite-s2.png` | `characters/hist-007/pareja-joven/s2` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PJ/sprite-s2.png public/assets/characters/hist-007/pareja-joven/s2 --grid 2x2 --names vientre,parpadeo,se-miran,manos --prefix pareja-joven-s2` |
| PM-S1 | `PM/sprite-s1.png` | `characters/hist-007/pareja-mayor/s1` | `python tools/ismv_prep.py sprites art-inbox/hist-007/PM/sprite-s1.png public/assets/characters/hist-007/pareja-mayor/s1 --grid 2x2 --names juntos,parpadeo,hombro,se-miran --prefix pareja-mayor-s1` |
| EPH y sus ediciones | `EPH/base.png`, `blink.png`, `mouth-*.png`, `face-sereno.png` | `characters/hist-007/esteban-narrador/` | `python tools/ismv_prep.py set art-inbox/hist-007/EPH public/assets/characters/hist-007/esteban-narrador` (base, parches de boca y de parpadeo, `*.set.json` y hoja de QA) |

Cuando lleguen las imágenes, el siguiente paso es `$ismv-preproduccion HIST-007` (solo la Fase 7).

**Estado (2026-11-24):**
- Las 12 imágenes las generó el agente de la persona; el registro está en `art-inbox/hist-007/_artes-log.md`.
- La persona las aprobó.
- Se procesaron en la [preproducción](esteban-dejar-de-senalar-preproduccion.md) §8 y ya están en `review-02`.
