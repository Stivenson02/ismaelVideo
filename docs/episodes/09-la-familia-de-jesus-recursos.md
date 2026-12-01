# HIST-009 — Recursos (checklist v1)

**Historia:** [`09-la-familia-de-jesus.md`](09-la-familia-de-jesus.md), guion v1 `script-approved` (2026-11-25). **Prompts:** [`09-la-familia-de-jesus-prompts.md`](09-la-familia-de-jesus-prompts.md). **Voz:** [`09-la-familia-de-jesus-voz.md`](09-la-familia-de-jesus-voz.md).
**Etapa:** preproducción (2026-11-27). Artes A y B aprobados por la persona (2026-11-27) y procesados en `public/assets/`; las piezas procesadas están en `review` hasta que la persona vea el QA ([`09-la-familia-de-jesus-preproduccion.md`](09-la-familia-de-jesus-preproduccion.md)). Ninguna está en `final`.
**Objetivo de entrega:** Eco (Reel de Instagram y Short de YouTube) para diciembre. Este checklist dice qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): base por personaje, una hoja de sprites por gesto y fondos separados por edición de la escena completa. Dirección bíblica de [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md); el gancho y el bucle llevan la excepción moderna solo en sus piezas.

**Dependencia con HIST-010:** José, María y el niño se comparten con HIST-010 (`10-jose.md`), y **el lote de HIST-010 es dueño de sus bases**. Este lote no genera bases de ellos: adjunta `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` y, si existe, `art-inbox/hist-010/NINO/base.png`. Por eso **el lote de HIST-009 se genera después del de HIST-010** (ver la sección para el agente en el documento de prompts).

---

## 1. Desglose por plano

Tiempos estimados. El texto aprobado tiene **122 palabras y 664 caracteres**: a 155–165 ppm son **~44–47 s de voz**, algo más que los ~41–43 s que estimó el guion. Se mide con los audios reales; si sobra, se aplican los recortes aprobados (ver el guion de voz). Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Tramo | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|---|
| G1 | 0–4 s | 1. Gancho moderno | L01 | Manos con un celular frente a un árbol de Navidad. En la pantalla, la foto familiar; el marco de recorte (Remotion) se cierra y deja fuera al primo del borde. Título **¿A quién recortaste?** | Push-in lento 1,00 → 1,12 | **FN** sala con árbol (capa única, desenfoque en Remotion), **MANOS** base + hoja **MANOS-S1** (el pulgar arrastra la esquina), **FOTO** dentro de la pantalla; interfaz de recorte en Remotion | **Match cut:** el marco blanco del recorte → el borde del pergamino |
| P2 | 4–8 s | 2. Puente | L02 | El pergamino se desenrolla de arriba abajo; aparece el árbol con los medallones vacíos, que se encienden uno a uno. Texto **Mateo 1**. | Fijo, leve push-in | **ARBOL** + **ROLLO** (la vara que baja con la máscara de revelado); brillo de medallones en Remotion | Movimiento continuo |
| P3 | 8–11 s | 3. Conflicto | L03 | Recorrido rápido por la lista; cuatro medallones brillan distinto (color de acento). | Tilt de abajo arriba (~700 px) | **ARBOL**; luz en Remotion | **Push-in a un medallón** que se abre como iris al retrato |
| P4a | 11–14 s | 4. Giro 1 | L04 | Tamar, ropa de viuda con el manto sobre la cabeza, en la casa de su padre; parpadeo. Nombre **Tamar** escrito. | Push-in lento | **F2** casa (HIST-004) + **Tamar** base (HIST-004) + **TAMAR-BLINK** (B; en el animatic, cuadros `tamar-house`) | Corte rítmico |
| P4b | 14–18 s | 4. Giro 1 | L05 | Rahab ante la muralla de Jericó, sostiene el cordón escarlata; mira a la llanura y luego a cámara. **Rahab**. | Tilt corto de la ventana a Rahab | **FJ** muralla (full; capas en B) + **RAHAB** base + hoja **RAHAB-S1** | Corte rítmico |
| P4c | 18–21 s | 4. Giro 1 | L06 | Rut en el campo de cebada, con un manojo de espigas; levanta la mirada. **Rut**. | Paneo lateral corto | **FC** campo (full; capas en B) + **RUT** base + hoja **RUT-S1** | Corte de vuelta al árbol |
| P5a | 21–24 s | 5. Giro 2 | L07 + L08 | Un medallón que se queda vacío y oscuro; debajo, **«la que fue mujer de Urías»** · Mt 1:6. | Fijo | **ARBOL**; texto en Remotion | Corte; la música baja |
| P5b | 24–27 s | 5. Giro 2 | L09 | David de espaldas, cabizbajo, en la azotea del palacio al atardecer. **Sin Betsabé ni ninguna figura en la ciudad.** | Push-in muy lento | **FA** azotea (full; capas en B) + **DAVID** base (pose sostenida + respiración) | Corte a silencio breve |
| P6a | 27–30 s | 6. Revelación | L10 + L11 | Todos los medallones encendidos; la cámara sube a la copa. | Tilt hacia arriba + push-in | **ARBOL** | **Push-in al medallón de la copa**, que se abre como iris |
| P6b | 30–35 s | 6. Revelación | L12 | José y María con el niño, luz cálida que crece. Mt 1:16. | Push-in lento | **JM** base + hoja **JM-S1**; fondo **FNAC** (B; en el animatic, resplandor cálido de Remotion) | **Disolvencia corta (8–10 cuadros)** a la foto: dos encuadres de grupo, sin caras superpuestas en el mismo sitio |
| P7 | 35–43 s | 7. Remate + bucle | L13 | El celular: el pulgar deshace el recorte y el primo vuelve a la foto. Frase remate escrita. Sting de ~1 s sobre el plano. | Pull-out leve | **FN**, **MANOS-S1** (cuadros 4 → 2 → 1), **FOTO** completa; símbolo de Ismael | Sting integrado; el bucle empalma con G1 |

