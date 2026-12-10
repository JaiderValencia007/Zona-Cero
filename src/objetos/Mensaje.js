// Mensaje: aviso temporal arriba del nivel. Verde si es correcto, rojo si es error y azul oscuro si es solo un aviso.
const COLORES = {
  correcto: '#2e8b3a',
  error: '#c8323a',
  aviso: '#1b2433',
};
const DURACION = 3500;

export default class Mensaje {
  constructor(escena) {
    this.escena = escena;
    // Centrado a la derecha para no quedar debajo de los datos del Hud (izquierda) ni del botón de pausa del teléfono.
    this.texto = escena.add.text(810, 108, '', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif',
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center',
      padding: {
        x: 18,
        y: 10,
      },
      wordWrap: {
        width: 640,
      },
    }).setOrigin(0.5, 0).setDepth(10000).setVisible(false);
    this.temporizador = null;
  }

  mostrar(texto, tipo = 'aviso') {
    this.texto.setText(texto).setBackgroundColor(COLORES[tipo]).setVisible(true);
    if (this.temporizador) {
      this.temporizador.remove();
    }
    this.temporizador = this.escena.time.delayedCall(DURACION, () => this.texto.setVisible(false));
  }
}
