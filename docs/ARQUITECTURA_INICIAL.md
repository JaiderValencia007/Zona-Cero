# ZonaCero · Arquitectura inicial del proyecto

> Documento para entregar a quien va a montar el repositorio del juego. Es solo la parte técnica (tecnología, carpetas, clases y convenciones). El diseño del juego completo (historia, personajes, niveles, reglas) está en `contexto_desarrollo/README.md` y en el GDD (`E06_GDD/E06-01_GDD.docx`); este documento no lo repite, solo lo referencia donde hace falta.
>
> El desarrollo se hace en **otro repositorio**, separado de este (que es el de documentación del proyecto de aula). Este archivo es justamente el contexto para crear ese repositorio nuevo: se puede copiar tal cual como punto de partida.

---

## 1. Tecnología y plataforma

| Aspecto | Especificación |
|---|---|
| Lenguaje y framework | JavaScript (módulos ES) con **Phaser 3**, versión fija `3.80.1` (decisión D-020: reemplaza la idea inicial de Java + Greenfoot) |
| Por qué | El juego debe poder abrirse tanto en PC como en teléfono: en PC con teclado, en teléfono con botones en pantalla. Phaser trae listo el ciclo de juego, físicas, escalado y entrada táctil |
| Plataformas | Navegadores actuales en PC (Chrome, Edge, Firefox) y en teléfono (Chrome en Android, Safari en iPhone) |
| Pantalla | Lienzo base de **1280 × 720 px**. Se escala con `Phaser.Scale.FIT` y se centra. En el teléfono se juega en horizontal; en vertical se muestra un aviso para girarlo |
| Entrada | Teclado en PC; botones táctiles en pantallas táctiles (solo aparecen si el dispositivo es táctil); multitoque para poder moverse y pulsar un botón a la vez |
| Física | Arcade de Phaser, para movimiento y colisiones |
| Guardado | Puntajes en `localStorage` del navegador; no hay servidor ni base de datos |
| Publicación | Página estática en **GitHub Pages** (o itch.io). Se comparte un enlace y abre igual en PC o en teléfono |
| Letra | 22 px o más en el lienzo de 1280 × 720 (en el teléfono se ve más pequeño) |
| Rendimiento | Imágenes en PNG o SVG livianas; el juego completo debería pesar pocos MB para cargar rápido en el teléfono |

---

## 2. Estructura de carpetas

```text
zonacero/
├── index.html                ← página del juego: carga Phaser y src/main.js
├── README.md                  ← cómo correr el juego y enlace publicado
├── .gitignore
├── src/
│   ├── main.js                ← configuración del juego y lista de escenas
│   ├── escenas/
│   │   ├── Precarga.js        ← carga imágenes y sonidos; muestra barra de progreso
│   │   ├── MenuPrincipal.js
│   │   ├── NombreJugador.js
│   │   ├── MapaNiveles.js
│   │   ├── Instruccion.js
│   │   ├── NivelBase.js       ← lógica común a los 4 niveles
│   │   ├── NivelCasa.js  NivelParque.js  NivelUniversidad.js  NivelCiudad.js
│   │   ├── Hud.js  ControlesTactiles.js  Dialogo.js  MenuPausa.js
│   │   ├── FinNivel.js  Victoria.js  Derrota.js
│   │   └── ComoJugar.js  GuiaCanecas.js  Puntajes.js  Creditos.js
│   ├── objetos/
│   │   ├── Claudio.js  Residuo.js  Caneca.js  Personaje.js
│   │   └── Puerta.js  Obstaculo.js  Mensaje.js  Boton.js
│   └── datos/
│       ├── TipoResiduo.js  CatalogoResiduos.js
│       └── Partida.js  TablaPuntajes.js  Controles.js
└── assets/
    ├── CREDITOS.md
    ├── imagenes/   (personajes, residuos, canecas, escenarios, interfaz)
    └── sonidos/
```

### Qué debe tener cada archivo al cerrar la iteración 0 (estructura mínima, sin lógica todavía)