**Reutilización:**
- La escena moderna (FN + MANOS + FOTO) abre y cierra el video: es la base del bucle. La FOTO completa del remate es la misma imagen que se recorta en el gancho.
- **ARBOL** sostiene cuatro planos (P2, P3, P5a, P6a). Un solo recurso resuelve la genealogía: los nombres, el brillo de cada medallón y el medallón vacío se componen en Remotion.
- **Tamar** sale entera de HIST-004 (base, fondo F2 y, para el animatic, los cuadros de `tamar-house`).
- **Judá** no aparece: el guion lo menciona solo como «su suegro» y el retrato de Tamar basta. Sus piezas quedan `no requerido`.
- **José, María y el niño** usan las bases de HIST-010; aquí solo se genera el grupo en la pose de este plano.

---

## 2. Fichas de personaje

Copiar **sin cambios** en cada prompt donde aparezca el personaje. Son decisiones de arte: el texto bíblico no describe su aspecto. Ninguna ficha usa el verde del croma (`#00FF00`).

- **Tamar** (HIST-004, ya existe): mujer adulta joven de unos 20–25 años, piel morena oliva, ojos oscuros y expresivos, cabello negro recogido. Ropa de viuda: túnica sencilla gris pardo y manto azul índigo muy apagado. Gesto digno y contenido, nunca sensualizado. *No se usa la variante velada terracota*: remite al encuentro del camino (Gn 38:14) y en el árbol familiar conviene la viuda digna.
- **Rahab:** mujer adulta de unos 30 años, de Jericó, piel morena cálida, ojos oscuros firmes y cejas definidas, cabello negro ondulado recogido bajo un pañuelo azul pizarra apagado; túnica larga de manga larga color ocre azafrán, cerrada hasta el cuello, con faja marrón tierra y manto marrón tierra sobre los hombros; una pulsera sencilla de cobre. Vestida con modestia, gesto digno y decidido, nunca sensualizada. **Objeto:** un cordón trenzado color escarlata intenso (Jos 2:18, 21).
- **Rut:** mujer joven de unos 20–25 años, moabita, piel morena clara cálida, rostro redondeado y amable, ojos castaños, cabello castaño oscuro en una trenza larga que asoma bajo un pañuelo color arena; túnica sencilla color rojo teja apagado con faja beige y las mangas recogidas para trabajar. Gesto sereno y humilde, con dignidad. **Objeto:** un manojo de espigas de cebada doradas.
- **David:** rey de Israel, hombre adulto de unos 50 años, visto de espaldas: cabello castaño oscuro con canas, ondulado hasta la nuca, corona sencilla y fina de oro sin piedras; túnica larga color púrpura apagado y manto azul profundo con un borde dorado sencillo que cae de los hombros. Hombros caídos y cabeza inclinada hacia abajo. **No se le ve la cara.**
- **José** (ficha fija compartida con HIST-010): hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.
- **María** (ficha fija compartida con HIST-010): mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.
- **El niño** (ficha fija compartida con HIST-010): recién nacido envuelto en pañales de lino color crema.
- **Manos de hoy (gancho y remate):** manos de una persona adulta joven, piel morena clara, uñas cortas sin pintar, puños de un suéter tejido color vino apagado; celular de carcasa gris oscuro lisa, sin logotipo.
- **Familia de la foto (gancho y remate):** familia latina de hoy, personajes inventados con cara, que no se parecen a nadie real: una abuela de cabello canoso corto y cárdigan mostaza, sentada al centro; un padre de unos 40 años con barba corta y suéter azul marino; una madre de cabello castaño oscuro ondulado y suéter rojo vino; una niña de unos 7 años con dos trenzas y vestido rojo de cuello blanco; un niño de unos 10 años con suéter gris claro. **El primo:** joven de unos 25–30 años, delgado, cabello negro corto, barba de pocos días, chaqueta de mezclilla sobre una camiseta gris, sonrisa tímida, las manos en los bolsillos, de pie en el borde derecho, un poco apartado. Nada en su ropa ni en su gesto lo señala: el guion no dice por qué se le recorta, y la imagen tampoco.

