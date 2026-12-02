// DibujoPixel: dibuja cajas con las esquinas recortadas, al estilo pixel art del juego (skill zonacero-arte).
export const PIXEL = 4; // tamaño de un píxel de arte en el lienzo de 1280x720
export const CONTORNO = 0x1b2433; // contorno azul noche, nunca negro puro

export default class DibujoPixel {
  // Rectángulo con las esquinas recortadas en escalones de un píxel de arte.
  // recorte = 1 da las esquinas de los botones; con un recorte mayor la caja se ve casi redonda (medallones).
  static caja(grafico, x, y, ancho, alto, color, alfa = 1, recorte = 1) {
    grafico.fillStyle(color, alfa);
    for (let paso = 0; paso <= recorte; paso++) {
      const margenX = (recorte - paso) * PIXEL;
      const margenY = paso * PIXEL;
      grafico.fillRect(x + margenX, y + margenY, ancho - 2 * margenX, alto - 2 * margenY);
    }
  }
}
