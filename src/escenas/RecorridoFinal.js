// RecorridoFinal: antes de la pantalla de victoria, muestra por unos segundos cómo quedaron los 4 lugares.
// Si se cumplió la misión, el lugar se ve limpio y brillante; si no, se ve sucio, con basura cayendo y moscas (D-049).
import Boton from '../objetos/Boton.js';
import { Partida } from '../datos/Partida.js';
import { CONSECUENCIAS } from '../datos/Finales.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const MS_POR_LUGAR = 4500;

// Un dato por nivel: fondo, personaje y las cosas del lugar (imagen limpia, imagen sucia, x, y, ancho).
const LUGARES = [
  { fondo: 'fondoCasa', personaje: 'abuela', cosas: [] },
  { fondo: 'fondoParque', personaje: 'ramiro', cosas: [['estanque-limpio', 'estanque-sucio', 640, 392, 160]] },
  { fondo: 'fondoUniversidad', personaje: 'profesora', cosas: [] },
  {
    fondo: 'fondoCiudad',
    personaje: 'lider',
    cosas: [
      ['puesto-limpio-1', 'puesto-sucio-1', 330, 300, 150],
      ['puesto-limpio-2', 'puesto-sucio-2', 470, 300, 150],
      ['puesto-limpio-1', 'puesto-sucio-1', 810, 300, 150],
      ['puesto-limpio-2', 'puesto-sucio-2', 950, 300, 150],
    ],
  },
];

const BASURA = ['botella', 'lata', 'banano', 'servilleta', 'empaque', 'pizzagrasa', 'papelgrasa', 'comida', 'vaso', 'bolsa', 'manzana', 'caja'];
const FILAS_DE_BASURA = 4;
const COLUMNAS_DE_BASURA = 9;

export default class RecorridoFinal extends Phaser.Scene {
  constructor() {
    super('RecorridoFinal');
  }

  init(datos) {
    this.indice = datos.indice || 0;
  }

  create() {
    const lugar = LUGARES[this.indice];
    const limpio = Partida.misionesCumplidas[this.indice];

    this.add.image(640, 360, lugar.fondo).setDisplaySize(1280, 720);
    this.ponerCosas(lugar.cosas, limpio);
    if (limpio) {
      this.ponerBrillos();
    } else {
      this.add.rectangle(640, 360, 1280, 720, 0x4a3a12, 0.38);
      this.tirarBasura();
      this.soltarMoscas();
    }
    this.ponerPersonajes(lugar.personaje);
    this.ponerLetreros(limpio);

    this.cameras.main.fadeIn(500);
    this.time.delayedCall(MS_POR_LUGAR, () => this.siguiente());
    // Con ENTER, ESPACIO o tocando la pantalla se pasa al siguiente lugar sin esperar.
    this.input.keyboard?.on('keydown-ENTER', () => this.siguiente());
    this.input.keyboard?.on('keydown-SPACE', () => this.siguiente());
    this.input.on('pointerup', (puntero, objetos) => {
      if (objetos.length === 0) {
        this.siguiente();
      }
    });
  }

  ponerCosas(cosas, limpio) {
    for (let i = 0; i < cosas.length; i++) {
      const [claveLimpia, claveSucia, x, y, ancho] = cosas[i];
      const imagen = this.add.image(x, y, limpio ? claveLimpia : claveSucia).setOrigin(0.5, 1);
      imagen.setScale(ancho / imagen.width);
    }
  }

  // Basura repartida en filas y columnas (un poco desordenada) que cae desde arriba.
  tirarBasura() {
    let cuenta = 0;
    for (let fila = 0; fila < FILAS_DE_BASURA; fila++) {
      for (let columna = 0; columna < COLUMNAS_DE_BASURA; columna++) {
        const x = 130 + columna * 128 + Phaser.Math.Between(-40, 40);
        const y = 220 + fila * 90 + Phaser.Math.Between(-30, 30);
        const clave = `residuo-${BASURA[cuenta % BASURA.length]}`;
        const basura = this.add.image(x, y - 500, clave).setScale(1.3).setAngle(Phaser.Math.Between(-40, 40));
        this.tweens.add({ targets: basura, y, duration: 600, delay: cuenta * 35, ease: 'Bounce.easeOut' });
        cuenta++;
      }
    }
  }

