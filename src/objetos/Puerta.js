// Puerta: salida del nivel. Empieza cerrada y se abre al cumplir el objetivo.
// Hay dos formas: la puerta de la casa (dibujada en el fondo; al abrirse aparece encima la puerta abierta) y la reja
// de los demás niveles (entre dos pilares, abajo del escenario; se dibuja por código con un candado y se desvanece).
// Se ubica por el centro de su base.
import Obstaculo from './Obstaculo.js';
import DibujoPixel, { PIXEL, CONTORNO } from './DibujoPixel.js';

const HIERRO = 0x39414f;
const HIERRO_CLARO = 0x6a7587;
const LADRILLO = 0xb4553a;
const LADRILLO_OSCURO = 0x8a3c26;

export default class Puerta extends Phaser.GameObjects.Image {
  // opciones: abierta (clave de la imagen de la puerta abierta), ancho del hueco, reja (true = dibujar la reja),
  // pilares (true = dibujar también los pilares de ladrillo).
  constructor(escena, x, y, { abierta = null, ancho = 90, reja = false, pilares = false } = {}) {
    super(escena, x, y, abierta || '__DEFAULT');
    this.abierta = false;
    this.ancho = ancho;
    this.setOrigin(0.5, 1).setDepth(y);
    escena.add.existing(this);
    this.setVisible(false); // la puerta cerrada ya está en el fondo; la abierta aparece al abrir

    this.reja = reja ? this.dibujarReja(escena, x, y, ancho, pilares) : null;
    if (reja) {
      // Salida abajo: el bloque tapa el hueco del borde y la zona de salida está en el borde de abajo.
      this.bloqueo = new Obstaculo(escena, x - ancho / 2, 690, ancho, 30);
      this.salida = escena.add.zone(x, 710, ancho - 30, 20);
    } else {
      // Salida arriba (puerta de la casa): el bloque tapa el hueco de la pared.
      this.bloqueo = new Obstaculo(escena, x - ancho / 2, y - 120, ancho, 120);
      this.salida = escena.add.zone(x, y - 10, ancho - 30, 24);
    }
    escena.physics.add.existing(this.salida, true);
  }

  // Reja de hierro con candado entre dos pilares; los pilares solo se dibujan si el fondo no los trae.
  dibujarReja(escena, x, y, ancho, pilares) {
    const g = escena.add.graphics().setDepth(700);
    const izq = x - ancho / 2;
    const alto = 64;
    if (pilares) {
      for (const lado of [izq - 46, izq + ancho + 2]) {
        DibujoPixel.caja(g, lado, y - 110, 44, 110, CONTORNO);
        DibujoPixel.caja(g, lado + PIXEL, y - 106, 44 - 2 * PIXEL, 102, LADRILLO);
        g.fillStyle(LADRILLO_OSCURO);
        for (let fila = 0; fila < 6; fila++) g.fillRect(lado + PIXEL, y - 100 + fila * 17, 44 - 2 * PIXEL, 3);
        DibujoPixel.caja(g, lado - 4, y - 122, 52, 14, 0xd9c9a8);
      }
    }
    // Barrotes y travesaños.
    g.fillStyle(CONTORNO);
    g.fillRect(izq, y - alto - 4, ancho, 10);
    g.fillRect(izq, y - 14, ancho, 10);
    g.fillStyle(HIERRO);
    for (let bx = izq + 8; bx < izq + ancho - 6; bx += 24) g.fillRect(bx, y - alto, 9, alto - 4);
    g.fillStyle(HIERRO_CLARO);
    for (let bx = izq + 8; bx < izq + ancho - 6; bx += 24) g.fillRect(bx + 2, y - alto, 2, alto - 4);
    this.dibujarCandado(g, x, y - alto / 2 - 2);
    return g;
  }

  // Candado de rectángulos, como el del mapa.
  dibujarCandado(g, x, y) {
    const p = PIXEL;
    g.fillStyle(CONTORNO);
    g.fillRect(x - 3 * p, y - 6 * p, 6 * p, p);
    g.fillRect(x - 4 * p, y - 5 * p, p, 3 * p);
    g.fillRect(x + 3 * p, y - 5 * p, p, 3 * p);
    DibujoPixel.caja(g, x - 5 * p, y - 2 * p, 10 * p, 8 * p, CONTORNO);
    DibujoPixel.caja(g, x - 4 * p, y - p, 8 * p, 6 * p, 0xe0b23a);
    g.fillStyle(CONTORNO);
    g.fillRect(x - p / 2, y, p, 3 * p);
  }

  abrir() {
    this.abierta = true;
    this.bloqueo.body.enable = false;
    if (this.reja) {
      this.scene.tweens.add({ targets: this.reja, alpha: 0, y: -30, duration: 500 });
    } else {
      this.setVisible(true);
    }
  }
}
