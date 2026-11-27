# HIST-006 · Prompts en orden de creación (versión larga)

**Historia:** [`lucia-dios-no-me-solto.md`](lucia-dios-no-me-solto.md) · **Checklist:** [`lucia-dios-no-me-solto-recursos.md`](lucia-dios-no-me-solto-recursos.md) · **Voz:** [`lucia-dios-no-me-solto-voz.md`](lucia-dios-no-me-solto-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md) · **Dirección visual:** [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md) (línea de testimonios)

**Versión 2 (2026-11-22).** Se produce la **versión larga** de YouTube; los Ecos se sacan de ella cuando esté hecha, así que no hace falta ningún arte aparte. Cada movimiento es una **hoja de sprites** (una imagen con todos los cuadros del gesto), y los fondos salen de una **escena completa** y de ediciones que separan sus capas. Todo va sobre fondo de croma liso. Los prompts producen piezas para revisar, no arte aprobado.

**Fase 8 (2026-11-26):** los ajustes pedidos tras ver el `review-01` (calle del pueblo con la familia caminando, otras iglesias, la iglesia de Esteban y el novio y el esposo con otro rostro) tienen su propio documento, con 24 prompts: [`lucia-dios-no-me-solto-prompts-ajustes.md`](lucia-dios-no-me-solto-prompts-ajustes.md). Los de este documento no cambian, salvo que `EL-J` y `EL-M` quedan reemplazados por `EL-J3` y `EL-M3` de la Fase 8.

## Cómo trabajar

