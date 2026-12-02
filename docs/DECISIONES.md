# Registro de decisiones

Formato: ID · fecha · estado (Propuesta / Aceptada / Reemplazada) · decisión · por qué · alternativas descartadas.

---

## D-001 · 2026-10-17 · Aceptada · Seguimiento con Git + archivos Markdown
**Decisión:** el historial se lleva con Git y con CLAUDE.md, BITACORA, CHECKLIST, DECISIONES y USO_IA.
**Por qué:** el PDF exige "conservar el historial del proyecto" y "declarar el uso de IA"; el proyecto es largo.

## D-002 · 2026-10-17 · Reemplazada por D-020 · Java + Greenfoot
**Decisión:** implementar el juego en Java usando Greenfoot.
**Por qué:**
- El juego es de un mundo 2D con objetos en cuadrícula, que es justo el modelo de Greenfoot (`World` + `Actor`).
- Trae ciclo de juego, colisiones, teclado, imágenes y sonido listos, así el esfuerzo se va en la lógica (que es lo que se evalúa).
- Es Java puro: arreglos, métodos, ciclos y condicionales se ven claramente.
**A tener en cuenta:** Greenfoot no trae botones ni campos de texto. Se resuelve con:
- una clase `Boton` propia (Actor clickeable) para menús,
- cada pantalla como un `World` distinto (Menú, Instrucciones, Nivel, Resultado),
- `Greenfoot.ask()` para entradas de texto (p. ej. nombre del jugador) con validación.
**Alternativas descartadas:** JavaFX/Swing (hay que construir el ciclo de juego a mano), libGDX (curva de aprendizaje alta para el plazo).

## D-003 · 2026-10-17 · Propuesta (hipótesis) · Idea del juego: recolectar y clasificar residuos
**Decisión:** mundo 2D donde el jugador recoge basura y la lleva a la caneca correcta. Cada nivel tiene más basura y más categorías; al cerrar un nivel se da la instrucción educativa para clasificar en el siguiente.
**Nota de metodología:** la idea es una hipótesis. Hay que validarla en Empatizar/Definir (encuestas sobre cómo separa la gente la basura) para que la decisión salga de evidencias, como pide el PDF.
**Progresión propuesta** (con la norma colombiana, Res. 2184 de 2019):
| Nivel | Enfoque (§9.2) | Canecas |
|---|---|---|
| 1 Exploración | Aprende reglas y la historia | Blanca (aprovechable) y Negra (no aprovechable) |
| 2 Desafío | Más basura, tiempo, penalizaciones | + Verde (orgánicos) → norma completa |
| 3 Desafío 2 | Separar aprovechables en detalle | Plástico, Papel/cartón, Vidrio, Metal + Verde + Negra |
| 4 Misión final | Todo lo aprendido + residuos especiales | + Peligrosos/posconsumo (pilas, RAEE, medicamentos) |

## D-004 · 2026-10-17 · Reemplazada por D-009 · ODS
- **ODS 12 – Producción y consumo responsables** (principal), meta 12.5: reducir la generación de desechos con prevención, reducción, reciclaje y reutilización.
- **ODS 11 – Ciudades y comunidades sostenibles**, meta 11.6: gestión de desechos municipales.
- **ODS 13 – Acción por el clima** (apoyo): los residuos mal dispuestos generan metano en rellenos.

## D-005 · 2026-10-17 · Aceptada · Equipo, roles y foco previo al juego
**Decisión:** 4 integrantes: Jaider (líder, programación), Juan (programación), Julio (programación), Angela (QA). Antes de diseñar el juego (punto 9) se cierran los puntos 5–8: Kanban, Empatizar, Definir, problemática y ODS.
**Por qué:** la idea del juego debe salir de evidencias (Design Thinking). Angela aporta su experiencia de QA como revisora y responsable de la revisión de cumplimiento (E1).
**Regla:** toda tarjeta tiene un revisor distinto al responsable; solo pasa a Terminado con evidencia y el comentario "✅ Revisado".

