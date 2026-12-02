# Plantillas de prompt — ZonaCero

Rellena los `{campos}`. Pega siempre el **bloque de estilo** completo; es lo que mantiene la consistencia. Si el generador admite imágenes de referencia, adjunta 1–2 hojas existentes de la misma categoría (ver `catalogo.md` y `referencias/`) y añade: *"Match the exact pixel size, outline color and shading of the reference sheet."*

## Bloque de estilo (obligatorio, en inglés para mejores resultados)

```
Pixel art sprite sheet, 16-bit top-down RPG style similar to Stardew Valley.
Chunky visible pixels (each art pixel about 6-7 screen pixels), hard edges, NO anti-aliasing,
NO blur, NO gradients, NO soft shadows, NO text, NO labels, NO watermark, NO frame, NO grid lines.
Every object has a 1-pixel dark tinted outline (deep navy / dark teal / dark plum), never pure black.
Flat cel shading with 2-3 tones per material, light from the top-left, tiny white highlights on shiny
materials. Saturated but earthy palette, max ~12 colors per sprite.
Pure white background (#FFFFFF), 16:9 landscape image (1376x768).
Sprites are fully separated (not touching or overlapping), aligned in neat rows, evenly spaced,
with generous white margin around each and none cropped by the image edge.
```

## Personajes

```
{BLOQUE DE ESTILO}
Character sheet: {N} characters, one per row, each row has 4 poses in this exact order from left to right:
1) front view standing, 2) back view standing, 3) side view facing right walking, 4) side view facing left walking.
Chibi proportions (head about one third of the body height), simple hands and feet, same size and ground line
for every character.
Row 1: {nombre} - {edad/complexión}, {pelo}, {rasgo distintivo: gafas/gorra/moño}, {ropa y colores}.
Row 2: {nombre} - ...
Keep the distinguishing features visible from every angle (e.g. hair bun in back view, cap, vest stripe).
Everyday Colombian characters, varied skin tones and ages.
```
Ejemplo (hoja de secundarios): *"Row 1: Ramiro - elderly man, flat olive cap, gray mustache, brown vest over cream shirt, dark purple trousers. Row 2: Profesora - middle-aged woman with round glasses, gray-brown hair in a bun, teal jacket and skirt. Row 3: Líder comunitario - young person with short black hair, bright green high-visibility vest with a white stripe on the back, navy clothes."*

## Residuos y canecas

```
{BLOQUE DE ESTILO}
Waste-sorting game assets, 3/4 top-down view, same scale across items.
Block A (top row): {canecas / contenedor} in closed AND open versions, each pair same size and silhouette.
Block B: {residuos limpios} in a clean version, then below each one its dirty/crushed/empty variant at the same size.
Color code: white bin with blue-navy recycling symbol = recyclables; black bin with a light-gray X = non-recyclable;
green bin with a leaf = organic; gray metal bin with yellow-black hazard sign = special/post-consumer waste.
Items: {lista}.
```

## Escenarios, tiles y props

```
{BLOQUE DE ESTILO}
Level tileset for "{lugar del nivel}" in a school recycling game.
Ground tiles: {lista}; flat top-down, square, NO outline, seamless/tileable edges.
Props: {lista}; with outline, base resting on the ground, small flat gray ellipse shadow only for tall free-standing objects.
Interactive objects come in PAIRS with identical silhouette and size: {objeto} dirty/polluted (trash, stains, murky water)
and {objeto} clean (bright, tidy, vivid colors).
```

## HUD / iconos

```
{BLOQUE DE ESTILO}
Game HUD icons, compact, centered in their cells: {lista}. Each icon has a dark outline, one white highlight,
and an "empty/off" variant where it has state (e.g. white outline-only heart for lost life).
Gold/yellow for achievements (star, shield, stopwatch, lightbulb), red for hearts, bronze/silver/gold medals with ribbons.
```

## Si el generador no respeta algo
| Síntoma | Corrección en el prompt |
| --- | --- |
| Bordes suaves / look "foto" | Repite "NO anti-aliasing, hard pixel edges, nearest-neighbor look" |
| Contorno negro puro | "dark navy outline, not pure black" |
| Fondo con sombras o degradado | "flat pure white background #FFFFFF, no floor, no cast shadows" |
| Sprites tocándose | "wide spacing between sprites, each in its own cell" |
| Vistas de personaje mezcladas | Enumera explícitamente las 4 poses y su orden; pide "one row per character" |
| Pares sucio/limpio distintos | "Identical silhouette, same size, only state changes" |
| Texto/etiquetas en la imagen | "No text, no letters, no numbers anywhere" |
