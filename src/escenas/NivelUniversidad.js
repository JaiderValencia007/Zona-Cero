// NivelUniversidad: nivel 3. La cafetería del campus sobre el fondo de Angela, con las mesas sucias: aquí se separa
// lo limpio de lo sucio. La profesora ofrece la misión de ordenar la cafetería. Canecas blanca, negra y verde;
// 12 residuos; 2 minutos. La salida es la reja entre dos pilares, abajo del escenario.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const PARED_ARRIBA = 165;
const X_SALIDA = 640;
const ANCHO_SALIDA = 150;
// Centro de cada mesa del fondo (las 4 de la izquierda y las 4 de la derecha).
const MESAS = [
  [132, 199],
  [270, 199],
  [132, 322],
  [270, 322],
  [1012, 199],
  [1150, 199],
  [1012, 322],
  [1150, 322],
];
// Basura que ensucia las mesas hasta que se cumple la misión (son sprites de residuos de Angela).
const BASURA_DE_MESA = ['residuo-pizzagrasa', 'residuo-comida', 'residuo-vaso', 'residuo-papelgrasa'];

export default class NivelUniversidad extends NivelBase {
  constructor() {
    super('NivelUniversidad', 3);
  }

  crearEscenario() {
    this.agregarFondo('fondoUniversidad');
    this.agregarMurosConSalidaAbajo(PARED_ARRIBA, X_SALIDA, ANCHO_SALIDA);

    // Lo que ya está dibujado en el fondo y estorba a Claudio: las 8 mesas con sillas y las materas.
    for (let i = 0; i < MESAS.length; i++) {
      const [x, y] = MESAS[i];
      this.agregarObstaculo(x - 55, y - 28, 111, i % 4 < 2 ? 80 : 100);
    }
    this.agregarObstaculo(8, 300, 72, 67);
    this.agregarObstaculo(1200, 300, 72, 67);

    // Los pilares de la salida los dibuja la reja (este fondo no los trae).
    this.puerta = new Puerta(this, X_SALIDA, 720, {
      reja: true,
      ancho: ANCHO_SALIDA,
      pilares: true,
    });
    this.obstaculos.push(this.puerta.bloqueo);
    this.agregarObstaculo(519, 610, 44, 110);
    this.agregarObstaculo(715, 610, 44, 110);

    this.basura = this.ensuciarMesas();
    this.personaje = new Personaje(this, 640, 330, 'profesora', 'Profesora');
    this.agregarObstaculo(625, 314, 30, 16);
  }

  // Dos residuos sobre cada mesa: así se ve la cafetería revuelta.
  ensuciarMesas() {
    const basura = [];
    for (let i = 0; i < MESAS.length; i++) {
      const [x, y] = MESAS[i];
      for (let j = 0; j < 2; j++) {
        const clave = BASURA_DE_MESA[(i + j * 2) % BASURA_DE_MESA.length];
        const objeto = this.add.image(x + (j === 0 ? -17 : 17), y + (j === 0 ? 4 : -4), clave).setDepth(60);
        objeto.setScale(0.7).setAngle(j === 0 ? -8 : 10);
        basura.push(objeto);
      }
    }
    return basura;
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 780, 440);
    this.agregarCaneca(TipoResiduo.NEGRA, 870, 440);
    this.agregarCaneca(TipoResiduo.VERDE, 960, 440);
  }

  // El pasillo entre las mesas y toda la parte de abajo de la cafetería.
  zonasResiduos() {
    return [
      [370, 210, 910, 420],
      [60, 430, 1220, 590],
      [180, 590, 480, 670],
      [800, 590, 1180, 670],
    ];
  }

  // Junto a las mesas.
  zonasMision() {
    return [
      [90, 405, 360, 470],
      [920, 405, 1200, 470],
    ];
  }

  posicionesResiduos() {
    return [
      [300, 420],
      [420, 300],
      [540, 230],
      [740, 250],
      [880, 300],
      [330, 560],
      [520, 470],
      [800, 560],
      [1040, 500],
      [1180, 520],
      [130, 470],
      [430, 620],
    ];
  }

  // Junto a las mesas.
  posicionesMision() {
    return [
      [150, 420],
      [270, 420],
      [1150, 425],
    ];
  }

  posicionInicial() {
    return [640, 540];
  }

  // Al cumplir la misión las mesas quedan limpias: la basura se desvanece.
  alCumplirMision() {
    this.tweens.add({
      targets: this.basura,
      alpha: 0,
      duration: 600,
      onComplete: () => {
        this.basura.forEach((b) => {
          b.destroy();
        });
      },
    });
    this.personaje.decir(this.datosMision.cumplida);
  }

  alEmpezar() {
    this.personaje.decir(this.invitacionMision());
    this.time.delayedCall(6000, () => {
      if (!this.mision.aceptada) {
        this.personaje.decir(null);
      }
    });
  }
}
