// ComoJugar: controles en PC y en el teléfono, y las reglas del juego (puntos, vidas, tiempo y estrellas).
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import DibujoPixel, { CONTORNO } from '../objetos/DibujoPixel.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';
// Cada control: teclas (como se dibujan) y qué hace.
const CONTROLES = [
  [['←', '↑', '↓', '→'], 'Moverte'],
  [['E'], 'Recoger un residuo o hablar'],
  [['ESPACIO'], 'Depositar en la caneca'],
  [['P'], 'Pausar'],
];
const REGLAS = [
  'Recoge un residuo y llévalo a su caneca.',
  'Acertar: +10 puntos. Fallar (desde el nivel 2): −1 vida y −5 puntos.',
  'Si fallas, el residuo vuelve a su lugar.',
  'Tienes 3 vidas y 2 minutos por nivel (el 1 es tutorial).',
  'Acierta lo del objetivo y la puerta se abre.',
  'Cada nivel da hasta 3 estrellas: pasarlo, máximo 2 errores y cumplir la misión.',
];

export default class ComoJugar extends Phaser.Scene {
  constructor() {
    super('ComoJugar');
  }

  create() {
    this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.45);
    new Panel(this, 640, 366, 1160, 640);
    this.add.text(640, 104, 'Cómo jugar', {
      fontFamily: FUENTE,
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    }).setOrigin(0.5);

    this.dibujarControles();
    this.dibujarReglas();

    new GrupoBotones(this, [new Boton(this, 640, 626, 'Volver', () => this.scene.start('MenuPrincipal'), {
      color: 'rojo',
      ancho: 260,
    })]);
    this.input.keyboard?.on('keydown-ESC', () => this.scene.start('MenuPrincipal'));
  }

  dibujarControles() {
    this.add.text(190, 170, 'En el computador', {
      fontFamily: FUENTE,
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#285a9e',
    });
    for (let i = 0; i < CONTROLES.length; i++) {
      const [teclas, texto] = CONTROLES[i];
      const y = 240 + i * 76;
      let x = 190;
      for (let t = 0; t < teclas.length; t++) {
        x += this.dibujarTecla(x, y, teclas[t]) + 8;
      }
      this.add.text(x + 14, y, texto, {
        fontFamily: FUENTE,
        fontSize: '24px',
        color: CAFE,
        wordWrap: {
          width: 260,
        },
      }).setOrigin(0, 0.5);
    }
    this.add.text(190, 520, 'En el teléfono: usa los botones\nde la pantalla (joystick, Recoger,\nDepositar y Pausa).', {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: '#5a3a1e',
      lineSpacing: 4,
    });
  }

  // Dibuja una tecla del teclado y devuelve su ancho.
  dibujarTecla(x, y, etiqueta) {
    const ancho = etiqueta.length > 1 ? 118 : 48;
    const g = this.add.graphics();
    DibujoPixel.caja(g, x, y - 24, ancho, 52, CONTORNO);
    DibujoPixel.caja(g, x + 4, y - 20, ancho - 8, 40, 0xf5ecd0);
    this.add.text(x + ancho / 2, y - 2, etiqueta, {
      fontFamily: FUENTE,
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#1b2433',
    }).setOrigin(0.5);
    return ancho;
  }

  dibujarReglas() {
    this.add.text(720, 170, 'Cómo se gana', {
      fontFamily: FUENTE,
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#285a9e',
    });
    this.add.text(720, 224, REGLAS.map((regla) => `• ${regla}`).join('\n'), {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: CAFE,
      wordWrap: {
        width: 420,
      },
      lineSpacing: 8,
    });
  }
}
