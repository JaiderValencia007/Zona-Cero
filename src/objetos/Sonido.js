// Sonido: efectos cortos generados con la Web Audio API (no hay archivos de audio que cargar ni créditos que registrar).
// El navegador solo permite sonar después de que el jugador toca algo; por eso el contexto se crea al primer uso.
const SONIDOS = {
  recoger: [
    [520, 0.06],
    [680, 0.08],
  ],
  acierto: [
    [660, 0.09],
    [880, 0.14],
  ],
  error: [
    [220, 0.14],
    [160, 0.22],
  ],
  puerta: [
    [392, 0.1],
    [523, 0.1],
    [659, 0.18],
  ],
  misionAceptada: [
    [440, 0.08],
    [554, 0.08],
    [659, 0.12],
  ],
  victoria: [
    [523, 0.12],
    [659, 0.12],
    [784, 0.12],
    [1047, 0.3],
  ],
  derrota: [
    [330, 0.18],
    [262, 0.18],
    [196, 0.36],
  ],
  boton: [
    [600, 0.04],
  ],
};
const VOLUMEN = 0.12;

let contexto = null;

export default class Sonido {
  // Toca la lista de notas [frecuencia en Hz, duración en segundos], una detrás de otra.
  static tocar(nombre) {
    if (!SONIDOS[nombre]) {
      return;
    }
    try {
      contexto = contexto || new (window.AudioContext || window.webkitAudioContext)();
      if (contexto.state === 'suspended') {
        contexto.resume();
      }
      let inicio = contexto.currentTime;
      for (const [frecuencia, duracion] of SONIDOS[nombre]) {
        const oscilador = contexto.createOscillator();
        const volumen = contexto.createGain();
        oscilador.type = 'square';
        oscilador.frequency.value = frecuencia;
        volumen.gain.setValueAtTime(VOLUMEN, inicio);
        volumen.gain.exponentialRampToValueAtTime(0.001, inicio + duracion);
        oscilador.connect(volumen).connect(contexto.destination);
        oscilador.start(inicio);
        oscilador.stop(inicio + duracion);
        inicio += duracion;
      }
    } catch (error) {
      // Sin audio disponible el juego sigue funcionando igual.
    }
  }
}
