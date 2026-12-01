# Efectos de ambiente y cámara viva

**Estado:** vigente desde 2026-11-30 para **todos los programas** (Ecos, Testimonios, Los Hilos de Dios, Dios oye y, cuando se produzca, Ana). Decisión de la persona.
**Código:** [`src/video/stage/effects.tsx`](../../src/video/stage/effects.tsx), conectado a `LayeredShot` en [`layered.tsx`](../../src/video/stage/layered.tsx). Los movimientos continuos de personajes (correr, pelo al viento) están en [`ANIMACION-POR-CAPAS.md`](ANIMACION-POR-CAPAS.md) §8.

Ninguno de estos efectos necesita arte nuevo. Son código que se calcula cuadro a cuadro sobre las capas que ya existen.

## 1. Regla de los tres movimientos

En cada plano se mueven **tres cosas a la vez**, aunque sea poco:

1. **La cámara:** paneo, push-in, tilt, parallax o, en un plano fijo, la cámara en mano (§3).
2. **La figura:** cuadros de la hoja, respiración y parpadeo, o un ciclo continuo.
3. **El ambiente:** partículas, aire que ondula, luz que titila o algo que se mece.

Un plano de más de ~4 s sin ningún movimiento ambiental se siente quieto. En los videos largos (Hilos, Testimonios, Dios oye) es lo que más nota quien mira. La hoja de animación de cada episodio (`<slug>-preproduccion.md`) lleva una columna **Ambiente** con el efecto de cada plano.

La medida importa más que la cantidad. El ambiente acompaña y no tapa la emoción: en un momento íntimo basta con un polvo casi invisible.

## 2. Catálogo

| Efecto | Campo en `LayeredShot` | Para qué | Valores de partida |
|---|---|---|---|
| **Polvo en la luz** | `particles: [{ kind: 'dust', area }]` | Haz de ventana, interior con lámpara, templo | `count` 40–70, área = el haz |
| **Arena / viento** | `particles: [{ kind: 'sand', area }]` | Desierto, camino, tormenta | Franja baja de la pantalla; `speed` 1 (−1 = hacia la izquierda) |
| **Chispas** | `particles: [{ kind: 'embers', area }]` | Fogata, antorcha, altar | Área sobre la llama; junto con `lights` + `flicker` |
| **Lluvia / nieve** | `kind: 'rain'` / `'snow'` | Noche de lluvia en la ventana, clima | `opacity` 0,4–0,7 |
| **Destellos** | `kind: 'sparkle'` | Agua de una fuente, río, metal, la luz de lo santo | Área = la superficie del agua |
| **Hojas o pétalos** | `kind: 'petals'` | Viento visible en exteriores | `count` 10–20 |
| **Aire que ondula** | `haze: { y0, y1, kind }` | Calor del desierto (`'heat'`), reflejo del agua (`'water'`) | Franja del horizonte o del agua; `strength` 4–8 (calor), 8–14 (agua) |
| **Cámara en mano** | `handheld: { amp, period }` | Plano fijo que no debe sentirse foto | `amp` 3–6 (sereno), 10–16 (angustia, huida) |
| **Cambio de foco** | `bg.blur` + `blur` en la figura o el prop + `bg.frontBlur` | Pasar la atención del fondo a la cara, o de un objeto en primer plano a la persona | 0 ↔ 6–10 px en 15–25 cuadros |
| **Luz que titila** | `lights` con `opacity: flicker(...)` | Fuego, celular, televisor, vela | Ya existía (`sprites.ts`) |
| **Vaivén** | `rot: sway(...)` en una figura o prop | Tela colgada, lámpara, cartel, rama | `amp` 1–4°, `period` 60–120 |
| **Grano de película** | `<FilmGrain />` en la composición | Unifica artes de generaciones distintas y disimula hojas ampliadas | `opacity` 0,05–0,09, una vez sobre todo el video |
| **Texto palabra por palabra** | `<KineticText words={...} />` | Versículos y la frase remate | Tiempos de `*.words.json`; si no hay, `spreadWords` |

### Detalles

