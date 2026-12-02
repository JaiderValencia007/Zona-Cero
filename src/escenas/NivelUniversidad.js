// NivelUniversidad: nivel 3. La cafetería del campus, con mesas revueltas: aquí se separa lo limpio de lo sucio.
// La profesora ofrece la misión de ordenar la cafetería. Canecas blanca, negra y verde; 12 residuos; 2 minutos.
import NivelBase from './NivelBase.js';
import Puerta from '../objetos/Puerta.js';
import Personaje from '../objetos/Personaje.js';
import { TipoResiduo } from '../datos/TipoResiduo.js';

const TAM_BALDOSA = 64;
const ARRIBA = 48;
const PARED_ARRIBA = 170;
const ANCHO_LADRILLO = 140;
const ALTO_LADRILLO = 56;
const MESAS = [[410, 480], [700, 480], [990, 480]];   // base de cada mesa larga

export default class NivelUniversidad extends NivelBase {
  constructor() {
    super('NivelUniversidad', 3);
  }

  crearEscenario() {
    this.dibujarPiso();
    this.dibujarMuro();
    this.dibujarBordes(0x3a3f4a);
    this.agregarMuros(PARED_ARRIBA, 1080, 110);

    this.agregarMueble('mostrador', 210, 205, 110, 50);
    this.puerta = new Puerta(this, 1080, PARED_ARRIBA + 8, { cerrada: 'puerta-vidrio-cerrada', abierta: 'puerta-vidrio-abierta', ancho: 110, candado: true });
    this.obstaculos.push(this.puerta.bloqueo);

    // Las mesas empiezan sucias y quedan limpias si se cumple la misión de la profesora.
    this.mesas = [];
    for (let i = 0; i < MESAS.length; i++) {
      const [x, yBase] = MESAS[i];
      this.mesas.push(this.agregarMueble('mesa-sucia', x, yBase, 100, 120));
    }
    this.agregarMueble('jardinera', 190, 640, 150, 50);

    this.personaje = new Personaje(this, 600, 310, 'profesora-frente', 'Profesora');
    this.agregarObstaculo(585, 294, 30, 16);
  }

  // Ciclo anidado: el piso de la cafetería es una cuadrícula de baldosas de plaza.
  dibujarPiso() {
    const filas = Math.ceil((720 - PARED_ARRIBA) / TAM_BALDOSA);
    const columnas = Math.ceil(1280 / TAM_BALDOSA);
    for (let fila = 0; fila < filas; fila++) {
      for (let columna = 0; columna < columnas; columna++) {
        this.add.image(columna * TAM_BALDOSA, PARED_ARRIBA + fila * TAM_BALDOSA, 'adoquin')
          .setOrigin(0).setDisplaySize(TAM_BALDOSA, TAM_BALDOSA).setDepth(0);
      }
    }
  }

  // Ciclo anidado: el muro de ladrillo de arriba se arma con filas y columnas de ladrillos.
  dibujarMuro() {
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
    this.agregarCaneca(TipoResiduo.BLANCA, 520, 600);
    this.agregarCaneca(TipoResiduo.NEGRA, 640, 600);
    this.agregarCaneca(TipoResiduo.VERDE, 760, 600);
  }

  posicionesResiduos() {
    return [[300, 260], [520, 250], [850, 260], [200, 400], [560, 400], [830, 400],
      [1200, 330], [300, 560], [880, 580], [1150, 560], [430, 600], [150, 270]];
  }

  // Sobre las mesas.
  posicionesMision() {
    return [[410, 525], [700, 525], [990, 525]];
  }

  posicionInicial() {
    return [560, 520];
  }

  alCumplirMision() {
    for (let i = 0; i < this.mesas.length; i++) this.mesas[i].setTexture('mesa-limpia');
    this.personaje.decir(this.datosMision.cumplida);
  }

  alEmpezar() {
    this.personaje.decir(`Hola, soy la profesora. ¿Hablamos? ${this.tecla('Pulsa E', 'Toca Recoger')} cerca de mí.`);
    this.time.delayedCall(6000, () => { if (!this.mision.aceptada) this.personaje.decir(null); });
  }
}