| Archivo | Contenido inicial |
|---|---|
| `index.html` | Contenedor del juego, etiqueta `viewport` para teléfono, Phaser 3.80.1 desde CDN y `src/main.js` como módulo |
| `src/main.js` | Configuración completa (tamaño, escala, física, DOM para el campo de nombre, multitoque) y la lista de todas las escenas |
| `Precarga.js` | Carga los recursos del nivel 1 y pasa al menú |
| `MenuPrincipal.js` | Logo y botón Jugar que lleva a `NombreJugador` (las demás opciones pueden quedar como texto por ahora) |
| `NombreJugador.js`, `MapaNiveles.js`, `Instruccion.js` | Título de la pantalla y botón para seguir; así ya se puede navegar de principio a fin |
| `NivelBase.js` | Clase base que extiende `Phaser.Scene` con los métodos vacíos: `crearEscenario()`, `crearResiduos()`, `crearCanecas()`, `recoger()`, `depositar()`, `abrirPuerta()` |
| `NivelCasa.js` | Extiende `NivelBase`; dibuja un fondo y a Claudio (todavía sin moverse) |
| Otros niveles y pantallas | Clase vacía con su constructor y un título, para que existan y estén en la lista de escenas |
| `Hud.js`, `ControlesTactiles.js` | `Hud` muestra «Puntos: 0»; `ControlesTactiles` dibuja los botones solo si el dispositivo es táctil |
| `objetos/*.js` | Clases con su constructor y propiedades (por ejemplo `Residuo`: `nombre`, `tipo`, `explicacion`, `xOriginal`, `yOriginal`, `esDeMision`), sin lógica todavía |
| `TipoResiduo.js` | Los 4 tipos, completo |
| `CatalogoResiduos.js` | Los residuos del nivel 1 (ver el catálogo completo en `contexto_desarrollo/README.md`, sección 5) |
| `Partida.js`, `TablaPuntajes.js` | Propiedades con valores iniciales |
| `Controles.js` | Estado de cada acción en falso y un método para leerlas |
| `assets/CREDITOS.md` | Tabla de créditos (recurso, autor, fuente, licencia, dónde se usa) |
| `README.md` | Cómo correr el juego en el PC, cómo probarlo en el teléfono y el enlace publicado |

---

## 3. Código de partida (copiar y pegar para empezar)

**`index.html`**
```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <title>ZonaCero</title>
  <style>html, body { margin: 0; height: 100%; background: #12261E; }</style>
  <script src="https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js"></script>
</head>
<body>
  <div id="juego"></div>
  <script type="module" src="src/main.js"></script>
</body>
</html>
```

**`src/main.js`**
```js
// Configuración del juego: tamaño, escala, física y la lista de escenas.
import Precarga from './escenas/Precarga.js';
import MenuPrincipal from './escenas/MenuPrincipal.js';
import NivelCasa from './escenas/NivelCasa.js';
// … importar aquí las demás escenas

const configuracion = {
  type: Phaser.AUTO,
  parent: 'juego',
  width: 1280,
  height: 720,
  backgroundColor: '#12261E',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  physics: { default: 'arcade', arcade: { debug: false } },
  dom: { createContainer: true },          // para el campo del nombre
  input: { activePointers: 3 },            // multitoque en el teléfono
  scene: [Precarga, MenuPrincipal, NivelCasa /* , … */],
};

new Phaser.Game(configuracion);
```

**Ejemplo de escena (`src/escenas/MenuPrincipal.js`)**
```js
// MenuPrincipal: pantalla inicial con el logo y las opciones del juego.
export default class MenuPrincipal extends Phaser.Scene {
  constructor() {
    super('MenuPrincipal');
  }

  create() {
    this.add.image(640, 220, 'logo');
    const jugar = this.add.text(640, 460, 'JUGAR', { fontSize: '40px', color: '#ffffff' })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });
    jugar.on('pointerdown', () => this.scene.start('NombreJugador'));
  }
}
```

**`src/datos/TipoResiduo.js`**
```js
// TipoResiduo: la caneca correcta de cada residuo (Resolución 2184 de 2019).
export const TipoResiduo = Object.freeze({
  BLANCA: 'BLANCA',          // aprovechables, limpios y secos
  NEGRA: 'NEGRA',            // no aprovechables o sucios
  VERDE: 'VERDE',            // orgánicos
  POSCONSUMO: 'POSCONSUMO',  // peligrosos: no van en ninguna caneca
});
```

**`src/datos/Controles.js`**
```js
// Controles: estado de cada acción. Lo alimentan el teclado (PC) y los botones táctiles (teléfono).
// La lógica del juego solo lee este objeto, así funciona igual en los dos.
export const Controles = {
  arriba: false, abajo: false, izquierda: false, derecha: false,
  recoger: false, depositar: false, pausar: false,
};
```

---

## 4. Arquitectura

### 4.1 Escenas (pantallas)

| Escena | Responsabilidad |
|---|---|
| `Precarga` | Carga imágenes y sonidos con barra de progreso |
| `MenuPrincipal`, `NombreJugador`, `MapaNiveles`, `Instruccion` | Navegación antes de jugar |
| `NivelBase` (no se usa sola) | Lógica común: tiempo, vidas, recoger, depositar, puerta, pausa |
| `NivelCasa`, `NivelParque`, `NivelUniversidad`, `NivelCiudad` | Escenario, obstáculos, residuos, canecas, personaje y misión de cada nivel |
| `FinNivel`, `Victoria`, `Derrota` | Resúmenes y opciones |
| `ComoJugar`, `GuiaCanecas`, `Puntajes`, `Creditos` | Pantallas informativas |

Escenas que se dibujan **encima** del nivel con `this.scene.launch()`: `Hud` (puntos, vidas, tiempo, objetivos, «Llevas en la mano»), `ControlesTactiles` (solo en pantallas táctiles), `Dialogo` y `MenuPausa`. Para pausar se usa `this.scene.pause()`, que congela el nivel sin perder su estado.

### 4.2 Objetos del juego

