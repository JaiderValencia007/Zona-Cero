// Puntajes: los 5 mejores puntajes guardados en este navegador (localStorage), ordenados de mayor a menor.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import { TablaPuntajes } from '../datos/TablaPuntajes.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';
const POSICIONES = ['1.', '2.', '3.', '4.', '5.'];
const COLORES_PUESTO = ['#c28a1a', '#7d8590', '#a8642a', '#5a3a1e', '#5a3a1e']; // oro, plata y bronce

export default class Puntajes extends Phaser.Scene {
  constructor() {
    super('Puntajes');
  }

  create() {
    this.add.image(640, 360, 'fondoMenu').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.45);
    new Panel(this, 640, 360, 700, 600);
    this.add.text(640, 112, 'Mejores puntajes', {
      fontFamily: FUENTE,
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    }).setOrigin(0.5);

    TablaPuntajes.cargar();
    if (TablaPuntajes.puntajes.length === 0) {
      this.add.text(640, 320, 'Aún no hay puntajes.\n¡Termina el juego y sé el primero!', {
        fontFamily: FUENTE,
        fontSize: '28px',
        color: CAFE,
        align: 'center',
        lineSpacing: 10,
      }).setOrigin(0.5);
    }
    for (let i = 0; i < TablaPuntajes.puntajes.length; i++) {
      const fila = TablaPuntajes.puntajes[i];
      const y = 212 + i * 64;
      // Franja suave en las filas pares y columnas con margen dentro del marco (cuadro de 330 a 950).
      if (i % 2 === 0) {
        this.add.rectangle(640, y, 580, 54, 0x5a3a1e, 0.1);
      }
      this.add.text(366, y, POSICIONES[i], {
        fontFamily: FUENTE,
        fontSize: '32px',
        fontStyle: 'bold',
        color: COLORES_PUESTO[i],
      }).setOrigin(0, 0.5);
      this.add.text(430, y, fila.nombre, {
        fontFamily: FUENTE,
        fontSize: '32px',
        color: CAFE,
      }).setOrigin(0, 0.5);
      this.add.text(914, y, `${fila.puntos}`, {
        fontFamily: FUENTE,
        fontSize: '32px',
        fontStyle: 'bold',
        color: CAFE,
      }).setOrigin(1, 0.5);
    }

    new GrupoBotones(this, [new Boton(this, 640, 586, 'Volver', () => this.scene.start('MenuPrincipal'), {
      color: 'rojo',
      ancho: 260,
    })]);
    this.input.keyboard?.on('keydown-ESC', () => this.scene.start('MenuPrincipal'));
  }
}
