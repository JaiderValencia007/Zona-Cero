// ControlesTactiles: cruceta y botones en pantalla; solo se dibujan si el dispositivo es táctil.
// No llaman la lógica del juego: solo encienden y apagan acciones en Controles.tactil.
import DibujoPixel from '../objetos/DibujoPixel.js';
import { Controles } from '../datos/Controles.js';

export default class ControlesTactiles extends Phaser.Scene {
  constructor() {
    super('ControlesTactiles');
  }

  create() {
    if (!this.sys.game.device.input.touch) return;
    // Cruceta abajo a la izquierda.
    this.boton(170, 520, 80, '▲', 'arriba');
    this.boton(170, 680, 80, '▼', 'abajo');
    this.boton(90, 600, 80, '◀', 'izquierda');
    this.boton(250, 600, 80, '▶', 'derecha');
    // Acciones abajo a la derecha y pausa arriba a la derecha.
    this.boton(1050, 640, 130, 'Recoger', 'recoger');
    this.boton(1196, 640, 130, 'Depositar', 'depositar');
    this.boton(1226, 96, 80, 'II', 'pausar');
  }

  // Botón semitransparente: mientras el dedo esté encima, la acción queda encendida (permite multitoque).
  boton(x, y, ancho, etiqueta, accion) {
    const alto = 80;
    const fondo = this.add.graphics();
    DibujoPixel.caja(fondo, x - ancho / 2, y - alto / 2, ancho, alto, 0x1b2433, 0.45);
    DibujoPixel.caja(fondo, x - ancho / 2 + 4, y - alto / 2 + 4, ancho - 8, alto - 8, 0xffffff, 0.25);
    this.add.text(x, y, etiqueta, {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '24px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#1b2433', strokeThickness: 5,
    }).setOrigin(0.5);

    const zona = this.add.zone(x, y, ancho, alto).setInteractive();
    zona.on('pointerdown', () => { Controles.tactil[accion] = true; });
    zona.on('pointerup', () => { Controles.tactil[accion] = false; });
    zona.on('pointerout', () => { Controles.tactil[accion] = false; });
  }
}
