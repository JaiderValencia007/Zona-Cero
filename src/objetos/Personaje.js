// Personaje: personaje del nivel con su nombre encima, un «!» amarillo cuando ofrece misión y un globo de diálogo.
// Está siempre de frente y se anima por cuadros: respira, parpadea y hace un gesto de vez en cuando.
// La misión y el «!» amarillo se agregan en la iteración 3 (D-012, pendiente de aprobación).
import DibujoPixel, { CONTORNO } from './DibujoPixel.js';

// Las imágenes de los personajes están al doble de tamaño (más nítidas): se muestran al 60 %.
export const ESCALA_PERSONAJE = 0.6;

// Cuadros de reposo (1 quieto, 2-4 respira, 5 parpadea, 6-8 gesto) en el orden en que se repiten: unos 6 segundos.
const SECUENCIA_REPOSO = [1, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2, 5, 1, 2, 3, 2, 1, 2, 3, 2, 6, 7, 8];
const MS_POR_TIC = 120;               // el reposo cambia de cuadro cada 2 tics

const ANCHO_GLOBO = 320;
const SEPARACION_GLOBO = 34;          // del centro del personaje al borde del globo
const SEPARACION_CON_LETRERO = 62;    // más lejos cuando está el letrero «MISIÓN», para no taparlo
const FUENTE = 'Trebuchet MS, Arial, sans-serif';

export default class Personaje extends Phaser.GameObjects.Image {
  // base: nombre de las imágenes del personaje («abuela» usa abuela-idle-1 a 8; abuela-habla-1 a 4 es para el retrato del diálogo).
  constructor(escena, x, y, base, nombre) {
    super(escena, x, y, `${base}-idle-1`);
    this.base = base;
    this.nombre = nombre;
    this.tic = Math.floor(x) % SECUENCIA_REPOSO.length;   // cada personaje empieza en un punto distinto
    this.dialogo = [];
    this.mision = null;
    this.setOrigin(0.5, 1).setScale(ESCALA_PERSONAJE).setDepth(y);
    escena.add.existing(this);

    this.sombra = escena.add.ellipse(x, y - 3, 40, 14, 0x000000, 0.28).setDepth(y - 1);
    const alto = this.displayHeight;
    escena.add.text(x, y - alto - 16, nombre, {
      fontFamily: FUENTE,
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#1b2433',
      padding: {
        x: 8,
        y: 2,
      },
    }).setOrigin(0.5).setDepth(y + 1);
    this.globo = escena.add.container(x + 34, y - alto - 8).setDepth(9000);

    this.marca = escena.add.text(x, y - alto - 52, '!', {
      fontFamily: FUENTE,
      fontSize: '40px',
      fontStyle: 'bold',
      color: '#ffd23f',
      stroke: '#1b2433',
      strokeThickness: 7,
    }).setOrigin(0.5).setDepth(y + 2).setVisible(false);
    this.letrero = escena.add.text(x, y - alto - 90, 'MISIÓN', {
      fontFamily: FUENTE,
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#1b2433',
      backgroundColor: '#ffd23f',
      padding: {
        x: 8,
        y: 2,
      },
    }).setOrigin(0.5).setDepth(y + 2).setVisible(false);
    // El letrero y el «!» rebotan juntos.
    escena.tweens.add({
      targets: [this.marca, this.letrero],
      y: '-=8',
      duration: 450,
      yoyo: true,
      repeat: -1,
    });

    // Aviso de la tecla o botón para ver la misión; sale a los pies cuando Claudio está cerca.
    this.aviso = escena.add.text(x, y + 18, '', {
      fontFamily: FUENTE,
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#2e8b3a',
      padding: {
        x: 10,
        y: 4,
      },
    }).setOrigin(0.5).setDepth(9001).setVisible(false);
    escena.time.addEvent({
      delay: MS_POR_TIC,
      loop: true,
      callback: () => this.animar(),
    });
  }

  // Pasa al siguiente cuadro de la secuencia de reposo. Los cuadros de hablar solo se usan en el diálogo (Dialogo.js).
  animar() {
    this.tic++;
    this.setTexture(`${this.base}-idle-${SECUENCIA_REPOSO[Math.floor(this.tic / 2) % SECUENCIA_REPOSO.length]}`);
  }

  // El «!» amarillo y el letrero «MISIÓN» avisan que este personaje tiene una misión disponible.
  mostrarMarca(visible) {
    this.marca.setVisible(visible);
    this.letrero.setVisible(visible);
  }

  // Muestra un aviso corto a los pies del personaje (null lo esconde).
  mostrarAviso(texto) {
    if (!texto) {
      this.aviso.setVisible(false);
      return;
    }
    this.aviso.setText(texto).setVisible(true);
  }

  // Muestra un globo de diálogo junto a la cabeza (null lo esconde).
  // Sale a la derecha; con aLaIzquierda = true sale al otro lado, para no tapar lo que haya a la derecha.
  decir(texto, aLaIzquierda = false) {
    this.globo.removeAll(true);
    if (!texto) {
      return;
    }
    const escrito = this.scene.add.text(14, 10, texto, {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: '#1b2433',
      wordWrap: {
        width: ANCHO_GLOBO - 28,
      },
    });
    const alto = escrito.height + 20;
    const fondo = this.scene.add.graphics();
    DibujoPixel.caja(fondo, 0, 0, ANCHO_GLOBO, alto, CONTORNO);
    DibujoPixel.caja(fondo, 4, 4, ANCHO_GLOBO - 8, alto - 8, 0xffffff);
    fondo.fillStyle(CONTORNO);
    const xColita = aLaIzquierda ? ANCHO_GLOBO - 30 : 18;
    fondo.fillRect(xColita, alto - 4, 12, 10);   // colita del globo hacia el personaje
    this.globo.add([fondo, escrito]);
    let separacion = SEPARACION_GLOBO;
    if (this.marca.visible) {
      separacion = SEPARACION_CON_LETRERO;
    }
    if (aLaIzquierda) {
      this.globo.x = this.x - separacion - ANCHO_GLOBO;
    } else {
      this.globo.x = this.x + separacion;
    }
    this.globo.y = this.y - this.displayHeight - alto - 32; // el globo queda encima del nombre
  }
}
