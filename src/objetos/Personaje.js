// Personaje: personaje del nivel con su nombre encima, un «!» amarillo cuando ofrece misión y un globo de diálogo.
import DibujoPixel, { CONTORNO } from './DibujoPixel.js';

const ANCHO_GLOBO = 320;
const FUENTE = 'Trebuchet MS, Arial, sans-serif';

export default class Personaje extends Phaser.GameObjects.Image {
  constructor(escena, x, y, clave, nombre) {
    super(escena, x, y, clave);
    this.nombre = nombre;
    this.dialogo = [];
    this.mision = null;
    this.setOrigin(0.5, 1).setDepth(y);
    escena.add.existing(this);

    escena.add.text(x, y - this.height - 16, nombre, {
      fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold',
      color: '#ffffff', backgroundColor: '#1b2433', padding: { x: 8, y: 2 },
    }).setOrigin(0.5).setDepth(y + 1);
    this.globo = escena.add.container(x + 34, y - this.height - 8).setDepth(9000);

    this.marca = escena.add.text(x, y - this.height - 52, '!', {
      fontFamily: FUENTE, fontSize: '40px', fontStyle: 'bold', color: '#ffd23f', stroke: '#1b2433', strokeThickness: 7,
    }).setOrigin(0.5).setDepth(y + 2).setVisible(false);
    escena.tweens.add({ targets: this.marca, y: this.marca.y - 8, duration: 450, yoyo: true, repeat: -1 });
  }

  // El «!» amarillo avisa que este personaje tiene una misión disponible.
  mostrarMarca(visible) {
    this.marca.setVisible(visible);
  }

  // Muestra un globo de diálogo a la derecha de la cabeza (null lo esconde).
  decir(texto) {
    this.globo.removeAll(true);
    if (!texto) return;
    const escrito = this.scene.add.text(14, 10, texto, {
      fontFamily: FUENTE, fontSize: '22px', color: '#1b2433', wordWrap: { width: ANCHO_GLOBO - 28 },
    });
    const alto = escrito.height + 20;
    const fondo = this.scene.add.graphics();
    DibujoPixel.caja(fondo, 0, 0, ANCHO_GLOBO, alto, CONTORNO);
    DibujoPixel.caja(fondo, 4, 4, ANCHO_GLOBO - 8, alto - 8, 0xffffff);
    fondo.fillStyle(CONTORNO);
    fondo.fillRect(18, alto - 4, 12, 10);   // colita del globo hacia el personaje
    this.globo.add([fondo, escrito]);
    this.globo.y = this.y - this.height - alto - 32; // el globo queda encima del nombre
  }
}
