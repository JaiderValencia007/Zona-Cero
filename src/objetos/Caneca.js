// Caneca: caneca de un tipo (blanca, negra, verde) o el punto posconsumo, que es una Caneca de tipo POSCONSUMO.
// Se ubica por el centro de su base; la distancia para depositar se mide desde ese punto.
// Al depositar se abre un instante (sprites de Angela: cerrada y abierta).
import DibujoPixel from './DibujoPixel.js';
import { ETIQUETA_TIPO } from '../datos/TipoResiduo.js';

const COLOR_PISTA = 0xffe27a;
const TIEMPO_ABIERTA = 450;

export default class Caneca extends Phaser.GameObjects.Container {
  constructor(escena, tipo, x, y) {
    super(escena, x, y);
    this.tipo = tipo;
    this.clave = `caneca-${tipo.toLowerCase()}`;
    this.resalte = escena.add.graphics();
    DibujoPixel.caja(this.resalte, -50, -112, 100, 150, COLOR_PISTA, 0.55, 3);
    this.resalte.setVisible(false);
    this.add(this.resalte);
    this.imagen = escena.add.image(0, 0, this.clave).setOrigin(0.5, 1);
    this.add(this.imagen);
    this.add(escena.add.text(0, 16, ETIQUETA_TIPO[tipo], {
      fontFamily: 'Trebuchet MS, Arial, sans-serif',
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#1b2433',
      padding: {
        x: 6,
        y: 1,
      },
    }).setOrigin(0.5));
    this.setDepth(y);
    escena.add.existing(this);
  }

  // La caneca se abre un momento al recibir un residuo.
  abrir() {
    this.imagen.setTexture(`${this.clave}-abierta`);
    this.scene.time.delayedCall(TIEMPO_ABIERTA, () => this.imagen.setTexture(this.clave));
  }

  // La pista hace brillar la caneca correcta: un halo amarillo que parpadea.
  resaltar(activo) {
    this.resalte.setVisible(activo);
    if (this.parpadeo) {
      this.parpadeo.stop();
      this.parpadeo = null;
    }
    if (activo) {
      this.parpadeo = this.scene.tweens.add({
        targets: this.resalte,
        alpha: 0.25,
        duration: 350,
        yoyo: true,
        repeat: -1,
      });
    }
  }
}
