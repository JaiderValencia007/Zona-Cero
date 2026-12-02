// Obstaculo: zona invisible que Claudio no puede atravesar (paredes y la base de los muebles).
// Se ubica por su esquina superior izquierda.
export default class Obstaculo extends Phaser.GameObjects.Zone {
  constructor(escena, x, y, ancho, alto) {
    super(escena, x + ancho / 2, y + alto / 2, ancho, alto);
    this.ancho = ancho;
    this.alto = alto;
    escena.add.existing(this);
    escena.physics.add.existing(this, true); // true = cuerpo estático, no se mueve
  }
}
