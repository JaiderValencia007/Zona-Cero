# ZonaCero · Contexto del proyecto

Juego web 2D top-down (JavaScript + Phaser, copia local en `js/phaser.min.js` v4.2.1, módulos ES) para PC (teclado) y teléfono (botones táctiles). Proyecto de aula de Programación III (Ing. de Sistemas). **Fuente de verdad del diseño: el GDD**; si algo difiere, manda el GDD y la diferencia se registra como decisión `D-0xx`. Arte: skill `.claude/skills/zonacero-arte` (todo visual nuevo debe seguirla).

**Documentos del proyecto (carpeta `docs/`):**
| Archivo | Qué es |
|---|---|
| `docs/GDD.md` | GDD en Markdown, para leerlo y revisarlo fácil. Se generó desde `docs/E06-01_GDD.docx` (copia del original de OneDrive `E06_GDD/`); si el GDD cambia en OneDrive, se vuelve a copiar y convertir |
| `docs/DECISIONES.md` | Registro de decisiones D-001… con su porqué. Toda decisión nueva del juego se agrega aquí |
| `docs/ARQUITECTURA_INICIAL.md` | Documento técnico con el que se montó el repositorio (tecnología, carpetas, clases, convenciones) |
| `docs/mocks_consolidado.pdf` | Mockups de las pantallas (referencia para las que faltan) |

## Estado actual (diciembre de 2026)
**El juego está completo y se puede jugar de principio a fin:** menú, nombre, mapa, instrucción educativa, 4 niveles con misiones y diálogos, pausa, fin de nivel, victoria, derrota, puntajes, cómo jugar, guía de canecas y créditos. Funciona con teclado y con botones táctiles (iteraciones 0 a 4 hechas).
**Arte:** ya usa los recursos de Angela (D-029). Ya integró estanque, puestos, los 5 residuos que faltaban y la caminata de Claudio (D-032). Victoria usa el amanecer de Angela (D-033); la caminata de lado y el nuevo aspecto de Ramiro, la profesora y la líder vienen de una hoja generada con IA (D-034). **Pendiente con Angela:** el logo (D-027), la aprobación del equipo de D-012 y D-022 a D-027, y la iteración 5: pruebas en teléfonos reales y con niños, manual, video y pitch.
**Cómo se probó:** con Chrome, un guion que juega cada nivel completo (clasifica todo, acepta la misión, abre la puerta y sale) y capturas de cada pantalla, también en modo táctil.

## 1. Qué es
- **ZonaCero**: cero basura en nuestra zona. El jugador controla a **Claudio**, que recoge residuos y los clasifica en la caneca correcta según la Resolución 2184 de 2019.
- Problema: manejo de basuras residenciales en Cali (en Colombia solo se recicla el 17 %; el relleno de Cali tiene ~6,5 años de vida útil). ODS 12, meta 12.5.
- Público: niños y jóvenes que saben leer. Un jugador.
- Canecas: **blanca** = aprovechables limpios y secos; **negra** = no aprovechables o sucios; **verde** = orgánicos; **punto posconsumo** (solo nivel 4) = peligrosos, no es caneca ni color del código.
- Objetivos de aprendizaje: (1) clasificar en blanca/negra/verde; (2) distinguir cuándo un aprovechable deja de serlo por estar sucio y qué peligrosos no van en ninguna caneca; (3) reconocer las consecuencias de no separar.
- Cada depósito debe **explicar por qué** va en esa caneca. Niveles cortos (2 min). Letra de 22 px o más en el lienzo de 1280×720.

## 2. Reglas del curso (se califican)
- Todos deben poder explicar el código. Cada concepto debe responder a una necesidad real del juego.
- Se debe ver: secuencias, condicionales, ciclos (anidados: dibujar el piso por filas×columnas y ordenar puntajes), arreglos, métodos, validaciones, puntos/vidas/recursos, 4 niveles, victoria y derrota, retroalimentación.
- Recursos externos en `assets/CREDITOS.md` (autor, fuente, licencia). Uso de IA declarado por cada integrante.
- Diferencias con el GDD o el diseño algorítmico → decisión en `docs/DECISIONES.md`.

