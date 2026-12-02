// Puerta: salida del nivel. Empieza cerrada (con candado) y se abre al cumplir el objetivo.
// Se ubica por el centro de su base. Cada nivel elige sus imágenes: puerta de la casa, arco o puerta de vidrio.
import Obstaculo from './Obstaculo.js';
import DibujoPixel, { PIXEL, CONTORNO } from './DibujoPixel.js';

export default class Puerta extends Phaser.GameObjects.Image {
  // opciones: cerrada y abierta (claves de imagen), ancho del hueco, candado (dibujarlo encima) y
  // fondoAbierto (rectángulo oscuro que se ve por el hueco de la puerta de la casa).
  constructor(escena, x, y, { cerrada = 'puerta-cerrada', abierta = 'puerta-abierta', ancho = 90, candado = false, fondoAbierto = false } = {}) {
    super(escena, x, y, cerrada);
    this.abierta = false;
    this.claveAbierta = abierta;
    this.ancho = ancho;
    this.setOrigin(0.5, 1).setDepth(y);
    escena.add.existing(this);

    this.hueco = fondoAbierto
      ? escena.add.rectangle(x, y - 54, ancho - 20, 100, 0x2b1a10).setDepth(y - 1).setVisible(false)
      : null;
    this.candado = candado ? this.dibujarCandado(escena, x, y - this.height / 2) : null;
    // Mientras está cerrada, este bloque tapa el hueco de la pared.
    this.bloqueo = new Obstaculo(escena, x - ancho / 2, y - 120, ancho, 120);
    // Zona de salida: al pisarla con la puerta abierta se termina el nivel.
    this.salida = escena.add.zone(x, y - 10, ancho - 30, 24);
    escena.physics.add.existing(this.salida, true);
  }

  // Candado de rectángulos, como el del mapa (la puerta de la casa ya lo trae dibujado).
  dibujarCandado(escena, x, y) {
    const g = escena.add.graphics().setDepth(this.depth + 1);
    g.fillStyle(CONTORNO);
    g.fillRect(x - 3 * PIXEL, y - 6 * PIXEL, 6 * PIXEL, PIXEL);
    g.fillRect(x - 4 * PIXEL, y - 5 * PIXEL, PIXEL, 3 * PIXEL);
    g.fillRect(x + 3 * PIXEL, y - 5 * PIXEL, PIXEL, 3 * PIXEL);
    DibujoPixel.caja(g, x - 5 * PIXEL, y - 2 * PIXEL, 10 * PIXEL, 8 * PIXEL, CONTORNO);
    DibujoPixel.caja(g, x - 4 * PIXEL, y - PIXEL, 8 * PIXEL, 6 * PIXEL, 0xe0b23a);
    g.fillStyle(CONTORNO);
    g.fillRect(x - PIXEL / 2, y, PIXEL, 3 * PIXEL);
    return g;
  }

  abrir() {
    this.abierta = true;
    this.setTexture(this.claveAbierta);
    if (this.hueco) this.hueco.setVisible(true);
    if (this.candado) this.candado.setVisible(false);
    this.bloqueo.body.enable = false;
  }
}
