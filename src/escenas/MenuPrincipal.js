// MenuPrincipal: pantalla inicial con el logo y las opciones del juego.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';

// Cada opción: texto, color del botón y escena a la que lleva.
const OPCIONES = [
  ['Jugar', 'verde', 'NombreJugador'],
  ['Cómo jugar', 'azul', 'ComoJugar'],
  ['Guía de canecas', 'azul', 'GuiaCanecas'],
  ['Puntajes', 'amarillo', 'Puntajes'],
  ['Créditos', 'amarillo', 'Creditos'],
];
const FUENTE = 'Trebuchet MS, Arial, sans-serif';

export default class MenuPrincipal extends Phaser.Scene {
  constructor() {
    super('MenuPrincipal');
  }

  create() {
    this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
    this.dibujarLogo();
    new Panel(this, 640, 432, 420, 380);
    this.crearBotones();
    this.mostrarAyuda();
  }

  // Logo provisional en texto hasta tener el logo de Angela en assets/.
  dibujarLogo() {
    this.add.text(640, 90, 'ZonaCero', {
      fontFamily: FUENTE,
      fontSize: '104px',
      fontStyle: 'bold',
      color: '#7ed957',
      stroke: '#1b2433',
      strokeThickness: 14,
    }).setOrigin(0.5);
    this.add.text(640, 168, 'Cero basura en nuestra zona', {
      fontFamily: FUENTE,
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#1b2433',
      strokeThickness: 6,
    }).setOrigin(0.5);
  }

  crearBotones() {
    const botones = [];
    for (let i = 0; i < OPCIONES.length; i++) {
      const [texto, color, destino] = OPCIONES[i];
      botones.push(new Boton(this, 640, 296 + i * 68, texto, () => this.scene.start(destino), {
        color,
      }));
    }
    new GrupoBotones(this, botones);
  }

  // La barra de ayuda de teclas solo se muestra en el PC.
  mostrarAyuda() {
    if (this.sys.game.device.input.touch) {
      return;
    }
    this.add.text(640, 698, 'Flechas: elegir  ·  ENTER: aceptar', {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: '#ffffff',
      stroke: '#1b2433',
      strokeThickness: 5,
    }).setOrigin(0.5);
  }
}