## 3. Decisiones vigentes
| Código | Decisión |
|---|---|
| D-020 | Juego web con Phaser 3 (PC con teclado, teléfono con botones). Falta avisar al docente |
| D-021 | Phaser va dentro del repo (`js/phaser.min.js`, v4.2.1), no por CDN |
| D-030 | Personajes más suaves (sin `pixelArt`, al doble de tamaño), con 4 vistas, caminar animado y NPC que miran a Claudio |
| D-029 | Se usa el arte de Angela: fondos de los 4 niveles, personajes secundarios, canecas y residuos (aceptada) |
| D-032 | Se integran estanque, puestos, 5 residuos y caminata de Claudio de Angela (aceptada) |
| D-022 a D-028 | Propuestas: distancia para depositar 80 px, arte provisional de las hojas de referencia, tutorial paso a paso con la abuela, reglas de misiones y pistas, nivel 4 con los 4 peligrosos, elementos provisionales, finales según las decisiones |
| D-009/D-015 | ODS 12, solo meta 12.5 |
| D-010 | 4 niveles; el 1 es tutorial sin tiempo, los demás duran 2 min |
| D-011 | Solo canecas blanca, negra y verde; posconsumo aparte en el nivel 4 |
| D-012 | Misión opcional por nivel, roles y menús (**propuesta pendiente de aprobación**) |
| D-013/14/17 | Nombre ZonaCero; público niños y jóvenes; protagonista Claudio |
| D-018 | Clasificar mal quita 1 vida y 5 puntos desde el nivel 2 (nunca bajan de 0), se explica la caneca correcta y **el residuo vuelve a su lugar original**. Mano llena, depositar sin residuo o lejos de caneca **no** son errores: solo avisan |

## 4. Historia y personajes
Claudio vive en un barrio de Cali, ve la basura acumulada y descubre que no sabe separarla. Aprende de lo cercano a lo grande: casa → parque → universidad → ciudad.

| Personaje | Nivel | Rol / qué enseña | Frase de ejemplo |
|---|---|---|---|
| Claudio | todos | Protagonista; globo sobre la cabeza con el residuo en mano | |
| Abuela | 1 | Mentora, tutorial: caneca blanca y negra, controles. Envía al parque | "Mijo, esto no va todo junto." |
| Don Ramiro | 2 | Reciclador; caneca verde y por qué mezclar daña su trabajo. Envía a la universidad | "Si se mezcla, ya no se aprovecha." |
| Profesora | 3 | Grupo ambiental; limpio frente a sucio (cartón con grasa a la negra). Anuncia los residuos que no van en caneca | "Cartón con grasa va a la negra." |
| Líder del barrio | 4 | Organiza la jornada final; punto posconsumo (pilas, aparatos, medicamentos) | "¡Vecinos, todos a la jornada!" |

Los personajes con misión llevan un **"!" amarillo** sobre la cabeza, un letrero **«MISIÓN»** y etiqueta con su nombre; al acercarse sale «E: ver misión» (D-047). Para el aspecto de los sprites manda la skill `zonacero-arte` (catálogo), no los colores de los mocks.

## 5. Niveles
| Nivel | Enfoque | Canecas | Residuos | Tiempo | Puerta se abre con |
|---|---|---|---|---|---|
| 1 La casa | Tutorial | Blanca, negra | 4 | Sin límite | 3 bien |
| 2 El parque | Desafío | + verde | 8 | 2 min | 6 bien |
| 3 La universidad | Limpio vs sucio | B, N, V | 12 | 2 min | 9 bien |
| 4 La ciudad | Misión final | B, N, V + posconsumo | 16 (4 peligrosos) | 2 min | 12 bien + peligrosos a posconsumo + llegar a la salida |

