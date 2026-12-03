// IconoCaneca: imagen de una caneca (o del punto posconsumo) con el sprite de su tipo.
// Se usa en el mapa, la instrucción y la guía de canecas. Se ubica por el centro de su base y se da el alto en píxeles.
export default class IconoCaneca extends Phaser.GameObjects.Image {
  constructor(escena, x, y, tipo, alto = 40) {
    super(escena, x, y, `caneca-${tipo.toLowerCase()}`);
    this.setOrigin(0.5, 1);
    this.setDisplaySize((this.width * alto) / this.height, alto);
    escena.add.existing(this);
  }
}
