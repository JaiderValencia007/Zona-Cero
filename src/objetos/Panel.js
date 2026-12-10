// Panel: marco de madera con fondo crema, como los marcos del kit de interfaz. Se ubica por su centro.
import DibujoPixel, { PIXEL } from './DibujoPixel.js';

const MADERA_OSCURA = 0x2b1a10;
const MADERA = 0x7a4a26;
const MADERA_CLARA = 0xa0652f;
const BORDE_INTERNO = 0x4a2c16;
const CREMA = 0xf3e6c4;
const DORADO = 0xe0b23a;

export default class Panel extends Phaser.GameObjects.Graphics {
  constructor(escena, x, y, ancho, alto) {
    super(escena);
    const izq = x - ancho / 2;
    const arriba = y - alto / 2;
    const p = PIXEL;

    DibujoPixel.caja(this, izq, arriba + 2 * p, ancho, alto, MADERA_OSCURA, 0.4); // sombra
    DibujoPixel.caja(this, izq, arriba, ancho, alto, MADERA_OSCURA);               // contorno
    DibujoPixel.caja(this, izq + p, arriba + p, ancho - 2 * p, alto - 2 * p, MADERA);
    this.fillStyle(MADERA_CLARA);
    this.fillRect(izq + 2 * p, arriba + p, ancho - 4 * p, p);                        // brillo de la madera
    DibujoPixel.caja(this, izq + 4 * p, arriba + 4 * p, ancho - 8 * p, alto - 8 * p, BORDE_INTERNO);
    DibujoPixel.caja(this, izq + 5 * p, arriba + 5 * p, ancho - 10 * p, alto - 10 * p, CREMA);
    this.dibujarEsquinas(izq, arriba, ancho, alto);
    escena.add.existing(this);
  }

  // Remaches dorados en las 4 esquinas.
  dibujarEsquinas(izq, arriba, ancho, alto) {
    const p = PIXEL;
    const lado = 4 * p;
    const posiciones = [
      [izq, arriba],
      [izq + ancho - lado, arriba],
      [izq, arriba + alto - lado],
      [izq + ancho - lado, arriba + alto - lado],
    ];
    for (const [ex, ey] of posiciones) {
      this.fillStyle(MADERA_OSCURA);
      this.fillRect(ex, ey, lado, lado);
      this.fillStyle(DORADO);
      this.fillRect(ex + p, ey + p, lado - 2 * p, lado - 2 * p);
    }
  }
}
