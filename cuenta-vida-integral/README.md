# Vida Integral — cuenta de Instagram sin rostro

Paquete de lanzamiento: liderazgo, familia, jóvenes, educación, espiritualidad y finanzas desde una cosmovisión bíblica.

| Archivo | Qué contiene |
|---|---|
| `perfil.md` | Nombre, usuario, bio, destacadas, identidad visual |
| `contenido-semanas-1-2.md` | Calendario, 10 piezas con guion, caption, hashtags y texto alternativo, historias y checklist |
| `diseno/png/` | Imágenes listas para subir (45 PNG) |
| `diseno/png/_vista-previa-feed.png` | Cómo se verá el perfil tras las 2 primeras semanas |
| `diseno/png/_vista-previa-carruseles.png` | Todas las láminas de los carruseles |
| `diseno/contenido.js` | Textos de las imágenes (edítalos aquí) |
| `diseno/render.js` | Generador de las imágenes |
| `../planes/lanzamiento-cuenta-cosmovision.md` | Estrategia completa a 90 días |

## Pasos para lanzar
1. Revisa disponibilidad del usuario (@somos.vida.integral ✔ creada) y crea la cuenta como **Creador**.
2. Sube la foto de perfil, la bio y el link; crea las 6 destacadas.
3. Reels: se generan solos con `diseno/reels.js` (texto animado + narración con voz Piper + música de fondo).
4. Programa las 10 piezas con Meta Business Suite (gratis) según el calendario.
5. Lunes 4 de enero: publica 01, 02 y 03 y fíjalas en el perfil.

## Regenerar las imágenes (si cambias nombre, textos o colores)
```bash
cd diseno
NODE_PATH=$(npm root -g) node render.js   # requiere Node y Playwright con Chromium
```
## Generar los reels con voz
```bash
pip install piper-tts                       # voz neuronal libre, sin conexión ni tarjeta
cd diseno
NODE_PATH=$(npm root -g) node reels.js      # todos  ·  node reels.js 05  → solo uno
```
- Las voces (`es_MX-claude-high` femenina, `es_MX-ald-medium` masculina) se descargan solas a `/home/user/piper-voces` (o `$PIPER_VOCES`).
- Se **intercalan por reel** según el orden de `reels-escenas.json`: 01 ♀, 05 ♂, 06 ♀, 07 ♂, 09 ♀, 10 ♂…
- La voz lee la columna *Voz en off* del guion si existe; si no, el texto en pantalla. Las citas bíblicas se leen completas («Primera de Samuel, capítulo dieciséis, versículo siete»).
- Cada escena se alarga si la locución lo necesita; la música baja automáticamente bajo la voz.

Si prefieres Canva: usa los colores y las fuentes de `perfil.md` y las imágenes como referencia.
