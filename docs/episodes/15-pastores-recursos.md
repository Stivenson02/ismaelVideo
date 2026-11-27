# HIST-015 — Recursos (checklist v1)

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Historia:** [`15-pastores.md`](15-pastores.md), guion v1 en `script-draft` (2026-11-27), **pendiente de aprobación de la persona**. **Prompts:** [`15-pastores-prompts.md`](15-pastores-prompts.md) · **Voz:** [`15-pastores-voz.md`](15-pastores-voz.md).
**Etapa:** recursos (2026-11-27), preparados sobre el guion en borrador porque la persona pidió hoy historias y recursos de una vez para generar arte y voz enseguida. Si cambia el guion, se ajusta este checklist antes de generar. Nada de este episodio existe todavía salvo lo que se reutiliza; ninguna pieza está aprobada.
**Objetivo de entrega:** Eco (Reel de Instagram y Short de YouTube), viernes 11 de diciembre de 2026, 5:00 p. m. Este checklist dice qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B, con hojas ampliadas ×2) y la publicación (C).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): una base por personaje, una hoja de sprites por movimiento, fondos por escena completa + capas editadas, croma liso y preproducción con `tools/ismv_prep.py`. Dirección en [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md). Modo narrador: una sola voz, nadie habla en cuadro.

---

## 1. Desglose por plano

Tiempos estimados con la voz de [`15-pastores-voz.md`](15-pastores-voz.md) (111 palabras; entre ~175 ppm como HIST-004 y ~215 ppm como Joss en HIST-008, con ~0,3 s entre audios); se ajustan con los `.words.json` reales. Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Audio | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| M1 | 0–3,5 s | L01 | Portería de hoy, de noche. Por la ventana, edificios con ventanas encendidas, luces de Navidad y fuegos artificiales lejanos. El vigilante, sentado tras el escritorio, mira el reloj (0–1,2 s) y luego afuera (1,2–2,5 s); sonrisa cansada. Push-in al pastorcito de pesebre que está sobre el escritorio (2,5–3,5 s). Título **«Navidad en turno de noche»** (0–3 s). | Push-in 1,0 → 1,25 hacia el escritorio (~120 px X, ~80 px Y) | **FV** (full + l2 escritorio), **VIG** + **VIG-S1**, figura del pastor de **FIG** (HIST-010) | **Match cut:** el pastorcito → el pastor real del campo (mismo punto y escala) |
| P2 | 3,5–6,5 s | L02 | El campo cerca de Belén, de noche: pasto seco, rocas, un redil bajo de piedra, ovejas dormidas, una fogata pequeña; al fondo, las luces del pueblo en la colina. Los tres pastores junto al fuego, pequeños en el cuadro. Texto **«Lucas 2»**. | Pull-out leve 1,15 → 1,0 | **FC** (full; B: l0, l1), **PAST** base | Corte |
| P3 | 6,5–9 s | L03 | Los tres pastores de medio cuerpo, cuidando el rebaño junto al fuego. | Fijo, push-in leve | **FC**, **PAST-S1** cuadros 1–2 | Corte por luz |
| P4 | 9–12,5 s | L04 | Una luz cálida baja del cielo y envuelve el campo; los pastores alzan la vista y retroceden con temor. Tilt hacia arriba: la presencia del ángel, solo luz. | Tilt hacia el cielo (~500 px Y) | **FC** (gradación de luz), **PAST-S1** cuadros 3–4, **ANG** (mezcla «screen»), resplandor animado en Remotion | La luz llena el cuadro |
| P5 | 12,5–18 s | L05 + **L06 cita Lc 2:10-11** | El ángel en lo alto; abajo, los pastores bañados en luz pasan del miedo al asombro. Texto **Lc 2:10-11**. | Fijo, leve push-in hacia los pastores | **FC**, **ANG**, **PAST-S2** cuadros 1–2 | Corte al inserto |
| P6 | 18–20,5 s | L07 | Inserto: el pesebre de piedra con el niño en pañales, a la luz de la lámpara del nicho. | Push-in 1,0 → 1,35 hacia el pesebre | **BELEN-N** (interior de HIST-009 editado con el niño) | Corte |
| P7 | 20,5–24,5 s | L08 + **L09 cita Lc 2:14** | El cielo se llena de luces que suben como un coro, sin figuras; los pastores miran arriba, asombrados y alegres. Texto **Lc 2:14**. | Tilt del cielo a los pastores | **FC** (l0 sola si existe, o full con gradación), **HUESTES** (B; en el animatic, partículas de luz en Remotion), **PAST-S2** cuadros 3–4 | Las luces se apagan y el cielo vuelve a la noche (2:15) → corte |
| P8 | 24,5–27 s | L10 («No lo dejaron para mañana: fueron apresuradamente») | Los tres van deprisa por el campo, de perfil, hacia las luces de Belén. | Paneo lateral ~400 px, siguiendo al grupo | **FC**, **PASTL** (base con balanceo; B: **PASTL-S1** pasos) | Corte al interior |
| P9 | 27–30 s | L10 («y hallaron a María, a José y al niño») | El interior de Belén: el niño en el pesebre; María y José arrodillados a su lado; los pastores, de rodillas en primer plano, de espaldas en tres cuartos. | Fijo, leve pull-out | **BELEN-N**, **JMP** (B: **JMP-S1**), **PASTA** | Corte |
| P10 | 30–32,5 s | L11 («Lo contaron a todos,») | Una calle del pueblo al amanecer: vecinos que escuchan y se maravillan. | Paneo corto ~150 px | **CALLE** (= `F1/l0.png` de HIST-010), **PUEBLO-M** | Corte |
| P11 | 32,5–35 s | L11 («y volvieron glorificando a Dios.») | El campo al amanecer: los pastores vuelven alegres, alabando, con los brazos y los cayados en alto. | Push-in leve | **FC** (gradación de amanecer), **PAST-S3** | Corte motivado por la luz del amanecer |
| M2 | 35–40 s | L12 + sting | La portería, con el cielo que empieza a aclarar: el vigilante mira el pastorcito, sonríe y mira por la ventana. Frase remate escrita **«La mejor noticia no esperó a que terminara tu turno.»** Sting de ~1 s sobre el último plano. | Pull-out leve desde el escritorio | **FV** (gradación de madrugada), **VIG-S2**, figura del pastor, símbolo de Ismael | Sting integrado; el bucle empalma con M1 |