  soltarMoscas() {
    for (let i = 0; i < 14; i++) {
      const x = Phaser.Math.Between(150, 1130);
      const y = Phaser.Math.Between(180, 500);
      const mosca = this.add.circle(x, y, 4, 0x111111);
      this.tweens.add({
        targets: mosca,
        x: x + Phaser.Math.Between(-70, 70),
        y: y + Phaser.Math.Between(-50, 50),
        duration: Phaser.Math.Between(250, 550),
        yoyo: true,
        repeat: -1,
      });
    }
  }

  ponerBrillos() {
    for (let i = 0; i < 30; i++) {
      const brillo = this.add.text(Phaser.Math.Between(80, 1200), Phaser.Math.Between(120, 520), '✦', {
        fontFamily: FUENTE,
        fontSize: `${Phaser.Math.Between(24, 48)}px`,
        color: '#fff6a8',
        stroke: '#c28a1a',
        strokeThickness: 3,
      }).setOrigin(0.5).setAlpha(0);
      this.tweens.add({ targets: brillo, alpha: 1, scale: 1.4, duration: 500, delay: i * 90, yoyo: true, repeat: -1 });
    }
  }

  // El personaje del lugar (con su animación de reposo) y Claudio a su lado.
  ponerPersonajes(nombre) {
    const personaje = this.add.image(520, 535, `${nombre}-idle-1`).setOrigin(0.5, 1);
    let cuadro = 0;
    this.time.addEvent({
      delay: 240,
      loop: true,
      callback: () => {
        cuadro++;
        personaje.setTexture(`${nombre}-idle-${(cuadro % 8) + 1}`);
      },
    });
    this.add.image(760, 535, 'claudio-frente').setOrigin(0.5, 1);
  }

  ponerLetreros(limpio) {
    const consecuencia = CONSECUENCIAS[this.indice];
    this.add.rectangle(640, 60, 1280, 120, 0x1b2433, 0.88);
    this.add.text(640, 38, consecuencia.lugar, {
      fontFamily: FUENTE, fontSize: '40px', fontStyle: 'bold', color: '#ffffff',
    }).setOrigin(0.5);
    this.add.text(640, 86, limpio ? '★ ¡Quedó limpio!' : 'Sigue sucio', {
      fontFamily: FUENTE, fontSize: '30px', fontStyle: 'bold', color: limpio ? '#7ed957' : '#ff8a7b',
    }).setOrigin(0.5);

    this.add.rectangle(640, 636, 1280, 168, 0x1b2433, 0.88);
    this.add.text(640, 604, limpio ? consecuencia.bien : consecuencia.mal, {
      fontFamily: FUENTE,
      fontSize: '28px',
      color: '#ffffff',
      align: 'center',
      wordWrap: { width: 920 },
    }).setOrigin(0.5);
    this.add.text(640, 686, `Lugar ${this.indice + 1} de ${LUGARES.length}  ·  Toca o pulsa ENTER para seguir`, {
      fontFamily: FUENTE, fontSize: '22px', color: '#b8c2d6',
    }).setOrigin(0.5);

    const saltar = new Boton(this, 1170, 60, 'Saltar', () => this.scene.start('Victoria'), {
      color: 'amarillo', ancho: 150, alto: 50,
    });
    saltar.etiqueta.setFontSize(24);
  }

  // Pasa al siguiente lugar; después del último, a la pantalla de victoria.
  siguiente() {
    if (this.indice + 1 < LUGARES.length) {
      this.scene.restart({ indice: this.indice + 1 });
    } else {
      this.scene.start('Victoria');
    }
  }
}
