// NombreJugador: el jugador escribe su nombre; se valida que no esté vacío y tenga máximo 12 caracteres.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import { Partida } from '../datos/Partida.js';

const MAXIMO_CARACTERES = 12;
const ESTILO_TEXTO = {
  fontFamily: 'Trebuchet MS, Arial, sans-serif',
  fontStyle: 'bold',
};
const ESTILO_CAMPO = [
  'width: 440px', 'padding: 10px 14px', 'font: bold 30px Trebuchet MS, Arial, sans-serif',
  'text-align: center', 'color: #1b2433', 'background: #fffbe9', 'border: 4px solid #1b2433',
  'border-radius: 0', 'outline: none', 'box-shadow: 0 4px 0 rgba(27, 36, 51, 0.5)',
].join('; ');

export default class NombreJugador extends Phaser.Scene {
  constructor() {
    super('NombreJugador');
  }

  create() {
    this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.45);
    new Panel(this, 640, 360, 660, 460);

    this.add.text(640, 200, '¿Cómo te llamas?', {
      ...ESTILO_TEXTO,
      fontSize: '44px',
      color: '#3b2412',
    }).setOrigin(0.5);
    this.add.text(640, 248, `Escribe tu nombre (máximo ${MAXIMO_CARACTERES} caracteres)`, {
      ...ESTILO_TEXTO,
      fontSize: '22px',
      color: '#5a3a1e',
    }).setOrigin(0.5);

    this.crearCampo();
    this.contador = this.add.text(640, 368, '', {
      ...ESTILO_TEXTO,
      fontSize: '22px',
      color: '#5a3a1e',
    }).setOrigin(0.5);
    this.mensajeError = this.add.text(640, 412, '', {
      ...ESTILO_TEXTO,
      fontSize: '22px',
      color: '#c8323a',
      align: 'center',
      wordWrap: {
        width: 560,
      },
    }).setOrigin(0.5);
    this.actualizarContador();

    const volver = new Boton(this, 500, 500, 'Volver', () => this.scene.start('MenuPrincipal'), {
      color: 'rojo',
      ancho: 240,
    });
    const continuar = new Boton(this, 780, 500, 'Continuar', () => this.confirmar(), {
      color: 'verde',
      ancho: 240,
    });
    new GrupoBotones(this, [volver, continuar], {
      inicial: 1,
    });
  }

  // Campo de texto HTML encima del lienzo: en el teléfono abre el teclado del sistema.
  crearCampo() {
    this.campo = this.add.dom(640, 318, 'input', ESTILO_CAMPO);
    const entrada = this.campo.node;
    entrada.type = 'text';
    entrada.placeholder = 'Tu nombre';
    entrada.autocomplete = 'off';
    entrada.value = Partida.nombre;

    // Lo que se escribe en el campo no debe llegar a los atajos del juego (flechas, ENTER de los botones).
    entrada.addEventListener('keydown', (evento) => {
      evento.stopPropagation();
      if (evento.key === 'Enter') {
        this.confirmar();
      }
    });
    entrada.addEventListener('keyup', (evento) => evento.stopPropagation());
    entrada.addEventListener('input', () => this.actualizarContador());
    this.time.delayedCall(100, () => entrada.focus());
  }

  actualizarContador() {
    const largo = this.campo.node.value.trim().length;
    this.contador.setText(`${largo} / ${MAXIMO_CARACTERES}`);
    this.contador.setColor(largo > MAXIMO_CARACTERES ? '#c8323a' : '#5a3a1e');
    this.mensajeError.setText('');
  }

  // Devuelve el mensaje de error, o null si el nombre es válido.
  validarNombre(nombre) {
    if (nombre.length === 0) {
      return `El nombre no puede estar vacío. Usa máximo ${MAXIMO_CARACTERES} caracteres.`;
    }
    if (nombre.length > MAXIMO_CARACTERES) {
      return `Es muy largo (${nombre.length} caracteres). Usa máximo ${MAXIMO_CARACTERES}.`;
    }
    return null;
  }

  confirmar() {
    const nombre = this.campo.node.value.trim();
    const error = this.validarNombre(nombre);
    if (error) {
      this.mensajeError.setText(error);
      this.campo.node.focus();
      return;
    }
    Partida.reiniciarProgreso(); // Jugar empieza una partida nueva
    Partida.nombre = nombre;
    this.scene.start('MapaNiveles');
  }
}