Los residuos salen **en lugares al azar** cada vez que se juega, dentro de las zonas permitidas de cada nivel y siempre alcanzables (`src/datos/Ubicador.js`, D-051).

Antes de cada nivel hay una **instrucción educativa** de lo nuevo. Los niveles se desbloquean en orden.

## 6. Controles y mecánicas
| Acción | PC | Teléfono |
|---|---|---|
| Moverse | Flechas | Joystick (abajo izquierda, D-042) |
| Recoger / hablar | E | Botón Recoger (abajo derecha) |
| Depositar | ESPACIO | Botón Depositar |
| Pausar | P | Botón pausa (arriba derecha) |
| Menús | Flechas + ENTER o clic | Tocar |

- Solo se lleva **un** residuo a la vez; el HUD muestra "Llevas: X. ¿En qué caneca va?".
- Teclado y botones táctiles actualizan el mismo objeto `Controles`; `Claudio` solo lee `Controles`.
- Botones táctiles ~80×80 px, semitransparentes, solo si el dispositivo es táctil; multitoque (`activePointers: 3`); no tapar canecas ni puerta. En vertical en el teléfono: aviso para girarlo. La barra de ayuda de teclas solo en PC.

## 7. Recursos
- Puntos: +10 por acierto; −5 por error desde el nivel 2 (mín. 0).
- Vidas: 3 por nivel desde el nivel 2; en el tutorial no se pierden.
- Tiempo: 2:00 en niveles 2-4; se detiene en pausa y diálogos.
- Pistas: resaltan una vez la caneca correcta (se ganan con la misión 1).
- Estrellas: hasta 3 por nivel (pasar el nivel, máx. 2 errores, cumplir la misión).
- Castigo especial nivel 4: pila, medicamento o aparato en cualquier caneca quita 1 vida ("La pila no va en la negra: llévala a posconsumo").
- Derrota (desde nivel 2): sin vidas o sin tiempo; muestra errores con explicación; opciones Reintentar / Volver al menú.
- Victoria: superar el nivel 4. Hay 4 finales según las decisiones del jugador (D-028, propuesta): se suman las misiones cumplidas (0-4) y el nivel de aprendizaje (Aprendiz 0, Separador 1, Guardián 2). 6 = «Guardián de ZonaCero», 4-5 = «Un barrio que cambió», 2-3 = «Un buen comienzo», 0-1 = «Aún queda mucho por hacer». Página 1: el final y una consecuencia por misión (cumplida o no); página 2: puntos, aciertos, errores, estrellas y misiones. Nivel de aprendizaje: **Aprendiz** (<60 %), **Separador** (60-84 %), **Guardián** (≥85 %). La derrota es el final negativo.

## 8. Misiones opcionales (D-012, propuesta)
No cumplirlas no quita vidas ni puntos ni impide ganar; agregan residuos extra. Al aceptarla se suma tiempo al nivel (D-045): Don Ramiro +30 s, Profesora +30 s, Líder +40 s (el nivel 1 no tiene tiempo).
| Personaje | Misión | Si cumple |
|---|---|---|
| Abuela | Ordenar la cocina (+2 residuos) | +20 pts y 1 pista |
| Don Ramiro | Limpiar el estanque (+3) | +30 pts y recupera 1 vida (máx. 3); estanque limpio |
| Profesora | Ordenar la cafetería (+3) | +40 pts y +15 s en el nivel 4 |
| Líder | Limpiar la plaza de mercado (+4) | +50 pts; vecinos agradecen en el final |

