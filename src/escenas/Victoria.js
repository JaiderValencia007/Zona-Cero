// Victoria: se muestra al superar el nivel 4. Tiene dos páginas: «El final», que cambia según las decisiones
// del jugador (misiones cumplidas y nivel de aprendizaje), y «Resumen», con los números de toda la partida.
// Guarda el puntaje entre los 5 mejores.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import { Partida } from '../datos/Partida.js';
import { NIVELES } from '../datos/Niveles.js';
import { TablaPuntajes } from '../datos/TablaPuntajes.js';
import { nivelDeAprendizaje } from '../datos/Aprendizaje.js';
import { CONSECUENCIAS, calcularFinal } from '../datos/Finales.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';

export default class Victoria extends Phaser.Scene {
  constructor() {
    super('Victoria');
  }

  create() {
    this.puntos = Partida.puntosTotales();
    this.aciertos = Partida.aciertosTotales();
    this.errores = Partida.erroresTotales();
    this.aprendizaje = nivelDeAprendizaje(this.aciertos, this.errores);
    this.final = calcularFinal(Partida.misionesCumplidas, this.aprendizaje);

    TablaPuntajes.cargar();
    TablaPuntajes.agregar(Partida.nombre, this.puntos);

    this.add.image(640, 360, this.final.fondo).setDisplaySize(1280, 720);
    if (this.final.fondo === 'fondoDerrota') {
      this.add.rectangle(640, 360, 1280, 720, 0x0b0f18, 0.35);
    }
    new Panel(this, 640, 372, 1000, 650);
    this.pagina = [];
    this.mostrarFinal();
  }

  // Página 1: el final y lo que pasó en cada lugar según se cumplió o no la misión.
  mostrarFinal() {
    this.limpiar();
    this.agregar(this.add.text(640, 98, this.final.titulo, {
      fontFamily: FUENTE,
      fontSize: '44px',
      fontStyle: 'bold',
      color: this.final.color,
      align: 'center',
      wordWrap: {
        width: 900,
      },
    }).setOrigin(0.5));
    this.agregar(this.add.text(640, 168, `${Partida.nombre}: ${this.final.frase}`, {
      fontFamily: FUENTE,
      fontSize: '24px',
      color: CAFE,
      align: 'center',
      wordWrap: {
        width: 880,
      },
    }).setOrigin(0.5));

    for (let i = 0; i < CONSECUENCIAS.length; i++) {
      const cumplida = Partida.misionesCumplidas[i];
      const y = 262 + i * 80;
      this.agregar(this.add.text(190, y, cumplida ? '★' : '☆', {
        fontFamily: FUENTE,
        fontSize: '36px',
        fontStyle: 'bold',
        color: cumplida ? '#c28a1a' : '#8a8f99',
      }).setOrigin(0.5));
      this.agregar(this.add.text(230, y - 26, CONSECUENCIAS[i].lugar, {
        fontFamily: FUENTE,
        fontSize: '22px',
        fontStyle: 'bold',
        color: cumplida ? '#2e8b3a' : '#a8442a',
      }));
      this.agregar(this.add.text(230, y - 2, cumplida ? CONSECUENCIAS[i].bien : CONSECUENCIAS[i].mal, {
        fontFamily: FUENTE,
        fontSize: '22px',
        color: CAFE,
        wordWrap: {
          width: 740,
        },
      }));
    }
    this.botones([
      ['Continuar', 'verde', () => this.mostrarResumen()],
    ], 626);
  }

  // Página 2: los números de toda la partida.
  mostrarResumen() {
    this.limpiar();
    this.agregar(this.add.text(640, 100, 'Resumen de tu partida', {
      fontFamily: FUENTE,
      fontSize: '42px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    }).setOrigin(0.5));
    this.agregar(this.add.text(640, 152, `Final: ${this.final.titulo}`, {
      fontFamily: FUENTE,
      fontSize: '26px',
      fontStyle: 'bold',
      color: this.final.color,
    }).setOrigin(0.5));

    this.agregar(this.add.image(520, 218, 'estrella').setScale(1.6));
    this.agregar(this.add.text(560, 218, `${Partida.estrellasTotales()} / ${NIVELES.length * 3} estrellas`, {
      fontFamily: FUENTE,
      fontSize: '30px',
      fontStyle: 'bold',
      color: CAFE,
    }).setOrigin(0, 0.5));

    this.agregar(this.add.text(640, 372, [
      `Puntos totales: ${this.puntos}`,
      `Aciertos: ${this.aciertos}     Errores: ${this.errores}`,
      `Misiones cumplidas: ${Partida.misionesTotales()} / ${NIVELES.length}`,
      `Nivel de aprendizaje: ${this.aprendizaje}`,
    ].join('\n'), {
      fontFamily: FUENTE,
      fontSize: '28px',
      color: CAFE,
      align: 'center',
      lineSpacing: 12,
    }).setOrigin(0.5));

    this.botones([
      ['Puntajes', 'amarillo', () => this.scene.start('Puntajes')],
      ['Menú', 'verde', () => this.scene.start('MenuPrincipal')],
    ], 626);
  }

  agregar(objeto) {
    this.pagina.push(objeto);
    return objeto;
  }

  // Crea los botones de la página (cada uno: [texto, color, acción]).
  botones(definiciones, y) {
    const separacion = 300;
    const primero = 640 - ((definiciones.length - 1) * separacion) / 2;
    const lista = [];
    for (let i = 0; i < definiciones.length; i++) {
      const [texto, color, accion] = definiciones[i];
      lista.push(this.agregar(new Boton(this, primero + i * separacion, y, texto, accion, {
        color,
        ancho: 260,
      })));
    }
    this.input.keyboard.removeAllListeners();
    new GrupoBotones(this, lista, {
      inicial: lista.length - 1,
    });
  }

  limpiar() {
    for (let i = 0; i < this.pagina.length; i++) {
      this.pagina[i].destroy();
    }
    this.pagina = [];
  }
}
