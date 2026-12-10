// Controles: estado de cada acción. Lo alimentan el teclado (PC) y los botones táctiles (teléfono).
// La lógica del juego solo lee este objeto, así funciona igual en los dos.
const ACCIONES = ['arriba', 'abajo', 'izquierda', 'derecha', 'recoger', 'depositar', 'pausar'];

function estadoVacio() {
  const estado = {};
  for (const accion of ACCIONES) {
    estado[accion] = false;
  }
  return estado;
}

export const Controles = {
  teclado: estadoVacio(),  // lo escribe NivelBase con las teclas
  tactil: estadoVacio(),   // lo escriben los botones de ControlesTactiles
  anterior: estadoVacio(), // estado del cuadro anterior, para detectar cuándo se empieza a presionar

  // Una acción está activa si la pide el teclado o la pantalla táctil.
  leer(accion) {
    return this.teclado[accion] || this.tactil[accion];
  },

  // Verdadero solo en el cuadro en que se empieza a presionar (para acciones de un toque: recoger, depositar, pausar).
  sePresiono(accion) {
    const ahora = this.leer(accion);
    const antes = this.anterior[accion];
    this.anterior[accion] = ahora;
    return ahora && !antes;
  },

  reiniciar() {
    this.teclado = estadoVacio();
    this.tactil = estadoVacio();
    this.anterior = estadoVacio();
  },
};