**Personajes que no se dibujan:** **Betsabé («la que fue mujer de Urías») no se muestra** (decisión del guion): su lugar es un medallón vacío con el texto de Mt 1:6. Tampoco Urías, Booz, Judá, Mateo ni nadie de 2 Samuel 11. Nada de 2 S 11 en imagen: la azotea de David no muestra ninguna casa con gente ni a nadie bañándose; él mira al suelo, no a la ciudad.

---

## 3. Inventario y estado

| ID | Recurso | Ruta propuesta | Existe | Estado | Prioridad | Nota |
|---|---|---|---|---|---|---|
| FN | Sala de hoy de noche con árbol de Navidad (capa única opaca) | `public/assets/backgrounds/hist-009-sala-navidad/` | Sí | `animatic` | A | Excepción moderna. Se desenfoca en Remotion detrás de las manos. Procesado 2026-11-27 (placa 1224 × 2176). |
| MANOS | Manos con celular: base + hoja MANOS-S1 (4 cuadros: reposo, toca la esquina, arrastra, pulgar arriba) | `public/assets/characters/hist-009/manos/` | Sí | `animatic` | A | La pantalla queda transparente: la FOTO va debajo y el pulgar encima. Hoja en `manos/s1/` (512 × 768 por cuadro). |
| FOTO | Foto familiar ilustrada (1:1) con el primo al borde | `public/assets/props/hist-009/foto-familiar.png` | Sí | `animatic` | A | Arte opaco. El recorte y el «deshacer» son máscaras en Remotion sobre la misma imagen. Línea de recorte propuesta: x = 980 de 1254. |
| UI | Marco de recorte, esquinas, botón de deshacer | Composición en Remotion | — | `no requerido` como arte | — | Sin marcas de apps reales. |
| ARBOL | Pergamino con árbol familiar y ~15 medallones vacíos + uno mayor en la copa, sin letras | `public/assets/backgrounds/hist-009-arbol/` | Sí | `animatic` | A | Recurso central de la genealogía. Placa 1530 × 2720; centros y radios de los 15 medallones en la preproducción §3. |
| ROLLO | Vara con el pergamino enrollado | `public/assets/props/hist-009/rollo.png` | Sí | `animatic` | B | Acompaña el desenrollado. En el animatic, la máscara de revelado sola. |
| T-BASE | Tamar medio cuerpo, ropa de viuda | `public/assets/characters/tamar/tamar-half-body-base.png` (1024 × 1536, RGBA) | Sí | `animatic` | — | Revisada: manto índigo sobre la cabeza (lee como velo), mirada serena, mismo estilo de la serie. **No se pide nueva.** |
| T-HOUSE | Tamar: cuadros espera / espera-blink | `public/assets/characters/tamar/tamar-house/` (418 × 627) | Sí | `animatic` | — | Sirven para el parpadeo del animatic; a pantalla completa quedan blandos. |
| TAMAR-BLINK | Parpadeo de Tamar como edición de la base de HIST-004, a resolución completa | `public/assets/characters/tamar/tamar-portrait/` | Sí | `animatic` | B | Edición de `art-inbox/hist-004/TAMAR/base.png`. Base + parche `blink` a 1024 × 1536; se propone usarla ya en el animatic. |
| F2 | Casa del padre de Tamar, 2 capas | `public/assets/backgrounds/tamar-father-house/` (1400 × 2100) | Sí | `animatic` | — | Cubre un push-in lento de 1,0 a ~1,08. De día; se calienta con gradación. |
| J-* | Judá (bases y hojas) | `public/assets/characters/judah/` | Sí | `no requerido` | — | El guion no lo muestra. |
| T-VEIL / T-SEATED | Tamar velada (terracota) | `public/assets/characters/tamar/tamar-veil/`, `tamar-veiled-seated.png` | Sí | `no requerido` | — | Ver ficha de Tamar. |
| RAHAB | Rahab: base + hoja RAHAB-S1 (4 cuadros) | `public/assets/characters/hist-009/rahab/` | Sí | `animatic` | A | Con el cordón escarlata en las manos. Hoja en `rahab/s1/`. |
| FJ | Muralla de Jericó al atardecer: full + l0 + l1 | `public/assets/backgrounds/hist-009-jerico/` | Sí | `animatic` | A (full) · B (capas) | Capas `l0`/`l1` procesadas (1368 × 2432); `l1` incluye el suelo del primer término, sin huecos. |
| RUT | Rut: base + hoja RUT-S1 (4 cuadros) | `public/assets/characters/hist-009/rut/` | Sí | `animatic` | A | Con el manojo de espigas. Hoja en `rut/s1/`. |
| FC | Campo de cebada al atardecer: full + l0 + l1 | `public/assets/backgrounds/hist-009-campo-cebada/` | Sí | `animatic` | A (full) · B (capas) | Capas procesadas (1512 × 2016); paneo de 300 px sin huecos. |
| DAVID | David de espaldas, cabizbajo (base, pose sostenida) | `public/assets/characters/hist-009/david/` | Sí | `animatic` | A | Sin hoja: respiración y cámara. |
| FA | Azotea del palacio al atardecer: full + l0 + l1 | `public/assets/backgrounds/hist-009-azotea/` | Sí | `animatic` | A (full) · B (capas) | Ciudad sin figuras. Capas procesadas (1224 × 2176); muro residual a la izquierda: solo tilt vertical, sin paneo en X. |
| JM | José y María con el niño: base de grupo + hoja JM-S1 (4 cuadros) | `public/assets/characters/hist-009/jose-maria/` | Sí | `animatic` | A | Generado con las bases de HIST-010. Hoja en `jose-maria/s1/`. |
| FNAC | Interior humilde de Belén de noche (capa única) | `public/assets/backgrounds/hist-009-belen-noche/` | Sí | `animatic` | B | Placa 1224 × 2176; se propone usarla ya en el animatic. |
| COVER | Portada vertical (imagen guía) | `public/assets/concepts/episodes/la-familia-de-jesus/cover-guide.png` | No | `idea` | C | Título y símbolo se componen después (Remotion `Still`). |
| VOZ | 13 audios de Fish + tiempos | `public/assets/audio/narration/09-familia-L01-gancho.mp3` … `-L13-remate.mp3` | Sí | `animatic` | A | Joss, 2026-11-27. 13 `.words.json`; 36,9 s de habla, 40,7 s con silencios; Reel de 46,3 s con sting. Falta registrar modelo y plan de Fish. |
| MUS | Cama musical | `public/assets/audio/music/m15-nostalgia-autumn-memory-165948.mp3` (alternativa `m06-esperanza-melodic-piano.mp3`) | Sí | `animatic` | B | Ya registradas en `docs/youtube/MUSICA.md`. Baja en el tramo 5, sube en la revelación. Decide la persona. |
| SFX | Efectos | `public/assets/audio/sfx/terceros/` (`s13-*`, `s12-golpe-corto-suave`, `s21-*`, `s22-campanita`/`cascabeles`, `s18-sincopa-suave`) | Sí | `animatic` | B | Registrados con licencia en `docs/youtube/MUSICA.md` §10–§11; no se han escuchado. Uso por plano en la preproducción §7. |
| STING | Sting de marca de ~1 s | derivado de `sfx/mixkit-orchestral-happy-prompt-636.wav` | Original sí | `disponible` | A | Igual que en los Ecos anteriores. |
| LOGO | Símbolo claro de Ismael | `public/assets/brand/ismael-symbol-light-variant.png` | Sí | `final` | A | Sting. |
| TXT | Título, nombres, citas, referencias y frase remate | Composición | — | `no requerido` como arte | — | Ningún texto dentro del arte. |

