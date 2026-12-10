// GrupoBotones: permite elegir uno de varios botones con las flechas (o pasando el mouse) y aceptarlo con ENTER.
// Sirve con cualquier objeto que tenga setSeleccionado() y pulsar() (Boton, MarcadorNivel).
export default class GrupoBotones {
  // opciones.inicial: índice elegido al empezar.
  // opciones.alSeleccionar(indice): se llama cada vez que cambia la selección.
  // opciones.seleccionarAlPasar: si pasar el mouse por encima elige el botón (true por defecto).
  constructor(escena, botones, {
    inicial = 0,
    alSeleccionar = null,
    seleccionarAlPasar = true,
  } = {}) {
    this.botones = botones;
    this.indice = inicial;
    this.alSeleccionar = alSeleccionar;

    if (seleccionarAlPasar) {
      for (let i = 0; i < botones.length; i++) {
        botones[i].on('pointerover', () => this.seleccionar(i));
      }
    }

    const teclado = escena.input.keyboard;
    if (teclado) {
      teclado.on('keydown-UP', () => this.mover(-1));
      teclado.on('keydown-LEFT', () => this.mover(-1));
      teclado.on('keydown-DOWN', () => this.mover(1));
      teclado.on('keydown-RIGHT', () => this.mover(1));
      teclado.on('keydown-ENTER', () => this.botones[this.indice].pulsar());
    }
    this.seleccionar(inicial);
  }

  // Avanza o retrocede la selección; al pasar del último vuelve al primero.
  mover(paso) {
    const total = this.botones.length;
    this.seleccionar((this.indice + paso + total) % total);
  }

  seleccionar(indice) {
    this.indice = indice;
    for (let i = 0; i < this.botones.length; i++) {
      this.botones[i].setSeleccionado(i === indice);
    }
    if (this.alSeleccionar) {
      this.alSeleccionar(indice);
    }
  }
}
