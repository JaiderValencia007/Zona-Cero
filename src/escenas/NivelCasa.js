// NivelCasa: nivel 1 (tutorial). La sala y la cocina de la casa de Claudio; la abuela explica paso a paso
// y ofrece la misión de ordenar la cocina. Canecas blanca y negra, 4 residuos, sin límite de tiempo.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const TAM_BALDOSA = 64;
const PISO_ARRIBA = 170;        // donde termina la pared y empieza el piso
const COLUMNA_COCINA = 13;      // desde esta columna el piso es de tablero (cocina)
const BORDE = 16;               // grosor de las paredes de los lados y de abajo

export default class NivelCasa extends NivelBase {
  constructor() {
    super('NivelCasa', 1);
  }

  crearEscenario() {
    this.dibujarPiso();
    this.dibujarParedes();
    this.add.image(330, 330, 'alfombra').setDepth(1);
    this.agregarMueble('tv', 330, 205, 80, 30);
    this.agregarMueble('sofa', 330, 520, 140, 40);
    this.agregarMueble('mesa', 1010, 560, 130, 70);

    this.puerta = new Puerta(this, 960, PISO_ARRIBA, { fondoAbierto: true });
    this.obstaculos.push(this.puerta.bloqueo);

    this.personaje = new Personaje(this, 600, 420, 'abuela-frente', 'Abuela');
    this.agregarObstaculo(585, 404, 30, 16);
  }

  // Ciclo anidado: el piso es una cuadrícula de filas x columnas de baldosas.
  dibujarPiso() {
    const filas = Math.ceil((720 - PISO_ARRIBA) / TAM_BALDOSA);
    const columnas = Math.ceil(1280 / TAM_BALDOSA);
    for (let fila = 0; fila < filas; fila++) {
      for (let columna = 0; columna < columnas; columna++) {
        const clave = columna >= COLUMNA_COCINA ? 'piso-tablero' : 'piso-madera';
        this.add.image(columna * TAM_BALDOSA, PISO_ARRIBA + fila * TAM_BALDOSA, clave)
          .setOrigin(0).setDisplaySize(TAM_BALDOSA, TAM_BALDOSA).setDepth(0);
      }
    }
  }

  // Pared de arriba con papel de rayas y zócalo de madera; paredes delgadas a los lados y abajo.
  dibujarParedes() {
    const g = this.add.graphics().setDepth(1);
    g.fillStyle(0xe8d9b5);
    g.fillRect(0, 48, 1280, PISO_ARRIBA - 48);
    g.fillStyle(0xdccb9f);
    for (let x = 0; x < 1280; x += 32) g.fillRect(x, 48, 12, PISO_ARRIBA - 58);
    g.fillStyle(0x7a4a26);
    g.fillRect(0, PISO_ARRIBA - 12, 1280, 12);
    g.fillStyle(0x4a2c16);
    g.fillRect(0, 48, BORDE, 720 - 48);
    g.fillRect(1280 - BORDE, 48, BORDE, 720 - 48);
    g.fillRect(0, 720 - BORDE, 1280, BORDE);
    this.agregarMuros(PISO_ARRIBA, 960, 90);
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 1110, 330);
    this.agregarCaneca(TipoResiduo.NEGRA, 1200, 330);
  }

  posicionesResiduos() {
    return [[560, 610], [760, 600], [900, 420], [150, 330]];
  }

  // La cocina: dos residuos más cerca de la mesa.
  posicionesMision() {
    return [[870, 520], [1150, 470]];
  }

  posicionInicial() {
    return [640, 560];
  }

  // Tutorial paso a paso: la abuela dice una instrucción a la vez, según lo que haga el jugador.
  alEmpezar() {
    const tactil = this.sys.game.device.input.touch;
    const tecla = (pc, telefono) => (tactil ? telefono : pc);
    this.personaje.decir(`Mijo, esto no va todo junto. Acércate a un residuo y ${tecla('pulsa E', 'toca Recoger')} para recogerlo.`);

    this.events.on('recogido', () => {
      if (this.mision.aceptada) return;
      this.personaje.decir(`Blanca: limpio y seco. Negra: sucio o no aprovechable. Llévalo a su caneca y ${tecla('pulsa ESPACIO', 'toca Depositar')}.`);
    });
    this.events.on('depositado', (correcto) => {
      if (this.puerta.abierta || this.mision.aceptada) return;
      const faltan = this.objetivoDelNivel - this.aciertos;
      this.personaje.decir(correcto
        ? `¡Muy bien, mijo! Te faltan ${faltan}. Si quieres ayudarme más, habla conmigo con ${tecla('E', 'Recoger')}.`
        : 'Casi. Lee por qué y vuelve a intentarlo: aquí equivocarse no quita vidas.');
    });
    this.events.on('puertaAbierta', () => {
      if (this.mision.aceptada && !this.mision.cumplida) return;
      this.personaje.decir('¡Aprendiste a separar! Sal por la puerta: Don Ramiro necesita ayuda en el parque.');
    });
  }
}