**Para el animatic:** prioridad A + voz (más Tamar de HIST-004, F2 y los cuadros `tamar-house`). **Para el video final:** además la prioridad B (capas de FJ, FC y FA; TAMAR-BLINK; ROLLO; FNAC), música y efectos con licencia, y las hojas ampliadas ×2.

---

## 4. Tamaño de los fondos

Estimación conservadora de SPIKE-001: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1` (los planos solo acercan desde zoom 1). Todas las capas de un fondo comparten lienzo y coordenadas.

| Fondo | Recorrido previsto | Capas (p) | Mínimo | Se pide | Lienzo final (`--size`) |
|---|---|---|---|---|---|
| FN Sala | Push-in 1,00 → 1,12 (G1) y pull-out leve (P7) | capa única (0,5) | 1176 × 2016 | 9:16 | **1224 × 2176** |
| ARBOL | Tilt de ~700 px en Y (P3, P6a) y push-in a un medallón hasta ×2 | capa única (1,0) | 1176 × 2716 | 9:16, ampliado ×2 si se puede | **1530 × 2720** |
| FJ Jericó | Tilt de ~400 px en Y + push-in 1,0 → 1,1 | l0 cielo y llanura (0,3) · l1 muralla (1,0) | 1176 × 2416 | 9:16 | **1368 × 2432** |
| FC Campo | Paneo de ~300 px en X | l0 cielo, colinas y aldea (0,3) · l1 campo (1,0) | 1476 × 2016 | 3:4 | **1512 × 2016** |
| FA Azotea | Tilt de ~150 px + push-in 1,0 → 1,1 | l0 cielo y ciudad (0,3) · l1 azotea y parapeto (1,0) | 1176 × 2166 | 9:16 | **1224 × 2176** |
| FNAC Belén | Push-in 1,0 → 1,08 | capa única (1,0) | 1176 × 2016 | 9:16 | **1224 × 2176** |
| F2 Casa (existe) | Push-in 1,0 → 1,08 | l0 (0,5) · l1 (1,0) | 1176 × 2016 | — | 1400 × 2100 (ya procesado) |

- **ARBOL:** el push-in final a ×2 sobre un medallón ablandaría el arte. Se cubre con el iris: el medallón se abre al retrato antes de llegar al zoom máximo. Por eso conviene ampliar ×2 en el generador. Las posiciones de los medallones (centro y radio) se miden en preproducción y van al plan.
- Las capas se piden como ediciones de la escena completa. Las zonas transparentes de l1 van en verde `#00FF00`, salvo FC, que va en magenta `#FF00FF`.
- Si el generador entrega menos de la mitad del lienzo final, se amplía con calidad o se regenera.

