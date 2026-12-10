// Claudio: el protagonista. Se mueve leyendo Controles (igual con teclado o con botones táctiles),
// choca con los obstáculos y muestra sobre la cabeza un globo con el residuo que lleva en la mano.
//
// Son dos objetos: este sprite invisible lleva la física (solo los pies chocan) y una imagen aparte, la que se ve,
// lo sigue y se anima: al caminar cambia de cuadro (de frente, de lado y de espalda); quieto, respira. Así la animación
// no cambia el tamaño del cuerpo que choca. Tiene una sombra bajo los pies.
import DibujoPixel, { CONTORNO } from './DibujoPixel.js';
import { ESCALA_PERSONAJE } from './Personaje.js';
import { Controles } from '../datos/Controles.js';

const VELOCIDAD = 200;
const ANCHO_PIES = 30;
const ALTO_PIES = 18;
const MS_POR_CUADRO = 30;        // cuánto dura cada cuadro de la caminata (20 cuadros = un ciclo de 0,6 s)
const ALTO_EN_PANTALLA = 102;    // alto de Claudio en pantalla
const ALTO_DEL_DIBUJO = 170;     // alto de los dibujos de Claudio (igual en cada dirección)
// Cuántos cuadros de caminata hay por dirección (a la izquierda se refleja el de la derecha).
export const CUADROS = {
  frente: 20,
  espalda: 20,
  lado: 20,
};

export default class Claudio extends Phaser.Physics.Arcade.Sprite {
  constructor(escena, x, y) {
    super(escena, x, y, '__DEFAULT');
    escena.add.existing(this);
    escena.physics.add.existing(this);
    this.setOrigin(0.5, 1).setVisible(false); // (x, y) son los pies: así se ordena quién va delante
    this.setCollideWorldBounds(true);
    this.body.setSize(ANCHO_PIES, ALTO_PIES);
    this.body.setOffset((this.width - ANCHO_PIES) / 2, this.height - ALTO_PIES);

    this.vista = 'frente';
    this.sombra = escena.add.ellipse(x, y - 3, 40, 14, 0x000000, 0.28);
    this.visual = escena.add.image(x, y, 'claudio-frente').setOrigin(0.5, 1).setScale(ESCALA_PERSONAJE);
    this.crearGlobo(escena);
    this.animar(false);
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
    if (Controles.leer('izquierda')) {
      dx -= 1;
    }
    if (Controles.leer('derecha')) {
      dx += 1;
    }
    if (Controles.leer('arriba')) {
      dy -= 1;
    }
    if (Controles.leer('abajo')) {
      dy += 1;
    }

    // En diagonal se divide por el largo para no ir más rápido que en línea recta.
    const largo = Math.hypot(dx, dy) || 1;
    this.setVelocity((dx / largo) * VELOCIDAD, (dy / largo) * VELOCIDAD);

    if (dx > 0) {
      this.vista = 'der';
    } else if (dx < 0) {
      this.vista = 'izq';
    } else if (dy < 0) {
      this.vista = 'espalda';
    } else if (dy > 0) {
      this.vista = 'frente';
    }

    this.animar(dx !== 0 || dy !== 0);
  }

  // Dibuja a Claudio en su lugar. Al caminar cambia de cuadro: cada dirección tiene su propia caminata, con las
  // piernas y los brazos moviéndose, así que no se le añade rebote ni balanceo. Quieto, respira.
  animar(moviendo) {
    const t = this.scene.time.now;
    const deLado = this.vista === 'der' || this.vista === 'izq';
    let clave = `claudio-${this.vista}`;
    let estirar = 1 + Math.sin(t / 450) * 0.012;   // quieto: respira

    if (moviendo) {
      estirar = 1;
      const paso = Math.floor(t / MS_POR_CUADRO);
      if (this.vista === 'frente') {
        clave = `claudio-paso-${paso % CUADROS.frente + 1}`;
      } else if (this.vista === 'espalda') {
        clave = `claudio-espalda-paso-${paso % CUADROS.espalda + 1}`;
      } else {
        clave = `claudio-lado-${paso % CUADROS.lado + 1}`;
      }
    }

    this.visual.setTexture(clave);
    this.visual.setFlipX(this.vista === 'izq' && moviendo); // los cuadros de lado miran a la derecha
    this.visual.setPosition(this.x, this.y);
    const escala = ALTO_EN_PANTALLA / ALTO_DEL_DIBUJO;
    this.visual.setScale(escala, escala * estirar);
    this.visual.setDepth(this.y);
    this.sombra.setPosition(this.x, this.y - 3).setDepth(this.y - 1);
    this.globo.setPosition(this.x, this.y - this.visual.displayHeight - 30);
  }

  quieto() {
    this.setVelocity(0, 0);
  }

  mostrarEnMano(residuo) {
    this.iconoGlobo.setTexture(residuo.texture.key);
    // Los sprites de residuos son más grandes que el globo: se reducen para que quepan.
    const mayor = Math.max(this.iconoGlobo.width, this.iconoGlobo.height);
    this.iconoGlobo.setScale(mayor > 34 ? 34 / mayor : 1);
    this.globo.setVisible(true);
  }

  vaciarMano() {
    this.globo.setVisible(false);
  }
}
