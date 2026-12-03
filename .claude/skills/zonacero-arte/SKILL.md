---
name: zonacero-arte
description: Guía visual de ZonaCero (pixel art 16-bit top-down tipo Stardew Valley). Úsala al crear, pedir, nombrar o integrar sprites, tiles, HUD, personajes, residuos o canecas, y al escribir prompts para generar nuevas hojas de arte, para que todo conserve el mismo estilo.
---

# ZonaCero · Arte y estilo visual

Juego educativo de clasificación de residuos. Todo el arte es **pixel art 16-bit, vista top-down 3/4**, al estilo Stardew Valley. Antes de generar o integrar arte, mira las hojas de `referencias/` y respeta el catálogo.

## Regla obligatoria
**Todo elemento visual nuevo (sprite, tile, personaje, icono, pantalla, interfaz, color o fuente) debe crearse siguiendo esta skill.** El diseño inicial no se cambia: no se introducen otros estilos, paletas, proporciones ni formas de dibujar. Antes de crear algo:
1. Revisa `referencias/` y `catalogo.md` para ver qué ya existe y reutilízalo si sirve.
2. Usa el bloque de estilo y las plantillas de `plantillas-prompt.md`, adjuntando una hoja de referencia de la misma categoría.
3. Comprueba que el resultado coincide con las hojas existentes (tamaño de píxel, contorno, sombreado, paleta). Si no coincide, corrígelo hasta que lo haga.
4. Si hace falta salirse de estas reglas, no lo hagas por tu cuenta: pregunta al usuario y, si lo aprueba, actualiza la skill y regístralo como decisión (`D-0xx`).

Esto aplica también a elementos dibujados por código (rectángulos, textos, botones): los marcadores provisionales deben reemplazarse por arte que siga la skill.

## Archivos de esta skill
- `catalogo.md`: hojas y sprites existentes, rasgos canónicos de personajes y convenciones de nombre.
- `plantillas-prompt.md`: bloque de estilo y plantillas de prompt para generar nuevas hojas.
- `pendientes-angela.md`: el arte que falta (estanque, puestos de mercado y mejores residuos) con sus prompts ya escritos.
- `referencias/`: imágenes de ejemplo de cómo debe verse el juego (casa, parque, universidad, ciudad, Claudio y la Abuela, y los fondos, la interfaz y el mapa descritos abajo). Faltan por añadir `secundarios-ramiro-profesora-lider`, `canecas-residuos-basicos` y `posconsumo-residuos-especiales`.

## Referencias de pantallas y fondos (`referencias/`)
Sirven de guía para el menú, los fondos y el mapa. Se usan como **referencia de estilo y composición**, no se copian tal cual: hay que ajustarlas al juego.

| Imagen | Uso en el juego |
|---|---|
| `fondo-menu-barrio-canecas.jpg` | Fondo del **menú principal** (barrio de día con las 3 canecas blanca, negra y verde; el logo y los botones van encima) |
| `interfaz-botones-marcos-iconos.jpg` | Kit de **interfaz**: botones (verde, azul, amarillo, rojo), marcos de diálogo y de panel, barra, trofeo, ✓, ✗, candado cerrado/abierto, pausa, sonido, «!», «?» y teclas de flechas. Es la base de `Boton`, `Dialogo`, `Hud` e `Instruccion` |
| `mapa-niveles.jpg` | **Mapa de niveles**: casa, parque con estanque, universidad y ciudad unidos por un camino de tierra |
| `fondo-calle-sucia-noche.jpg` | Fondo de **derrota** (la calle llena de basura, de noche) y del problema inicial de la historia |
| `fondo-amanecer-parque-ciudad.jpg` | Fondo de transición o de **fin de nivel** (amanecer, parque a la izquierda y ciudad a la derecha) |
| `fondo-victoria-calle-limpia.png` | Fondo de **victoria** (la misma calle de la derrota, ahora limpia, de día, con canecas y flores) |

Notas:
- **El mapa debe tener solo 4 niveles.** La imagen de referencia trae unos 8 marcadores circulares sobre el camino; al adaptarla se dejan exactamente 4, en orden: casa (1), parque (2), universidad (3) y ciudad (4). Cada marcador muestra candado o estrellas según el avance (candado y estrellas salen del kit de interfaz).
- **Derrota y victoria son la misma calle** (sucia de noche / limpia de día): conservar encuadre, casas y farolas para que se note el antes y el después.
- Los fondos son escenas completas; los niveles jugables siguen usando tiles y props de las hojas de sprites.

## Reglas de estilo (resumen)
- Píxeles grandes y visibles (≈6-7 px de pantalla por píxel de arte), bordes duros, **sin** anti-aliasing, blur, degradados ni sombras suaves.
- Contorno de 1 px en tono oscuro teñido (azul marino, verde azulado o ciruela), **nunca negro puro**.
- Sombreado plano de 2-3 tonos por material, luz desde arriba a la izquierda, brillos blancos mínimos. Paleta saturada pero terrosa, máx. ~12 colores por sprite.
- Fondo blanco puro `#FFFFFF`, hojas 16:9 de 1376×768, sprites separados y alineados en filas, sin texto, etiquetas ni marcos.
- Personajes chibi (cabeza ≈ 1/3 del cuerpo), 4 poses por fila: frente, espalda, lateral derecha, lateral izquierda. Cada personaje tiene una silueta y color dominante distintos (hoy: azul, morado, café/oliva, teal, verde fosforescente).
- Tiles de suelo: cuadrados, sin contorno, repetibles. Props: con contorno y base apoyada; sombra elíptica gris solo en objetos altos y exentos.
- Objetos interactivos en **pares con la misma silueta y tamaño** que solo cambian de estado (`sucio`/`limpio`, `cerrado`/`abierto`, `lleno`/`vacio`).
- Código de color de canecas (Resolución 2184 de 2019): blanca = aprovechables, negra = no aprovechables, verde = orgánicos, gris metálico con rótulo amarillo-negro = posconsumo (peligrosos).

## Cómo usarla en el código (Phaser)
- La configuración de `src/main.js` usa `pixelArt: false` (suavizado, D-030): al escalar la pantalla los dibujos no se ven en bloques. Los personajes se guardan al **doble** de tamaño, con las 4 vistas (`<nombre>-frente`, `-espalda`, `-izq` y `-der`), bordes suaves, y se muestran a escala 0.5 (`ESCALA_PERSONAJE` en `Personaje.js`).
- Antes de recortar las laterales de un personaje nuevo, comprueba hacia dónde mira cada una (las hojas de Angela no siguen el mismo orden para todos): la cara queda hacia el lado al que mira.
- Las hojas son de referencia; en el juego se usan **recortes individuales** en `assets/imagenes/` con nombre `<hoja>-sprites/<objeto>-<estado>.png`.
- Los nombres de los residuos y canecas deben coincidir con `TipoResiduo` y `CatalogoResiduos`; si el catálogo de arte usa otros nombres, confírmalo con el usuario.

## Mantenimiento
Cada vez que se añada una hoja: guárdala en `assets/imagenes/`, actualiza `catalogo.md`, copia una versión de referencia a `referencias/` y registra autoría en `assets/CREDITOS.md`.
