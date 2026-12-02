// IconoCaneca: dibujo pequeño de una caneca en pixel art, con el color y el símbolo de su tipo.
// Se usa en el mapa, la guía de canecas y el HUD. Se ubica por el centro de su base.
import DibujoPixel, { PIXEL, CONTORNO } from './DibujoPixel.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

// Colores según el código de la Resolución 2184 de 2019 (skill zonacero-arte).
const COLORES = {
  [TipoResiduo.BLANCA]: { cuerpo: 0xf2f2ee, tapa: 0xd2d4d0, simbolo: 0x2a4a8a },
  [TipoResiduo.NEGRA]: { cuerpo: 0x2f343d, tapa: 0x1f232a, simbolo: 0xc9ccd2 },
  [TipoResiduo.VERDE]: { cuerpo: 0x3fae3c, tapa: 0x2a7a2c, simbolo: 0xd8f5c0 },
  [TipoResiduo.POSCONSUMO]: { cuerpo: 0x8a929c, tapa: 0x5f666f, simbolo: 0xf0c020 },
};
const ANCHO = 32;
const ALTO = 40;

export default class IconoCaneca extends Phaser.GameObjects.Graphics {
  constructor(escena, x, y, tipo) {
    super(escena);
    const c = COLORES[tipo];
    const izq = x - ANCHO / 2;
    const arriba = y - ALTO;

    DibujoPixel.caja(this, izq, arriba + 2 * PIXEL, ANCHO, ALTO - 2 * PIXEL, CONTORNO);                     // contorno del cuerpo
    DibujoPixel.caja(this, izq + PIXEL, arriba + 3 * PIXEL, ANCHO - 2 * PIXEL, ALTO - 4 * PIXEL, c.cuerpo);
    DibujoPixel.caja(this, izq - PIXEL, arriba, ANCHO + 2 * PIXEL, 3 * PIXEL, CONTORNO);                    // contorno de la tapa
    this.fillStyle(c.tapa);
    this.fillRect(izq, arriba + PIXEL, ANCHO, PIXEL);
    this.dibujarSimbolo(tipo, x, arriba + 5 * PIXEL, c.simbolo);
    escena.add.existing(this);
  }

  // Símbolo de 3x3 píxeles de arte: reciclaje (blanca), X (negra), hoja (verde), peligro (posconsumo).
  dibujarSimbolo(tipo, centroX, arriba, color) {
    const FORMAS = {
      [TipoResiduo.BLANCA]: ['111', '101', '111'],
      [TipoResiduo.NEGRA]: ['101', '010', '101'],
      [TipoResiduo.VERDE]: ['011', '111', '110'],
      [TipoResiduo.POSCONSUMO]: ['010', '010', '000', '010'],
    };
    const forma = FORMAS[tipo];
    this.fillStyle(color);
    for (let fila = 0; fila < forma.length; fila++) {
      for (let columna = 0; columna < forma[fila].length; columna++) {
        if (forma[fila][columna] === '1') {
          this.fillRect(centroX + (columna - 1.5) * PIXEL, arriba + fila * PIXEL, PIXEL, PIXEL);
        }
      }
    }
  }
}
