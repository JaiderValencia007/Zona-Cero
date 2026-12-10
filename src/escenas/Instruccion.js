// Instruccion: instrucción educativa antes de cada nivel: explica lo nuevo que se va a clasificar.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import IconoCaneca from '../objetos/IconoCaneca.js';
import { Partida } from '../datos/Partida.js';
import { NIVELES } from '../datos/Niveles.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';

export default class Instruccion extends Phaser.Scene {
  constructor() {
    super('Instruccion');
  }

  create() {
    const nivel = NIVELES[Partida.nivelActual - 1];
    const instruccion = nivel.instruccion;
    this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.5);
    new Panel(this, 640, 372, 1080, 620);

    this.add.text(640, 100, `Nivel ${nivel.numero} · ${nivel.nombre}`, {
      fontFamily: FUENTE,
      fontSize: '26px',
      fontStyle: 'bold',
      color: '#5a3a1e',
    }).setOrigin(0.5);
    this.add.text(640, 148, instruccion.titulo, {
      fontFamily: FUENTE,
      fontSize: '40px',
      fontStyle: 'bold',
      color: '#2e8b3a',
      align: 'center',
      wordWrap: {
        width: 960,
      },
    }).setOrigin(0.5);
    this.add.text(640, 232, instruccion.texto, {
      fontFamily: FUENTE,
      fontSize: '26px',
      color: CAFE,
      align: 'center',
      wordWrap: {
        width: 920,
      },
    }).setOrigin(0.5);

    this.dibujarEjemplos(instruccion.ejemplos);

    const mapa = new Boton(this, 480, 626, 'Mapa', () => this.scene.start('MapaNiveles'), {
      color: 'rojo',
      ancho: 240,
    });
    const empezar = new Boton(this, 800, 626, 'Empezar', () => this.scene.start(nivel.escena), {
      ancho: 240,
    });
    new GrupoBotones(this, [mapa, empezar], {
      inicial: 1,
    });
  }

  // Cada ejemplo: la caneca dibujada y qué va en ella.
  dibujarEjemplos(ejemplos) {
    for (let i = 0; i < ejemplos.length; i++) {
      const y = 330 + i * 86;
      new IconoCaneca(this, 230, y + 60, ejemplos[i].tipo, 64);
      this.add.text(300, y + 6, ejemplos[i].texto, {
        fontFamily: FUENTE,
        fontSize: '26px',
        color: CAFE,
        wordWrap: {
          width: 640,
        },
      });
    }
  }
}
