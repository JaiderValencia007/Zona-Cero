// FinNivel: resumen al superar un nivel (aciertos, errores, puntos, estrellas, nivel de aprendizaje, misión)
// y la instrucción del siguiente nivel. Desde aquí se repite el nivel o se vuelve al mapa.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import { Partida } from '../datos/Partida.js';
import { NIVELES } from '../datos/Niveles.js';
import { DESTINO_TIPO } from '../datos/TipoResiduo.js';
import { nivelDeAprendizaje } from '../datos/Aprendizaje.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';

export default class FinNivel extends Phaser.Scene {
  constructor() {
    super('FinNivel');
  }

  init(datos) {
    this.resumen = datos;
  }

  create() {
    const r = this.resumen;
    const nivel = NIVELES[r.nivel - 1];
    this.add.image(640, 360, 'fondoAmanecer').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.35);
    new Panel(this, 640, 372, 780, 630);

    this.add.text(640, 100, '¡Nivel superado!', {
      fontFamily: FUENTE,
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    }).setOrigin(0.5);
    this.add.text(640, 148, `Nivel ${nivel.numero} · ${nivel.nombre}`, {
      fontFamily: FUENTE,
      fontSize: '26px',
      fontStyle: 'bold',
      color: CAFE,
    }).setOrigin(0.5);
    for (let i = 0; i < 3; i++) {
      const estrella = this.add.image(560 + i * 80, 206, 'estrella').setScale(1.6);
      if (i >= r.estrellas) {
        estrella.setTint(0x6b6b6b);
      }
    }

    this.mostrarRequisitos(r);

    const vidas = r.vidas === null ? 'no aplica (tutorial)' : r.vidas;
    this.add.text(640, 330, [
      `Aciertos: ${r.aciertos}     Errores: ${r.errores}`,
      `Puntos del nivel: ${r.puntos}     Vidas: ${vidas}`,
      `Nivel de aprendizaje: ${nivelDeAprendizaje(r.aciertos, r.errores)}`,
    ].join('\n'), {
      fontFamily: FUENTE,
      fontSize: '24px',
      color: CAFE,
      align: 'center',
      lineSpacing: 8,
    }).setOrigin(0.5);

    this.mostrarMision(nivel);
    this.mostrarError();
    this.mostrarSiguiente(r.nivel);

    const repetir = new Boton(this, 500, 628, 'Repetir', () => this.ir(r.nivel), {
      color: 'azul',
      ancho: 240,
    });
    const siguiente = new Boton(this, 780, 628, 'Siguiente nivel', () => this.ir(r.nivel + 1, 'MapaNiveles'), {
      ancho: 240,
    });
    new GrupoBotones(this, [repetir, siguiente], {
      inicial: 1,
    });
  }

  // Qué da cada estrella: la dorada se consiguió y la gris no. Así se ve por qué faltó una.
  mostrarRequisitos(r) {
    const requisitos = [
      ['Pasar el nivel', true],
      ['Máximo 2 errores', r.errores <= 2],
      ['Cumplir la misión', r.mision],
    ];
    const textos = [];
    let ancho = 0;
    for (let i = 0; i < requisitos.length; i++) {
      const [nombre, logrado] = requisitos[i];
      const texto = this.add.text(0, 258, `${logrado ? '★' : '☆'} ${nombre}`, {
        fontFamily: FUENTE,
        fontSize: '22px',
        fontStyle: 'bold',
        color: logrado ? '#2e8b3a' : '#8a8f99',
      }).setOrigin(0, 0.5);
      textos.push(texto);
      ancho += texto.width;
    }
    const separacion = 28;
    let x = 640 - (ancho + separacion * (textos.length - 1)) / 2;
    for (let i = 0; i < textos.length; i++) {
      textos[i].x = x;
      x += textos[i].width + separacion;
    }
  }

  // «Lo que lograste»: la misión cumplida o la consecuencia de no haberla cumplido.
  mostrarMision(nivel) {
    const mision = nivel.mision;
    const texto = this.resumen.mision
      ? `Lo que lograste: ${mision.titulo}. ${mision.recompensa.texto}.`
      : `Misión pendiente (${mision.titulo}): ${mision.fallida}`;
    this.add.text(640, 412, texto, {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: this.resumen.mision ? '#2e8b3a' : '#5a3a1e',
      align: 'center',
      wordWrap: {
        width: 680,
      },
    }).setOrigin(0.5);
  }

  mostrarError() {
    if (this.resumen.listaErrores.length === 0) {
      return;
    }
    const error = this.resumen.listaErrores[0];
    this.add.text(640, 478, `Revisa tu error: «${error.nombre}» iba en ${DESTINO_TIPO[error.tipo]}. ${error.explicacion}`, {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: '#c8323a',
      align: 'center',
      wordWrap: {
        width: 680,
      },
    }).setOrigin(0.5);
  }

  // La instrucción educativa del siguiente nivel.
  mostrarSiguiente(numero) {
    if (numero >= NIVELES.length) {
      return;
    }
    this.add.text(640, 544, NIVELES[numero].antes, {
      fontFamily: FUENTE,
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#285a9e',
      align: 'center',
      wordWrap: {
        width: 680,
      },
    }).setOrigin(0.5);
  }

  // Repetir lleva a la instrucción del mismo nivel; Siguiente, al mapa con el nivel ya desbloqueado.
  ir(numero, escena = 'Instruccion') {
    Partida.nivelActual = numero;
    this.scene.start(escena);
  }
}
