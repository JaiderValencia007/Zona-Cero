// GuiaCanecas: qué va en cada caneca (blanca, negra, verde) y en el punto posconsumo, con ejemplos.
// Se abre desde el menú principal o, encima del juego, desde la pausa (datos.superpuesta).
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import IconoCaneca from '../objetos/IconoCaneca.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';
const GUIA = [
  {
    tipo: TipoResiduo.BLANCA,
    nombre: 'Blanca',
    que: 'Aprovechables, limpios y secos',
    ejemplos: 'Botellas, latas, vidrio, papel y cartón limpios',
  },
  {
    tipo: TipoResiduo.NEGRA,
    nombre: 'Negra',
    que: 'No aprovechables o sucios',
    ejemplos: 'Servilletas usadas, empaques de mecato, cartón con grasa',
  },
  {
    tipo: TipoResiduo.VERDE,
    nombre: 'Verde',
    que: 'Orgánicos',
    ejemplos: 'Cáscaras, restos de comida y hojas secas',
  },
  {
    tipo: TipoResiduo.POSCONSUMO,
    nombre: 'Posconsumo',
    que: 'Peligrosos: no es una caneca',
    ejemplos: 'Pilas, medicamentos, celulares y bombillos',
  },
];

export default class GuiaCanecas extends Phaser.Scene {
  constructor() {
    super('GuiaCanecas');
  }

  init(datos) {
    this.superpuesta = Boolean(datos && datos.superpuesta);
  }

  create() {
    if (this.superpuesta) {
      this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.7);
    } else {
      this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
      this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.45);
    }
    new Panel(this, 640, 366, 1200, 640);
    this.add.text(640, 104, 'Guía de canecas', {
      fontFamily: FUENTE,
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    }).setOrigin(0.5);
    this.add.text(640, 152, 'Código de colores de Colombia (Resolución 2184 de 2019)', {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: '#5a3a1e',
    }).setOrigin(0.5);

    for (let i = 0; i < GUIA.length; i++) {
      this.dibujarColumna(GUIA[i], 200 + i * 293);
    }

    new GrupoBotones(this, [new Boton(this, 640, 636, 'Volver', () => this.volver(), {
      color: 'rojo',
      ancho: 260,
    })]);
    this.input.keyboard?.on('keydown-ESC', () => this.volver());
  }

  dibujarColumna(caneca, x) {
    new IconoCaneca(this, x, 332, caneca.tipo, 108);
    this.add.text(x, 356, caneca.nombre, {
      fontFamily: FUENTE,
      fontSize: '30px',
      fontStyle: 'bold',
      color: CAFE,
    }).setOrigin(0.5);
    this.add.text(x, 408, caneca.que, {
      fontFamily: FUENTE,
      fontSize: '23px',
      fontStyle: 'bold',
      color: '#285a9e',
      align: 'center',
      wordWrap: {
        width: 260,
      },
    }).setOrigin(0.5, 0);
    this.add.text(x, 484, caneca.ejemplos, {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: CAFE,
      align: 'center',
      wordWrap: {
        width: 260,
      },
    }).setOrigin(0.5, 0);
  }

  // Desde la pausa se cierra la guía y se reanuda el menú; desde el menú principal se vuelve a él.
  volver() {
    if (this.superpuesta) {
      this.scene.resume('MenuPausa');
      this.scene.stop();
    } else {
      this.scene.start('MenuPrincipal');
    }
  }
}