**Reutilización:**
- La **portería** (FV + VIG + pastorcito) abre y cierra el video: eso hace el bucle.
- El **campo FC** da siete planos (P2, P3, P4, P5, P7, P8, P11); noche, luz del ángel y amanecer se resuelven con gradación.
- El **interior BELEN-N** da P6 (inserto del pesebre) y P9 (el hallazgo).
- El **pastorcito** es la figura del pastor del pesebre de mesa de HIST-010 (`FIG`), ya aprobada: sirve para el match cut con el campo.

---

## 2. Fichas de personaje

Son decisiones de arte; el texto bíblico no describe a nadie. Se copian **sin cambios** en cada prompt donde aparece el personaje.

### Fichas compartidas (de HIST-010, copiadas literalmente de [`10-jose-recursos.md`](10-jose-recursos.md#2-fichas-de-personaje))

- «José: hombre joven de unos 25 años, piel morena oliva, cabello castaño oscuro corto y rizado, barba corta y cuidada, cejas pobladas, mirada tranquila; túnica de lino color arena con faja marrón y manto corto azul grisáceo apagado; manos fuertes de carpintero; sandalias.»
- «María: mujer muy joven, rostro ovalado y sereno, ojos castaños grandes, piel morena clara, cabello oscuro recogido bajo un velo color crema; túnica azul índigo apagado con borde ocre; sandalias.»
- «El niño: recién nacido envuelto en pañales de lino color crema.»

**Bases adjuntas (de HIST-010, aprobadas el 2026-11-26):** `art-inbox/hist-010/JOSE/base.png`, `art-inbox/hist-010/MARIA/base.png` y `art-inbox/hist-010/JMN/base.png` (José y María con el niño). HIST-015 no genera bases propias de ellos: solo una composición nueva (JMP, arrodillados junto al pesebre) que adjunta las tres. Si la persona rechaza una base de HIST-010, cambia también aquí.

### Fichas de este episodio

