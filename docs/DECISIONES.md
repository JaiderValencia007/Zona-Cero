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

## D-029 · 2026-12-02 · Aceptada (Jaider) · Se usa el arte de Angela (rama angela-controles-manual)
**Decisión:** el juego usa los recursos que subió Angela porque se ven más suaves: los 4 fondos de los niveles (reemplazan los pisos de baldosas y los muebles recortados), los personajes secundarios reales (Don Ramiro, la profesora y la líder, que reemplazan los recoloreos provisionales), las canecas cerradas y abiertas (la caneca se abre un instante al depositar), el punto posconsumo y 26 de los 31 residuos. Siguen dibujados por código los que no vienen en las hojas: hojas secas, huevo, bolsita de té, bombillo y bolsa plástica. El estanque, los puestos de mercado y los demás recortes de las hojas de referencia se conservan porque Angela no entregó equivalentes.
**Qué cambia en el juego:** (1) en el parque, la universidad y la ciudad la salida pasa abajo, entre los pilares que traen los fondos, y es una reja con candado que se abre al cumplir el objetivo; en la casa sigue siendo la puerta del fondo, con una puerta abierta encima. (2) El piso ya no se dibuja con ciclos anidados de baldosas: lo trae la imagen de fondo. Los ciclos anidados que pide el curso siguen en el ordenamiento de los puntajes y en los dibujos por código de los residuos. (3) La mesa sucia de la universidad se hace con residuos sobre las mesas del fondo, que se quitan al cumplir la misión.
**Pendiente con Angela:** el estanque y los puestos de mercado en su estilo (prompts listos en `.claude/skills/zonacero-arte/pendientes-angela.md`) los sprites de hojas secas, huevo, bolsita de té, bombillo y bolsa plástica (hoy se ven con un dibujo simple por código), los cuadros de caminata de los personajes; y definir el fondo de victoria: su rama usa el amanecer (parque y ciudad), y el juego usa la calle limpia para los mejores finales (D-028). Confirmar autor y licencia en `assets/CREDITOS.md`.

## D-030 · 2026-12-02 · Aceptada (Jaider) · Personajes más suaves y con movimiento
**Decisión:** (1) El juego deja de usar el modo `pixelArt` de Phaser (`pixelArt: false`, `antialias: true`): así, cuando la pantalla es más grande que 1280 × 720, los dibujos se agrandan suavizados y no en bloques. (2) Los 5 personajes (Claudio, la abuela, Don Ramiro, la profesora y la líder) se recortan de nuevo al doble de tamaño y con bordes suavizados, y se muestran a la mitad. (3) Claudio se anima al caminar: rebota, se balancea unos 4°, cambia de pierna al ir de frente o de espalda y respira cuando está quieto; tiene sombra. (4) Los personajes del nivel cambian de vista (frente, espalda, izquierda o derecha) para quedar siempre mirando hacia Claudio, y respiran.
**Por qué:** el equipo vio los personajes «muy pixelados». Claudio solo tiene una imagen por dirección, así que el caminar se simula moviendo y girando esa imagen, sin cambiar el cuerpo que choca (la física sigue igual: 30 × 18 px en los pies).
**Cambia:** la regla de la skill `zonacero-arte` y de la configuración que decía `pixelArt: true` (D-023/D-027 no cambian).
**Ojo:** en las hojas de Angela las vistas laterales de la abuela y la líder venían al revés y las dos laterales de Don Ramiro miran a la izquierda; se corrigieron al recortar (la derecha de Don Ramiro es la izquierda reflejada). Si Angela hace más cuadros de caminata, el juego puede usarlos en lugar de este movimiento.

## D-031 · 2026-12-02 · Descartada (Jaider) · Personajes y residuos dibujados por código por Claude
**Lo que se probó:** (1) rediseñar los 5 personajes como figuras articuladas (partes sueltas que se mueven al caminar), dibujadas por código; (2) dibujar por código los 5 residuos que no vienen en las hojas de Angela (hojas secas, huevo, bolsita de té, bombillo y bolsa plástica).
**Resultado:** no quedaron como se esperaba, así que se revirtieron. Los personajes vuelven a ser los de Angela (con sus 4 vistas, el caminar con rebote y los NPC que miran hacia Claudio) y esos 5 residuos vuelven a verse con el dibujo simple de respaldo del juego.
**Siguiente paso:** pedirle a Angela el arte pendiente. Los prompts están en `.claude/skills/zonacero-arte/pendientes-angela.md`: residuos que faltan, estanque, puestos de mercado y cuadros de caminata de los personajes.