| Clase | Responsabilidad |
|---|---|
| `Claudio` | Se mueve leyendo `Controles`, choca con obstáculos, `recoger()`, `depositar()` y el globo con el residuo en la mano |
| `Residuo` | `nombre`, `tipo`, `explicacion`, `xOriginal`, `yOriginal`, `esDeMision`; `devolverAlPiso()` |
| `Caneca` | `tipo` e imagen por color; el punto posconsumo es una `Caneca` de tipo `POSCONSUMO` |
| `Personaje` | Nombre, diálogo, misión y «!» de misión |
| `Puerta` | Cerrada o abierta según el objetivo |
| `Obstaculo` | Paredes, muebles, árboles y estanque |
| `Mensaje` | Aviso temporal: verde si es correcto, rojo si es error |
| `Boton` | Botón de menú que responde a clic, toque y ENTER |

### 4.3 Datos y estado

| Clase | Contenido |
|---|---|
| `TipoResiduo` | `BLANCA`, `NEGRA`, `VERDE`, `POSCONSUMO` |
| `CatalogoResiduos` | Arreglos con los residuos de cada nivel |
| `Partida` | Estado entre pantallas: nombre, nivel actual, puntos totales, estrellas por nivel, misiones cumplidas, pistas, segundos extra, aciertos, errores y lista de errores |
| `TablaPuntajes` | Los 5 mejores puntajes, ordenados con un ordenamiento propio (ciclos anidados), guardados en `localStorage` |
| `Controles` | Estado de cada acción, común a teclado y táctil |

### 4.4 La capa de controles (lo más importante de esta arquitectura)

El teclado y los botones táctiles **no llaman la lógica del juego directamente**: los dos cambian el mismo objeto `Controles`. `Claudio` solo lee `Controles` en su `update()`. Así la lógica se escribe una sola vez y funciona igual en el PC y en el teléfono.

| Acción | Teclado | Botón táctil |
|---|---|---|
| Moverse | Flechas | Cruceta abajo a la izquierda |
| Recoger / hablar | E | Botón abajo a la derecha |
| Depositar | ESPACIO | Botón abajo a la derecha |
| Pausar | P | Botón arriba a la derecha |

- Botones de unos 80 × 80 px en el lienzo, semitransparentes, para no tapar el escenario.
- No deben tapar las canecas ni la puerta: ajustar posiciones con los mocks.

---

## 5. Convenciones de código

- Nombres en español: clases en `PascalCase` (`NivelCasa`), funciones y variables en `camelCase` (`buscarResiduoCercano`), constantes en `MAYÚSCULAS` (`DISTANCIA_RECOGER`).
- Un archivo por clase, con el mismo nombre de la clase.
- Un comentario arriba de cada clase que diga qué hace; comentarios cortos donde la lógica no sea obvia.
- `const` y `let`, nunca `var`. Funciones cortas que hagan una sola cosa.
- Los nombres de los datos son los del diseño algorítmico (`contexto_desarrollo/README.md`, sección 6) y del diccionario de datos.
- Nada de código copiado sin entenderlo: quien lo escribe debe poder explicarlo, y cualquier integrante debe poder explicar la lógica principal (lo exige el enunciado del curso).

### Git y GitHub

- Un repositorio en GitHub para el juego, con los 4 integrantes como colaboradores. Para publicar gratis en GitHub Pages el repositorio debe ser público (o tener GitHub Pro, gratis con GitHub Education).
- La rama `main` siempre funciona. Cada tarea se hace en su propia rama, con el código de la tarjeta: `e10-02-estructura`, `e10-03-escenas`…
- Commits pequeños y en español que digan qué cambió («Agrega escena del menú principal»).
- Para unir a `main` se abre un pull request y otro integrante lo revisa antes de aceptarlo.

---

## 6. Cómo correr el proyecto

1. Clonar el repositorio.
2. Abrir la carpeta en VS Code e instalar la extensión **Live Server**.
3. Abrir `index.html` con «Open with Live Server» (abrirlo con doble clic no funciona: el navegador bloquea la carga de imágenes por política de archivos locales).
4. Para probarlo en el teléfono: abrir el enlace publicado de GitHub Pages, o la dirección de Live Server con la IP del PC, estando en la misma red Wi-Fi.

---

## 7. Dónde está el resto del contexto

- **Diseño completo del juego** (historia, personajes, niveles, reglas, misiones, catálogo de residuos, algoritmos de recoger y clasificar): `contexto_desarrollo/README.md`.
- **GDD oficial**: `E06_GDD/E06-01_GDD.docx` (OneDrive). Si este documento y el GDD no coinciden, manda el GDD.
- **Decisiones del proyecto**: `docs/DECISIONES.md` (D-020 define Phaser 3 y el modo PC/teléfono).
- **Mockups de pantallas**: `E03_Design_Thinking/4_Prototipar/mocks_consolidado.pdf` (OneDrive).

Toda diferencia entre lo que se programe y lo que dice este documento o el GDD se registra como una decisión nueva (código `D-0xx`), con su porqué.
