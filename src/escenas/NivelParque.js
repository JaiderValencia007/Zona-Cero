// NivelParque: nivel 2. Parque del barrio con estanque, caminos y bancas, y basura dejada por los vecinos.
// Don Ramiro ofrece la misión de limpiar el estanque. Canecas blanca, negra y verde (nueva); 8 residuos; 2 minutos.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const TAM_BALDOSA = 64;
const ARRIBA = 48;              // el piso empieza debajo de la barra superior
const PARED_ARRIBA = 196;       // la fila de árboles de arriba (con el arco de salida en el centro)
const COLUMNA_CAMINO = 9;       // el camino vertical de tierra ocupa las columnas 9 y 10
const FILA_CAMINO = 5;          // y el horizontal, esta fila

export default class NivelParque extends NivelBase {
  constructor() {
    super('NivelParque', 2);
  }

  crearEscenario() {
    this.dibujarSuelo();
    this.dibujarBordes(0x1f5a2a);
    this.agregarMuros(PARED_ARRIBA, 640, 100);

    // Fila de árboles que cierra el parque por arriba.
    for (const x of [90, 230, 370, 910, 1050, 1190]) this.agregarAdorno('arbol', x, PARED_ARRIBA);
    this.puerta = new Puerta(this, 640, PARED_ARRIBA + 4, { cerrada: 'arco-cerrado', abierta: 'arco-abierto', ancho: 100, candado: true });
    this.obstaculos.push(this.puerta.bloqueo);

    // El estanque: sucio al empezar y limpio si se cumple la misión de Don Ramiro.
    this.estanque = this.add.image(330, 560, 'estanque-sucio').setOrigin(0.5, 1).setDepth(2);
    this.agregarObstaculo(258, 440, 144, 118);

    this.agregarMueble('arbol', 1170, 330, 40, 24);
    this.agregarMueble('arbol', 120, 330, 40, 24);
    this.agregarMueble('arbol', 1190, 600, 40, 24);
    this.agregarMueble('banca', 840, 300, 90, 24);
    this.agregarMueble('banca', 440, 330, 90, 24);
    this.agregarMueble('farola', 520, 260, 18, 16);
    this.agregarMueble('farola', 760, 260, 18, 16);
    this.agregarMueble('arbusto', 560, 560, 56, 28);
    this.agregarMueble('arbusto', 740, 580, 56, 28);

    this.personaje = new Personaje(this, 470, 450, 'ramiro-frente', 'Don Ramiro');
    this.agregarObstaculo(455, 434, 30, 16);
  }

  // Ciclo anidado: el suelo es una cuadrícula de filas x columnas; los caminos son de tierra y el resto, pasto.
  dibujarSuelo() {
    const filas = Math.ceil((720 - ARRIBA) / TAM_BALDOSA);
    const columnas = Math.ceil(1280 / TAM_BALDOSA);
    for (let fila = 0; fila < filas; fila++) {
      for (let columna = 0; columna < columnas; columna++) {
        const esCamino = columna === COLUMNA_CAMINO || columna === COLUMNA_CAMINO + 1 || fila === FILA_CAMINO;
        this.add.image(columna * TAM_BALDOSA, ARRIBA + fila * TAM_BALDOSA, esCamino ? 'suelo-tierra' : 'suelo-pasto')
          .setOrigin(0).setDisplaySize(TAM_BALDOSA, TAM_BALDOSA).setDepth(0);
      }
    }
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 900, 560);
    this.agregarCaneca(TipoResiduo.NEGRA, 990, 560);
    this.agregarCaneca(TipoResiduo.VERDE, 1080, 560);
  }

  posicionesResiduos() {
    return [[200, 250], [170, 430], [580, 360], [700, 470], [980, 280], [1040, 440], [340, 630], [840, 420]];
  }

  // Alrededor del estanque.
  posicionesMision() {
    return [[440, 560], [250, 400], [350, 400]];
  }

  posicionInicial() {
    return [640, 640];
  }

  alCumplirMision() {
    this.estanque.setTexture('estanque-limpio');
    this.personaje.decir(this.datosMision.cumplida);
  }

  alEmpezar() {
    this.personaje.decir(`¡Ayuda! Los vecinos dejaron basura. Habla conmigo con ${this.tecla('la tecla E', 'el botón Recoger')}.`);
    this.time.delayedCall(6000, () => { if (!this.mision.aceptada) this.personaje.decir(null); });
  }
}