## D-032 · 2026-12-02 · Aceptada (Jaider) · Se integra lo nuevo de Angela (estanque, puestos, 5 residuos y caminata de Claudio)
**Decisión:** (1) El estanque (sucio/limpio) y los 4 puestos de mercado ahora son los de Angela; el juego los muestra con ancho fijo (estanque 160 px, puestos 150 px) aunque los PNG midan distinto, y al cumplir la misión se cambia el dibujo conservando ese ancho. (2) Los 5 residuos que faltaban (hojas secas, cáscara de huevo, bolsita de té, bombillo y bolsa plástica) usan sus sprites, reducidos a 44 px como los demás. (3) Claudio usa sus 4 vistas nuevas (con sudadera oscura, ya no la chaqueta azul) y, al ir de frente, la animación de 5 cuadros de caminata; de espalda y de lado sigue el rebote y el balanceo. (4) Los dibujos por código de los residuos quedan solo como respaldo.
**Por qué:** es lo que se había pedido a Angela (D-031). Las vistas nuevas de Claudio hacen juego con sus cuadros de caminata.
**Ojo:** los cuadros de caminata traían un borde y una sombra magenta (restos del fondo de croma); se limpiaron al integrarlos. Las caminatas de la abuela, Don Ramiro, la profesora y la líder no se usan: esos personajes no caminan, y en la abuela los cuadros 4 y 5 giran de espalda. La carpeta de la líder se llama `lideresa` y en el juego es `lider`.
**Sigue pendiente:** definir el fondo de victoria (su rama usa el amanecer; el juego, la calle limpia, D-028) y confirmar autor y licencia en `assets/CREDITOS.md`.

## D-033 · 2026-12-02 · Aceptada (Jaider) · Fondo de victoria: el amanecer; autoría visual de Angela
**Decisión:** las pantallas de victoria usan el fondo del amanecer de Angela (`fondoAmanecer`) en los 4 finales; `fondo-victoria.jpg` se borró del repositorio. En `assets/CREDITOS.md`, Angela Pechené figura como autora de todos los temas visuales.
**Por qué:** su rama usa el amanecer, y así queda un solo estilo. Resuelve lo pendiente de D-029 y D-032 sobre el fondo de victoria (cambia lo dicho en D-028 sobre la calle limpia).

## D-034 · 2026-12-02 · Aceptada (Jaider) · Caminata de lado y nuevo aspecto de Ramiro, la profesora y la líder (hoja generada con IA)
**Decisión:** se aplica una hoja nueva con los 5 personajes, generada con IA a partir de los sprites de Angela (prompt con sus características). (1) Claudio camina de lado con 4 cuadros (a la izquierda se refleja el cuadro); de frente sigue con los 5 cuadros de Angela y de espalda con el rebote. (2) Don Ramiro, la profesora y la líder pasan a su aspecto nuevo (sombrero de paja, moño con gafas, cabello rizo y chaqueta naranja): vistas de frente y de lado; la izquierda es la derecha reflejada. (3) Para ellos no hay vista de espalda: cuando Claudio queda detrás, se muestran de frente. (4) Se conservan las vistas de Angela de Claudio y de la abuela.
**Por qué:** faltaban cuadros de caminata para espalda y lado, y generarlos por código dio un resultado malo (cortes en la cadera); además Ramiro, la profesora y la líder no coincidían con los cuadros recientes de Angela.
**Uso de IA:** estos sprites los generó una IA, no Angela; hay que declararlo y, si Angela quiere, reemplazarlos por los suyos con los mismos nombres.
**Sigue pendiente:** vista de espalda de Ramiro, la profesora y la líder, y la caminata de espalda de todos.