1. **Primero el diseño de los personajes y una escena; apruébalos (✋) antes de seguir.** Fijan el aspecto de todo lo demás: **LJ** (Lucía joven), **LA** (Lucía adulta) y **F2** (la iglesia muy grande).
2. **Copia cada bloque completo** y adjunta lo que indica la primera línea. Todos los prompts de generación llevan la **Dirección común testimonios** completa; las ediciones de capas no, porque el estilo ya viene en la imagen adjunta.
3. **Referencia de estilo:** adjunta al menos una imagen de `public/assets/concepts/testimonios/estilo/`.
4. **Fondo de croma:** verde liso `#00FF00` en los personajes y los props. Las escenas con vegetación o plantas (F1, F5, F6) usan magenta `#FF00FF` en sus capas. Cada ficha evita el color del croma.
5. **Una imagen por archivo**, con el nombre de la [tabla de entrega](#tabla-de-entrega), en `art-inbox/hist-006/<carpeta>/`. También puedes pegarlas en el chat diciendo su nombre y yo las guardo.
6. **Resolución:** pide la mayor que ofrezca el generador. **Si puede ampliar, amplía cada hoja ×2:** cada cuadro es una fracción de la imagen y debería medir ~1000 px de alto o más.
7. **Personajes inventados, con cara** (decisión de la persona, 2026-11-22: es animación y nada es real): ninguno se parece a una persona real ni a nadie conocido. La tía, el novio y el esposo se dibujan con cara. Los padres, la familia del pueblo y la gente que sale en las escenas, aunque sea pequeña o lejana, también son personajes inventados con ropa y rasgos sencillos, nunca siluetas; el señor del carrito no se dibuja. Las siluetas se reservan para los seres santos (Dios, ángeles); aquí no hay ninguno. Sin nombres, marcas, letras ni logotipos en ningún arte. El carrito y la cartilla son **genéricos**: no copian el diseño de ninguna organización.
8. **Iglesia muy grande:** se muestra inmensa, como las mega iglesias, sin letreros ni símbolos de ninguna organización.

### Para empezar hoy

1. **Adjuntos listos** en `art-inbox/hist-006/ADJUNTAR/`: las 4 referencias de estilo de testimonios y la del carrito. Las carpetas de entrega ya existen en `art-inbox/hist-006/` (LJ, LJK, LA, F1 a F7, PROPS, COVER y APP).
2. Genera la **base de Lucía joven (LJ) ✋** y la **base de Lucía adulta (LA) ✋**: son las dos primeras de la Fase 1. Si alguna no te convence, pídeme ajustar la ficha.
3. Genera la escena **F2a, la iglesia muy grande ✋** (Fase 2). Con esas tres imágenes aprobadas se pide todo lo demás.
4. Déjalas en su carpeta con el nombre de la [tabla de entrega](#tabla-de-entrega) y dime «listas las bases»: reviso el croma, la proporción y la continuidad con `python tools/ismv_prep.py audit` antes de que sigas con las hojas y los fondos.

### Reglas de las hojas de sprites

- **Cuadrícula de celdas iguales**, de izquierda a derecha y de arriba abajo. **4 cuadros → 2 × 2 en vertical 2:3. 6 cuadros → 3 × 2 en cuadrado 1:1.** En los dos casos cada celda queda en proporción 2:3, igual que la base.
- **Mismo personaje, misma escala y misma posición en todas las celdas.** Medio cuerpo: corte recto a la altura de la cadera, a la misma altura en todas. Cuerpo entero: los pies o rodillas sobre la misma línea.
- **Margen verde entre celdas.** Nada cruza a otra celda. Sin bordes, líneas, números ni texto.
- **La luz no cambia** entre cuadros. La luz cálida del encuentro, el atardecer o la noche se agregan en la animación.
- **Parpadeo:** el cuadro «igual al anterior con los ojos cerrados» va justo después de su cuadro.
- Si una hoja sale con un cuadro raro (otra cara, otra escala), regenérala completa. No mezcles cuadros de hojas distintas. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte.
- Un giro de cabeza o de cuerpo es otra base: por eso la joven arrodillada (**LJK**) tiene su propia base.

## Orden

| # | Fase | ID | Imágenes | Depende de | Prioridad |
|---|---|---|---|---|---|
| 1 | Diseño | LJ Lucía joven | base ✋ | — | A |
| 2 | Diseño | LA Lucía adulta | base ✋ | — | A |
| 3 | Escenarios | F2 Iglesia muy grande | full ✋ + l0, l1, l2 | — | A |
| 4 | Escenarios | F1 Cuadra de la ciudad | full ✋ + l0, l1, l2 | F2 (estilo) | A |
| 5 | Escenarios | F3 Cuarto al atardecer | full ✋ + l0, l1 | F2 (estilo) | A |
| 6 | Escenarios | F4 Calle de fiesta | full ✋ + l0, l1 | F2 (estilo) | A |
| 7 | Escenarios | F5 Hogar de hoy | full ✋ + l0, l1 | F2 (estilo) | A |
| 8 | Props | CART, BOLSO, PUERTA, EL-J, EL-M | 1 + 1 + hoja de 4 + 1 + 1 | F1, F3, F4, F5 | A |
| 9 | Lucía joven | LJ-S1, S3, S5, S6 | 4 hojas | LJ | A |
| 10 | Lucía joven | LJK base ✋ + LJK-S1 | 1 + hoja de 4 | LJ, F3 | A |
| 11 | Lucía adulta | LA-S1, LA-S2, LA-S3 | 3 hojas | LA, F5 | A |
| — | App | APP-1 (APP-2 no hace falta) | 1 pantalla recreada de la app (hecha 2026-11-23) | Réplica de la app (`src/video/brand/app/`) | A |
| — | Voz | 18 audios de Fish | [`lucia-dios-no-me-solto-voz.md`](lucia-dios-no-me-solto-voz.md) | — | A |
| — | — | **Con 1–11 y la voz ya se puede armar el animatic de la larga** | — | — | — |
| 12 | Escenarios | F6 Pueblo, F7 Misa | 2 × (full ✋ + l0, l1) | F2 (estilo) | B |
| 13 | Lucía joven | LJ-S2 rebelde, LJ-S4 maleta | 2 hojas | LJ | B |
| 14 | Props | TIA, CARTILLA | 2 | F7 | B |
| 15 | Final | BODA, COVER | 2 | LA, PUERTA | C |
| 16 | Lucía a cámara (Fase 7) | LAH base ✋ + parpadeo + 5 bocas (+ sonrisa serena) | 7 + 1 | LA | B (propuesta) |

Sin la prioridad B, el animatic puede cubrir la infancia, la misa y la llegada con un placeholder bien visible.

---

## Fase 1 · Diseño de los personajes (✋ antes de seguir)

### 1 · LJ — Base de Lucía joven ✋

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; expresión neutra y serena con un leve cansancio; brazos relajados; el bolso ocre al hombro con la correa cruzada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### 2 · LA — Base de Lucía adulta ✋

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: Lucía adulta (la misma mujer, hoy ya señora, sin cifra de edad): rostro ovalado, ojos castaños y mirada serena, arrugas finas de sonrisa, cabello castaño oscuro con canas plateadas recogido en un moño bajo. Blusa lisa color terracota apagado con un cárdigan crema y un collar sencillo. Paleta: terracota, crema, canas plateadas y piel cálida.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera; sonrisa serena; brazos relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```


## Fase 2 · Escenarios

Lienzo final **1440 × 2560 (9:16)**. Cálculo de cobertura: ventana de 1080 × 1920, recorrido horizontal ≤ 60 px y vertical ≤ 80 px en la capa más cercana (p 1,3) y margen de 48 px por lado, con zoom desde 1,0; da un mínimo de 1254 × 2120. En F2 el tilt llega a 200 px (1920 + 200 + 96 = 2216, dentro de 2560). Si el generador devuelve un lienzo menor que el mínimo, queda como guía y se pide extender o regenerar.

### 3 · F2 — Iglesia muy grande (día)

Uso: Gancho, el hambre de volver a Dios y el día en que sale hacia otra iglesia. Tilt máximo previsto: 200 px. Capas: l0 cielo (p 0,3) · l1 edificio y explanada (p 1,0) · l2 escalones (p 1,3). Croma: verde #00FF00 (sin vegetación).

**F2a · `F2/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: la fachada de una iglesia enorme, de las que llaman mega iglesias, de día: un edificio moderno muy ancho y alto de concreto claro y grandes paños de vidrio, con una cruz sencilla y alta integrada en la fachada, una explanada amplia y una escalinata larga y ancha que sube hasta las puertas, y pantallas laterales apagadas. En la explanada, unas pocas personas diminutas, de espaldas, con ropa de colores y rasgos sencillos, para dar escala. Cielo con nubes suaves. Perspectiva frontal ligeramente desde abajo, para que el edificio se vea inmenso. Sin letreros, sin letras, sin logotipos ni símbolos de ninguna organización; sin vegetación. Sin personajes en primer plano; espacio libre en la parte inferior central para una joven de medio cuerpo, pequeña en la escala.
Paleta: grises azulados claros, blancos, vidrio con reflejos fríos y un acento cálido de sol en el borde.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F2b · `F2/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F2/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina el edificio, la explanada, la escalinata y las personas. Pinta solo el cielo con sus nubes suaves, hasta el borde inferior. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

**F2c · `F2/l1.png` — plano medio**

```text
[Adjuntar: `F2/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz del edificio y la explanada.
Cambia solo: 1) elimina los escalones del primer plano y pinta la explanada y la escalinata que hay detrás, continuas; 2) sustituye el cielo por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

**F2d · `F2/l2.png` — primer plano**

```text
[Adjuntar: `F2/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: los escalones y la baranda metálica del primer plano, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### 4 · F1 — Cuadra de la ciudad inmensa (día)

Uso: Llegada de Lucía, el carrito de cartillas de cada día y el día en que recibe la cartilla. Capas: l0 cielo y torres lejanas (p 0,3) · l1 cuadra (p 1,0) · l2 poste (p 1,3). Croma: magenta #FF00FF (el árbol lleva verde).

**F1a · `F1/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: una cuadra de una ciudad inmensa en un día claro, vista de frente hacia el fondo: edificios altos de ladrillo y concreto en tonos tierra y grises cálidos, cielo azul pálido de media mañana, acera ancha con un árbol pequeño en el plano medio y una esquina despejada donde cabe un carrito. En primer plano, a la izquierda, un poste de luz grande y oscuro. Algunas personas muy lejanas, de espaldas o de perfil, con ropa de colores y rasgos sencillos. Sin personajes, sin letreros ni carteles legibles. Espacio libre en el tercio central para una joven de medio cuerpo y en la esquina derecha para un carrito.
Paleta: grises y ocres cálidos, azul pálido, acento naranja de sol.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F1b · `F1/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F1/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, el estilo, los colores y la luz.
Cambia solo: elimina los edificios del plano medio, la acera, el árbol y el poste. En su lugar pinta solo lo que quedaría detrás: el cielo y la silueta de torres lejanas, hasta el borde inferior. Toda la imagen queda pintada, sin huecos.
Entrega una sola imagen, sin texto.
```

**F1c · `F1/l1.png` — plano medio**

```text
[Adjuntar: `F1/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el encuadre, la perspectiva, el estilo, los colores y la luz de la cuadra.
Cambia solo: 1) elimina el poste del primer plano y pinta lo que hay detrás, continuo; 2) sustituye el cielo y las torres lejanas por magenta liso #FF00FF. La acera, el árbol y los edificios del plano medio quedan idénticos.
Entrega una sola imagen, sin texto.
```

**F1d · `F1/l2.png` — primer plano**

```text
[Adjuntar: `F1/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el poste de luz de la izquierda, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por magenta liso #FF00FF.
Entrega una sola imagen, sin texto.
```

### 5 · F3 — Cuarto pequeño al atardecer

Uso: La cartilla en el bolso, la lectura, el llanto, las rodillas y la puerta de luz. Capas: l0 ventana exterior (p 0,4) · l1 cuarto (p 1,0). Croma: verde #00FF00 (ventana sin vegetación).

**F3a · `F3/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: un cuarto pequeño y sencillo de una joven en casa de su tía, al atardecer: cama individual con colcha de tonos cálidos apagados, un escritorio pequeño con libros y cuadernos sin letras, una mesa de noche con una lámpara apagada, cortina clara y una ventana mediana por la que se ve el cielo violeta del atardecer y los edificios vecinos. Suelo de baldosa clara con espacio libre junto a la cama para una joven arrodillada de cuerpo entero y para otra sentada en la cama de medio cuerpo. Luz fría azulada de la ventana con un último acento naranja en el borde de los objetos. Sin personajes. Sin plantas ni objetos verdes.
Paleta: azules y violetas suaves, crema, maderas cálidas.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F3b · `F3/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F3/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina todo el cuarto y pinta solo lo que se ve por la ventana (cielo de atardecer y edificios vecinos), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

**F3c · `F3/l1.png` — plano medio**

```text
[Adjuntar: `F3/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: todo el cuarto: paredes, ventana, cortina, cama, escritorio, mesa de noche, suelo, luz y estilo.
Cambia solo: lo que se ve a través de la ventana se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### 6 · F4 — Calle de fiesta, de noche

Uso: El novio, las fiestas y los dos años lejos de Dios. Capas: l0 calle lejana y cielo (p 0,3) · l1 local y gente (p 1,0). Croma: verde #00FF00 (sin luces verdes).

**F4a · `F4/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: una calle de ciudad de noche frente a un local de fiesta con música: fachada con puertas abiertas que dejan salir luz cálida naranja y rosada, luces de colores desenfocadas (naranja, rosa, azul y violeta; sin verde), un toldo sin letras, grupos de personas inventadas, con ropa de colores y rasgos sencillos, conversando y bailando en la acera, pavimento mojado con reflejos, cielo azul noche con edificios lejanos. Sobrio: sin botellas, vasos ni gestos explícitos. Perspectiva frontal. Sin personajes en primer plano; espacio libre en el tercio izquierdo para una joven de medio cuerpo que se ve fuera de lugar. A su derecha, espacio libre para un hombre joven de medio cuerpo.
Paleta: azul frío de la calle contra naranja y rosa cálidos del local.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F4b · `F4/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F4/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina el local, la acera y las personas. Pinta solo la calle lejana y el cielo nocturno con los edificios lejanos, hasta el borde inferior, sin huecos.
Entrega una sola imagen, sin texto.
```

**F4c · `F4/l1.png` — plano medio**

```text
[Adjuntar: `F4/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el local, las personas, la acera y sus reflejos, tal como están.
Cambia solo: todo lo que queda por encima y por detrás del local (cielo y edificios lejanos) se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```

### 7 · F5 — Sala y comedor del hogar de hoy (mañana)

Uso: El hogar de hoy, el esposo, el corazón que se ablanda y el cierre. Capas: l0 patio exterior (p 0,4) · l1 interior (p 1,0). Croma: magenta #FF00FF (hay plantas).

**F5a · `F5/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: la sala y el comedor de un hogar de hoy, en una mañana soleada: mesa de comedor con mantel claro y un florero, un sillón y una estantería con libros sin letras, cuadros de paisajes sin rostros, un ventanal grande por el que entra luz dorada y se ve un patio con árboles, y una puerta abierta al fondo por la que entra más luz. Ambiente cálido, ordenado y sereno. Sin personajes; espacio libre a la derecha para una mujer adulta de medio cuerpo y a la izquierda para un hombre adulto de medio cuerpo.
Paleta: ocres, crema, madera, terracota y toques de azul suave; luz dorada con sombras azuladas.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F5b · `F5/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F5/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina todo el interior y pinta solo el exterior que se ve por el ventanal (patio con árboles y cielo claro), extendido a todo el lienzo, sin huecos.
Entrega una sola imagen, sin texto.
```

**F5c · `F5/l1.png` — plano medio**

```text
[Adjuntar: `F5/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: todo el interior, la puerta del fondo, la luz y el estilo.
Cambia solo: lo que se ve a través del ventanal (el patio y el cielo) se sustituye por magenta liso #FF00FF.
Entrega una sola imagen, sin texto.
```

### 8 · F6 — Calle de un pueblo hacia la iglesia (mañana)

Uso: Infancia: el hogar religioso y la familia camino a la iglesia. Capas: l0 montañas y cielo (p 0,3) · l1 calle y casas (p 1,0). Croma: magenta #FF00FF (montañas verdes).

**F6a · `F6/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: la calle principal de un pueblo pequeño de montaña un domingo por la mañana: casas bajas de colores cálidos con balcones y techos de teja, una calle empedrada que sube suave hacia una iglesia pequeña de pueblo con un campanario sencillo, montañas verdes lejanas y cielo claro con nubes. Tres personajes inventados caminando hacia la iglesia, vistos de espaldas: dos adultos y una niña pequeña de la mano, con ropa de domingo en colores cálidos y rasgos sencillos. Sin letreros ni letras. Espacio libre abajo al centro.
Paleta: ocres, terracota, verdes apagados y azul claro; luz suave de mañana.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F6b · `F6/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F6/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina las casas, la calle, la iglesia y las tres personas. Pinta solo las montañas lejanas y el cielo con nubes, hasta el borde inferior, sin huecos.
Entrega una sola imagen, sin texto.
```

**F6c · `F6/l1.png` — plano medio**

```text
[Adjuntar: `F6/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: las casas, la calle, la iglesia, las tres personas, la luz y el estilo.
Cambia solo: las montañas y el cielo se sustituyen por magenta liso #FF00FF.
Entrega una sola imagen, sin texto.
```

### 9 · F7 — Interior de una iglesia durante la misa

Uso: «Ir a misa los fines de semana», los vacíos y el consejo de la tía. Capas: l0 nave y vitral (p 0,5) · l1 bancas del primer plano (p 1,0). Croma: verde #00FF00 (vitral sin verde).

**F7a · `F7/full.png` — escena completa ✋**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Escenario: el interior de una iglesia sencilla durante una misa: nave central con filas de bancas de madera, un altar sencillo al fondo, un vitral alto en ámbar, rojo apagado y azul (sin verde) y luz lateral cálida que cae en haces. Algunas personas inventadas, sentadas de espaldas, con ropa de colores apagados y rasgos sencillos. En primer plano, el respaldo de una banca. Sin letras, carteles ni imágenes religiosas detalladas. Espacio libre a la derecha para una joven de medio cuerpo.
Paleta: maderas cálidas, ámbar y azul sombra.
Formato: vertical 9:16 a la mayor resolución disponible (lienzo final 1440 × 2560; mínimo 1254 × 2120). Escena completa en una sola imagen
```

**F7b · `F7/l0.png` — capa lejana (opaca)**

```text
[Adjuntar: `F7/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: el tamaño del lienzo, el estilo, los colores y la luz.
Cambia solo: elimina las bancas del primer plano y las personas cercanas. Pinta solo la nave lejana, el altar sencillo y el vitral, completos y sin huecos.
Entrega una sola imagen, sin texto.
```

**F7c · `F7/l1.png` — plano medio**

```text
[Adjuntar: `F7/full.png` aprobada]
Edita la imagen adjunta. Conserva EXACTAMENTE igual: las bancas y las personas del primer plano, en la misma posición y tamaño.
Cambia solo: todo lo demás se sustituye por verde liso #00FF00.
Entrega una sola imagen, sin texto.
```


## Fase 3 · Props

### CART — Carrito de cartillas

```text
[Adjuntar: `art-inbox/hist-006/REFERENCIAS/carrito-referencia.png`, solo para la silueta y las proporciones]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: un carrito de cartillas de calle: estructura metálica negra, alta y estrecha, sobre dos ruedas, con tres estantes inclinados llenos de cartillas y folletos de portadas genéricas de colores suaves (sin letras ni logotipos) y un cartel superior vertical con una ilustración abstracta de colores sin texto. Vista tres cuartos de frente, completo, con las ruedas. Es genérico: no copies emblemas, carteles ni diseños reconocibles de ninguna organización. Sin verde en el sujeto.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### BOLSO — Bolso con la cartilla asomando

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: un bolso de tela ocre con correa larga, visto de frente, con la solapa a medio cerrar y una cartilla pequeña de portada abstracta (sin letras) asomando por la abertura. Aislado.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### PUERTA — Hoja de la puerta de luz

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: una puerta sencilla en un marco de madera, completa y de pie, de frente, sin letras. Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. La misma puerta, a la misma escala y en la misma posición en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Cuadros:
1. puerta cerrada, con una línea de luz tenue por el borde
2. entreabierta, con una franja de luz cálida dorada
3. abierta a la mitad, con luz dorada intensa
4. abierta de par en par, con el vano lleno de luz cálida dorada, sin ninguna figura dentro de la luz
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### EL-J — El novio joven (con cara)

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje inventado: no se parece a ninguna persona real ni a nadie conocido.
Personaje: El novio joven (compañero de la universidad, de unos 22 años): hombre latino de piel trigueña, rostro alargado de rasgos suaves, cabello negro corto con un mechón rebelde, sonrisa fácil, sin barba; camiseta oscura lisa bajo una chaqueta negra. Paleta: negros, grises y azul noche con un acento naranja.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera, sonrisa fácil y mirada atenta; los brazos relajados. Aislado.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### EL-M — El esposo de hoy (con cara)

```text
[Adjuntar: `art-inbox/hist-006/PROPS/el-j.png` aprobado, solo para que se note que es el mismo hombre; el rostro cambia por la edad]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje inventado: no se parece a ninguna persona real ni a nadie conocido.
Personaje: El esposo de hoy (el mismo hombre, ya señor, sin cifra de edad): rostro alargado, cabello negro con canas en las sienes, barba corta entrecana, arrugas finas de sonrisa; camisa de lino color crema con las mangas arremangadas sobre un pantalón oscuro. Expresión tranquila y cariñosa. Paleta: crema, azul suave y canas plateadas.
Pose: de pie, de frente, medio cuerpo con un corte recto a la altura de la cadera, expresión tranquila y cariñosa; los brazos relajados. Aislado.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### TIA — La tía devota (con cara)

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje inventado: no se parece a ninguna persona real ni a nadie conocido.
Personaje: La tía devota (señora mayor de unos 60 años aparentes): rostro redondeado, amable pero firme; cabello gris corto y ondulado; gafas finas; chal de lana color vino sobre un vestido sencillo gris azulado; una cadena fina con una cruz pequeña. Paleta: vino, gris azulado y gris plata.
Pose: medio cuerpo con un corte recto a la altura de la cadera, en tres cuartos, con un dedo en alto en gesto de consejo y una expresión de preocupación afectuosa. Aislada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### CARTILLA — Cartilla cerrada

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Prop: una cartilla, un folleto pequeño de unas 16 páginas, cerrada y de frente, con la portada de una ilustración abstracta de colores cálidos y azules, sin letras ni logotipos, algo gastada en las esquinas, en un ángulo leve. Aislada.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### BODA — Manos con anillos (ilustración)

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Ilustración de dos manos que intercambian anillos sencillos de oro, en un primer plano íntimo; el fondo desenfocado y cálido, con luz dorada y tonos crema y azul suave. Sin rostros ni letras. Una sola imagen, sin zona de croma.
Formato: vertical 9:16 a la mayor resolución disponible
```


## Fase 4 · Hojas de sprites

### LJ-S1 — Hoja S1 · mira la iglesia grande (gancho)

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. mira hacia arriba y un poco a la izquierda del cuadro, con la cabeza levantada, como ante un edificio inmenso; expresión esperanzada y cansada
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. baja la mirada despacio; los hombros se aflojan
4. cabeza baja, la mirada triste y apagada
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJ-S2 — Hoja S2 · rebelde

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. escucha con la cabeza ladeada, de reojo, sin ganas
2. pone los ojos en blanco
3. cruza los brazos y levanta el mentón, desafiante
4. media sonrisa de lado, retadora
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJ-S3 — Hoja S3 · sola en la fiesta

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonrisa forzada, mirando al frente
2. mira alrededor, con los ojos algo perdidos
3. la sonrisa se apaga
4. mirada vacía hacia abajo, los hombros caídos
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJ-S4 — Hoja S4 · llega sola con la maleta

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de pie, con una maleta pequeña sujeta con la mano derecha junto al cuerpo (visible solo el asa y la parte alta), mira al frente
2. mira alrededor, abrumada, con los ojos grandes
3. aprieta la correa del bolso con la mano izquierda, nerviosa
4. respira hondo, con el pecho levantado y la mirada decidida pero insegura
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJ-S5 — Hoja S5 · recibe la cartilla

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. camina mirando al frente, ensimismada
2. gira apenas la cabeza hacia la derecha del cuadro y extiende la mano derecha para recibir algo pequeño
3. con una cartilla pequeña y cerrada (portada abstracta, sin letras) en la mano, la guarda en el bolso sin mirarla
4. vuelve a mirar al frente y sigue, con la mano ya vacía
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJ-S6 — Hoja S6 · lee y llora

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 6 cuadros: cuadrícula de 3 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sentada en el borde de la cama, abre una cartilla pequeña con las dos manos (el cuerpo y la cartilla visibles hasta la cadera); mira la página
2. lee con atención, las cejas apenas fruncidas
3. los ojos se humedecen
4. se lleva una mano a la boca; llora
5. llora con la cabeza baja y los hombros temblando
6. cierra los ojos y respira, con el rostro húmedo
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LJK — Base de Lucía joven arrodillada ✋

```text
[Adjuntar: `art-inbox/hist-006/LJ/base.png` para mantener el rostro y el vestuario]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida. Sin el bolso.
Pose: cuerpo entero, de frente, de rodillas en el suelo, el torso erguido, las manos juntas sobre el pecho y los ojos cerrados, con una expresión de súplica sincera.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible
```

### LJK-S1 — Hoja K · de rodillas (ruego, llanto y paz)

```text
[Adjuntar: `art-inbox/hist-006/LJK/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía joven (universitaria, de unos 20 años): mujer latina de piel trigueña, rostro ovalado de rasgos suaves, ojos castaños grandes, cabello castaño oscuro largo y ondulado, suelto hasta debajo de los hombros. Chaqueta vaquera azul sobre camiseta blanca lisa y jeans oscuros; bolso de tela ocre al hombro con correa cruzada. Paleta: azul denim, blanco roto, ocre y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, cuerpo entero, con las rodillas sobre la misma línea del suelo en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. de rodillas, cabeza baja, manos juntas, ojos cerrados, llorando
2. los hombros se agitan; una mano cubre el rostro húmedo
3. levanta el rostro con los ojos abiertos y húmedos, mirando hacia arriba
4. rostro en calma con los ojos cerrados y las manos abiertas sobre las rodillas, respirando hondo
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LA-S1 — Hoja A1 · en el hogar, serena

```text
[Adjuntar: `art-inbox/hist-006/LA/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía adulta (la misma mujer, hoy ya señora, sin cifra de edad): rostro ovalado, ojos castaños y mirada serena, arrugas finas de sonrisa, cabello castaño oscuro con canas plateadas recogido en un moño bajo. Blusa lisa color terracota apagado con un cárdigan crema y un collar sencillo. Paleta: terracota, crema, canas plateadas y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sonríe serena mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. asiente con ternura, la cabeza apenas inclinada y una sonrisa cálida
4. sonrisa más abierta, los ojos brillantes
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LA-S2 — Hoja A2 · ablandar el corazón

```text
[Adjuntar: `art-inbox/hist-006/LA/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía adulta (la misma mujer, hoy ya señora, sin cifra de edad): rostro ovalado, ojos castaños y mirada serena, arrugas finas de sonrisa, cabello castaño oscuro con canas plateadas recogido en un moño bajo. Blusa lisa color terracota apagado con un cárdigan crema y un collar sencillo. Paleta: terracota, crema, canas plateadas y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. seria y pensativa, mirando al frente
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. se lleva una mano al centro del pecho
4. cierra los ojos con calma, la mano en el pecho
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LA-S3 — Hoja A3 · lee en el celular (hoy)

```text
[Adjuntar: `art-inbox/hist-006/LA/base.png` aprobada]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía adulta (la misma mujer, hoy ya señora, sin cifra de edad): rostro ovalado, ojos castaños y mirada serena, arrugas finas de sonrisa, cabello castaño oscuro con canas plateadas recogido en un moño bajo. Blusa lisa color terracota apagado con un cárdigan crema y un collar sencillo. Paleta: terracota, crema, canas plateadas y piel cálida.
Hoja de sprites de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala y en la misma posición en todas las celdas, medio cuerpo, centrada, con un corte recto a la altura de la cadera a la misma altura en todas las celdas. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Cuadros:
1. sostiene un celular con las dos manos a la altura del pecho y mira hacia él, serena; el celular se ve por su parte trasera, lisa y sin marca, y una luz suave de pantalla ilumina un poco su rostro
2. igual al cuadro 1 con los ojos cerrados (parpadeo)
3. levanta la mirada del celular hacia el frente con una sonrisa suave, sin soltarlo
4. vuelve a mirar el celular con atención, ajustándolo un poco con una mano
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```


## Fase 5 · Portada

### COVER — Portada guía

```text
[Adjuntar: `art-inbox/hist-006/LA/base.png` y el cuadro 4 de la hoja de la puerta]
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Portada guía vertical: Lucía adulta (la de la imagen adjunta), de medio cuerpo, a la izquierda, mirando con serenidad hacia una puerta abierta llena de luz cálida dorada a la derecha, sobre un fondo azul oscuro con acentos naranja. La parte superior queda despejada, sin elementos, para el título. Sin texto.
Formato: vertical 9:16 a la mayor resolución disponible
```

La portada final se compone después en Remotion con el título y el símbolo oficial de Ismael; no se genera texto dentro del arte.

## Fase 6 · Pantallas de la app de Ismael (recreadas; APP-1 ya hecha)

**Actualizado el 2026-11-23:** desde esa fecha las pantallas de la app no se capturan a mano: se **recrean** con la réplica de la app de `src/video/brand/app/` (ver `public/assets/brand/app-screens/README.md`). Se usan en el inserto del celular de Lucía adulta (plano P11). Reglas en `docs/testimonios/README.md` («La app de Ismael en los testimonios»): cuenta de demostración, texto en RVR1960, solo funciones que existen hoy y ninguna foto, correo, saldo ni reflexión real a la vista.

| ID | Pantalla | Estado | Archivo |
|---|---|---|---|
| APP-1 | **Lectura:** el Día con Ezequiel 36:25-27 abierto, RV1960, versículo 26 resaltado | **Hecha y aprobada (2026-11-23)**, 1170 × 2532. Still `AppLecturaEzequiel36` (Remotion, carpeta `App-de-Ismael`) | `APP/lectura-ezequiel-36.png` y `public/assets/brand/app-screens/lectura-ezequiel-36.png` |
| APP-2 | **Guía** «Explícame este pasaje» | **No hace falta:** el plano P11 solo usa APP-1. Si algún día se quiere, se hace con `$ismv-artes` (la guía es contenido de ejemplo escrito por el equipo) | — |

- **Pasaje:** Ezequiel 36:26 es la propuesta del equipo porque dialoga con «ablandar mi corazón»; la alternativa es Salmo 51:10. El texto de la pantalla viene de `content.ts` (de bolls.life, la fuente de la app). No son palabras de la persona.
- **Formato:** vertical, 1170 × 2532 (como una captura de 390 × 844 a 3×). En el video conviene usar los componentes en vivo (`ReadingScreen` dentro de `PhoneFrame`), que se pueden animar (desplazar, resaltar, «pum» al celular).
- **Dónde van:** `art-inbox/hist-006/APP/` y, ya aprobadas, `public/assets/brand/app-screens/` (compartida con la serie de Ana).
- **Fecha corregida (2026-11-23):** la pantalla decía «Domingo, 23 de noviembre», pero ese día de 2026 es lunes. Ahora dice «Lunes, 23 de noviembre» (también en la lectura de Santiago de HIST-007, que comparte el mismo código); es una fecha de ejemplo. Si el video se publica otro año, el día de la semana hay que ajustarlo (`fecha` en `src/video/brand/app/Stills.tsx`) y volver a renderizar.

## Fase 7 · Lucía narra a cámara, con la boca sincronizada (propuesta, 2026-11-25)

Pedido de la persona usuaria para los testimonios (primera vez en HIST-007, 2026-11-24): en los tramos largos en los que solo sale la protagonista haciendo gestos, aparece **la Lucía de hoy contándonos su historia a cámara**, como en una entrevista, con la boca sincronizada a la voz (*lip-sync*) y en su hogar de la mañana (F5). Se intercala con la dramatización. Es una excepción a la regla de no animar bocas: aquí la narradora es la protagonista. Los prompts siguen los de HIST-007 (`esteban-dejar-de-senalar-prompts.md`, Fase 7, EPH).

**Son 8 imágenes** (7 de prioridad B y una C). No cambian ninguna de las 46 anteriores. El animatic puede hacerse sin ellas; con ellas, los tramos largos de gestos se vuelven a cámara.

| # | ID | Salida | Adjuntar | Prioridad | ✋ |
|---|---|---|---|---|---|
| 1 | LAH | `art-inbox/hist-006/LAH/base.png` | `art-inbox/hist-006/LA/base.png` | B | ✋ |
| 2 | LAH-BLINK | `art-inbox/hist-006/LAH/blink.png` | `art-inbox/hist-006/LAH/base.png` | B |  |
| 3 | LAH-ENTRE | `art-inbox/hist-006/LAH/mouth-entre.png` | `art-inbox/hist-006/LAH/base.png` | B |  |
| 4 | LAH-A | `art-inbox/hist-006/LAH/mouth-a.png` | `art-inbox/hist-006/LAH/base.png` | B |  |
| 5 | LAH-E | `art-inbox/hist-006/LAH/mouth-e.png` | `art-inbox/hist-006/LAH/base.png` | B |  |
| 6 | LAH-O | `art-inbox/hist-006/LAH/mouth-o.png` | `art-inbox/hist-006/LAH/base.png` | B |  |
| 7 | LAH-F | `art-inbox/hist-006/LAH/mouth-f.png` | `art-inbox/hist-006/LAH/base.png` | B |  |
| 8 | LAH-SERENO | `art-inbox/hist-006/LAH/face-sereno.png` | `art-inbox/hist-006/LAH/base.png` | C |  |

**Bocas:** la base ya tiene la boca cerrada (sirve para «m», «b», «p» y los silencios). Las ediciones deben cambiar **solo la boca**. Si el generador permite seleccionar una zona (pincel o *inpainting*), selecciona solo la boca: es la mejor garantía de que la cara no se redibuje. Si de todos modos mueve las cejas, la preproducción lo corrige con `regions` limitadas a la boca y la mandíbula.

**Tramos a cámara propuestos** (≈ 25 s de 2 min 52 s con la voz real; los cuadros exactos están en la hoja de animación de la preproducción, `lucia-dios-no-me-solto-preproduccion.md`):

| Tramo | Audio | Lo que dice |
|---|---|---|
| N1 | L07, final (P6) | «Cuando uno crece en un hogar cristiano, aprende a sentir a Dios con los sentidos. Y yo ya no lo sentía.» |
| N2 | L15, primeras frases (P10) | «De eso hace diecisiete años. Desde ese día, Dios ha restaurado todas las locuras que hice, y transformó mi hogar.»; el esposo y la boda siguen dramatizados |
| N3 | L16 (P10) | «Hoy miro atrás y puedo decir que tengo un hogar maravilloso.» |
| N4 | L17, inicio (P11) | «Pero le pedí a Dios que siguiera conmigo, y entendí algo:»; sigue el inserto de la app en «tengo que ablandar mi corazón» |
| N5 | L18 (P11) | La frase remate, dicha a cámara; después, la sonrisa serena. Sting de ~1 s |

### LAH — Base de Lucía narradora (plano medio corto, a cámara) ✋

**Salida:** `art-inbox/hist-006/LAH/base.png` · **Adjuntar:** `art-inbox/hist-006/LA/base.png` · **Prioridad:** B · ✋ **aprobar antes de seguir**

```text
Dirección común testimonios = Animación 2D moderna de recortes, ilustración plana con sombreado suave y contornos limpios, personajes actuales expresivos y cercanos, capas separables. Iluminación cinematográfica con contraste de luz fría azulada y acentos cálidos naranja; atmósfera íntima y emotiva, con esperanza. Detalle sencillo, siluetas claras, composición legible en pantalla vertical. Sin realismo fotográfico, sin 3D, sin anime exagerado, sin texto, sin letras, sin logotipos ni marcas. Mantener coherencia visual con las imágenes de referencia.

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: Lucía adulta (la misma mujer, hoy ya señora, sin cifra de edad): rostro ovalado, ojos castaños y mirada serena, arrugas finas de sonrisa, cabello castaño oscuro con canas plateadas recogido en un moño bajo. Blusa lisa color terracota apagado con un cárdigan crema y un collar sencillo. Paleta: terracota, crema, canas plateadas y piel cálida.
Encuadre: plano medio corto, de la mitad del pecho hacia arriba, de frente; mira directo a la cámara, como si le contara su historia a alguien sentado frente a ella. El rostro grande y bien definido, centrado, con espacio libre sobre la cabeza.
Expresión: serena y cálida, con una mirada sincera; boca cerrada y relajada; hombros relajados.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; si puedes ampliar, amplía ×2.
```

### LAH-BLINK — Edición de LAH · parpadeo

**Salida:** `art-inbox/hist-006/LAH/blink.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: los párpados, que quedan cerrados (parpadeo).
La boca, las cejas y la cabeza no se mueven.
Entrega una sola imagen, sin texto.
```

### LAH-ENTRE — Edición de LAH · boca entreabierta («s», «t», «d», «n»)

**Salida:** `art-inbox/hist-006/LAH/mouth-entre.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda entreabierta: los labios apenas separados y los dientes de arriba apenas visibles, como al decir «s» o «t».
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### LAH-A — Edición de LAH · boca abierta («a»)

**Salida:** `art-inbox/hist-006/LAH/mouth-a.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda abierta como al decir «a»: la mandíbula baja un poco y se ven los dientes de arriba y la lengua.
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### LAH-E — Edición de LAH · boca estirada («e», «i»)

**Salida:** `art-inbox/hist-006/LAH/mouth-e.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda estirada a los lados y entreabierta, como al decir «e» o «i», con los dientes visibles.
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### LAH-O — Edición de LAH · boca redonda («o», «u»)

**Salida:** `art-inbox/hist-006/LAH/mouth-o.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca, que queda redondeada y abierta en forma de «o», como al decir «o» o «u».
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### LAH-F — Edición de LAH · labio en los dientes («f», «v»)

**Salida:** `art-inbox/hist-006/LAH/mouth-f.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** B

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la boca: el labio de abajo toca los dientes de arriba, como al decir «f» o «v».
Los ojos, las cejas, la cabeza, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

### LAH-SERENO — Edición de LAH · sonrisa serena (después del remate)

**Salida:** `art-inbox/hist-006/LAH/face-sereno.png` · **Adjuntar:** `art-inbox/hist-006/LAH/base.png` · **Prioridad:** C

```text
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: la expresión: una sonrisa serena y suave con la boca cerrada; los ojos se suavizan un poco.
La cabeza, el pelo, el cuello y la luz no se mueven.
Entrega una sola imagen, sin texto.
```

## Tabla de entrega

Carpeta de entrada: `art-inbox/hist-006/<carpeta>/`. Destinos en `public/assets/`.

| ID | Archivo en la bandeja | Destino | Comando de preproducción |
|---|---|---|---|
| F2 | `F2/full.png`, `l0.png`, `l1.png`, `l2.png` | `backgrounds/hist-006-iglesia-grande/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F2 public/assets/backgrounds/hist-006-iglesia-grande --size 1440x2560 --depths 0.3,1,1.3` |
| F1 | `F1/full.png`, `l0.png`, `l1.png`, `l2.png` | `backgrounds/hist-006-ciudad/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F1 public/assets/backgrounds/hist-006-ciudad --size 1440x2560 --depths 0.3,1,1.3` |
| F3 | `F3/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-006-cuarto/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F3 public/assets/backgrounds/hist-006-cuarto --size 1440x2560 --depths 0.4,1` |
| F4 | `F4/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-006-fiesta/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F4 public/assets/backgrounds/hist-006-fiesta --size 1440x2560 --depths 0.3,1` |
| F5 | `F5/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-006-hogar/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F5 public/assets/backgrounds/hist-006-hogar --size 1440x2560 --depths 0.4,1` |
| F6 | `F6/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-006-pueblo/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F6 public/assets/backgrounds/hist-006-pueblo --size 1440x2560 --depths 0.3,1` |
| F7 | `F7/full.png`, `l0.png`, `l1.png` | `backgrounds/hist-006-misa/` | `python tools/ismv_prep.py layers art-inbox/hist-006/F7 public/assets/backgrounds/hist-006-misa --size 1440x2560 --depths 0.5,1` |
| LJ | `LJ/base.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py key art-inbox/hist-006/LJ/base.png --out public/assets/characters/hist-006/lucia-joven` |
| LJK | `LJK/base.png` | `characters/hist-006/lucia-joven-k/` | `python tools/ismv_prep.py key art-inbox/hist-006/LJK/base.png --out public/assets/characters/hist-006/lucia-joven-k` |
| LA | `LA/base.png` | `characters/hist-006/lucia-adulta/` | `python tools/ismv_prep.py key art-inbox/hist-006/LA/base.png --out public/assets/characters/hist-006/lucia-adulta` |
| LJ-S1 | `LJ/sprite-s1.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJ/sprite-s1.png public/assets/characters/hist-006/lucia-joven/s1 --grid 2x2 --names mira,parpadeo,baja,triste` |
| LJ-S2 | `LJ/sprite-s2.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJ/sprite-s2.png public/assets/characters/hist-006/lucia-joven/s2 --grid 2x2 --names escucha,ojos,brazos,sonrisa` |
| LJ-S3 | `LJ/sprite-s3.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJ/sprite-s3.png public/assets/characters/hist-006/lucia-joven/s3 --grid 2x2 --names fuerza,mira,apaga,vacia` |
| LJ-S4 | `LJ/sprite-s4.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJ/sprite-s4.png public/assets/characters/hist-006/lucia-joven/s4 --grid 2x2 --names maleta,mira,aprieta,respira` |
| LJ-S5 | `LJ/sprite-s5.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJ/sprite-s5.png public/assets/characters/hist-006/lucia-joven/s5 --grid 2x2 --names camina,extiende,guarda,sigue` |
| LJ-S6 | `LJ/sprite-s6.png` | `characters/hist-006/lucia-joven/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJ/sprite-s6.png public/assets/characters/hist-006/lucia-joven/s6 --grid 3x2 --names abre,lee,humedece,llora,cabeza,cierra` |
| LJK-S1 | `LJK/sprite-s1.png` | `characters/hist-006/lucia-joven-k/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LJK/sprite-s1.png public/assets/characters/hist-006/lucia-joven-k/s1 --grid 2x2 --names ruega,llora,mira,paz` |
| LA-S1 | `LA/sprite-s1.png` | `characters/hist-006/lucia-adulta/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LA/sprite-s1.png public/assets/characters/hist-006/lucia-adulta/s1 --grid 2x2 --names serena,parpadeo,asiente,abierta` |
| LA-S2 | `LA/sprite-s2.png` | `characters/hist-006/lucia-adulta/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LA/sprite-s2.png public/assets/characters/hist-006/lucia-adulta/s2 --grid 2x2 --names pensativa,parpadeo,pecho,calma` |
| LA-S3 | `LA/sprite-s3.png` | `characters/hist-006/lucia-adulta/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/LA/sprite-s3.png public/assets/characters/hist-006/lucia-adulta/s3 --grid 2x2 --names lee,parpadeo,sonrie,ajusta` |
| CART | `PROPS/cart.png` | `props/hist-006/` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/cart.png --out public/assets/props/hist-006` |
| CARTILLA | `PROPS/cartilla.png` | `props/hist-006/` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/cartilla.png --out public/assets/props/hist-006` |
| BOLSO | `PROPS/bolso.png` | `props/hist-006/` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/bolso.png --out public/assets/props/hist-006` |
| TIA | `PROPS/tia.png` | `props/hist-006/` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/tia.png --out public/assets/props/hist-006` |
| EL-J | `PROPS/el-j.png` | `props/hist-006/` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/el-j.png --out public/assets/props/hist-006` |
| EL-M | `PROPS/el-m.png` | `props/hist-006/` | `python tools/ismv_prep.py key art-inbox/hist-006/PROPS/el-m.png --out public/assets/props/hist-006` |
| PUERTA | `PROPS/puerta.png` | `props/hist-006/puerta/` | `python tools/ismv_prep.py sprites art-inbox/hist-006/PROPS/puerta.png public/assets/props/hist-006/puerta --grid 2x2 --names cerrada,rendija,medio,abierta` |
| BODA | `PROPS/boda.png` | `concepts/testimonios/hist-006/` | Sin preproducción: ilustración completa, sin croma |
| COVER | `COVER/cover-guia.png` | `concepts/testimonios/hist-006/` | Guía; la portada final se compone en Remotion |
| LAH y sus ediciones (Fase 7) | `LAH/base.png`, `blink.png`, `mouth-*.png`, `face-sereno.png` | `characters/hist-006/lucia-narradora/` | `python tools/ismv_prep.py set art-inbox/hist-006/LAH public/assets/characters/hist-006/lucia-narradora --prefix lucia-narradora` (base, parches de boca y de parpadeo, `*.set.json` y hoja de QA; las bocas con `regions` limitadas a la boca y la mandíbula, como en HIST-007) |
| APP-1 | `APP/lectura-ezequiel-36.png` | `brand/app-screens/` | Sin preproducción: captura completa, sin croma |
| APP-2 | `APP/guia-ezequiel-36.png` (opcional) | `brand/app-screens/` | Sin preproducción: captura completa, sin croma |

Cuando lleguen las imágenes, el siguiente paso es `$ismv-preproduccion HIST-006`.