- **Los pastores (PAST):** tres hombres inventados, sin nombre (Lucas no dice cuántos eran ni cómo se llamaban), con caras claras y nunca en silueta, que no se parecen a los vecinos de HIST-010 ni a otros personajes de los Ecos:
  - «Pastor mayor: hombre de unos 65 años, piel morena curtida, barba blanca larga y rala, cabeza cubierta con una capucha de lana gris pizarra, ojos pequeños y arrugas marcadas; túnica parda oscura y un cayado nudoso.»
  - «Pastor principal: hombre de unos 35 años, piel morena oliva, cabello negro ondulado hasta la nuca, barba negra corta, nariz recta; túnica parda, manto de lana color crudo sobre los hombros y cayado de madera clara.» (Repite los colores del pastor del pesebre de mesa de HIST-010 para el match cut.)
  - «Pastor joven: muchacho de unos 16 años, delgado, piel morena clara, sin barba, cabello negro rizado atado con un cordón, ojos grandes y despiertos; túnica corta color ocre apagado con faja de cuerda y una bolsa de cuero al costado.»
- **El vigilante (VIG):** «hombre de unos 50 años, piel trigueña, cabello negro corto con canas en las sienes, bigote canoso, cejas gruesas, gesto cansado y amable; chaqueta de trabajo azul marino lisa, sin logotipos, insignias ni letras, sobre una camisa gris clara; reloj de pulsera sencillo.» Persona inventada, anónima.
- **El ángel del Señor (ANG):** «ser santo representado solo como una presencia luminosa: una silueta alta de luz cálida blanca y dorada, de bordes que se deshacen en resplandor, sin rostro definido, sin alas, sin halo y sin figura humana detallada.» Lucas no le da nombre. **No es el Gabriel de HIST-014** (Lucas 1 lo nombra; Lucas 2 no): se diseña aparte, pero con el mismo criterio de luz para que diciembre se vea coherente. Si la persona prefiere una sola presencia para todos los ángeles de diciembre (HIST-010, HIST-014 y HIST-015), se elige una y se reutiliza.
- **La multitud de las huestes celestiales (HUESTES):** **luz y presencia, no una multitud de figuras aladas**: el cielo nocturno se llena de decenas de destellos cálidos que suben en bandas, como un coro. Decisión de arte para aprobar (`DIRECCION-VISUAL.md`, «Seres celestiales»: no usar alas ni figura humana como solución automática).
- **Los vecinos (PUEBLO-M):** son los cinco vecinos de HIST-010 (`art-inbox/hist-010/PUEBLO/base.png`, aprobados), con otra expresión: escuchan y se maravillan (2:18). Allí eran de Nazaret; aquí se usan como gente del pueblo, sin decir de dónde.

---

## 3. Inventario y estado