## D-035 · 2026-12-02 · Aceptada (Jaider) · Vistas de espalda nuevas (hoja generada con IA) y más movimiento al caminar de lado
**Decisión:** (1) Don Ramiro, la profesora y la líder ya tienen vista de espalda propia (hoja generada con IA, igual que D-034); dejan de mostrarse de frente cuando Claudio queda detrás. (2) Claudio usa 3 dibujos de espalda nuevos y los alterna al caminar hacia arriba, reflejándolos para cambiar de pierna. (3) Al caminar con cuadros (de frente, de lado y de espalda) se quita el rebote, el balanceo y el estiramiento que se le sumaban antes, y la escala sale de un dibujo de referencia por grupo. Se midió en una simulación: el rebote era de hasta 6 px y no coincidía con el cambio de cuadro, por eso Claudio parecía saltar; ahora el alto varía menos de 1,5 px. El cambio de cuadro es de 90 ms.
**Por qué:** el equipo vio pobre la caminata de lado; la IA no devolvió más cuadros distintos (los de espalda salieron casi iguales y los de lado de la segunda hoja salieron con la cabeza volteada, así que no se usaron).
**Sigue pendiente:** una caminata de lado con más cuadros realmente distintos y la caminata de espalda de Ramiro, la profesora y la líder (hoy no caminan). Si Angela la dibuja, se reemplaza con los mismos nombres.

## D-036 · 2026-12-02 · Aceptada (Jaider) · Claudio camina de lado con 13 cuadros (hoja generada con IA)
**Decisión:** Claudio usa 13 cuadros de caminata de lado, tomados de una hoja de 16 generada con IA (pedí 12 en 2 filas de 6 y salieron 16 en 4 × 4). Se descartaron 3 (el 2, 10 y 14) porque salieron agachados y mucho más chicos, y los otros 13 se escalaron a la misma altura para que no suba y baje. Cada cuadro dura 60 ms (ciclo de 0,8 s). A la izquierda se refleja el cuadro. Los demás personajes siguen con 4 cuadros de lado (no caminan).
**Por qué:** los 4 cuadros anteriores se veían pobres. Con 13 distintos la caminata es más fluida.
**Ojo:** el orden de los cuadros es el de la hoja (de izquierda a derecha y de arriba abajo) y no se puede comprobar cuál pierna es cuál en perfil; si se ve raro, se reordenan en `Precarga.js`/`Claudio.js`. La IA no respetó el formato pedido: sirve más pedir una hoja por pose o por mitades.
**Sigue pendiente:** más cuadros para frente y espalda de Claudio.

## D-037 · 2026-12-02 · Aceptada (Jaider) · Limpieza de lo que no se usaba
**Se borró:** `fondo-victoria.jpg`, `interfaz/bombilla.png`, el dibujo de espalda 1 de Claudio (copia de `claudio-espalda`), los 16 cuadros de caminata de lado de la abuela, Don Ramiro, la profesora y la líder (esos personajes no caminan), y 4 métodos sin uso (`agregarAdorno`, `dibujarBordes`, `Sonido.silenciar` y `estaSilenciado`).
**Cómo se verificó:** se cargó el juego y se listaron las 126 texturas; las que ninguna escena cita se revisaron a mano (las que se arman con plantillas, como `residuo-<icono>`, se compararon con el catálogo). Además se buscaron métodos y constantes que se nombran una sola vez.
**Se conservó:** los dibujos de respaldo de los residuos en `Residuo.js` (aunque hoy todos tienen sprite) porque son el ejemplo de ciclos anidados de la regla del curso (D-029).
**Por qué:** el equipo vio mezclados varios diseños de Claudio. Antes de rehacerlo se limpia lo que sobraba.