---

## 5. Personajes animados: hojas

| Hoja | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|
| MANOS `sprite-s1` | 2 × 2, 2:3 | reposo → toca-esquina → arrastra → pulgar-arriba | G1 (1 → 2 → 3), P7 (4 → 2 → 1) |
| RAHAB `sprite-s1` | 2 × 2, 2:3 | lejos → lejos-blink → camara → camara-blink | P4b |
| RUT `sprite-s1` | 2 × 2, 2:3 | espigas → sube → camara → camara-blink | P4c |
| JM `sprite-s1` | 2 × 2, 2:3 | miran-nino → parpadeo → se-miran → sonrien | P6b |
| Tamar (existente) | base + `tamar-house` espera / espera-blink; en el final, base + TAMAR-BLINK | P4a |
| DAVID | sin hoja: pose sostenida, respiración y cámara | P5b |

- Los retratos se ven grandes (medio cuerpo a pantalla completa): **ampliar las hojas ×2** en el generador. Una hoja 2 × 2 de 1024 × 1536 da cuadros de 512 × 768.
- Ningún personaje mueve la boca: hay una sola voz narradora y ningún personaje habla.
- La luz no cambia dentro de una hoja; el atardecer y la luz cálida que crece se agregan en la animación.

---

## 6. Prompts