Biblioteca revisada el 2026-11-27. Carpetas y nombres exactos: [tabla de entrega](15-pastores-prompts.md#tabla-de-entrega-preproducción).

| ID | Recurso | Ruta en `public/assets/` | Existe | Estado | Prioridad y nota |
|---|---|---|---|---|---|
| VIG | Vigilante (base, medio cuerpo sentado) + hojas **S1** y **S2** | `characters/hist-015/vigilante/` (`s1/`, `s2/`) | No | `idea` | **A.** |
| PAST | Los tres pastores (base de grupo, medio cuerpo) + hojas **S1** temor, **S2** asombro, **S3** alaban | `characters/hist-015/pastores/` (`s1/`, `s2/`, `s3/`) | No | `idea` | **A.** |
| PASTL | Los pastores de perfil, caminando deprisa + hoja **S1** pasos | `characters/hist-015/pastores/camino/` (`s1/`) | No | `idea` | Base **A**; hoja **B** (en el animatic, base con balanceo y paneo). |
| PASTA | Los pastores arrodillados, de espaldas en tres cuartos | `characters/hist-015/pastores/` | No | `idea` | **A.** |
| JMP | María y José arrodillados junto al pesebre (sin pesebre dibujado) + hoja **S1** | `characters/hist-015/jose-maria-pesebre/` (`s1/`) | No | `idea` | Base **A** (adjunta las bases de HIST-010); hoja **B**. |
| JOSE · MARIA · JMN | Bases de HIST-010 | `art-inbox/hist-010/…` (sin procesar aún en `public/assets/`) | Sí | `disponible` como referencia (aprobadas 2026-11-26) | Solo se adjuntan; no se generan de nuevo. |
| ANG | Ángel del Señor, presencia de luz sobre negro | `characters/angel/angel-luz-hist-015.png` | No | `idea` | **A.** Se compone como luz («screen»), sin recorte. |
| ANGEL-ref | Mensajero a contraluz (HIST-001) | `characters/angel/angel-warm-backlit-silhouette.png` | Sí | `disponible` (solo placeholder) | Más detallado que lo pedido; solo como placeholder desenfocado si ANG no llega. |
| HUESTES | Cielo lleno de luces (sin figuras), sobre negro | `characters/angel/huestes-luz-hist-015.png` | No | `idea` | **B.** En el animatic, partículas de luz en Remotion. |
| FV | Portería de hoy: full + l0 (exterior por la ventana) + l1 (caseta) + l2 (escritorio) | `backgrounds/hist-015-porteria/` | No | `idea` | full y l2 **A**; l0 y l1 **B**. Única escena con excepción moderna. |
| FC | Campo de pastores de noche: full + l0 (cielo, colinas y Belén lejano) + l1 (campo, redil, ovejas y fogata) | `backgrounds/hist-015-campo-pastores/` | No | `idea` | full **A**; capas **B**. Noche, luz del ángel y amanecer por gradación. |
| BELEN-N | Interior de Belén con el niño en el pesebre (edición de `FNAC` de HIST-009) | `backgrounds/hist-015-belen-pesebre/` | No | `idea` | **A.** Base: `art-inbox/hist-009/FNAC/full.png` (941 × 1672, generado el 2026-11-26, **todavía en el lote de HIST-009 sin aprobar**). |
| CALLE | Calle del pueblo (= `F1/l0.png` de HIST-010, atardecer) usada como amanecer | `backgrounds/hist-015-calle-amanecer/` | Sí (1086 × 1448) | `disponible` (HIST-010, aprobada 2026-11-26) | Sin prompt. El sol bajo del atardecer se lee como amanecer; el registro de HIST-010 avisa de follaje no pedido (no estorba aquí). |
| PUEBLO-M | Hoja de los vecinos de HIST-010 que se maravillan | `characters/hist-015/pueblo-maravillado/` | No | `idea` | **A.** Adjunta `art-inbox/hist-010/PUEBLO/base.png`. |
| FIG (pastor) | Pastorcito del pesebre de mesa | `props/hist-010/figuras/` (celda «pastor») | Sí en `art-inbox/hist-010/PROPS/figuras.png` | `disponible` (HIST-010, aprobada) | Sin prompt; se procesa con el comando de HIST-010. |
| VOZ | Narración Fish en 12 audios + tiempos por palabra | `audio/narration/15-pastores-L01-gancho.mp3` … `-L12-remate.mp3` (+ `.words.json`) | No | `idea` | **A.** Guion en [`15-pastores-voz.md`](15-pastores-voz.md): 591 caracteres, el audio más largo de 87. |
| MUS | Música (ver §8) | `audio/music/` | Parcial | `disponible` / `idea` | M15 y M06 registradas; el villancico instrumental falta (lo comparte con HIST-010). |
| SFX | Efectos (ver §8) | `audio/sfx/terceros/` | Parcial | `disponible` / `idea` | Murmullo S08 registrado; pólvora, ovejas, fogata, brillo y pasos faltan. |
| STING | Sting de marca de ~1 s | `audio/sfx/ismael-outro-sting-short.wav` | Sí (1,00 s) | `disponible` | Con `IsmaelSting.tsx`. |
| LOGO | Símbolo claro de Ismael | `brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting. |
| TXT | Título, «Lucas 2», Lc 2:10-11, Lc 2:14, subtítulos y frase remate | Composición en Remotion | — | `no requerido` como arte | Subtítulos fuera de las caras. |
| COVER | Portada vertical (guía) | `concepts/episodes/pastores/instagram-cover-guide.png` → `social/hist-015/instagram-reel-cover.png` | No | `idea` | **C.** Sin texto; el título y el símbolo se componen en Remotion. |
| — | Estrella, magos, establo con buey y mula, ángeles alados, nombres de pastores | — | — | `no requerido` | Fuera del texto de Lucas 2:8-20. |

**Para el animatic** bastan las 16 imágenes A, lo reutilizado (bases de HIST-010, `FNAC`, `F1/l0`, `PUEBLO`, la figura del pastor) y la voz. **Para el video final** hacen falta además las 7 B, las hojas ampliadas ×2, música y efectos con licencia, y la revisión de arte. **Para publicar**, la portada C.

---

## 4. Lienzo de los fondos

Estimación conservadora de `SPIKE-001`: `(1080 + p·|Δx|)/s_min + 2m` × `(1920 + p·|Δy|)/s_min + 2m`, con `m = 48` y `s_min = 1`. **Todas las capas de un fondo comparten lienzo y coordenadas.**

| Fondo | Planos y recorrido | Capas (p) | Mínimo (capa más exigente) | Pedir (proporción → lienzo final) |
|---|---|---|---|---|
| FV Portería | M1 y M2: push-in 1,0 → 1,25 hacia el escritorio (~120 px X, ~80 px Y); pull-out leve en M2 | l0 exterior (0,4) · l1 caseta (1,0) · l2 escritorio (1,2) | l2: 1320 × 2112 | **9:16 → 1440 × 2560** |
| FC Campo | P2–P11: del grupo junto al fuego al cielo (tilt ~500 px Y) y paneo de la caminata (~400 px X); push-ins de hasta 1,15 | l0 cielo, colinas y Belén (0,3) · l1 campo, redil, ovejas y fogata (1,0) | l1: 1576 × 2516 | **2:3 → 1680 × 2520** |
| BELEN-N Interior | P6: push-in 1,0 → 1,35 al pesebre; P9: fijo | capa única (la base de HIST-009 es una escena opaca) | 1224 × 2176 (el de HIST-009) | **9:16 → 1224 × 2176**; la base mide 941 × 1672: pedir la edición a la mayor resolución; si queda corta, el push-in se limita a 1,2 |
| CALLE | P10: paneo corto ~150 px | capa única (reutilizada) | 1326 × 2016 | **3:4 → 1620 × 2160** (igual que F1 de HIST-010; la base mide 1086 × 1448, se escala) |

- **Croma de las capas:** verde `#00FF00` en FV (l1, l2) y FC (l1): el pasto del campo es seco, color paja, y la portería no tiene plantas. Ninguna ficha usa verde.
- Personajes: 2:3 (vigilante) o 1:1 (grupos de pastores, María y José).

---

## 5. Personajes animados: hojas de sprites

| Hoja | Prioridad | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|---|
| VIG `sprite-s1` | A | 2 × 2, 2:3 | mira el reloj → mira por la ventana → sonrisa cansada → parpadeo | M1 |
| VIG `sprite-s2` | A | 2 × 2, 2:3 | mira el pastorcito → sonríe → mira por la ventana, sereno → parpadeo | M2 |
| PAST `sprite-s1` | A | 2 × 2, 1:1 | velan junto al fuego → parpadeo → alzan la vista, sorprendidos → retroceden con temor, cubriéndose de la luz | P3, P4 |
| PAST `sprite-s2` | A | 2 × 2, 1:1 | escuchan con temor → asombro → miran al cielo, alegres → parpadeo | P5, P7 |
| PAST `sprite-s3` | A | 2 × 2, 1:1 | alegres → alzan brazos y cayados → alaban → parpadeo | P11 |
| PUEBLO `sprite-m` | A | 2 × 2, 1:1 | escuchan → se maravillan → se miran entre ellos → parpadeo | P10 |
| PASTL `sprite-s1` | B | 2 × 2, 1:1 | ciclo de pasos rápidos (4 cuadros) | P8 |
| JMP `sprite-s1` | B | 2 × 2, 1:1 | miran al niño → María levanta la mirada hacia los pastores → María baja la mirada, serena → parpadeo | P9 |

- **Bocas:** cerradas o con sonrisa en todos los cuadros; en «alaban» la boca puede estar abierta en alegría, como gesto fijo, nunca sincronizada con la voz. Nadie habla en cuadro.
- **Ciclo de pasos (PASTL-S1):** se procesa con `--no-align`, como en HIST-006.
- **Resolución:** una hoja 2 × 2 de 1254 × 1254 da cuadros de 627 × 627; para el video final se amplía ×2.

---

## 6. Prompts

Todos los prompts están en [`15-pastores-prompts.md`](15-pastores-prompts.md) (v1, formato v2): «Lista de generación» con ID · Salida · Adjuntar · Prioridad, un bloque `text` por imagen, sin aprobaciones intermedias y con la tabla de entrega. **24 imágenes: 16 A, 7 B y 1 C.** Las 18 de generación llevan la Dirección común completa; las 6 ediciones (capas de FV y FC, y BELEN-N), no.

---

## 7. Transiciones elegidas

Según [`../technical/TRANSICIONES-VISUALES.md`](../technical/TRANSICIONES-VISUALES.md):

- **M1 → P2:** **match cut**: el push-in termina con el pastorcito en un punto fijo; P2 abre con el pastor principal (mismos colores) en ese punto y escala. Si no calza, disolvencia corta sin rostros superpuestos.
- **P3 → P4:** **corte por luz**: un destello cálido baja desde arriba y cambia la gradación del campo.
- **P4 → P5:** la luz llena el cuadro y baja; P5 abre ya con el ángel arriba.
- **P5 → P6 → P7:** cortes directos (inserto y regreso).
- **P7 → P8:** las luces de HUESTES suben y se apagan; el cielo vuelve a la noche (2:15: «cuando los ángeles se fueron de ellos al cielo») y corte a la caminata.
- **P8 → P9 → P10 → P11:** cortes directos.
- **P11 → M2:** **corte motivado por el amanecer**: la luz rosada del campo pasa a la luz de madrugada en la ventana de la portería.
- **M2:** sting integrado de ~1 s, sin dip a negro; el último cuadro empalma con M1.

---

## 8. Sonido y música sugeridos

La voz, la música y los efectos los elige la persona. Toda pista nueva se registra con su licencia antes de usarse (`docs/youtube/MUSICA.md`); las pistas de terceros van fuera de git.

| Momento | Sugerencia | Estado |
|---|---|---|
| M1 y M2 (portería) | Pólvora lejana y música de fiesta apagada por el vidrio; un «tic» del reloj. En M2, la música resuelve. | `idea` |
| P2–P3 (campo) | Grillos, balido suave de ovejas, crepitar de una fogata. | `idea` |
| P4–P5 (ángel) | Acorde suave con brillo cuando entra la luz; cama cálida. Candidata: **M15** «autumn memory». | M15: `disponible`; brillo: `idea` |
| P7 (huestes) | La música crece: coro instrumental o campanas suaves. Un villancico instrumental con licencia («Noche de paz» o «Ángeles cantando están», la composición es de dominio público, **la grabación no**) serviría aquí y en HIST-010. | `idea` |
| P8 (caminata) | Pasos rápidos sobre tierra, respiración. | `idea` |
| P10 (pueblo) | Murmullo amable: **S08** ya registrado, a bajo volumen. | `disponible` |
| P11 (vuelven) | La música abre. Alternativa: **M06** «Melodic Piano» (hecha con IA: se declara). | `disponible` |
| Cierre | `ismael-outro-sting-short.wav`. | `disponible` |

---

## 9. Bloqueos y decisiones para la persona

1. **Aprobar el guion:** sigue en `script-draft`. Si la persona cambia el texto, se ajustan voz y recursos antes de generar.
2. **Ángel y huestes como luz:** el ángel es una presencia de luz sin alas ni halo y la multitud celestial es un cielo de luces, no figuras aladas. Decidir si los ángeles de diciembre (HIST-010, HIST-014 y HIST-015) comparten una sola presencia.
3. **Interior de Belén:** BELEN-N edita `FNAC` de HIST-009, que todavía está en el lote de HIST-009 **sin aprobar**. Si la persona lo rechaza, se regenera allí primero y BELEN-N se rehace sobre el nuevo.
4. **Vecinos reutilizados:** los vecinos de Nazaret de HIST-010 aparecen aquí como gente que se maravilla (sin decir el pueblo). Alternativa: un grupo nuevo (una imagen A más).
5. **Calle de HIST-010 como amanecer:** se reutiliza `F1/l0.png` (atardecer, con sol bajo) como el amanecer del regreso. Si se ve demasiado anaranjada, se corrige con gradación.
6. **Voz:** elegir la voz de Fish (propuesta: Joss, la de HIST-004 y HIST-008) y generar los 12 audios.
7. **Música y efectos:** el villancico instrumental con licencia y los efectos que faltan. Bloquea el video final, no el animatic.
8. **Revisión de arte:** todo el lote se aprueba junto al final de `$ismv-artes`.

**Siguiente paso:** con el guion aprobado (o ajustado), `$ismv-artes HIST-015` genera el lote de [`15-pastores-prompts.md`](15-pastores-prompts.md) y pide una sola aprobación al final. La persona genera la voz. Con los artes aprobados, sigue `$ismv-preproduccion HIST-015`.