## D-038 · 2026-12-02 · Aceptada (Jaider) · Claudio se rehace por completo con un solo diseño (IA)
**Decisión:** todo Claudio sale de un mismo conjunto de hojas generadas con IA con un prompt de ficha del personaje (colores, ropa, proporciones): 3 vistas quietas (frente, espalda y lado; la izquierda se refleja) y caminata de frente (9 cuadros), de espalda (8) y de lado (8). Todos los cuadros miden 240 px de alto y se muestran a 84 px; se quitó el rebote y el balanceo por código. Reemplaza a D-032 (parte de Claudio), D-034, D-035 y D-036 en lo que toca a Claudio, que mezclaban diseños de Angela y de la IA.
**Se descartó de las hojas:** los cuadros repetidos o de pie (frente 2, 3 y 9; espalda 4, 6, 7 y 9, ya que 4 y 9 salieron encorvados), la hoja con 6 figuras iguales de frente y la fila 3 de la hoja de lado, que salió de espalda. Por eso de lado quedan 8 cuadros y no 12.
**Por qué:** el equipo vio mezclados varios diseños de Claudio.
**Ojo:** el orden de los cuadros es el de la hoja sin las descartadas; el sentido de la pierna no se puede verificar a ojo en todos. Si se ve un cuadro fuera de lugar, se reordena renombrando los archivos.
**Sigue pendiente:** una segunda mitad de la caminata de lado (cuadros 7 a 12 bien hechos) y repetir con los otros personajes si algún día caminan.

## D-039 · 2026-12-02 · Aceptada (Jaider) · Caminata de Claudio con 20 cuadros por dirección (hoja de 60 generada con IA)
**Decisión:** la caminata de Claudio pasa a 60 cuadros: 20 de frente, 20 de espalda y 20 de lado (a la izquierda se refleja), de una sola hoja de 10 × 6 generada con IA con un prompt que describe un ciclo completo de paso (10 poses del pie derecho y 10 del izquierdo). Se usan todos los cuadros en orden, 30 ms cada uno (ciclo de 0,6 s). Los dibujos miden 170 px de alto y se muestran a 84 px; las 3 vistas quietas se igualaron a la misma altura. Reemplaza los cuadros de D-038.
**Por qué:** con 8 a 9 cuadros el paso se veía brusco; con 20 el movimiento es continuo y el diseño es el mismo en todas las poses.
**Ojo:** es la tercera hoja que se prueba: la primera de 60 (imagen 22) salió casi sin movimiento de piernas y se descartó. Los cuadros de frente y de espalda tienen poco movimiento de brazos; el lado es el más natural.
**Corrección (mismo día):** las 3 vistas quietas todavía venían de una hoja anterior; ahora salen de la misma hoja de 60 cuadros (frente: cuadro 3, espalda: cuadro 1 y lado: cuadro 5, con los pies en el suelo; la izquierda se refleja). Ya no queda ningún dibujo de Claudio de otra generación ni de Angela en `assets/imagenes/personajes/`.

## D-040 · 2026-12-02 · Aceptada (Jaider) · Personajes secundarios rehechos con animación de reposo y de hablar (IA)
**Decisión:** la abuela, Don Ramiro, la profesora y la líder se rehacen por completo con una hoja de 12 cuadros cada uno, generada con IA con una ficha de personaje (colores, ropa, gesto): 8 cuadros de reposo y 4 de hablar. En el nivel se repite una secuencia de unos 6 segundos (respirar, parpadear y un gesto: la abuela se arregla los lentes, Don Ramiro toca el sombrero, la profesora sube sus gafas, la líder saluda). En el diálogo, el retrato mueve la boca. Los dibujos miden 170 px de alto y se muestran a 85 px. Se borraron las 16 vistas anteriores (frente, espalda, izquierda y derecha de los 4).
**Por qué:** los secundarios mezclaban el arte de Angela con hojas de IA de otro estilo, y se veían distintos a Claudio. Así los 5 personajes comparten diseño.
**Se pierde:** los personajes ya no giran para mirar a Claudio (D-030): la hoja trae solo la vista de frente. Se quitó `mirarA` y el respirar por código.
**Sigue pendiente:** vistas de espalda y de lado de los 4 para que vuelvan a mirar a Claudio, si el equipo lo quiere. Ojo: son más rechonchos (cabeza más grande) que Claudio; se ven bien juntos en el juego, pero no tienen exactamente las mismas proporciones.

