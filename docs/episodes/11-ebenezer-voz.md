# HIST-011 · Guion de voz para Fish Audio

**Fuente:** guion v1 `script-approved` (2026-11-25) de [`11-ebenezer.md`](11-ebenezer.md). El texto es el aprobado, sin cambiar una palabra; solo está dividido en audios. **Herramienta:** [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/).

- **Una sola voz narradora** (modo narrador, decisión de la persona del 2026-11-20): narración, cita bíblica y frase remate con la misma voz. Los personajes no hablan.
- **Total:** 112 palabras, 611 caracteres → **~40–42 s** de voz. **14 audios**, uno por frase, el más largo de 67 caracteres (muy por debajo del límite de ~500 de Fish). Así se repite solo la frase que salga mal, cada plano se sincroniza con su frase y los recortes previstos son quitar un audio entero.
- **La cita de 1 Samuel 7:12** («Hasta aquí nos ayudó Jehová») va en su propio audio, **L12**, con la misma voz.

## Cómo generarlos

1. **La misma voz y los mismos ajustes** (modelo, velocidad, estilo) en los 14 audios, en una misma sesión si puedes, para que el tono no cambie.
2. **Pega en Fish solo el texto del bloque**, sin el número ni las notas.
3. **Escucha antes de descargar:** ninguna palabra cambiada, pausas donde está «…», y los nombres bien dichos:
   - **Ebenezer** (L01, L03): «E-be-NÉ-zer», con acento en la tercera sílaba.
   - **Eben-ezer** (L11): igual que Ebenezer, sin hacer una pausa larga en el guion. Si Fish lo separa demasiado, prueba en Fish con «Ebenezer» junto (solo en Fish) y avísame; el texto en pantalla y los subtítulos siguen diciendo «Eben-ezer».
   - **Jehová**, con acento en la *a*; **Samuel**; **filisteos**.
   Si una toma falla, genera otra; no cambies el texto.
4. **Descarga** cada audio con el nombre exacto de la tabla en `public/assets/audio/narration/` (MP3 o WAV). No hace falta recortar silencios: los mido yo.
5. **Anota la voz** en el registro del final.

## Audios

| # | Archivo | Tramo | Plano | Caracteres | Interpretación |
|---|---|---|---|---|---|
| L01 | `11-ebenezer-L01-gancho.mp3` | Gancho | E1 | 54 | Cercana y con un punto de complicidad, como quien cuenta un dato curioso. «Ebenezer» claro y un poco destacado. |
| L02 | `11-ebenezer-L02-guino.mp3` | Gancho | E1 | 37 | Guiño ligero, casi sonriendo; «lo que significaba» queda abierto. Aquí se apaga la vela. |
| L03 | `11-ebenezer-L03-significado.mp3` | Puente | E2 | 38 | Más baja y cálida, revelando; peso en «piedra de ayuda». |
| L04 | `11-ebenezer-L04-biblia.mp3` | Puente | E2 | 21 | Breve y firme; abre la historia. |
| L05 | `11-ebenezer-L05-lamento.mp3` | Conflicto | E3 | 55 | Narrativa, sobria y algo pesada; «veinte años» con peso. |
| L06 | `11-ebenezer-L06-vuelven.mp3` | Conflicto | E3 | 41 | Sube un poco, con esperanza; «de todo corazón» lento. |
| L07 | `11-ebenezer-L07-filisteos.mp3` | Giro 1 | E4 | 57 | Tensión: «pero justo entonces» con una pausa breve después de la coma. |
| L08 | `11-ebenezer-L08-miedo.mp3` | Giro 1 | E4 | 23 | Corta y baja; «miedo» casi en voz contenida. |
| L09 | `11-ebenezer-L09-trueno.mp3` | Giro 2 | E5 | 53 | Empieza recogida en «clamó a Dios», pausa en «…» y crece en «tronó con gran estruendo», sin gritar. |
| L10 | `11-ebenezer-L10-vencido.mp3` | Giro 2 | E5 | 23 | Después del trueno: calma, seca y firme. |
| L11 | `11-ebenezer-L11-piedra.mp3` | Revelación | E6 | 60 | Pausada, con solemnidad; queda abierta en los dos puntos. |
| L12 | `11-ebenezer-L12-cita.mp3` | Cita 1 S 7:12 | E6 | 28 | Cita textual: más lenta, agradecida y firme, sin dramatizar de más. |
| L13 | `11-ebenezer-L13-presente.mp3` | Puente al presente | E7 | 54 | Cambia a lo cotidiano: cercana, un poco melancólica en «lo que salió mal». |
| L14 | `11-ebenezer-L14-remate.mp3` | Frase remate | E8 | 67 | Lenta, cálida y segura; pausa breve después de la coma. Es la reflexión final, no una orden. |

