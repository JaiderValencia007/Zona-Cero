// NivelCiudad: nivel 4. La plaza del barrio sobre el fondo de Angela: el escenario con más residuos.
// La líder ofrece la misión de limpiar la plaza de mercado. Las 3 canecas y el punto posconsumo; 16 residuos
// (4 peligrosos); 2 minutos. La salida es la reja entre los dos pilares de abajo.
import NivelBase, { ANCHO_MUEBLE } from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const PARED_ARRIBA = 165;
const X_SALIDA = 639;        // centro del hueco entre los pilares del fondo
const ANCHO_SALIDA = 138;

export default class NivelCiudad extends NivelBase {
  constructor() {
    super('NivelCiudad', 4);
  }

  crearEscenario() {
    this.agregarFondo('fondoCiudad');
    this.agregarMurosConSalidaAbajo(PARED_ARRIBA, X_SALIDA, ANCHO_SALIDA);

    // Lo que ya está dibujado en el fondo y estorba a Claudio: los lados con jardineras y bancas, las esquinas
    // curvas de la plaza, los faroles y los pilares de la salida.
    this.agregarObstaculo(0, 165, 128, 555);
    this.agregarObstaculo(1152, 165, 128, 555);
    this.agregarObstaculo(0, 545, 205, 175);
    this.agregarObstaculo(1075, 545, 205, 175);
    this.agregarObstaculo(140, 270, 28, 40);
    this.agregarObstaculo(1115, 270, 28, 40);
    this.agregarObstaculo(140, 470, 28, 43);
    this.agregarObstaculo(1115, 470, 28, 43);
    this.agregarObstaculo(521, 628, 49, 92);
    this.agregarObstaculo(708, 628, 50, 92);

    this.puerta = new Puerta(this, X_SALIDA, 720, {
      reja: true,
      ancho: ANCHO_SALIDA,
    });
    this.obstaculos.push(this.puerta.bloqueo);

    // Los puestos de la plaza: los dos de la izquierda empiezan sucios y quedan limpios con la misión de la líder.
    this.puestos = [
      this.agregarMueble('puesto-sucio-1', 330, 300, 140, 40),
      this.agregarMueble('puesto-sucio-2', 470, 300, 130, 40),
    ];
    this.agregarMueble('puesto-limpio-1', 810, 300, 130, 40);
    this.agregarMueble('puesto-limpio-2', 950, 300, 120, 40);

    this.personaje = new Personaje(this, 640, 330, 'lider', 'Líder del barrio');
    this.agregarObstaculo(625, 314, 30, 16);
  }

  crearCanecas() {
    this.agregarCaneca(TipoResiduo.BLANCA, 260, 590);
    this.agregarCaneca(TipoResiduo.NEGRA, 345, 590);
    this.agregarCaneca(TipoResiduo.VERDE, 430, 590);
    this.agregarCaneca(TipoResiduo.POSCONSUMO, 800, 590);
  }

  // La plaza, sin las jardineras de los lados ni los puestos.
  zonasResiduos() {
    return [
      [180, 330, 1100, 540],
      [460, 540, 750, 620],
      [860, 540, 1060, 620],
    ];
  }

  // Delante de los puestos sucios.
  zonasMision() {
    return [[190, 325, 560, 400]];
  }

  // Los 4 primeros son los peligrosos (pila, medicamentos, celular y bombillo), como en el catálogo.
  posicionesResiduos() {
    return [
      [560, 230],
      [700, 230],
      [230, 420],
      [1050, 420],
      [330, 430],
      [470, 450],
      [600, 420],
      [700, 430],
      [820, 370],
      [930, 380],
      [390, 470],
      [560, 520],
      [880, 500],
      [700, 540],
      [1000, 520],
      [250, 500],
    ];
  }

  // En los puestos sucios de la plaza.
  posicionesMision() {
    return [
      [210, 350],
      [290, 350],
      [370, 350],
      [450, 350],
    ];
  }

  posicionInicial() {
    return [639, 540];
  }

  alCumplirMision() {
    this.cambiarImagen(this.puestos[0], 'puesto-limpio-1', ANCHO_MUEBLE);
    this.cambiarImagen(this.puestos[1], 'puesto-limpio-2', ANCHO_MUEBLE);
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
