// Hud: barra superior con nivel, puntos, vidas, tiempo y objetivo, y abajo lo que Claudio lleva en la mano.
// Se dibuja encima del nivel y se actualiza con el evento 'hud' que envía NivelBase.
const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const ESTILO = {
  fontFamily: FUENTE,
  fontSize: '22px',
  fontStyle: 'bold',
  color: '#ffffff',
};
const VIDAS_MAXIMAS = 3;

export default class Hud extends Phaser.Scene {
  constructor() {
    super('Hud');
  }

  init(datos) {
    this.claveNivel = datos.nivel;
  }

  create() {
    this.add.rectangle(640, 24, 1280, 48, 0x1b2433, 0.9);
    this.titulo = this.add.text(16, 24, '', {
      ...ESTILO,
      color: '#7ed957',
    }).setOrigin(0, 0.5);
    this.puntos = this.add.text(280, 24, '', ESTILO).setOrigin(0, 0.5);
    this.textoVidas = this.add.text(410, 24, '', ESTILO).setOrigin(0, 0.5);
    this.corazones = [];
    for (let i = 0; i < VIDAS_MAXIMAS; i++) {
      this.corazones.push(this.add.image(495 + i * 38, 24, 'corazon-lleno').setVisible(false));
    }
    this.add.image(650, 24, 'cronometro');
    this.tiempo = this.add.text(676, 24, '', ESTILO).setOrigin(0, 0.5);
    this.objetivo = this.add.text(880, 24, '', ESTILO).setOrigin(0, 0.5);
    // Datos extra debajo de la barra: peligrosos llevados, misión y pistas.
    this.extras = this.add.text(16, 100, '', {
      ...ESTILO,
      backgroundColor: 'rgba(27, 36, 51, 0.85)',
      padding: {
        x: 10,
        y: 6,
      },
      lineSpacing: 4,
    }).setVisible(false);

    // Lo que lleva Claudio va arriba a la izquierda (abajo, en el centro, quedan las salidas de los niveles).
    this.enMano = this.add.text(16, 56, '', {
      ...ESTILO,
      backgroundColor: 'rgba(27, 36, 51, 0.85)',
      padding: {
        x: 10,
        y: 6,
      },
      wordWrap: {
        width: 460,
      },
    });
    if (!this.sys.game.device.input.touch) {
      this.add.text(1264, 24, 'P: pausa', ESTILO).setOrigin(1, 0.5);
      // En dos líneas y abajo a la izquierda, para no tapar la salida del centro.
      this.add.text(14, 716, 'Flechas: mover  ·  E: recoger\nESPACIO: depositar  ·  P: pausa', {
        ...ESTILO,
        fontStyle: 'normal',
        stroke: '#1b2433',
        strokeThickness: 5,
        lineSpacing: 2,
      }).setOrigin(0, 1);
    }

    const nivel = this.scene.get(this.claveNivel);
    nivel.events.on('hud', this.actualizar, this);
    this.events.once('shutdown', () => nivel.events.off('hud', this.actualizar, this));
    this.actualizar(nivel.estadoHud());
  }

  actualizar(estado) {
    this.titulo.setText(estado.titulo);
    this.puntos.setText(`Puntos: ${estado.puntos}`);
    this.actualizarVidas(estado.vidas);
    this.tiempo.setText(estado.segundos === null ? 'sin límite' : this.formatearTiempo(estado.segundos));
    this.tiempo.setColor(estado.segundos !== null && estado.segundos <= 10 ? '#ff7b7b' : '#ffffff'); // últimos 10 segundos en rojo
    this.objetivo.setText(`Bien: ${estado.aciertos} / ${estado.objetivo}`);
    this.extras.setText(estado.extras.join('\n')).setVisible(estado.extras.length > 0);
    this.enMano.setText(estado.enMano ? `Llevas en la mano: ${estado.enMano}` : 'Llevas en la mano: nada');
    this.extras.y = this.enMano.y + this.enMano.height + 6; // los datos extra van justo debajo
  }

  // En el tutorial no hay vidas; desde el nivel 2 se dibujan corazones llenos y vacíos.
  actualizarVidas(vidas) {
    if (vidas === null) {
      this.textoVidas.setText('Vidas: no aplica');
      return;
    }
    this.textoVidas.setText('Vidas:');
    for (let i = 0; i < this.corazones.length; i++) {
      this.corazones[i].setTexture(i < vidas ? 'corazon-lleno' : 'corazon-vacio').setVisible(true);
    }
  }

  formatearTiempo(segundos) {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    return `${String(minutos).padStart(2, '0')}:${String(resto).padStart(2, '0')}`;
  }
}