## Texto para copiar

**L01 · `11-ebenezer-L01-gancho.mp3`**

```text
El avaro más famoso de la Navidad se llamaba Ebenezer.
```

**L02 · `11-ebenezer-L02-guino.mp3`**

```text
Y seguro no sabía lo que significaba.
```

**L03 · `11-ebenezer-L03-significado.mp3`**

```text
Ebenezer quiere decir piedra de ayuda.
```

**L04 · `11-ebenezer-L04-biblia.mp3`**

```text
Y viene de la Biblia.
```

**L05 · `11-ebenezer-L05-lamento.mp3`**

```text
Israel llevaba veinte años lamentándose, lejos de Dios.
```

**L06 · `11-ebenezer-L06-vuelven.mp3`**

```text
Hasta que volvieron a él de todo corazón.
```

**L07 · `11-ebenezer-L07-filisteos.mp3`**

```text
Pero justo entonces, los filisteos subieron contra ellos.
```

**L08 · `11-ebenezer-L08-miedo.mp3`**

```text
Y el pueblo tuvo miedo.
```

**L09 · `11-ebenezer-L09-trueno.mp3`**

```text
Samuel clamó a Dios… y Dios tronó con gran estruendo.
```

**L10 · `11-ebenezer-L10-vencido.mp3`**

```text
El enemigo fue vencido.
```

**L11 · `11-ebenezer-L11-piedra.mp3`**

```text
Entonces Samuel tomó una piedra, la llamó Eben-ezer, y dijo:
```

**L12 · `11-ebenezer-L12-cita.mp3`** — cita textual RVR1960, fragmento final de 1 S 7:12

```text
Hasta aquí nos ayudó Jehová.
```

**L13 · `11-ebenezer-L13-presente.mp3`**

```text
El año se acaba, y es fácil ver solo lo que salió mal.
```

**L14 · `11-ebenezer-L14-remate.mp3`** — frase remate (aplicación, no cita)

```text
Antes de pedirle algo al año nuevo, mira hasta dónde te trajo Dios.
```

## Lo que no se graba

Son textos en pantalla, compuestos en Remotion: el título «¿Ebenezer?», «Eben-ezer = piedra de ayuda», «1 Samuel 7», la referencia «1 S 7:12» y la frase remate escrita (que sí se dice en L14, pero en pantalla va sin subtítulo duplicado). «Piedra de ayuda» es el significado del hebreo, no una cita: va sin comillas.

## Si la voz dura más de 42 s

Aplica los recortes ya aprobados en las notas del guion, en este orden. Como cada frase es un audio, no hay que regenerar nada:
1. Quitar **L04** («Y viene de la Biblia.», −5 palabras).
2. En L05, «lejos de Dios» (−3 palabras): ese sí requiere regenerar L05 como «Israel llevaba veinte años lamentándose.».

## Registro de la voz (lo completas tú)

| Dato | Valor |
|---|---|
| Voz de Fish (nombre y enlace o ID) | Joss (la misma de HIST-004, 008, 009 y 010), en los 14 audios |
| Modelo / ajustes | (por completar) |
| Fecha de generación | 2026-11-27 (18:21–18:25), movidos a `public/assets/audio/narration/11-ebenezer-L01…L14`. **Medida: 39,1 s de audio con silencios** (`.words.json` junto a cada audio). Los 14 dicen su frase |
| Plan / cuenta (gratis o pago) | (por completar) |
| ¿Permite uso comercial? | Decisión de la persona (2026-11-20): el permiso de las voces públicas de Fish que usa se da por resuelto; se registra la voz y el plan y queda anotado el riesgo (ver `public/assets/audio/README.md`). El copy declara que la voz se hizo con IA. |

## Después (preproducción)

Con los 14 archivos en `public/assets/audio/narration/`:

```bash
python tools/ismv_prep.py voz public/assets/audio/narration/11-ebenezer-L*.mp3
```

Eso deja un `.words.json` junto a cada audio, con el inicio y el fin de cada palabra. Con esos tiempos se arma la hoja de animación: dónde entra cada plano, cada cuadro de las hojas, cada texto, el apagón de la vela (fin de L02), el relámpago (en «tronó», L09) y el silencio después de L10. El texto de los subtítulos sale de este guion, no de la transcripción automática.
