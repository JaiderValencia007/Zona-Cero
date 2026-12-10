// NivelParque: nivel 2. Parque del barrio sobre el fondo de Angela (juegos infantiles, árboles, bancas y una plazoleta
// de tierra), con basura dejada por los vecinos. Don Ramiro ofrece la misión de limpiar el estanque, que aparece en
// la plazoleta. Canecas blanca, negra y verde (nueva); 8 residuos; 2 minutos. La salida es la reja entre los pilares de abajo.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const ANCHO_ESTANQUE = 160;  // ancho en pantalla del estanque
const PARED_ARRIBA = 75;
const X_SALIDA = 643;        // centro del hueco entre los pilares del fondo
const ANCHO_SALIDA = 153;

export default class NivelParque extends NivelBase {
  constructor() {
    super('NivelParque', 2);
  }

  crearEscenario() {
    this.agregarFondo('fondoParque');
    this.agregarMurosConSalidaAbajo(PARED_ARRIBA, X_SALIDA, ANCHO_SALIDA);

    // Lo que ya está dibujado en el fondo y estorba a Claudio.
    this.agregarObstaculo(502, 630, 65, 90);    // pilar izquierdo de la salida
    this.agregarObstaculo(720, 630, 57, 90);    // pilar derecho de la salida
    this.agregarObstaculo(95, 170, 150, 95);    // casita y rodadero
    this.agregarObstaculo(262, 140, 128, 75);   // columpios
    this.agregarObstaculo(455, 118, 85, 52);    // árbol de arriba al centro
    this.agregarObstaculo(895, 122, 70, 68);    // árbol de arriba a la derecha
    this.agregarObstaculo(1112, 232, 70, 68);   // árbol de la derecha
    this.agregarObstaculo(140, 598, 76, 82);    // árbol de abajo a la izquierda
    this.agregarObstaculo(1055, 596, 72, 76);   // árbol de abajo a la derecha
    this.agregarObstaculo(299, 298, 95, 48);    // banca izquierda
    this.agregarObstaculo(888, 298, 92, 48);    // banca derecha
    this.agregarObstaculo(19, 60, 60, 75);      // materas de las esquinas
    this.agregarObstaculo(1200, 60, 62, 75);
    this.agregarObstaculo(19, 610, 60, 85);
    this.agregarObstaculo(1198, 610, 62, 85);

    this.puerta = new Puerta(this, X_SALIDA, 720, {
      reja: true,
      ancho: ANCHO_SALIDA,
    });
    this.obstaculos.push(this.puerta.bloqueo);

    // El estanque en la plazoleta: sucio al empezar y limpio si se cumple la misión de Don Ramiro.
    this.estanque = this.add.image(640, 392, 'estanque-sucio').setOrigin(0.5, 1).setDisplaySize(ANCHO_ESTANQUE, ANCHO_ESTANQUE * 415 / 547).setDepth(2);
    this.agregarObstaculo(570, 302, 140, 90);

    this.personaje = new Personaje(this, 520, 430, 'ramiro', 'Don Ramiro');
    this.agregarObstaculo(505, 414, 30, 16);
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 700, 540);
    this.agregarCaneca(TipoResiduo.NEGRA, 790, 540);
    this.agregarCaneca(TipoResiduo.VERDE, 880, 540);
  }

  // Los caminos de tierra, la plazoleta y el pasto sin árboles.
  zonasResiduos() {
    return [
      [60, 330, 1220, 425],
      [90, 270, 260, 330],
      [420, 220, 860, 520],
      [270, 450, 480, 650],
      [800, 580, 980, 680],
      [580, 520, 700, 600],
    ];
  }

  // Alrededor del estanque.
  zonasMision() {
    return [
      [460, 220, 840, 300],
      [460, 300, 550, 470],
      [730, 300, 840, 470],
      [550, 410, 730, 470],
    ];
  }

  posicionesResiduos() {
    return [
      [120, 310],
      [440, 250],
      [600, 250],
      [780, 400],
      [1000, 420],
      [1100, 380],
      [360, 520],
      [560, 540],
    ];
  }

  // Alrededor del estanque.
  posicionesMision() {
    return [
      [540, 300],
      [742, 282],
      [700, 420],
    ];
  }

  posicionInicial() {
    return [643, 590];
  }

  alCumplirMision() {
    this.cambiarImagen(this.estanque, 'estanque-limpio', ANCHO_ESTANQUE);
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
