// MarcadorNivel: medallón de un nivel en el mapa, con su número (o candado si está bloqueado),
// su nombre encima y sus estrellas debajo. Funciona con GrupoBotones (setSeleccionado y pulsar).
import DibujoPixel, { PIXEL, CONTORNO } from './DibujoPixel.js';

const TAMANO = 64;
const COLOR_ABIERTO = 0x3fae3c;
const COLOR_ABIERTO_LUZ = 0x6fd65a;
const COLOR_BLOQUEADO = 0x8a8f99;
const COLOR_BLOQUEADO_LUZ = 0xb4b8c0;
const COLOR_SELECCION = 0xffe27a;
const FUENTE = 'Trebuchet MS, Arial, sans-serif';

export default class MarcadorNivel extends Phaser.GameObjects.Container {
  constructor(escena, x, y, nivel, desbloqueado, estrellas, alPulsar) {
    super(escena, x, y);
    this.desbloqueado = desbloqueado;
    this.alPulsar = alPulsar;
    this.yBase = y;

    this.fondo = escena.add.graphics();
    this.add(this.fondo);
    this.crearContenido(escena, nivel, estrellas);

    this.setSize(TAMANO, TAMANO);
    this.setInteractive({
      useHandCursor: true,
    });
    this.dibujar(false);
    escena.add.existing(this);
  }

  crearContenido(escena, nivel, estrellas) {
    if (this.desbloqueado) {
      this.add(escena.add.text(0, -2, String(nivel.numero), {
        fontFamily: FUENTE,
        fontSize: '34px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#1b2433',
        strokeThickness: 6,
      }).setOrigin(0.5));
      this.crearEstrellas(escena, estrellas);
    } else {
      this.add(this.crearCandado(escena));
    }

    const etiqueta = escena.add.text(0, -TAMANO / 2 - 22, nivel.nombre, {
      fontFamily: FUENTE,
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#1b2433',
      padding: {
        x: 10,
        y: 3,
      },
    }).setOrigin(0.5);
    this.add(etiqueta);
  }

  // Tres estrellas: doradas las ganadas y grises las que faltan.
  crearEstrellas(escena, estrellas) {
    for (let i = 0; i < 3; i++) {
      this.add(escena.add.text((i - 1) * 24, TAMANO / 2 + 16, '★', {
        fontFamily: FUENTE,
        fontSize: '24px',
        color: i < estrellas ? '#ffd23f' : '#9aa0aa',
        stroke: '#1b2433',
        strokeThickness: 5,
      }).setOrigin(0.5));
    }
  }

  // Candado cerrado dibujado con rectángulos (como el del kit de interfaz).
  crearCandado(escena) {
    const g = escena.add.graphics();
    const p = PIXEL;
    g.fillStyle(CONTORNO);
    g.fillRect(-3 * p, -6 * p, 6 * p, p);     // arco del candado
    g.fillRect(-4 * p, -5 * p, p, 3 * p);
    g.fillRect(3 * p, -5 * p, p, 3 * p);
    DibujoPixel.caja(g, -5 * p, -2 * p, 10 * p, 8 * p, CONTORNO);
    DibujoPixel.caja(g, -4 * p, -p, 8 * p, 6 * p, 0xe0b23a);
    g.fillStyle(CONTORNO);
    g.fillRect(-0.5 * p, 0, p, 3 * p);         // ojo de la llave
    return g;
  }

  pulsar() {
    this.alPulsar();
  }

  // El marcador elegido lleva un borde amarillo y salta suavemente.
  setSeleccionado(seleccionado) {
    this.dibujar(seleccionado);
    if (this.salto) {
      this.salto.stop();
      this.salto = null;
      this.y = this.yBase;
    }
    if (seleccionado) {
      this.salto = this.scene.tweens.add({
        targets: this,
        y: this.yBase - 6,
        duration: 400,
        yoyo: true,
        repeat: -1,
      });
    }
    return this;
  }

  dibujar(seleccionado) {
    const g = this.fondo;
    const m = -TAMANO / 2;
    const base = this.desbloqueado ? COLOR_ABIERTO : COLOR_BLOQUEADO;
    const luz = this.desbloqueado ? COLOR_ABIERTO_LUZ : COLOR_BLOQUEADO_LUZ;
    g.clear();
    if (seleccionado) {
      DibujoPixel.caja(g, m - 2 * PIXEL, m - 2 * PIXEL, TAMANO + 4 * PIXEL, TAMANO + 4 * PIXEL, COLOR_SELECCION, 1, 4);
    }
    DibujoPixel.caja(g, m, m + PIXEL, TAMANO, TAMANO, CONTORNO, 0.5, 3);   // sombra
    DibujoPixel.caja(g, m, m, TAMANO, TAMANO, CONTORNO, 1, 3);
    DibujoPixel.caja(g, m + PIXEL, m + PIXEL, TAMANO - 2 * PIXEL, TAMANO - 2 * PIXEL, base, 1, 3);
    DibujoPixel.caja(g, m + 3 * PIXEL, m + 2 * PIXEL, TAMANO - 6 * PIXEL, 2 * PIXEL, luz, 1, 1); // brillo
  }
}
