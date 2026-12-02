# ZonaCero

**Cero basura en nuestra zona.** Juego educativo 2D (vista desde arriba) donde controlas a **Claudio**, que recoge residuos y los clasifica en la caneca correcta según el código de colores de Colombia (Resolución 2184 de 2019). Proyecto de aula de Programación III, alineado con el ODS 12 (meta 12.5).

Hecho con **JavaScript y Phaser** (incluido en `js/phaser.min.js`, versión 4.2.1; módulos ES). Se juega en el navegador: en PC con teclado y en el teléfono con botones en pantalla.

## Qué se juega

| Caneca | Qué va |
|---|---|
| Blanca | Aprovechables, limpios y secos |
| Negra | No aprovechables o sucios |
| Verde | Orgánicos |
| Punto posconsumo (nivel 4) | Peligrosos: pilas, medicamentos, aparatos, bombillos |

Cuatro niveles: **La casa** (tutorial) → **El parque** → **La universidad** → **La ciudad**. Cada acierto da +10 puntos; desde el nivel 2 cada error quita 1 vida y 5 puntos, y el juego explica en qué caneca iba el residuo.

## Controles

| Acción | PC | Teléfono |
|---|---|---|
| Moverse | Flechas | Cruceta |
| Recoger / hablar | E | Botón Recoger |
| Depositar | ESPACIO | Botón Depositar |
| Pausar | P | Botón de pausa |

## Correr el juego

1. Clonar el repositorio.
2. Abrir la carpeta en VS Code e instalar la extensión **Live Server**.
3. Clic derecho en `index.html` → **Open with Live Server**.
   (Con doble clic no funciona: el navegador bloquea los módulos y recursos locales. Alternativa: `python -m http.server 8000` o `npx serve` y abrir `http://localhost:8000`.)
4. Phaser va dentro del proyecto (`js/phaser.min.js`), no necesita internet.

**Probar en el teléfono:** abrir el enlace publicado, o la dirección de Live Server con la IP del PC desde el mismo Wi-Fi. Se juega en horizontal.

**Enlace publicado:** _pendiente (GitHub Pages)._

## Estado actual

**El juego está completo y se puede jugar de principio a fin:** menú → nombre (con validación) → mapa → instrucción educativa → 4 niveles (casa, parque, universidad y ciudad) con misiones, diálogos, pausa y puntos, vidas y tiempo → fin de nivel → victoria o derrota → puntajes. También están Cómo jugar, Guía de canecas y Créditos. Se juega con teclado en el PC y con botones en pantalla en el teléfono.

Pendiente: el arte final de residuos, canecas, personajes secundarios y logo (hoy son provisionales), y las pruebas con teléfonos reales y con niños. El detalle está en [CLAUDE.md](CLAUDE.md).

## Documentos del proyecto

| Archivo | Qué es |
|---|---|
| [docs/GDD.md](docs/GDD.md) | Diseño del juego (GDD). Original en Word: `docs/E06-01_GDD.docx` |
| [docs/DECISIONES.md](docs/DECISIONES.md) | Registro de decisiones y su porqué |
| [docs/ARQUITECTURA_INICIAL.md](docs/ARQUITECTURA_INICIAL.md) | Arquitectura y convenciones con las que se montó el repositorio |
| [docs/mocks_consolidado.pdf](docs/mocks_consolidado.pdf) | Mockups de las pantallas |
| [CLAUDE.md](CLAUDE.md) | Resumen del contexto del juego, reglas y plan |

## Estructura

```text
index.html          carga js/phaser.min.js y src/main.js
js/                 phaser.min.js (copia local de Phaser)
src/
  main.js           configuración y lista de escenas
  escenas/          pantallas y niveles (Precarga, MenuPrincipal, NivelBase, NivelCasa, Hud, ...)
  objetos/          Claudio, Residuo, Caneca, Personaje, Puerta, Obstaculo, Mensaje, Boton
  datos/            TipoResiduo, CatalogoResiduos, Partida, TablaPuntajes, Controles
assets/             imágenes, sonidos y CREDITOS.md
docs/               GDD, decisiones, arquitectura y mockups
.claude/skills/zonacero-arte/   guía de estilo visual (pixel art) y referencias
CLAUDE.md           contexto completo del juego, reglas y plan
```

El teclado y los botones táctiles actualizan el mismo objeto `Controles`; la lógica del juego solo lee ese objeto, así funciona igual en PC y teléfono.

## Convenciones

- Nombres en español: clases `PascalCase`, variables y funciones `camelCase`, constantes `MAYÚSCULAS`. Un archivo por clase, con un comentario arriba que diga qué hace. `const`/`let`, nunca `var`.
- **Arte:** todo elemento visual nuevo debe seguir la skill `zonacero-arte`. Los recursos externos van en `assets/CREDITOS.md`.
- **Git:** `main` siempre funciona; una rama por tarjeta (`e10-02-estructura`); commits pequeños en español; pull request revisado por otro integrante.
- Toda diferencia con el GDD o el diseño algorítmico se registra como decisión `D-0xx`.

## Equipo

Jaider Valencia (líder y gestión) · Juan Camilo Alzate (desarrollo) · Julio César Ruiz (desarrollo) · Angela Pechené (diseño visual y QA). Docente: José Alejandro Martínez Pérez.
