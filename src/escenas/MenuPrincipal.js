// MenuPrincipal: pantalla inicial con el logo y las opciones del juego.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import { Partida } from '../datos/Partida.js';

// Cada opción: texto, color del botón y escena a la que lleva (null = Salir).
const OPCIONES = [
  ['Jugar', 'verde', 'NombreJugador'],
  ['Cómo jugar', 'azul', 'ComoJugar'],
  ['Guía de canecas', 'azul', 'GuiaCanecas'],
  ['Puntajes', 'amarillo', 'Puntajes'],
  ['Créditos', 'amarillo', 'Creditos'],
  ['Salir', 'rojo', null],
];
const FUENTE = 'Trebuchet MS, Arial, sans-serif';

export default class MenuPrincipal extends Phaser.Scene {
  constructor() {
    super('MenuPrincipal');
  }

  create() {
    this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
    this.dibujarLogo();
    new Panel(this, 640, 440, 420, 460);
    this.crearBotones();
    this.crearBotonDebug();
    this.mostrarAyuda();
  }

  // Logo provisional en texto hasta tener el logo de Angela en assets/.
  dibujarLogo() {
    this.add.text(640, 90, 'ZonaCero', {
      fontFamily: FUENTE, fontSize: '104px', fontStyle: 'bold',
      color: '#7ed957', stroke: '#1b2433', strokeThickness: 14,
    }).setOrigin(0.5);
    this.add.text(640, 168, 'Cero basura en nuestra zona', {
      fontFamily: FUENTE, fontSize: '28px', fontStyle: 'bold',
      color: '#ffffff', stroke: '#1b2433', strokeThickness: 6,
    }).setOrigin(0.5);
  }

  crearBotones() {
    const botones = [];
    for (let i = 0; i < OPCIONES.length; i++) {
      const [texto, color, destino] = OPCIONES[i];
      const accion = destino ? () => this.scene.start(destino) : () => this.salir();
      botones.push(new Boton(this, 640, 262 + i * 64, texto, accion, { color }));
    }
    new GrupoBotones(this, botones);
  }

  // Modo debug: con él activado, el mapa muestra todos los niveles abiertos para probarlos sin pasar los anteriores.
  crearBotonDebug() {
    const texto = () => `Modo debug: ${Partida.debug ? 'SÍ' : 'NO'}`;
    const boton = new Boton(this, 1110, 670, texto(), () => {
      Partida.debug = !Partida.debug;
      boton.etiqueta.setText(texto());
    }, { color: 'amarillo', ancho: 300, alto: 48 });
    boton.etiqueta.setFontSize(24);
  }

  // La barra de ayuda de teclas solo se muestra en el PC.
  mostrarAyuda() {
    if (this.sys.game.device.input.touch) return;
    this.add.text(640, 698, 'Flechas: elegir  ·  ENTER: aceptar', {
      fontFamily: FUENTE, fontSize: '22px', color: '#ffffff', stroke: '#1b2433', strokeThickness: 5,
    }).setOrigin(0.5);
  }

  // En el navegador no se puede cerrar la pestaña desde el juego: se despide y avisa.
  salir() {
    if (this.aviso) this.aviso.destroy();
    this.aviso = this.add.text(640, 360, '¡Gracias por jugar!\nYa puedes cerrar la pestaña.', {
      fontFamily: FUENTE, fontSize: '34px', fontStyle: 'bold', align: 'center',
      color: '#ffffff', backgroundColor: '#1b2433', padding: { x: 24, y: 16 },
    }).setOrigin(0.5);
    this.time.delayedCall(2500, () => this.aviso.destroy());
  }
}