Están todos en [`09-la-familia-de-jesus-prompts.md`](09-la-familia-de-jesus-prompts.md): **25 imágenes** (15 A, 9 B, 1 C), con la lista de generación y la tabla de entrega. Ese documento es la única fuente; este checklist no los repite.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):
- **G1 → P2:** match cut: el marco de recorte se vuelve el borde del pergamino (mismo rectángulo, misma escala).
- **P2 → P3:** movimiento continuo sobre el mismo pergamino.
- **P3 → P4a:** push-in a un medallón que se abre como iris (máscara circular en Remotion) y descubre el retrato.
- **P4a → P4b → P4c:** cortes rítmicos, uno por nombre, con un acento de sonido.
- **P4c → P5a:** corte de vuelta al árbol (el medallón vacío).
- **P5a → P5b:** corte; la música baja.
- **P5b → P6a:** silencio breve y corte al árbol encendido.
- **P6a → P6b:** push-in al medallón de la copa e iris.
- **P6b → P7:** disolvencia corta (8–10 cuadros). Los dos son encuadres de grupo, pero las caras no caen en el mismo lugar: revisar el cuadro medio para que no aparezca una cara fantasma; si pasa, corte directo.
- **P7:** sting integrado sobre el plano, sin dip a negro; el bucle empalma con G1.

---

## 8. Bloqueos y decisiones para la persona

1. **Orden de los lotes:** el lote de HIST-009 se genera **después** del de HIST-010. Sin `art-inbox/hist-010/JOSE/base.png` y `MARIA/base.png`, las filas JM, JM-S1 y COVER quedan bloqueadas (el agente las salta y lo anota). `NINO/base.png` es opcional: si HIST-010 no la tiene, el niño se dibuja con su ficha.
2. **Tamar:** se reutiliza sin generar nada nuevo para el animatic. Para el video final se propone una sola edición (TAMAR-BLINK, prioridad B).
3. **Duración:** 664 caracteres dan ~44–47 s de voz, algo más que lo estimado en el guion. Se decide con los audios medidos; los recortes ya aprobados están en el guion de voz.
4. **Voz:** una sola voz narradora, también para las dos citas. Se sugiere **Joss** (la de HIST-004) por continuidad; lo decide la persona. Registrar voz, fecha, plan y derechos.
5. **Música y efectos:** elegir pistas con licencia y registrarlas.
6. **Bucle:** el primo vuelve a la foto con «deshacer». La imagen no explica por qué se le recortó, para que no se lea como acusación a nadie.

**Siguiente paso:** la persona revisa el QA y las decisiones de [`09-la-familia-de-jesus-preproduccion.md`](09-la-familia-de-jesus-preproduccion.md) §4; con las piezas aprobadas, `$ismv-preparar HIST-009`.
