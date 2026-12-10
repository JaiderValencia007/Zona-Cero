// Precarga: carga imágenes y sonidos con barra de progreso, y pasa al menú.
import { CUADROS } from '../objetos/Claudio.js';

// Cada carpeta de assets/imagenes tiene su lista: clave que usa el juego -> nombre del archivo.
// Claudio tiene 4 vistas quietas (frente, espalda, izquierda y derecha): clave «claudio-izq» -> claudio-izq.png.
function vistasDeLosPersonajes() {
  const lista = {};
  // Cada personaje tiene su carpeta: assets/imagenes/personajes/<nombre>/.
  for (const vista of ['frente', 'espalda', 'izq', 'der']) {
    lista[`claudio-${vista}`] = `claudio/claudio-${vista}.png`;
  }
  // Caminata de Claudio: «claudio-paso-1» (de frente), «claudio-espalda-paso-1» y «claudio-lado-1» (mirando a la derecha).
  for (let i = 1; i <= CUADROS.frente; i++) {
    lista[`claudio-paso-${i}`] = `claudio/claudio-paso-${i}.png`;
  }
  for (let i = 1; i <= CUADROS.espalda; i++) {
    lista[`claudio-espalda-paso-${i}`] = `claudio/claudio-espalda-paso-${i}.png`;
  }
  for (let i = 1; i <= CUADROS.lado; i++) {
    lista[`claudio-lado-${i}`] = `claudio/claudio-lado-${i}.png`;
  }
  // Los otros personajes están siempre de frente: 8 cuadros de reposo («abuela-idle-1») y 4 de hablar («abuela-habla-1»).
  for (const nombre of ['abuela', 'ramiro', 'profesora', 'lider']) {
    for (let i = 1; i <= 8; i++) {
      lista[`${nombre}-idle-${i}`] = `${nombre}/${nombre}-idle-${i}.png`;
    }
    for (let i = 1; i <= 4; i++) {
      lista[`${nombre}-habla-${i}`] = `${nombre}/${nombre}-habla-${i}.png`;
    }
  }
  return lista;
}

const IMAGENES = {
  fondos: {
    fondoMenu: 'fondo-menu.jpg',
    fondoMapa: 'fondo-mapa.jpg',
    fondoAmanecer: 'fondo-amanecer.jpg',
    fondoDerrota: 'fondo-derrota.jpg',
    fondoCasa: 'fondo-casa.jpg',
    fondoParque: 'fondo-parque.jpg',
    fondoUniversidad: 'fondo-universidad.jpg',
    fondoCiudad: 'fondo-ciudad.jpg',
  },
  personajes: vistasDeLosPersonajes(),
  interfaz: {
    'corazon-lleno': 'corazon-lleno.png',
    'corazon-vacio': 'corazon-vacio.png',
    estrella: 'estrella.png',
    cronometro: 'cronometro.png',
  },
  // Controles del teléfono (joystick, Recoger, Depositar y pausa; cada botón con su versión pulsada).
  'interfaz/tactil': {
    'joystick-base': 'joystick-base.png',
    'joystick-perilla': 'joystick-perilla.png',
    recoger: 'recoger.png',
    'recoger-pulsado': 'recoger-pulsado.png',
    depositar: 'depositar.png',
    'depositar-pulsado': 'depositar-pulsado.png',
    pausa: 'pausa.png',
    'pausa-pulsado': 'pausa-pulsado.png',
  },
  canecas: {
    'caneca-blanca': 'blanca.png',
    'caneca-blanca-abierta': 'blanca-abierta.png',
    'caneca-negra': 'negra.png',
    'caneca-negra-abierta': 'negra-abierta.png',
    'caneca-verde': 'verde.png',
    'caneca-verde-abierta': 'verde-abierta.png',
    'caneca-posconsumo': 'posconsumo.png',
    'caneca-posconsumo-abierta': 'posconsumo-abierta.png',
  },
  casa: {
    'puerta-casa-abierta': 'puerta-casa-abierta.png',
  },
  parque: {
    'estanque-sucio': 'estanque-sucio.png',
    'estanque-limpio': 'estanque-limpio.png',
  },
  ciudad: {
    'puesto-sucio-1': 'puesto-sucio-1.png',
    'puesto-sucio-2': 'puesto-sucio-2.png',
    'puesto-limpio-1': 'puesto-limpio-1.png',
    'puesto-limpio-2': 'puesto-limpio-2.png',
  },
};

// Dibujo de cada residuo (hojas de Angela): icono que usa el catálogo -> nombre del archivo.
const RESIDUOS = {
  botella: 'botella',
  vidrio: 'botella-vidrio',
  periodico: 'periodico',
  cuaderno: 'hoja-cuaderno',
  servilleta: 'servilleta-sucia',
  papel: 'papel-higienico',
  empaque: 'empaque',
  lata: 'lata',
  caja: 'caja',
  banano: 'banano',
  mango: 'cascara-mango',
  pina: 'cascara-pina',
  naranja: 'cascara-naranja',
  manzana: 'manzana',
  verdura: 'restos-verduras',
  lechuga: 'lechuga',
  comida: 'restos-comida',
  icopor: 'envase-sucio',
  tetrapak: 'caja-leche',
  pizza: 'caja-pizza-limpia',
  pizzagrasa: 'pizza-grasa',
  papelgrasa: 'papel-grasoso',
  vaso: 'vaso-sucio',
  pila: 'pilas',
  celular: 'celular',
  medicina: 'frasco',
  hojas: 'hojas',
  huevo: 'huevo',
  te: 'te',
  bombillo: 'bombillo',
  bolsa: 'bolsa',
};

export default class Precarga extends Phaser.Scene {
  constructor() {
    super('Precarga');
  }

  preload() {
    this.add.rectangle(640, 360, 400, 30).setStrokeStyle(2, 0xffffff);
    const barra = this.add.rectangle(440, 360, 0, 24, 0x4caf50).setOrigin(0, 0.5);
    this.add.text(640, 316, 'Cargando…', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif',
      fontSize: '26px',
      color: '#ffffff',
    }).setOrigin(0.5);
    this.load.on('progress', (p) => {
      barra.width = 396 * p;
    });
    for (const carpeta in IMAGENES) {
      for (const clave in IMAGENES[carpeta]) {
        this.load.image(clave, `assets/imagenes/${carpeta}/${IMAGENES[carpeta][clave]}`);
      }
    }
    for (const icono in RESIDUOS) {
      this.load.image(`residuo-${icono}`, `assets/imagenes/residuos/${RESIDUOS[icono]}.png`);
    }
  }

  create() {
    this.scene.start('MenuPrincipal');
  }
}