## D-006 · 2026-10-18 · Aceptada · Organización por entregables; Jaider crea las tarjetas
**Decisión:** el trabajo se organiza por los entregables del punto 14 (E01–E14, en `docs/ENTREGABLES.md`). Jaider crea las tarjetas de Trello a mano; en el tablero los entregables son etiquetas y las columnas son las 5 del PDF.
**Por qué:** el equipo prefiere controlar su tablero; organizar por entregables deja claro qué se presenta al final.
**Reemplaza:** las tarjetas generadas (A1–E2) y el importador por API, que se retiraron del repo (quedan en el historial de Git).

## D-007 · 2026-10-18 · Aceptada · Importador que lee los archivos de tareas
**Decisión:** `tools/trello/importar.mjs` lee un archivo `docs/kanban/TAREAS_{FASE}.md` (formato de la plantilla) y crea en Trello las columnas, etiquetas y tarjetas que falten, con dos checklists (Pasos y Para cerrar).
**Por qué:** Jaider pidió importar las tarjetas de Empatizar. Al leer el mismo .md que sigue la plantilla, la fuente única sigue siendo el repo y sirve para las siguientes fases.
**Ajusta:** D-006 (el importador vuelve, pero alimentado por los archivos de la plantilla).

## D-008 · 2026-10-19 · Aceptada (reunión del equipo) · Público objetivo: todo público
**Decisión:** el juego no se limita a un grupo específico; está pensado para cualquier persona.
**Por qué:** la basura en las calles afecta a toda la comunidad y separar bien es responsabilidad de todos.
**Pendiente:** el GDD (punto 4, "Público objetivo") debe precisar las condiciones mínimas para jugar (p. ej. saber leer, uso básico de teclado) y respaldar la decisión con lo encontrado en Empatizar.

## D-009 · 2026-10-19 · Aceptada (reunión del equipo) · ODS 12
**Decisión:** ODS 12 – Producción y consumo responsables (se descartan 11 y 13 como ODS del proyecto).
**Por qué:** en la comunidad donde vivimos hay demasiada basura en las calles.
**Meta (confirmada 2026-10-20):** 12.5 – "De aquí a 2030, reducir considerablemente la generación de desechos mediante actividades de prevención, reducción, reciclado y reutilización."
**Descartadas:** 12.1 (es para gobiernos: Marco Decenal de Programas), 12.3 (solo desperdicio de alimentos), 12.4 (solo químicos y peligrosos), 12.8 (no seleccionada).
**Pendiente:** conectar la meta con los hallazgos de Empatizar en E02 y citar la fuente (CEPAL).

## D-010 · 2026-10-19 · Aceptada (reunión del equipo) · Modalidad del juego
**Decisión (confirmada por Jaider el 2026-11-05):** un solo jugador; mundo 2D con 4 niveles. El nivel 1 es un tutorial sin límite de tiempo; los demás duran 2 minutos (valor de ejemplo).

## D-011 · 2026-11-05 · Aceptada (Jaider) · Canecas según el código de Colombia
**Decisión:** en todos los niveles solo se usan las canecas de la Resolución 2184 de 2019: blanca (aprovechables), negra (no aprovechables) y verde (orgánicos). Los residuos peligrosos y posconsumo del nivel 4 van a un punto posconsumo aparte, que no es una caneca ni tiene color del código.
**Por qué:** el juego enseña el código real; las canecas por material (plástico, papel, vidrio, metal) y una caneca roja de peligrosos no hacen parte de esa norma.
**Cambia:** los niveles 3 y 4 de la tabla de D-003. El nivel 3 ya no separa por material: su reto es distinguir lo limpio y seco (blanca) de lo sucio o contaminado (negra).

