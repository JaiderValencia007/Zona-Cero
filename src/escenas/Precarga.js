// Precarga: carga imágenes y sonidos con barra de progreso, y pasa al menú.
// Cada carpeta de assets/imagenes tiene su lista: clave que usa el juego -> nombre del archivo.
const IMAGENES = {
  fondos: {
    fondoMenu: 'fondo-menu.jpg', fondoMapa: 'fondo-mapa.jpg', fondoAmanecer: 'fondo-amanecer.jpg',
    fondoDerrota: 'fondo-derrota.jpg', fondoVictoria: 'fondo-victoria.jpg',
  },
  personajes: {
    'claudio-frente': 'claudio-frente.png', 'claudio-espalda': 'claudio-espalda.png', 'claudio-der': 'claudio-der.png',
    'claudio-izq': 'claudio-izq.png', 'abuela-frente': 'abuela-frente.png', 'ramiro-frente': 'ramiro-frente.png',
    'profesora-frente': 'profesora-frente.png', 'lider-frente': 'lider-frente.png',
  },
  interfaz: {
    'corazon-lleno': 'corazon-lleno.png', 'corazon-vacio': 'corazon-vacio.png', estrella: 'estrella.png',
    cronometro: 'cronometro.png', bombilla: 'bombilla.png',
  },
  casa: {
    'puerta-cerrada': 'puerta-cerrada.png', 'puerta-abierta': 'puerta-abierta.png', mesa: 'mesa.png', sofa: 'sofa.png',
    tv: 'tv.png', alfombra: 'alfombra.png', 'piso-madera': 'piso-madera.png', 'piso-tablero': 'piso-tablero.png',
  },
  parque: {
    'suelo-tierra': 'suelo-tierra.png', 'suelo-pasto': 'suelo-pasto.png', 'estanque-sucio': 'estanque-sucio.png',
    'estanque-limpio': 'estanque-limpio.png', arbol: 'arbol.png', arbusto: 'arbusto.png', banca: 'banca.png', farola: 'farola.png',
  },
  universidad: {
    'mesa-sucia': 'mesa-sucia.png', 'mesa-limpia': 'mesa-limpia.png', mostrador: 'mostrador.png',
    'puerta-vidrio-cerrada': 'puerta-vidrio-cerrada.png', 'puerta-vidrio-abierta': 'puerta-vidrio-abierta.png',
    'muro-ladrillo': 'muro-ladrillo.png', jardinera: 'jardinera.png',
  },
  ciudad: {
    'puesto-sucio-1': 'puesto-sucio-1.png', 'puesto-sucio-2': 'puesto-sucio-2.png', 'puesto-limpio-1': 'puesto-limpio-1.png',
    'puesto-limpio-2': 'puesto-limpio-2.png', asfalto: 'asfalto.png', adoquin: 'adoquin.png',
    'arco-cerrado': 'arco-cerrado.png', 'arco-abierto': 'arco-abierto.png',
  },
};

export default class Precarga extends Phaser.Scene {
  constructor() {
    super('Precarga');
  }

  preload() {
    this.add.rectangle(640, 360, 400, 30).setStrokeStyle(2, 0xffffff);
    const barra = this.add.rectangle(440, 360, 0, 24, 0x4caf50).setOrigin(0, 0.5);
    this.add.text(640, 316, 'Cargando…', { fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '26px', color: '#ffffff' }).setOrigin(0.5);
    this.load.on('progress', (p) => { barra.width = 396 * p; });
    for (const carpeta in IMAGENES) {
      for (const clave in IMAGENES[carpeta]) {
        this.load.image(clave, `assets/imagenes/${carpeta}/${IMAGENES[carpeta][clave]}`);
      }
    }
  }

  create() {
    this.scene.start('MenuPrincipal');
  }
}
