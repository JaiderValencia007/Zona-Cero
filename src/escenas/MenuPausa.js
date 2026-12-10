// MenuPausa: se dibuja encima del nivel pausado. Continuar, Guía de canecas, Reiniciar nivel, Volver al mapa y Salir.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';

export default class MenuPausa extends Phaser.Scene {
  constructor() {
    super('MenuPausa');
  }

  init(datos) {
    this.claveNivel = datos.nivel;
  }

  create() {
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.6);
    new Panel(this, 640, 366, 480, 560);
    this.add.text(640, 150, 'Pausa', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif',
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#3b2412',
    }).setOrigin(0.5);

    const opciones = [
      ['Continuar', 'verde', () => this.continuar()],
      ['Guía de canecas', 'azul', () => this.abrirGuia()],
      ['Reiniciar nivel', 'amarillo', () => this.reiniciar()],
      ['Volver al mapa', 'amarillo', () => this.salirA('MapaNiveles')],
      ['Salir', 'rojo', () => this.salirA('MenuPrincipal')],
    ];
    const botones = [];
    for (let i = 0; i < opciones.length; i++) {
      const [texto, color, accion] = opciones[i];
      botones.push(new Boton(this, 640, 232 + i * 74, texto, accion, {
        color,
        ancho: 340,
      }));
    }
    new GrupoBotones(this, botones);
    this.input.keyboard?.on('keydown-P', () => this.continuar());
  }

  continuar() {
    this.scene.resume(this.claveNivel);
    this.scene.stop();
  }

  // La guía se dibuja encima; mientras tanto este menú se queda quieto para que no reciba los toques.
  abrirGuia() {
    this.scene.pause();
    this.scene.launch('GuiaCanecas', {
      superpuesta: true,
    });
    this.scene.bringToTop('GuiaCanecas');
  }

  reiniciar() {
    this.scene.stop(this.claveNivel);
    this.scene.start(this.claveNivel);
  }

  salirA(escena) {
    this.scene.stop(this.claveNivel);
    this.scene.start(escena);
  }
}