## D-012 · 2026-11-05 · Propuesta (pendiente de aprobación del equipo) · Misión especial, personajes y menús
**Decisión:** cada nivel tiene una misión opcional dada por un personaje, con residuos adicionales y el mismo tiempo. Cumplirla da puntos y un beneficio; no cumplirla no quita vidas ni puntos, y deja una consecuencia visible en el escenario. Detalle, roles de personajes y opciones de menú en `E06_GDD/E06-01_GDD.docx`.
**Por qué:** el PDF (§9) pide decisiones y consecuencias, no solo preguntas sueltas. Jaider pidió desarrollar estos puntos.

## D-013 · 2026-11-05 · Aceptada (Jaider) · Nombre del juego: ZonaCero
**Decisión:** el juego se llama ZonaCero, por cero basura en nuestra zona.
**Reemplaza:** el nombre provisional EcoRescate. Los nombres de los personajes siguen siendo provisionales.

## D-014 · 2026-11-07 · Aceptada (Jaider) · Público objetivo: niños y jóvenes
**Decisión:** el público objetivo son niños y jóvenes que saben leer y usan un teclado de forma básica.
**Por qué:** es lo que el equipo planteó al docente en la pre-revisión del 5 de noviembre; es la edad en que se forman los hábitos.
**Reemplaza:** D-008 (todo público).
**Ojo:** la encuesta se aplicó a compañeros de trabajo, familias y otras personas, no específicamente a niños y jóvenes. Hay que reconocerlo si el docente pregunta.

## D-015 · 2026-11-07 · Aceptada (Jaider) · ODS: se mantiene solo la meta 12.5
**Decisión:** se sustenta únicamente la meta 12.5. La 12.3 sigue descartada.
**Ojo:** en la pre-revisión se mencionaron las metas 12.3 y 12.5; en la sustentación hay que explicar que la 12.3 trata del desperdicio de alimentos y el juego se enfoca en separar los residuos.

## D-016 · 2026-11-07 · Aceptada (Jaider) · Cifras verificadas y referencias en APA
**Decisión:** solo se usan cifras confirmadas en su fuente. Se reemplazan: 14,4 millones de toneladas y 15–17 % (fuente caída) por 12 millones y 17 % (La República, 2020). Se quitan los 74.000 recicladores nacionales, el 6 % de emisiones, el aumento de la tarifa de aseo y la frase "la separación en la fuente es lo que más falla", que no aparecen en las fuentes.
**Afecta:** E01-01, E02-01, GDD (punto 2) y la investigación de contexto (nueva versión v2). Referencias en `tools/evidencias/fuentes_apa.json`.
**Protagonista:** el personaje principal se llama Claudio (antes Eco); pendiente de cambiar en documentos y mocks.

## D-017 · 2026-11-07 · Aceptada (Jaider) · Protagonista: Claudio
**Decisión:** el personaje principal se llama Claudio (antes Eco, nombre provisional). Cambiado en el GDD, la historia base y los 8 mocks.

## D-018 · 2026-11-07 · Aceptada (Jaider) · Error de clasificación: el residuo vuelve al piso
**Decisión:** depositar en la caneca equivocada es un error: desde el nivel 2 quita 1 vida y 5 puntos (nunca bajan de 0), se explica en qué caneca iba y el residuo vuelve a su lugar original para recogerlo de nuevo. Intentar recoger con la mano llena, depositar sin residuo o lejos de una caneca no son errores: solo muestran un aviso.
**Por qué:** es justo y enseña (permite corregir), y el tiempo perdido al volver por el residuo es la consecuencia natural.

## D-019 · 2026-11-16 · Aceptada (Jaider) · Registro de uso de IA en una sola lista
**Decisión:** el registro de uso de IA (`Uso_IA/Registro_Uso_IA.docx`) deja de tener una tabla por estudiante y pasa a ser una sola lista del equipo, sin columna de integrante (el uso es transparente y del equipo) y con las filas en orden de fecha. Se registraron los 23 usos de Claude evidenciados en la bitácora y el historial del repositorio, incluidos los 2 que ya había.
**Por qué:** así se pidió para la entrega parcial de documentación; una lista es más fácil de llenar y de revisar.