## D-041 · 2026-12-02 · Aceptada (Jaider) · Carpetas por personaje y modo debug
**Decisión:** (1) Las imágenes de los personajes quedan en una carpeta por personaje: `assets/imagenes/personajes/claudio/`, `abuela/`, `ramiro/`, `profesora/` y `lider/`. No cambian las claves del juego, solo la ruta que lista `Precarga.js`. (2) El menú principal tiene un botón «Modo debug: NO/SÍ» (abajo a la derecha). Con él en SÍ, el mapa muestra los 4 niveles abiertos y un aviso «MODO DEBUG»; sirve para probar cada nivel sin pasar los anteriores. El estado vive en `Partida.debug`, no se guarda en el navegador y no se borra al empezar una partida nueva.
**Por qué:** había más de 100 imágenes sueltas en una sola carpeta, y para probar los niveles 3 y 4 había que pasar los anteriores.
**Ojo:** el modo debug no desactiva estrellas ni puntajes; si se juega en debug, los resultados se guardan como en una partida normal.

## D-042 · 2026-12-02 · Aceptada (Jaider) · Joystick y botones con imagen en el teléfono
**Decisión:** la cruceta de 4 botones se cambia por un joystick (base y perilla) abajo a la izquierda, y Recoger, Depositar y Pausa pasan a ser botones con imagen del mismo estilo del juego (cada uno con versión pulsada). El joystick mueve en 8 direcciones con una zona muerta del 35 %; sigue llenando el mismo objeto `Controles` (`Claudio` no cambia). Es semitransparente (60 %, 90 % al tocar) para dejar ver el escenario. Sigue habiendo multitoque (joystick + Depositar a la vez). Las 8 imágenes están en `assets/imagenes/interfaz/tactil/`.
**Por qué:** los botones de color sólido tapaban el juego y no combinaban con el arte; el joystick es más natural en el teléfono.
**Pruebas:** con toques simulados en Chrome (derecha, zona muerta, diagonal, joystick + Depositar, soltar) sin errores. **Falta** probarlo en teléfonos reales.

## D-043 · 2026-12-02 · Aceptada (Jaider) · Indicador de salida, personajes más grandes e ícono de la app
**Decisión:** (1) Al abrirse la puerta aparece un letrero «SALIDA» con una flecha amarilla que rebota y apunta a la puerta (hacia arriba en la casa, hacia abajo en las rejas de los niveles 2 a 4). En la casa, el globo de la abuela se quita a los 6 s para no tapar la flecha. (2) Los personajes pasan de 85 a 102 px de alto (`ESCALA_PERSONAJE` 0.6, `ALTO_EN_PANTALLA` 102); el retrato del diálogo no cambia. (3) El juego se puede instalar en el teléfono como app en pantalla completa: `manifest.webmanifest` (pantalla completa, horizontal), favicon, ícono de iOS y de Android en `assets/imagenes/icono/` (provisional: caneca verde de Angela sobre fondo verde oscuro). `index.html` usa toda la altura real de la pantalla.
**Por qué:** los jugadores no sabían cuándo ni por dónde salir; los personajes se veían pequeños en el teléfono; y no había ícono para ponerlo en la pantalla de inicio.
**Ojo:** el ícono es provisional hasta tener el logo de Angela (D-027). No hay modo sin conexión (service worker) a propósito, para que cada versión nueva se vea al abrir. Los bordes laterales en teléfonos alargados siguen: dependen de la proporción de la pantalla (16:9 del juego).

## D-044 · 2026-12-04 · Aceptada · Los residuos del piso brillan y se cuentan
**Decisión:** (1) Cada residuo que está en el piso tiene un borde amarillo con su misma forma que parpadea y suelta un destello, quieto en el suelo; al recogerlo se apagan y, si se clasifica mal, vuelven con él. Los de misión brillan al aparecer. (2) El HUD muestra «Por recoger: N».
**Por qué:** los residuos se veían muy simples y se confundían con el escenario; el jugador no sabía qué se podía levantar ni cuántos faltaban.
**Ojo:** el brillo no indica la caneca correcta (eso sigue siendo la pista), para no regalar la respuesta.

