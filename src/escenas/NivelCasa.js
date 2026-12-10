// NivelCasa: nivel 1 (tutorial). La cocina y la sala de la casa de Claudio, sobre el fondo de Angela;
// la abuela explica paso a paso y ofrece la misión de ordenar la cocina. Canecas blanca y negra, 4 residuos,
// sin límite de tiempo. La puerta del fondo trae el candado dibujado; al abrirse aparece encima la puerta abierta.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const PARED_ARRIBA = 165;   // donde termina la pared de ladrillo en el fondo
const X_PUERTA = 655;

export default class NivelCasa extends NivelBase {
  constructor() {
    super('NivelCasa', 1);
  }

  crearEscenario() {
    this.agregarFondo('fondoCasa');
    this.agregarMuros(PARED_ARRIBA, X_PUERTA, 90);

    // Lo que ya está dibujado en el fondo y estorba a Claudio.
    this.agregarObstaculo(100, 160, 330, 95);   // estufa y mesón de la cocina
    this.agregarObstaculo(78, 420, 126, 110);   // mesa con sillas
    this.agregarObstaculo(476, 285, 56, 40);    // matera del centro
    this.agregarObstaculo(972, 240, 50, 38);    // matera de la derecha
    this.agregarObstaculo(1045, 290, 190, 92);  // sofá
    this.agregarObstaculo(1092, 440, 92, 88);   // televisor
    this.agregarObstaculo(1212, 520, 50, 42);   // matera de abajo

    this.puerta = new Puerta(this, X_PUERTA, 172, {
      abierta: 'puerta-casa-abierta',
      ancho: 90,
    });
    this.obstaculos.push(this.puerta.bloqueo);

    this.personaje = new Personaje(this, 560, 400, 'abuela', 'Abuela');
    this.agregarObstaculo(545, 384, 30, 16);
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 880, 440);
    this.agregarCaneca(TipoResiduo.NEGRA, 970, 440);
  }

  // El piso de la cocina, el centro de la sala y la franja de abajo.
  zonasResiduos() {
    return [
      [100, 280, 450, 390],
      [240, 390, 450, 660],
      [560, 290, 930, 380],
      [600, 470, 1030, 560],
      [250, 560, 1180, 680],
    ];
  }

  // La cocina.
  zonasMision() {
    return [[100, 270, 450, 660]];
  }

  posicionesResiduos() {
    return [
      [350, 330],
      [790, 300],
      [740, 480],
      [1000, 610],
    ];
  }

  // La cocina: dos residuos más.
  posicionesMision() {
    return [
      [250, 340],
      [420, 540],
    ];
  }

  posicionInicial() {
    return [700, 560];
  }

  // Tutorial paso a paso: la abuela dice una instrucción a la vez, según lo que haga el jugador.
  alEmpezar() {
    this.personaje.decir(`Mijo, esto no va todo junto. Acércate a un residuo y ${this.tecla('pulsa E', 'toca Recoger')} para recogerlo.`);

    this.events.on('recogido', () => {
      if (this.mision.aceptada) {
        return;
      }
      this.personaje.decir(`Blanca: limpio y seco. Negra: sucio o no aprovechable. Llévalo a su caneca y ${this.tecla('pulsa ESPACIO', 'toca Depositar')}.`);
    });
    this.events.on('depositado', (correcto) => {
      if (this.puerta.abierta || this.mision.aceptada) {
        return;
      }
      const faltan = this.objetivoDelNivel - this.aciertos;
      this.personaje.decir(correcto
        ? `¡Muy bien, mijo! Te faltan ${faltan}. ${this.invitacionMision()}`
        : 'Casi. Lee por qué y vuelve a intentarlo: aquí equivocarse no quita vidas.');
    });
    this.events.on('puertaAbierta', () => {
      if (this.mision.aceptada && !this.mision.cumplida) {
        return;
      }
      // El globo sale a la izquierda porque a la derecha está la puerta con la flecha de salida.
      this.personaje.decir('¡Aprendiste a separar! Sal por la puerta: Don Ramiro necesita ayuda en el parque.', true);
      this.time.delayedCall(6000, () => this.personaje.decir(null));
    });
  }
}