## D-020 · 2026-11-22 · Aceptada (Jaider) · Juego web con JavaScript y Phaser 3 (reemplaza D-002)
**Decisión:** el juego se desarrolla para el navegador con JavaScript y el framework Phaser 3. En PC se juega con teclado (flechas, E, ESPACIO, P); en el teléfono, con botones en pantalla (cruceta, Recoger/Hablar, Depositar y Pausa) que solo aparecen en pantallas táctiles. Se publica como página web (por ejemplo, GitHub Pages).
**Por qué:** el equipo quiere que el juego se pueda abrir tanto en PC como en el teléfono, y muchos niños y jóvenes juegan desde el celular. Greenfoot es de escritorio y no soporta bien pantallas táctiles. Phaser trae teclado, táctil, escalado a la pantalla y escenas listos, y el enunciado permite elegir el lenguaje (§11).
**Alternativas consideradas:** libGDX (sigue en Java, pero su configuración y exportación web son difíciles), Godot 4 (web pesada en teléfonos), p5.js o Canvas sin framework (más trabajo a mano), Kaplay (menos control para varias pantallas). Descartadas: Unity (web pesada) y GDevelop/Construct (casi sin código).
**Lo que no cambia:** GDD, niveles, reglas y diseño algorítmico (E09). Los World de Greenfoot pasan a ser Scene de Phaser y los Actor, sprites.

## D-021 · 2026-11-25 · Aceptada (Jaider) · Phaser va dentro del repositorio del juego
**Decisión:** Phaser se carga desde una copia local (`js/phaser.min.js`) que se sube con el proyecto, no desde un CDN. La copia que ya tenía el repositorio es la **versión 4.2.1**.
**Por qué:** Jaider pidió que Phaser quede en el código del repositorio, como estaba al inicio; así el juego abre sin internet y todos usan la misma versión.
**Cambia:** `docs/ARQUITECTURA_INICIAL.md` (proponía Phaser 3.80.1 desde jsDelivr).
**Ojo:** el código usa funciones que existen igual en Phaser 3 y 4, y se probó en Chrome con la 4.2.1. Pendiente que el equipo confirme si se queda la 4.2.1 o se cambia el archivo por la 3.80.1.

## D-022 · 2026-11-25 · Propuesta (pendiente de aprobación del equipo) · Distancia para depositar: 80 px
**Decisión:** para recoger se usa la distancia del diseño (menos de 40 px entre los pies de Claudio y el residuo). Para depositar, que el diseño no fija, se usa menos de 80 px desde la base de la caneca.
**Por qué:** la caneca mide unos 64 × 80 px y su base es un obstáculo; con 40 px Claudio casi no alcanza a depositar desde el frente.

## D-023 · 2026-11-25 · Propuesta (pendiente de aprobación del equipo) · Arte provisional tomado de las hojas de referencia
**Decisión:** mientras se termina el arte final, el juego usa: el fondo del barrio como fondo del menú; el mapa de referencia sin sus 8 marcadores, con solo los 4 niveles dibujados encima; y recortes de las hojas de Claudio, la abuela y la casa (muebles, puerta, pisos, corazones, estrella). Los residuos son iconos pixel dibujados por código y las canecas un icono ampliado, porque aún no están las hojas de residuos y canecas.
**Por qué:** permite jugar y probar desde ya sin romper el estilo de la skill `zonacero-arte`.
**Pendiente:** confirmar autor y licencia de esas imágenes en `assets/CREDITOS.md`, y reemplazar los marcadores provisionales cuando estén las hojas de residuos y canecas.

## D-024 · 2026-11-25 · Propuesta (pendiente de aprobación del equipo) · Tutorial paso a paso con la abuela
**Decisión:** en el nivel 1 la abuela da una instrucción a la vez, según lo que haga el jugador (cómo recoger, qué va en cada caneca, cómo depositar, cuántos faltan y cuándo salir), en lugar de un solo cuadro con todas las reglas.
**Por qué:** es una de las mejoras propuestas en la prueba de Evaluar (instrucciones paso a paso); se dejó programada para que el equipo la vea funcionando antes de aprobarla.

