// Configuración del juego: tamaño, escala, física y la lista de escenas.
import Precarga from './escenas/Precarga.js';
import MenuPrincipal from './escenas/MenuPrincipal.js';
import NombreJugador from './escenas/NombreJugador.js';
import MapaNiveles from './escenas/MapaNiveles.js';
import Instruccion from './escenas/Instruccion.js';
import NivelCasa from './escenas/NivelCasa.js';
import NivelParque from './escenas/NivelParque.js';
import NivelUniversidad from './escenas/NivelUniversidad.js';
import NivelCiudad from './escenas/NivelCiudad.js';
import Hud from './escenas/Hud.js';
import ControlesTactiles from './escenas/ControlesTactiles.js';
import Dialogo from './escenas/Dialogo.js';
import MenuPausa from './escenas/MenuPausa.js';
import FinNivel from './escenas/FinNivel.js';
import RecorridoFinal from './escenas/RecorridoFinal.js';
import Victoria from './escenas/Victoria.js';
import Derrota from './escenas/Derrota.js';
import ComoJugar from './escenas/ComoJugar.js';
import GuiaCanecas from './escenas/GuiaCanecas.js';
import Puntajes from './escenas/Puntajes.js';
import Creditos from './escenas/Creditos.js';

const configuracion = {
  type: Phaser.AUTO,
  parent: 'juego',
  width: 1280,
  height: 720,
  backgroundColor: '#12261E',
  pixelArt: false,                         // suaviza al escalar (D-030): los personajes se ven menos pixelados
  antialias: true,
  roundPixels: false,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
  // para el campo del nombre
  dom: {
    createContainer: true,
  },
  // multitoque en el teléfono
  input: {
    activePointers: 3,
  },
  scene: [
    Precarga,
    MenuPrincipal,
    NombreJugador,
    MapaNiveles,
    Instruccion,
    NivelCasa,
    NivelParque,
    NivelUniversidad,
    NivelCiudad,
    Hud,
    ControlesTactiles,
    Dialogo,
    MenuPausa,
    FinNivel,
    RecorridoFinal,
    Victoria,
    Derrota,
    ComoJugar,
    GuiaCanecas,
    Puntajes,
    Creditos,
  ],
};

const juego = new Phaser.Game(configuracion);

// Cuando el juego arranca, se quita el mensaje «Cargando…» de la página (index.html).
juego.events.once('ready', () => document.getElementById('estado')?.remove());
