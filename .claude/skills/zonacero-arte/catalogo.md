# Catálogo de sprites existentes (ZonaCero v2)

Hojas de referencia (todas 1376×768, RGB, fondo blanco). Rutas relativas a `assets/imagenes/`.
Actualiza este archivo cada vez que añadas una hoja. Los nombres de personajes salen de los nombres de archivo; los de objetos son descriptivos (confírmalos con el usuario si el código del juego usa otros).

## personajes/
| Hoja | Fila | Personaje | Rasgos canónicos |
| --- | --- | --- | --- |
| `principales-claudio-abuela.png` | 1 | **Claudio** (protagonista) | Pelo castaño-anaranjado con mechones, camiseta azul eléctrico, pantalón verde oscuro, zapatos azul-noche |
| | 2 | **Abuela** | Pelo gris recogido en moño, gafas redondas, chaqueta morada sobre blusa rosa pálido, falda ciruela |
| `secundarios-ramiro-profesora-lider.png` | 1 | **Ramiro** | Hombre mayor, gorra plana oliva, bigote gris, chaleco café sobre camisa crema, pantalón ciruela |
| | 2 | **Profesora** | Gafas redondas, pelo castaño-gris con moño, chaqueta y falda verde azulado (teal) |
| | 3 | **Líder** | Pelo negro corto, chaleco verde fosforescente (franja blanca en la espalda), ropa azul marino |

Cada fila: frente · espalda · lateral derecha caminando · lateral izquierda caminando.
**Ojo:** en `principales-claudio-abuela` las dos laterales están al revés (la 3.ª mira a la izquierda y la 4.ª a la derecha). Al recortar, revisa hacia dónde mira cada pose en vez de confiar en el orden.

## residuos/
| Hoja | Contenido |
| --- | --- |
| `canecas-residuos-basicos.png` | Canecas blanca (♻ aprovechables), negra (✕ no aprovechables), verde (hoja, orgánicos), cada una **cerrada y abierta**. Residuos: botella PET, papel arrugado, caja de cartón, lata, papel sucio, empaque de snack; y debajo variantes: botella 2, envase aplastado, caja abierta/vacía, cáscara de banano (×2), corazón de manzana |
| `posconsumo-residuos-especiales.png` | Contenedor metálico gris de posconsumo (cerrado/abierto, rótulo pilas + peligro), pilas/baterías (varios tamaños), celular/tablet roto, blíster de pastillas, frasco de medicamento. Contaminados: caja de pizza grasosa, envase de comida sucio, bolsa de papel manchada, caja de cartón plegada limpia, vaso sucio |

## escenarios/
| Hoja | Contenido |
| --- | --- |
| `nivel1-casa-hud-basico.png` | HUD: corazón lleno, corazón vacío, estrella. Casa: puerta con candado, puerta abierta, mesa con sillas, sofá azul (×2), TV sobre mueble, piso de madera, alfombra morada (×2), piso de tablero azul/blanco |
| `nivel2-parque-barrio.png` | Tiles tierra con piedras y pasto; estanque contaminado (basura) y limpio (agua azul con nenúfares); árbol con sombra, arbusto con flores, banca, farola |
| `nivel3-universidad-cafeteria.png` | Mesa larga con sillas sucia (bandejas, derrames) y limpia; mostrador de comida (vista frontal y cenital sobre baldosa); puerta de vidrio doble; muro de ladrillo; jardinera de ladrillo con plantas |
| `nivel4-ciudad-plaza-hud-extra.png` | Puesto de mercado sucio ×2 / limpio ×2 (toldo rojo-blanco y rojo-verde, frutas); asfalto con línea amarilla; adoquín de plaza; arco festivo verde (completo y vacío); HUD extra: cronómetro, bombilla (pista), medallas bronce y plata, escudo dorado |

## Convenciones de nombre para nuevas hojas
- Hojas: `personajes/<grupo>-<nombres>.png`, `residuos/<tema>-<contenido>.png`, `escenarios/nivel<N>-<lugar>[-hud-<extra>].png`.
- Recortes: `<hoja>-sprites/<objeto>-<estado>.png`, p. ej. `nivel2-parque-barrio-sprites/estanque-contaminado.png`, `caneca-verde-abierta.png`.
- Estados normalizados: `-sucio` / `-limpio`, `-cerrado` / `-abierto`, `-lleno` / `-vacio`, personajes `-frente` / `-espalda` / `-der` / `-izq`.

## Ideas de continuación coherentes con la progresión (casa → parque → universidad → ciudad)
Nivel 5 (p. ej. playa/río o planta de reciclaje) con el mismo patrón: tiles de suelo, 4–6 props, 2 pares sucio/limpio, 1–3 iconos de HUD. Personajes nuevos: mantener una silueta/color dominante distinto de los 5 existentes (azul, morado, café/oliva, teal, verde fosforescente).

## Aportes de Angela (rama `angela-controles-manual`, diciembre de 2026)
Ya están en `referencias/` y recortados en `assets/imagenes/` (ver `assets/CREDITOS.md`):
- `secundarios-ramiro-profesora-lider.png`: Ramiro, Profesora y Líder, con las 4 vistas (las laterales también están invertidas: la 3.ª mira a la izquierda).
- `canecas-residuos-basicos.png` y `posconsumo-residuos-especiales.png`: canecas cerradas y abiertas, el contenedor de posconsumo y los residuos.
- Fondos completos de los 4 niveles (`assets/imagenes/fondos/fondo-casa.jpg`, `fondo-parque.jpg`, `fondo-universidad.jpg`, `fondo-ciudad.jpg`): traen muebles, árboles y pilares ya dibujados, así que los obstáculos de cada nivel se ubican sobre lo dibujado.
Ya están en este estilo (D-032): hojas secas, huevo, bolsita de té, bombillo, bolsa plástica, estanque, puestos de mercado y la caminata de Claudio. Lo que sigue pendiente está en `pendientes-angela.md`.
