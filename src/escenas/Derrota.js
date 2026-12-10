// Derrota: se muestra al quedarse sin vidas o sin tiempo (desde el nivel 2). Lista los errores cometidos,
// cada uno con su explicación, y ofrece Reintentar nivel o Volver al menú.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import { Partida } from '../datos/Partida.js';
import { NIVELES } from '../datos/Niveles.js';
import { DESTINO_TIPO } from '../datos/TipoResiduo.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';
const MAXIMO_ERRORES_VISIBLES = 3;

export default class Derrota extends Phaser.Scene {
  constructor() {
    super('Derrota');
  }

  init(datos) {
    this.datos = datos;
  }

  create() {
    const { nivel, motivo, listaErrores } = this.datos;
    this.add.image(640, 360, 'fondoDerrota').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x0b0f18, 0.4);
    new Panel(this, 640, 372, 880, 640);

    this.add.text(640, 98, 'No lo lograste esta vez', {
      fontFamily: FUENTE,
      fontSize: '42px',
      fontStyle: 'bold',
      color: '#c8323a',
    }).setOrigin(0.5);
    this.add.text(640, 148, `${motivo}  ·  Nivel ${nivel} · ${NIVELES[nivel - 1].nombre}`, {
      fontFamily: FUENTE,
      fontSize: '24px',
      fontStyle: 'bold',
      color: CAFE,
      align: 'center',
      wordWrap: {
        width: 800,
      },
    }).setOrigin(0.5);

    this.add.text(640, 204, listaErrores.length > 0 ? 'Estos fueron tus errores:' : 'No cometiste errores de clasificación: faltó tiempo.', {
      fontFamily: FUENTE,
      fontSize: '26px',
      fontStyle: 'bold',
      color: '#285a9e',
    }).setOrigin(0.5);
    this.mostrarErrores(listaErrores);

    const reintentar = new Boton(this, 480, 626, 'Reintentar nivel', () => this.reintentar(nivel), {
      ancho: 300,
    });
    const menu = new Boton(this, 800, 626, 'Volver al menú', () => this.scene.start('MenuPrincipal'), {
      color: 'rojo',
      ancho: 300,
    });
    new GrupoBotones(this, [reintentar, menu]);
  }

  // Cada error: qué residuo era, a dónde iba y por qué (los primeros; si hay más, se avisa).
  mostrarErrores(listaErrores) {
    const visibles = Math.min(listaErrores.length, MAXIMO_ERRORES_VISIBLES);
    for (let i = 0; i < visibles; i++) {
      const error = listaErrores[i];
      this.add.text(250, 250 + i * 100, `• ${error.nombre} iba en ${DESTINO_TIPO[error.tipo]}. ${error.explicacion}`, {
        fontFamily: FUENTE,
        fontSize: '24px',
        color: CAFE,
        wordWrap: {
          width: 780,
        },
      });
    }
    if (listaErrores.length > visibles) {
      this.add.text(250, 250 + visibles * 100, `…y ${listaErrores.length - visibles} más.`, {
        fontFamily: FUENTE,
        fontSize: '24px',
        color: '#5a3a1e',
      });
    }
  }

  reintentar(nivel) {
    Partida.nivelActual = nivel;
    this.scene.start('Instruccion');
  }
}
