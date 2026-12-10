// ControlesTactiles: joystick y botones en pantalla; solo se dibujan si el dispositivo es táctil.
// No llaman la lógica del juego: solo encienden y apagan acciones en Controles.tactil.
// Son semitransparentes para dejar ver el juego; el joystick se arrastra y empuja a Claudio en 8 direcciones.
import { Controles } from '../datos/Controles.js';

const ALFA = 0.6;            // transparencia normal
const ALFA_PULSADO = 0.9;    // mientras el dedo está encima
const JOYSTICK = {
  x: 150,
  y: 575,
  ancho: 190,
  perilla: 84,
  recorrido: 52,
  zonaMuerta: 0.35,
};

export default class ControlesTactiles extends Phaser.Scene {
  constructor() {
    super('ControlesTactiles');
  }

  create() {
    if (!this.sys.game.device.input.touch) {
      return;
    }
    this.crearJoystick();
    // Acciones abajo a la derecha y pausa arriba a la derecha (debajo de la barra del juego).
    this.boton(1050, 652, 104, 'recoger', 'recoger');
    this.boton(1180, 616, 104, 'depositar', 'depositar');
    this.boton(1232, 100, 64, 'pausa', 'pausar');
  }

  // Joystick: el dedo que toca la base lo controla hasta que se levanta (aunque salga de ella); permite multitoque.
  crearJoystick() {
    const { x, y, ancho, perilla } = JOYSTICK;
    this.add.image(x, y, 'joystick-base').setDisplaySize(ancho, ancho).setAlpha(ALFA);
    this.perilla = this.add.image(x, y, 'joystick-perilla').setDisplaySize(perilla, perilla).setAlpha(ALFA);
    this.dedo = null;

    const zona = this.add.zone(x, y, ancho + 40, ancho + 40).setInteractive();
    zona.on('pointerdown', (puntero) => {
      this.dedo = puntero.id;
      this.empujar(puntero);
    });
    this.input.on('pointermove', (puntero) => {
      if (puntero.id === this.dedo) {
        this.empujar(puntero);
      }
    });
    this.input.on('pointerup', (puntero) => {
      if (puntero.id === this.dedo) {
        this.soltar();
      }
    });
  }

  // Mueve la perilla hacia el dedo (sin salir del recorrido) y enciende las direcciones que correspondan.
  empujar(puntero) {
    const { x, y, recorrido, zonaMuerta } = JOYSTICK;
    let dx = puntero.x - x;
    let dy = puntero.y - y;
    const distancia = Math.hypot(dx, dy);
    if (distancia > recorrido) {
      dx = (dx / distancia) * recorrido;
      dy = (dy / distancia) * recorrido;
    }
    this.perilla.setPosition(x + dx, y + dy).setAlpha(ALFA_PULSADO);
    const limite = recorrido * zonaMuerta;   // dentro de la zona muerta no se mueve
    Controles.tactil.izquierda = dx < -limite;
    Controles.tactil.derecha = dx > limite;
    Controles.tactil.arriba = dy < -limite;
    Controles.tactil.abajo = dy > limite;
  }

  soltar() {
    this.dedo = null;
    this.perilla.setPosition(JOYSTICK.x, JOYSTICK.y).setAlpha(ALFA);
    Controles.tactil.izquierda = false;
    Controles.tactil.derecha = false;
    Controles.tactil.arriba = false;
    Controles.tactil.abajo = false;
  }

  // Botón redondo: mientras el dedo esté encima, la acción queda encendida y se ve la imagen «pulsada».
  boton(x, y, tamano, nombre, accion) {
    const imagen = this.add.image(x, y, nombre).setDisplaySize(tamano, tamano).setAlpha(ALFA);
    const soltar = () => {
      Controles.tactil[accion] = false;
      imagen.setTexture(nombre).setDisplaySize(tamano, tamano).setAlpha(ALFA);
    };
    const zona = this.add.zone(x, y, tamano + 20, tamano + 20).setInteractive();
    zona.on('pointerdown', () => {
      Controles.tactil[accion] = true;
      imagen.setTexture(`${nombre}-pulsado`).setDisplaySize(tamano, tamano).setAlpha(ALFA_PULSADO);
    });
    zona.on('pointerup', soltar);
    zona.on('pointerout', soltar);
  }
}