## 9. Menús y flujo
- Principal: Jugar (pide nombre), Cómo jugar, Guía de canecas, Puntajes, Créditos (sin «Salir», D-050).
- Pausa: Continuar, Guía de canecas, Reiniciar nivel, Volver al mapa, Salir.
- Fin de nivel: resumen, instrucción del siguiente, Siguiente nivel, Repetir.
- Nombre: no vacío, máx. 12 caracteres; si falla: "El nombre no puede estar vacío. Usa máximo 12 caracteres."
- Flujo: Menú → Nombre → Mapa → Instrucción → Nivel (↔ Diálogo, ↔ Pausa) → Fin de nivel → Mapa / Repetir; Nivel 4 superado → Recorrido final (D-049) → Victoria → Puntajes; sin vidas/tiempo → Derrota → Reintentar (Instrucción) o Menú.

## 10. Catálogo de residuos (propuesta; ⚠ = caso discutible por validar)
Tipos: `BLANCA`, `NEGRA`, `VERDE`, `POSCONSUMO`. «M» = residuo de misión.

- **Nivel 1:** Botella plástica limpia (B), Periódico (B), Servilleta usada (N), Empaque metalizado de mecato (N). M: Lata de gaseosa (B), Papel higiénico usado (N).
- **Nivel 2:** Cáscara de banano (V), Restos de comida (V), Hojas secas (V), Botella plástica (B), Lata (B), Caja de cartón limpia (B), Servilleta usada (N), Paquete de mecato (N). M: Botella de vidrio (B), Icopor con restos de comida ⚠ (N), Cáscara de mango (V).
- **Nivel 3:** Caja de pizza limpia (B), Caja de pizza con grasa (N), Botella de vidrio limpia (B), Hoja de cuaderno (B), Caja de leche tetra pak limpia ⚠ (B), Papel con grasa (N), Servilleta usada (N), Empaque de mecato (N), Icopor con comida ⚠ (N), Cáscara de naranja (V), Restos de almuerzo (V), Bolsita de té usada ⚠ (V). M: Vaso de cartón con café ⚠ (N), Botella plástica limpia (B), Cáscara de huevo (V).
- **Nivel 4:** Pila usada, Medicamentos vencidos, Celular dañado, Bombillo ahorrador (POSCONSUMO); Botella plástica, Lata, Periódico, Cartón limpio (B); Servilleta usada, Empaque de mecato, Caja de pizza con grasa, Papel higiénico usado (N); Cáscara de banano, Restos de fruta del mercado, Hojas de lechuga, Cáscara de huevo (V). M: Cajas de cartón del mercado (B), Restos de verdura (V), Bolsa plástica limpia (B), Cáscara de piña (V).

Explicaciones tipo: limpio y seco → «se puede reciclar»; sucio/con grasa → «ya no se aprovecha»; orgánico → «se convierte en abono»; peligroso → «va al punto posconsumo, no a una caneca».

## 11. Algoritmos (diseño E09; los nombres de datos deben coincidir)
Datos: `residuosDelNivel`, `canecasDelNivel`, `residuoEnMano` (o null), `tipo`, `puntos`, `vidas`, `aciertos`, `errores`, `nivel`, `objetivoDelNivel`.

**Recoger (E):**
```
residuo ← buscarResiduoCercano()
si es nulo: terminar
si residuoEnMano no es nulo: avisar "Ya llevas X. Deposítalo primero."; terminar
residuoEnMano ← residuo; quitarlo del escenario
mostrar "Llevas: X. ¿En qué caneca va?"
buscarResiduoCercano: para cada r en residuosDelNivel: si distancia(Claudio, r) < 40 retornar r; retornar nulo
```
**Depositar (ESPACIO):**
```
si residuoEnMano es nulo: avisar y terminar
caneca ← buscarCanecaCercana() (la más cercana a menos de 80 px); si es nula: avisar y terminar
si estaEntreDosCanecas(caneca) (otra difiere menos de 25 px): avisar y terminar (D-048)
si residuoEnMano.tipo = caneca.tipo: puntos+10, aciertos+1, "¡Correcto! "+explicación
si no: errores+1; si nivel>1: vidas−1, puntos←máx(0, puntos−5)
       "Iba en la "+tipo+": "+explicación; devolverAlPiso(residuoEnMano)
residuoEnMano ← nulo
si vidas=0: derrota; si aciertos ≥ objetivoDelNivel: abrirPuerta()
```
Usar `Phaser.Math.Distance.Between()` dentro de un ciclo propio (para poder explicarlo).

