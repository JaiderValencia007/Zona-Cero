// TablaPuntajes: los 5 mejores puntajes, guardados en localStorage.
const CLAVE = 'zonacero.puntajes';
const MAXIMO = 5;

export const TablaPuntajes = {
  puntajes: [], // [{ nombre, puntos }]

  cargar() {
    try {
      this.puntajes = JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch {
      this.puntajes = [];
    }
  },

  guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(this.puntajes));
    } catch { /* sin almacenamiento */ }
  },

  // Agrega un puntaje y deja los 5 mejores (ordenamiento propio con ciclos anidados).
  agregar(nombre, puntos) {
    this.puntajes.push({
      nombre,
      puntos,
    });
    const p = this.puntajes;
    for (let i = 0; i < p.length - 1; i++) {
      for (let j = 0; j < p.length - 1 - i; j++) {
        if (p[j].puntos < p[j + 1].puntos) {
          [p[j], p[j + 1]] = [p[j + 1], p[j]];
        }
      }
    }
    this.puntajes = p.slice(0, MAXIMO);
    this.guardar();
  },
};
