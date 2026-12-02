// Claudio: el protagonista. Se mueve leyendo Controles (igual con teclado o con botones táctiles),
// choca con los obstáculos y muestra sobre la cabeza un globo con el residuo que lleva en la mano.
import DibujoPixel, { CONTORNO } from './DibujoPixel.js';
import { Controles } from '../datos/Controles.js';

const VELOCIDAD = 200;
const ANCHO_PIES = 30;
const ALTO_PIES = 18;

export default class Claudio extends Phaser.Physics.Arcade.Sprite {
  constructor(escena, x, y) {
    super(escena, x, y, 'claudio-frente');
    escena.add.existing(this);
    escena.physics.add.existing(this);
    this.setOrigin(0.5, 1); // (x, y) son los pies: así se ordena quién va delante
    this.setCollideWorldBounds(true);
    this.vista = 'claudio-frente';
    this.ajustarCuerpo();
    this.crearGlobo(escena);
  }

  // Solo los pies chocan: así puede pasar por delante de los muebles sin trabarse con la cabeza.
  ajustarCuerpo() {
    this.body.setSize(ANCHO_PIES, ALTO_PIES);
    this.body.setOffset((this.width - ANCHO_PIES) / 2, this.height - ALTO_PIES);
  }

  crearGlobo(escena) {
    const fondo = escena.add.graphics();
    DibujoPixel.caja(fondo, -26, -26, 52, 48, CONTORNO);
    DibujoPixel.caja(fondo, -22, -22, 44, 40, 0xffffff);
    fondo.fillStyle(CONTORNO);
    fondo.fillRect(-4, 22, 8, 6);
    this.iconoGlobo = escena.add.image(0, -2, '__DEFAULT');
    this.globo = escena.add.container(this.x, this.y, [fondo, this.iconoGlobo]).setDepth(9500).setVisible(false);
  }

  mover() {
    let dx = 0;
    let dy = 0;
    if (Controles.leer('izquierda')) dx -= 1;
    if (Controles.leer('derecha')) dx += 1;
    if (Controles.leer('arriba')) dy -= 1;
    if (Controles.leer('abajo')) dy += 1;

    // En diagonal se divide por el largo para no ir más rápido que en línea recta.
    const largo = Math.hypot(dx, dy) || 1;
    this.setVelocity((dx / largo) * VELOCIDAD, (dy / largo) * VELOCIDAD);

    if (dx > 0) this.mirar('claudio-der');
    else if (dx < 0) this.mirar('claudio-izq');
    else if (dy < 0) this.mirar('claudio-espalda');
    else if (dy > 0) this.mirar('claudio-frente');

    this.setDepth(this.y);
    this.globo.setPosition(this.x, this.y - this.height - 30);
  }

  mirar(vista) {
    if (vista === this.vista) return;
    this.vista = vista;
    this.setTexture(vista);
    this.ajustarCuerpo();
  }

  quieto() {
    this.setVelocity(0, 0);
  }

  mostrarEnMano(residuo) {
    this.iconoGlobo.setTexture(residuo.texture.key);
    this.globo.setVisible(true);
  }

  vaciarMano() {
    this.globo.setVisible(false);
  }
}
