# Revisión técnica — HIST-001 review-02

**Archivo:** `public/videos/ismael-001-origen-review-02.mp4`  
**Alcance:** pista de audio y muestras visuales, con confirmación de reproducción por la persona.  
**Resultado:** revisión humana aprobada para esta versión; el 2026-11-20 la persona dio por resuelto el permiso de la voz TTS (riesgo asumido, sin confirmar con Fish).

## Verificaciones

- Contenedor MP4, H.264, 1080 × 1920, 30 fps, duración 33,39 s.
- Pista AAC-LC estéreo a 48 kHz presente. Medición general: pico −1,0 dBFS, volumen medio −22,8 dBFS.
- La ventana inicial (0–30,3 s) tiene señal de voz; la ventana final (30,3–33,35 s) tiene señal de cierre. El archivo contiene ambos segmentos.
- Se inspeccionaron fotogramas de muestra a intervalos de 4 s y cuadros cercanos al final (30,5; 31,5; 32,5 y 33,2 s). La placa oscura y el símbolo claro aparecen y se sostienen durante el cierre.
- Las muestras muestran texto de narración/subtítulos sobre las escenas y el CTA antes de la placa final. Esta inspección no confirma la sincronía de cada palabra con el audio.

## Hallazgo y acción

No adjuntar una pista externa al subir/reproducir este MP4: ya contiene la narración temporal y el sting. Si el reproductor no suena, comprobar que el reproductor y el sistema no estén silenciados y abrir el archivo localmente en otro reproductor.

La persona reprodujo el video y confirmó que narración, subtítulos, mezcla y cierre quedaron bien. La licencia para publicar esa voz sigue sin confirmar: la página oficial de Fish Audio muestra “uso comercial” en el listado del plan gratuito, pero su FAQ dice que el contenido gratuito es personal/no comercial; los términos generales restringen el servicio gratuito a uso interno, personal y no comercial.

## Estado

**Revisión humana:** aprobada por la persona para el contenido y el render `review-02`.  
**Publicación:** el 2026-11-20 la persona dio por resuelto el permiso de la voz TTS (mismo criterio que HIST-004; riesgo asumido, sin confirmar con Fish). Falta una versión sin la etiqueta de animatic.

Fuentes consultadas: [planes y FAQ de Fish Audio](https://fish.audio/es/plan/) y [términos del servicio](https://fish.audio/terms/).