## D-045 · 2026-12-04 · Aceptada · Aceptar una misión da más tiempo
**Decisión:** al aceptar la misión se suman segundos al reloj del nivel, unos 10 por cada residuo extra: Don Ramiro +30 s, profesora +30 s, líder del barrio +40 s. El nivel 1 no cambia porque no tiene límite de tiempo. El diálogo avisa cuánto tiempo se gana antes de aceptar. Reemplaza la parte «con el mismo tiempo del nivel» de D-012 y del GDD.
**Por qué:** quien terminaba de recoger y luego aceptaba la misión perdía por tiempo.

## D-046 · 2026-12-04 · Aceptada · El globo de la abuela no tapa la flecha de salida
**Decisión:** en la casa, el globo final de la abuela sale a su izquierda y ya no se quita a los 6 s. La señal de salida sigue siendo solo el letrero «SALIDA» con su flecha (D-043).
**Por qué:** el globo tapaba por completo el letrero y no se veía por dónde salir.

## D-047 · 2026-12-04 · Aceptada · La misión se anuncia y muestra lo que se gana
**Decisión:** (1) El globo del personaje dice que tiene una misión y cuál es el premio. (2) Sobre el «!» hay un letrero «MISIÓN» hasta que se acepta. (3) Al acercarse sale «E: ver misión» (en el teléfono, «Recoger: ver misión»). (4) El HUD muestra «Misión disponible: nombre». (5) La oferta lista lo que se gana: una estrella más, el premio y el cambio en el barrio que mejora el final. Los premios y el equilibrio no cambian.
**Por qué:** «habla conmigo» no dejaba claro que había una misión, y la estrella y el efecto en el final no se le contaban al jugador, así que no había razones visibles para aceptarla.
**Pendiente:** el equipo debe decidir si la vida de Don Ramiro se cambia por otra cosa cuando el jugador ya tiene 3 vidas.

## D-048 · 2026-12-05 · Aceptada · Se deposita en la caneca más cercana y, en medio de dos, en ninguna
**Decisión:** al depositar se usa la caneca más cercana a Claudio (dentro de los 80 px de D-022). Si otra está casi a la misma distancia (menos de 25 px de diferencia), no se deposita: sale «Estás entre dos canecas. Acércate más a una.» y el residuo sigue en la mano. Es un aviso, no un error (como en D-018): no quita vidas ni puntos.
**Por qué:** las canecas están a 90 px y en medio se alcanzaban dos; el juego usaba la primera de la lista (la blanca), así que el residuo caía en una caneca que el jugador no había escogido.

## D-049 · 2026-12-09 · Aceptada (Jaider) · Recorrido animado antes del final
**Decisión:** al superar el nivel 4, antes de la pantalla de victoria se muestran los 4 lugares, 4,5 s cada uno. Si se cumplió la misión del lugar, se ve limpio y con brillos; si no, se ve oscurecido, con basura que cae y moscas (el estanque y los puestos usan su versión sucia). Se puede pasar de lugar tocando o con ENTER, o saltar todo con «Saltar». Los textos son los mismos de la pantalla de victoria y no cambia cómo se elige el final.
**Por qué:** las consecuencias solo se contaban con texto sobre un amanecer; el jugador no veía el barrio sucio ni limpio (objetivo de aprendizaje 3: reconocer las consecuencias de no separar).

## D-050 · 2026-12-09 · Aceptada (Jaider) · El menú principal no tiene «Salir»
**Decisión:** se quita el botón «Salir» del menú principal. El «Salir» del menú de pausa se mantiene y lleva al menú principal.
**Por qué:** en el navegador el juego no puede cerrar la pestaña; el botón solo mostraba un aviso y no hacía nada.

## D-051 · 2026-12-10 · Propuesta · Los residuos salen en lugares al azar
**Decisión:** cada vez que empieza un nivel, los residuos se sortean dentro de zonas permitidas (rectángulos de piso despejado que define cada nivel). Un punto solo vale si Claudio puede caminar hasta él desde donde empieza, no queda sobre un obstáculo, una caneca, el personaje o la interfaz (en el teléfono, tampoco bajo el joystick ni los botones) y está a 70 px o más de otro residuo. Los de misión salen en su zona (cocina, estanque, mesas y puestos sucios). Si el sorteo no encontrara espacio, se usan las posiciones fijas de antes.
**Por qué:** el equipo quiere que cada partida sea distinta y que no baste con memorizar dónde está cada residuo.