## 12. Arquitectura Phaser (resumen; estructura en `src/`)
- Escenas: `Precarga`, `MenuPrincipal`, `NombreJugador`, `MapaNiveles`, `Instruccion`, `NivelBase` (lógica común), `NivelCasa/Parque/Universidad/Ciudad`, `FinNivel`, `Victoria`, `Derrota`, `ComoJugar`, `GuiaCanecas`, `Puntajes`, `Creditos`. Encima del nivel con `scene.launch()`: `Hud`, `ControlesTactiles`, `Dialogo`, `MenuPausa` (pausa con `scene.pause()`).
- Objetos: `Claudio`, `Residuo`, `Caneca` (posconsumo = tipo POSCONSUMO), `Personaje`, `Puerta`, `Obstaculo` (grupo estático Arcade), `Mensaje` (verde correcto / rojo error), `Boton` (clic, toque y ENTER).
- Datos: `TipoResiduo`, `CatalogoResiduos`, `Partida` (nombre, nivel, puntos, estrellas[4], misiones[4], pistas, segundos extra, aciertos, errores, lista de errores), `TablaPuntajes` (5 mejores, ordenamiento propio con ciclos anidados, `localStorage`), `Controles`.
- Tiempo: `this.time.addEvent({ delay: 1000, loop: true })`. Nombre: `<input>` HTML con `this.add.dom()`; validar con `trim()`.
- Convenciones: nombres en español (clases `PascalCase`, variables `camelCase`, constantes `MAYÚSCULAS`), un archivo por clase, comentario arriba de cada clase, `const`/`let`, funciones cortas.
- Git: `main` siempre funciona; ramas por tarjeta (`e10-02-estructura`); commits pequeños en español; PR revisado por otro integrante.
- Correr: Live Server (no doble clic). Publicación: GitHub Pages.

## 13. Plan por iteraciones
0. Preparación (estructura, escenas y clases vacías, publicación de prueba) · 1. Núcleo jugable del nivel 1 (controles, movimiento, recoger/depositar, HUD, puerta) · 2. Navegación (menús, nombre, mapa, instrucción, fin de nivel, pausa) · 3. Niveles 2-4 (tiempo, vidas, verde, limpio/sucio, posconsumo, personajes, diálogos, misiones) · 4. Cierre (victoria, derrota, estrellas, aprendizaje, puntajes, créditos, arte y sonido finales) · 5. Pruebas y entrega.

## 14. Pruebas clave (matriz E11, resumen)
Nombre "Ana" acepta; vacío o 13 caracteres se rechaza, 12 se acepta · acierto +10 y explicación · error nivel 2: −1 vida, −5 pts, residuo vuelve · error en nivel 1 no castiga · puntos nunca negativos · E con mano llena y ESPACIO sin residuo solo avisan · pila en la negra (nivel 4) −1 vida · 0 vidas o 0:00 → derrota · objetivo cumplido abre la puerta · misión Ramiro con 2 vidas → 3, con 3 se queda en 3 · pausa detiene el tiempo · 85 % exacto → Guardián · en PC no hay botones táctiles; en teléfono vertical hay aviso · multitoque (joystick + Depositar).

## 15. Pendientes de aprobación del equipo
Aviso al docente de D-020 · misiones y menús (D-012) · mejoras de Evaluar (instrucciones con imágenes, letra ≥22 px, tutorial paso a paso) · catálogo de residuos y casos ⚠ · fecha de entrega/pitch · sprites desde cero o desde los mocks · puntajes solo en `localStorage`.
Pantallas sin diseñar: victoria, derrota, pausa, cómo jugar, guía de canecas, puntajes, créditos, nivel con botones táctiles y aviso de girar el teléfono.
