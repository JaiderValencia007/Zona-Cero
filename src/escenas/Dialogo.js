// Dialogo: conversación con el personaje del nivel. Se dibuja encima del nivel, que queda pausado (y su tiempo también).
// Primero el saludo educativo y luego la oferta de la misión: «¡Acepto la misión!» o «Ahora no».
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';

export default class Dialogo extends Phaser.Scene {
  constructor() {
    super('Dialogo');
  }

  init(datos) {
    this.claveNivel = datos.nivel;
  }

  create() {
    this.nivel = this.scene.get(this.claveNivel);
    const personaje = this.nivel.personaje;
    this.mision = this.nivel.datosMision;

    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.45);
    new Panel(this, 640, 500, 1120, 320);
    this.add.rectangle(215, 500, 170, 250, 0x2b1a10, 0.18);
    const retrato = this.add.image(215, 600, `${personaje.base}-habla-1`).setOrigin(0.5, 1).setScale(1.3);
    // Mientras dura la conversación, el personaje mueve la boca.
    let cuadro = 0;
    this.time.addEvent({
      delay: 140,
      loop: true,
      callback: () => retrato.setTexture(`${personaje.base}-habla-${[1, 2, 3, 2][cuadro++ % 4]}`),
    });
    this.add.text(330, 372, personaje.nombre, {
      fontFamily: FUENTE,
      fontSize: '32px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    });
    this.texto = this.add.text(330, 420, '', {
      fontFamily: FUENTE,
      fontSize: '26px',
      color: CAFE,
      wordWrap: {
        width: 740,
      },
      lineSpacing: 4,
    });
    this.botones = [];
    this.empezar();
  }

  // Según cómo va la misión, la conversación es distinta.
  empezar() {
    const estado = this.nivel.mision;
    if (estado.cumplida) {
      this.mostrar(this.mision.cumplida, [
        ['Cerrar', 'verde', () => this.cerrar()],
      ]);
    } else if (estado.aceptada) {
      this.mostrar(this.mision.recordatorio, [
        ['Cerrar', 'verde', () => this.cerrar()],
      ]);
    } else {
      this.mostrar(this.mision.saludo, [
        ['Continuar', 'verde', () => this.ofrecerMision()],
      ]);
    }
  }

  ofrecerMision() {
    let titulo = `${this.mision.titulo} (+${this.nivel.residuosMision.length} residuos)`;
    if (this.mision.segundosAlAceptar > 0) {
      titulo += `. Al aceptar ganas ${this.mision.segundosAlAceptar} segundos más`;
    }
    const lineas = [
      titulo,
      this.mision.oferta,
      '★ Una estrella más en este nivel',
      `♥ ${this.mision.recompensa.texto}`,
      `✔ ${this.mision.cambioEnElBarrio}`,
    ];
    const botones = [
      ['¡Acepto la misión!', 'verde', () => this.aceptar()],
      ['Ahora no', 'rojo', () => this.cerrar()],
    ];
    // Letra un poco más pequeña (sin bajar de 22 px) para que quepa la lista de premios.
    this.mostrar(lineas.join('\n'), botones, 22);
  }

  aceptar() {
    this.nivel.aceptarMision();
    this.mostrar(this.mision.aceptada, [
      ['Cerrar', 'verde', () => this.cerrar()],
    ]);
  }

  // Cambia el texto y los botones de la conversación (cada botón: [texto, color, acción]).
  mostrar(texto, definiciones, tamanoLetra = 26) {
    this.texto.setFontSize(tamanoLetra);
    this.texto.setText(texto);
    for (let i = 0; i < this.botones.length; i++) {
      this.botones[i].destroy();
    }
    this.input.keyboard.removeAllListeners();
    this.botones = [];
    // Los botones se reparten centrados en la parte derecha del cuadro de diálogo.
    const ancho = definiciones.length === 1 ? 260 : 310;
    const separacion = 24;
    const total = definiciones.length * ancho + (definiciones.length - 1) * separacion;
    const primero = 760 - total / 2 + ancho / 2;
    for (let i = 0; i < definiciones.length; i++) {
      const [etiqueta, color, accion] = definiciones[i];
      this.botones.push(new Boton(this, primero + i * (ancho + separacion), 628, etiqueta, accion, {
        color,
        ancho,
        alto: 52,
      }));
    }
    new GrupoBotones(this, this.botones);
    this.input.keyboard.on('keydown-ESC', () => this.cerrar());
  }

  cerrar() {
    this.scene.resume(this.claveNivel);
    this.scene.stop();
  }
}
