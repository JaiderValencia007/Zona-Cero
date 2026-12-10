// Boton: botón de menú en estilo pixel art que responde a clic y toque.
// Las flechas y ENTER los maneja GrupoBotones, para que ENTER solo active el botón elegido.
import DibujoPixel, { PIXEL, CONTORNO } from './DibujoPixel.js';

// Colores tomados del kit de interfaz (referencias/interfaz-botones-marcos-iconos.jpg).
const COLORES = {
  verde: {
    base: 0x3fae3c,
    luz: 0x6fd65a,
    sombra: 0x2a7a2c,
  },
  azul: {
    base: 0x3a7bd5,
    luz: 0x6aa6ee,
    sombra: 0x285a9e,
  },
  amarillo: {
    base: 0xe8b21c,
    luz: 0xffd95a,
    sombra: 0xa87a10,
  },
  rojo: {
    base: 0xc8323a,
    luz: 0xe86060,
    sombra: 0x8e2028,
  },
};
const COLOR_SELECCION = 0xffe27a;

export default class Boton extends Phaser.GameObjects.Container {
  constructor(escena, x, y, texto, alPulsar, {
    color = 'verde',
    ancho = 340,
    alto = 56,
  } = {}) {
    super(escena, x, y);
    this.alPulsar = alPulsar;
    this.colores = COLORES[color];
    this.ancho = ancho;
    this.alto = alto;

    this.fondo = escena.add.graphics();
    this.etiqueta = escena.add.text(0, -2, texto, {
      fontFamily: 'Trebuchet MS, Arial, sans-serif',
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#1b2433',
      strokeThickness: 6,
    }).setOrigin(0.5);
    this.add([this.fondo, this.etiqueta]);

    this.setSize(ancho, alto);
    this.setInteractive({
      useHandCursor: true,
    });
    this.on('pointerdown', () => this.pulsar());
    this.dibujar(false);
    escena.add.existing(this);
  }

  pulsar() {
    this.alPulsar();
  }

  setSeleccionado(seleccionado) {
    this.dibujar(seleccionado);
    return this;
  }

  // Dibuja el botón: marco amarillo si está elegido, contorno, relleno, brillo arriba y sombra abajo.
  dibujar(seleccionado) {
    const g = this.fondo;
    const w = this.ancho;
    const h = this.alto;
    const x = -w / 2;
    const y = -h / 2;
    g.clear();
    if (seleccionado) {
      DibujoPixel.caja(g, x - 2 * PIXEL, y - 2 * PIXEL, w + 4 * PIXEL, h + 4 * PIXEL, COLOR_SELECCION);
    }
    DibujoPixel.caja(g, x, y + PIXEL, w, h, CONTORNO, 0.5);
    DibujoPixel.caja(g, x, y, w, h, CONTORNO);
    DibujoPixel.caja(g, x + PIXEL, y + PIXEL, w - 2 * PIXEL, h - 2 * PIXEL, this.colores.base);
    g.fillStyle(this.colores.luz);
    g.fillRect(x + 2 * PIXEL, y + PIXEL, w - 4 * PIXEL, 2 * PIXEL);
    g.fillStyle(this.colores.sombra);
    g.fillRect(x + 2 * PIXEL, y + h - 3 * PIXEL, w - 4 * PIXEL, 2 * PIXEL);
  }
}