## D-025 · 2026-12-01 · Propuesta (pendiente de aprobación del equipo) · Cómo funcionan las misiones y las pistas
**Decisión:** los residuos de una misión no existen hasta que el jugador acepta la misión (aparecen en el escenario). No cuentan para el objetivo que abre la puerta, pero cada uno da +10 puntos al clasificarlo bien, y un error se castiga igual que en cualquier residuo. La misión se cumple al clasificar bien todos sus residuos y su recompensa se da al instante. Las pistas y los segundos extra se ganan una sola vez, aunque se repita el nivel. La pista se gasta sola: resalta la caneca correcta del primer residuo que se recoja en el siguiente nivel.
**Por qué:** el GDD dice que la misión «agrega residuos adicionales con el mismo tiempo» y que «arriesga no alcanzar el objetivo», pero no dice si cuenta para la puerta ni cómo se activa la pista (no hay tecla para ella). Así la misión sigue siendo opcional y no se puede abusar de las recompensas.

## D-026 · 2026-12-01 · Propuesta (pendiente de aprobación del equipo) · Nivel 4: la puerta pide los 4 peligrosos en el punto posconsumo
**Decisión:** en el nivel 4 la puerta se abre al clasificar bien 12 residuos y llevar los 4 peligrosos (pila, medicamentos, celular y bombillo) al punto posconsumo. Los 4 peligrosos cuentan dentro de los 12. El HUD muestra «Peligrosos: x / 4».
**Por qué:** el mock del nivel 4 muestra «Lleva peligrosos a posconsumo 0/4». El GDD (sección 9) solo dice «Clasificar 12 correctamente y llegar a la salida»: hay que actualizar el GDD o quitar este requisito.

## D-027 · 2026-12-01 · Propuesta (pendiente de aprobación del equipo) · Elementos provisionales hasta tener el arte final
**Decisión:** mientras no estén las hojas de arte que faltan, el juego usa: personajes secundarios (Don Ramiro, la profesora y la líder) hechos cambiando los colores de Claudio y la abuela; residuos dibujados por código (8×8 píxeles de arte); canecas dibujadas por código; sonidos generados con la Web Audio API (sin archivos de audio); y cada nivel en una sola pantalla de 1280 × 720 (el GDD pide la ciudad «más grande»).
**Por qué:** así se puede jugar y probar todo el juego ya. Se reemplazan cuando estén las hojas `secundarios-ramiro-profesora-lider`, `canecas-residuos-basicos` y `posconsumo-residuos-especiales`, y el logo.

## D-028 · 2026-12-01 · Propuesta (pendiente de aprobación del equipo) · Finales según las decisiones del jugador
**Decisión:** al superar el nivel 4 hay 4 finales de victoria, que dependen de dos cosas: cuántas misiones cumplió el jugador (0 a 4) y su nivel de aprendizaje (Aprendiz = 0, Separador = 1, Guardián = 2). Se suman (0 a 6) y se elige el final: 6 «Guardián de ZonaCero», 4 a 5 «Un barrio que cambió», 2 a 3 «Un buen comienzo» y 0 a 1 «Aún queda mucho por hacer». La pantalla tiene dos páginas: «El final», con una consecuencia por cada misión (cumplida o no) en la casa, el parque, la universidad y la ciudad, y «Resumen», con los números de la partida. El fondo cambia con el final: calle limpia de día, amanecer o calle sucia de noche. La derrota (sin vidas o sin tiempo) sigue siendo el final negativo del juego.
**Por qué:** el GDD (sección 12) dice que las misiones tienen consecuencias visibles («zonas que siguen sucias y misiones que quedan como pendientes») y que el final muestra las misiones cumplidas, pero solo lo concreta para la plaza de mercado. Así las buenas y malas decisiones de cada nivel se reflejan en el cierre.
**Pendiente:** que el equipo apruebe los textos y los puntos de corte, y agregarlo al GDD.
