// Partida: estado que se conserva entre pantallas (nombre, progreso por nivel, pistas y segundos extra).
// De cada nivel se guarda el mejor intento; las estrellas y la misión cumplida no se pierden al repetir.
const NIVELES_TOTALES = 4;
const arreglo = (valor) => new Array(NIVELES_TOTALES).fill(valor);

export const Partida = {
  nombre: '',
  debug: false,       // modo debug del menú: abre todos los niveles del mapa (no se borra al reiniciar el progreso)
  nivelActual: 1,
  puntosPorNivel: arreglo(0),
  aciertosPorNivel: arreglo(0),
  erroresPorNivel: arreglo(0),
  estrellasPorNivel: arreglo(0),
  misionesCumplidas: arreglo(false),
  pistas: 0,          // se ganan con la misión de la abuela y se gastan una por nivel
  segundosExtra: 0,   // se ganan con la misión de la profesora y se suman en el nivel 4
  listaErrores: [],   // errores del último intento, con su explicación

  // Empieza una partida nueva: borra el progreso pero conserva el nombre.
  reiniciarProgreso() {
    this.nivelActual = 1;
    this.puntosPorNivel = arreglo(0);
    this.aciertosPorNivel = arreglo(0);
    this.erroresPorNivel = arreglo(0);
    this.estrellasPorNivel = arreglo(0);
    this.misionesCumplidas = arreglo(false);
    this.pistas = 0;
    this.segundosExtra = 0;
    this.listaErrores = [];
  },

  // Guarda el resultado de un intento: el mejor puntaje y las máximas estrellas.
  registrarNivel(indice, resultado) {
    if (resultado.puntos >= this.puntosPorNivel[indice]) {
      this.puntosPorNivel[indice] = resultado.puntos;
      this.aciertosPorNivel[indice] = resultado.aciertos;
      this.erroresPorNivel[indice] = resultado.errores;
    }
    this.estrellasPorNivel[indice] = Math.max(this.estrellasPorNivel[indice], resultado.estrellas);
    this.misionesCumplidas[indice] = this.misionesCumplidas[indice] || resultado.mision;
  },

  sumar(lista) {
    let total = 0;
    for (let i = 0; i < lista.length; i++) total += Number(lista[i]);
    return total;
  },

  puntosTotales() { return this.sumar(this.puntosPorNivel); },
  estrellasTotales() { return this.sumar(this.estrellasPorNivel); },
  aciertosTotales() { return this.sumar(this.aciertosPorNivel); },
  erroresTotales() { return this.sumar(this.erroresPorNivel); },
  misionesTotales() { return this.sumar(this.misionesCumplidas); },
};