- Las partículas van **delante** de las figuras; con `behind: true` van entre el fondo y los personajes (polvo lejano, arena detrás).
- `haze` dibuja una copia del fondo con el aire ondulando, recortada a la franja y fundida en sus bordes. Las figuras no se deforman. Es el efecto más costoso de renderizar: úsalo solo en los planos que lo necesitan.
- `handheld` mueve todo el plano junto (fondo, figuras, partículas) con una pequeña sobreescala, así nunca se ven bordes. No se combina con un paneo rápido: en un plano con cámara ya en movimiento, basta con `amp` 2–3 o nada.
- El **grano** se pone una sola vez, encima de las secuencias de la composición, no en cada plano.
- **Texto en pantalla:** `KineticText` es solo la forma de entrar. Las reglas de contenido siguen igual: la cita bíblica literal lleva su referencia y se distingue de la frase remate, que es aplicación y no cita.

## 3. Recetas por ambiente

| Ambiente | Receta |
|---|---|
| **Desierto de día** | `haze` heat en el horizonte · `sand` en la franja baja · `handheld` 3 en planos fijos |
| **Fuente u oasis** | `haze` water en el agua · `sparkle` sobre el agua · `dust` muy leve en la luz |
| **Campamento de noche** | `lights` con `flicker` en la fogata · `embers` sobre la llama · `sway` en la tela de la tienda |
| **Cuarto de noche (presente)** | luz del celular titilando apenas en la cara (`lights` + `flicker` de amplitud baja) · `dust` en el haz de la ventana · `handheld` 3 |
| **Ventana con lluvia** | `rain` detrás (`behind: true`) en el área del vidrio · tinte frío |
| **Templo o interior antiguo** | `shaft` + `dust` en el haz · `flicker` en lámparas |
| **Momento de lo santo** | `sparkle` escaso y lento · luz que crece (`lights` con `radius` animado) · sin cámara en mano |
| **Huida, angustia** | `handheld` 10–14 · `sand` o `rain` más rápido (`speed` 1,5) |

## 4. Ejemplo

```ts
import { flicker, sway } from '../../stage/sprites';

const B10: LayeredShot = {
  id: 'B10', from: 4500, to: 5160,
  bg: { planes: SHUR, size: SHUR_SIZE, camera: [...], blur: [[0, 0], [90, 6]] },   // el fondo se desenfoca
  layers: [{ ...agar, blur: [[0, 3], [90, 0]] }],                                   // y Agar entra en foco
  haze: { y0: 380, y1: 620, kind: 'heat' },
  particles: [{ kind: 'sand', area: { x: 0, y: 760, w: 1920, h: 320 }, opacity: 0.6 }],
  handheld: { amp: 3 },
  lights: [{ x: 1300, y: 200, radius: [[0, 400], [600, 900]], color: 'rgba(255,214,150,0.6)', opacity: [[0, 0], [300, 1]] }],
};
```

En la composición, una sola vez:

```tsx
<FilmGrain opacity={0.07} />
```

## 5. Límites

- Las partículas son puntos y trazos: sirven para lo pequeño (polvo, arena, gotas). Un humo denso, una ola o un fuego grande se piden como **hoja de bucle** (ANIMACION-POR-CAPAS §8).
- `haze` deforma el fondo, no las figuras. Una figura dentro del calor se ve nítida, y eso suele ser lo deseado.
- El render de un plano con `haze` y muchas partículas es más lento. Si un episodio largo se vuelve pesado, se baja `count` o se quita `haze` en los planos cortos.
- **`dissolve` solo con cambios pequeños** (parpadeo, mirada, pelo al viento). Entre poses que mueven manos u objetos (Iris S1: «mira» → «regazo») el fundido muestra dos celulares a la vez: ahí va corte seco (prueba del 2026-11-30).
- Prueba de referencia: `src/video/spikes/AmbientTest.tsx` (entrada propia en `src/video/spikes/index.ts`, fuera de `Root.tsx`), render en `public/videos/pruebas/prueba-efectos-ambiente.mp4`: `npx remotion render src/video/spikes/index.ts PruebaEfectosAmbiente public/videos/pruebas/prueba-efectos-ambiente.mp4`.
- Los planos aprobados y entregados no se rehacen por esto. Se aplica a lo que se plane desde 2026-11-30.
