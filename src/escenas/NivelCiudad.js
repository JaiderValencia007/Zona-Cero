// NivelCiudad: nivel 4. Calle y plaza de mercado del barrio: el escenario con más residuos.
// La líder ofrece la misión de limpiar la plaza. Las 3 canecas y el punto posconsumo; 16 residuos (4 peligrosos); 2 minutos.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const TAM_BALDOSA = 64;
const ARRIBA = 48;
const PARED_ARRIBA = 190;
const FILA_CALLE = 3;           // la calle cruza la plaza de lado a lado
const ANCHO_LADRILLO = 140;
const ALTO_LADRILLO = 56;

export default class NivelCiudad extends NivelBase {
  constructor() {
    super('NivelCiudad', 4);
  }

  crearEscenario() {
    this.dibujarSuelo();
    this.dibujarFachadas();
    this.dibujarBordes(0x3a3f4a);
    this.agregarMuros(PARED_ARRIBA, 640, 110);

    this.puerta = new Puerta(this, 640, PARED_ARRIBA + 4, { cerrada: 'arco-cerrado', abierta: 'arco-abierto', ancho: 110, candado: true });
    this.obstaculos.push(this.puerta.bloqueo);

    // Los puestos de la plaza: los dos de la izquierda empiezan sucios y quedan limpios con la misión de la líder.
    this.puestos = [
      this.agregarMueble('puesto-sucio-1', 250, 290, 130, 40),
      this.agregarMueble('puesto-sucio-2', 440, 290, 120, 40),
    ];
    this.agregarMueble('puesto-limpio-1', 840, 290, 120, 40);
    this.agregarMueble('puesto-limpio-2', 1030, 290, 110, 40);
    this.agregarMueble('farola', 90, 300, 18, 16);
    this.agregarMueble('farola', 1190, 300, 18, 16);

    this.personaje = new Personaje(this, 640, 300, 'lider-frente', 'Líder del barrio');
    this.agregarObstaculo(625, 284, 30, 16);
  }

  // Ciclo anidado: la plaza es una cuadrícula de adoquines y una fila de asfalto (la calle) con su línea amarilla.
  dibujarSuelo() {
    const filas = Math.ceil((720 - PARED_ARRIBA) / TAM_BALDOSA);
    const columnas = Math.ceil(1280 / TAM_BALDOSA);
    for (let fila = 0; fila < filas; fila++) {
      for (let columna = 0; columna < columnas; columna++) {
        const x = columna * TAM_BALDOSA + TAM_BALDOSA / 2;
        const y = PARED_ARRIBA + fila * TAM_BALDOSA + TAM_BALDOSA / 2;
        const esCalle = fila === FILA_CALLE;
        const baldosa = this.add.image(x, y, esCalle ? 'asfalto' : 'adoquin').setDisplaySize(TAM_BALDOSA, TAM_BALDOSA).setDepth(0);
        if (esCalle) baldosa.setAngle(90); // la línea amarilla corre a lo largo de la calle
      }
    }
  }

  // Fachadas de ladrillo arriba, con el arco de salida en el centro.
  dibujarFachadas() {
    const filas = Math.ceil((PARED_ARRIBA - ARRIBA) / ALTO_LADRILLO);
    const columnas = Math.ceil(1280 / ANCHO_LADRILLO);
    for (let fila = 0; fila < filas; fila++) {
      for (let columna = 0; columna < columnas; columna++) {
        this.add.image(columna * ANCHO_LADRILLO, ARRIBA + fila * ALTO_LADRILLO, 'muro-ladrillo').setOrigin(0).setDepth(1);
      }
    }
    this.add.rectangle(640, PARED_ARRIBA + 6, 1280, 12, 0x1b2433).setDepth(2);
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 350, 596);
    this.agregarCaneca(TipoResiduo.NEGRA, 460, 596);
    this.agregarCaneca(TipoResiduo.VERDE, 570, 596);
    this.agregarCaneca(TipoResiduo.POSCONSUMO, 810, 596);
  }

  // Los 4 primeros son los peligrosos (pila, medicamentos, celular y bombillo), como en el catálogo.
  posicionesResiduos() {
    return [[160, 240], [1180, 240], [560, 240], [740, 240],
      [200, 450], [340, 480], [500, 480], [660, 500],
      [700, 460], [860, 520], [1000, 450], [1150, 520],
      [110, 420], [920, 220], [1180, 400], [860, 380]];
  }

  // En los puestos sucios de la plaza.
  posicionesMision() {
    return [[200, 345], [300, 345], [400, 345], [500, 345]];
  }

  posicionInicial() {
    return [640, 540];
  }

  alCumplirMision() {
    this.puestos[0].setTexture('puesto-limpio-1');
    this.puestos[1].setTexture('puesto-limpio-2');
    this.personaje.decir(this.datosMision.cumplida);
  }

  alEmpezar() {
    this.personaje.decir(`¡Vecinos, todos a la jornada! Habla conmigo con ${this.tecla('la tecla E', 'el botón Recoger')}.`);
    this.time.delayedCall(6000, () => { if (!this.mision.aceptada) this.personaje.decir(null); });
  }
}
