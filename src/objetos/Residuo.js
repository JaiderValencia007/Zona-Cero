// Residuo: un residuo que está en el piso del nivel y Claudio puede recoger.
// Guarda dónde estaba al empezar (xOriginal, yOriginal) para devolverlo ahí si se clasifica mal (D-018).
// Los residuos de misión empiezan escondidos y aparecen cuando el jugador acepta la misión.
// Mientras está en el piso le brilla el borde y suelta destellos, para ver qué falta por recoger (D-044).
import { PIXEL } from './DibujoPixel.js';

const COLOR_BORDE = '#ffe94a';
const GROSOR_BORDE = 4;
const COLOR_DESTELLO = 0xffffff;

// Dibujos por código de 8x8 píxeles de arte; cada letra es un color de PALETA y '.' es transparente.
// Todos los residuos usan ya los sprites de Angela (Precarga.js). Estos dibujos quedan solo como respaldo
// si un sprite no carga.
const FORMAS = {
  botella: [
    '...kk...',
    '...cc...',
    '..kbbk..',
    '.kbwbbk.',
    '.kbwbbk.',
    '.kggggk.',
    '.kbbbbk.',
    '..kkkk..',
  ],
  periodico: [
    'kkkkkkkk',
    'kppppppk',
    'kpttttpk',
    'kppppppk',
    'kptpttpk',
    'kppppppk',
    'kpttttpk',
    'kkkkkkkk',
  ],
  servilleta: [
    '..kkkk..',
    '.kssssk.',
    'kssmmssk',
    'ksmmsssk',
    'ksssmssk',
    'kssssmsk',
    '.kssssk.',
    '..kkkk..',
  ],
  empaque: [
    'kkkkkkkk',
    'kaaaaaak',
    'krrrrrrk',
    'kryyyyrk',
    'krrrrrrk',
    'kaaaaaak',
    'kaaaaaak',
    'kkkkkkkk',
  ],
  lata: [
    '..kkkk..',
    '.kaaaak.',
    '.krrrrk.',
    '.krwrrk.',
    '.krrrrk.',
    '.krrrrk.',
    '.kaaaak.',
    '..kkkk..',
  ],
  papel: [
    '..kkkk..',
    '.kssssk.',
    'kssssssk',
    'ksshhssk',
    'ksshhssk',
    'kssssssk',
    '.ksmmsk.',
    '..kkkk..',
  ],
  banano: [
    '....kk..',
    '...kyyk.',
    '..kyyyk.',
    '.kyynyk.',
    '.kyyyk..',
    'kyyyk...',
    'kyyk....',
    '.kk.....',
  ],
  comida: [
    '.kkkkkk.',
    'knnoonnk',
    'knrrnonk',
    'kononrnk',
    'knnrnonk',
    'knonnrnk',
    '.knnnnk.',
    '..kkkk..',
  ],
  hojas: [
    '...kk...',
    '..knnk..',
    '.knoonk.',
    'knoNoonk',
    'knoNonk.',
    '.knNnk..',
    '..kNk...',
    '...k....',
  ],
  caja: [
    'kkkkkkkk',
    'knnnnnnk',
    'knNnnNnk',
    'knnnnnnk',
    'kNNNNNNk',
    'knnnnnnk',
    'knnnnnnk',
    'kkkkkkkk',
  ],
  vidrio: [
    '...kk...',
    '...kk...',
    '..kGGk..',
    '.kGlGGk.',
    '.kGlGGk.',
    '.kGGGGk.',
    '.kGGGGk.',
    '..kkkk..',
  ],
  icopor: [
    'kkkkkkkk',
    'kwwwwwwk',
    'kwnrwnwk',
    'kwwwwwwk',
    'kwrwnwwk',
    'kwwwwwwk',
    'kkkkkkkk',
    '........',
  ],
  fruta: [
    '..kkkk..',
    '.kfffFk.',
    'kffFfffk',
    'kfffffvk',
    'kfffffvk',
    'kfffffvk',
    '.kfffvk.',
    '..kkkk..',
  ],
  pizza: [
    'kkkkkkkk',
    'kppppppk',
    'kpppyppk',
    'kppyyppk',
    'kpppyppk',
    'kppppppk',
    'kppppppk',
    'kkkkkkkk',
  ],
  pizzagrasa: [
    'kkkkkkkk',
    'kppppppk',
    'kpmmmppk',
    'kmmyymmk',
    'kpmmmppk',
    'kppmmppk',
    'kppppppk',
    'kkkkkkkk',
  ],
  cuaderno: [
    'kkkkkkkk',
    'kwwwwwwk',
    'kbbbbbbk',
    'kwwwwwwk',
    'kbbbbbbk',
    'kwwwwwwk',
    'kbbbbbbk',
    'kkkkkkkk',
  ],
  tetrapak: [
    '..kkkk..',
    '.kcwwck.',
    'kcwwwwck',
    'kcbbbbck',
    'kcbbbbck',
    'kcwwwwck',
    'kcccccck',
    'kkkkkkkk',
  ],
  papelgrasa: [
    'kkkkkkkk',
    'kppppppk',
    'kpmmpppk',
    'kpmmmppk',
    'kppmmppk',
    'kpppppmk',
    'kppppppk',
    'kkkkkkkk',
  ],
  huevo: [
    '..kkkk..',
    '.keeeek.',
    'keeweeek',
    'keeeeeek',
    'keeeeeek',
    '.keeeek.',
    '..kkkk..',
    '........',
  ],
  te: [
    'kkkkkk..',
    'kssssk..',
    'ksNNsk..',
    'ksNNsk..',
    'kssssk..',
    '.kkkk...',
    '..k.....',
    '..kkk...',
  ],
  vaso: [
    'kkkkkkkk',
    'kwwwwwwk',
    '.knnnnk.',
    '.knNNnk.',
    '.knnnnk.',
    '.knnnnk.',
    '..knnk..',
    '..kkkk..',
  ],
  pila: [
    '..kkkk..',
    '.kkaakk.',
    '.kyyyyk.',
    '.krrrrk.',
    '.kyyyyk.',
    '.kddddk.',
    '.kddddk.',
    '..kkkk..',
  ],
  medicina: [
    '..kkkk..',
    '..krrk..',
    '.kwwwwk.',
    '.kwccwk.',
    '.kwccwk.',
    '.kwwwwk.',
    '.kwwwwk.',
    '..kkkk..',
  ],
  celular: [
    '..kkkk..',
    '.kddddk.',
    '.kdbbdk.',
    '.kdbwdk.',
    '.kdwbdk.',
    '.kdbbdk.',
    '.kddddk.',
    '..kkkk..',
  ],
  bombillo: [
    '..kkkk..',
    '.kwlwlk.',
    '.klwlwk.',
    '.kwlwlk.',
    '..kwlk..',
    '..kddk..',
    '..kddk..',
    '...kk...',
  ],
  bolsa: [
    '..k..k..',
    '.kwkkwk.',
    'kwwwwwwk',
    'kwbwwwwk',
    'kwwwwwwk',
    'kwwwwbwk',
    'kwwwwwwk',
    'kkkkkkkk',
  ],
  lechuga: [
    '..kGGk..',
    '.kGllGk.',
    'kGllllGk',
    'kGlGGlGk',
    'kGllllGk',
    '.kGllGk.',
    '..kkkk..',
    '........',
  ],
};

// Cada icono usa una forma; la fruta cambia de color (f = color principal, F = brillo, v = sombra).
const ICONOS = {
  botella: ['botella'],
  periodico: ['periodico'],
  servilleta: ['servilleta'],
  empaque: ['empaque'],
  lata: ['lata'],
  papel: ['papel'],
  banano: ['banano'],
  comida: ['comida'],
  hojas: ['hojas'],
  caja: ['caja'],
  vidrio: ['vidrio'],
  icopor: ['icopor'],
  pizza: ['pizza'],
  pizzagrasa: ['pizzagrasa'],
  cuaderno: ['cuaderno'],
  tetrapak: ['tetrapak'],
  papelgrasa: ['papelgrasa'],
  huevo: ['huevo'],
  te: ['te'],
  vaso: ['vaso'],
  pila: ['pila'],
  medicina: ['medicina'],
  celular: ['celular'],
  bombillo: ['bombillo'],
  bolsa: ['bolsa'],
  lechuga: ['lechuga'],
  naranja: ['fruta', {
    f: '#f08a24',
    F: '#ffd08a',
    v: '#c4661a',
  }],
  mango: ['fruta', {
    f: '#f2b01e',
    F: '#ffe58a',
    v: '#d9833a',
  }],
  pina: ['fruta', {
    f: '#d9a21e',
    F: '#f7e08a',
    v: '#8a5a2b',
  }],
  manzana: ['fruta', {
    f: '#d9433a',
    F: '#f59a8f',
    v: '#9e2a2a',
  }],
  verdura: ['fruta', {
    f: '#7cc24a',
    F: '#c9ef9b',
    v: '#4c8a2c',
  }],
};

const PALETA = {
  k: '#1b2433',
  w: '#ffffff',
  c: '#2f6fd0',
  b: '#9fd8f0',
  g: '#3fae3c',
  G: '#2a7a2c',
  l: '#9be15a',
  p: '#e8e4d8',
  t: '#6b7280',
  s: '#f4f1ea',
  m: '#b08a5a',
  a: '#c0c6d0',
  r: '#d9433a',
  y: '#f2c21a',
  h: '#9aa0aa',
  n: '#c98a4b',
  N: '#8a5a2b',
  o: '#f08a24',
  e: '#f3e9d2',
  d: '#4a4f58',
};

export default class Residuo extends Phaser.GameObjects.Image {
  constructor(escena, datos, x, y) {
    super(escena, x, y, Residuo.crearTextura(escena, datos.icono));
    this.nombre = datos.nombre;
    this.tipo = datos.tipo;
    this.explicacion = datos.explicacion;
    this.esDeMision = datos.esDeMision;
    this.xOriginal = x;
    this.yOriginal = y;
    this.enPiso = true;
    this.clasificado = false; // ya se depositó bien
    this.setDepth(5);
    escena.add.existing(this);
    this.crearBorde(escena);
    this.crearDestello(escena);
    this.animar();
  }

  // Borde amarillo con la forma del residuo: una imagen un poco más grande puesta justo detrás.
  crearBorde(escena) {
    const clave = Residuo.crearTexturaBorde(escena, this.texture.key);
    this.borde = escena.add.image(this.xOriginal, this.yOriginal, clave);
    this.borde.setDepth(4);
  }

  // Crea (una sola vez) la silueta del borde: se copia el dibujo corrido hacia los 8 lados
  // y todo lo que quedó pintado se rellena de amarillo.
  static crearTexturaBorde(escena, claveResiduo) {
    const clave = `borde-${claveResiduo}`;
    if (escena.textures.exists(clave)) {
      return clave;
    }
    const dibujo = escena.textures.get(claveResiduo).getSourceImage();
    const ancho = dibujo.width + 2 * GROSOR_BORDE;
    const alto = dibujo.height + 2 * GROSOR_BORDE;
    const lienzo = escena.textures.createCanvas(clave, ancho, alto);
    const contexto = lienzo.getContext();
    for (let corridoX = -1; corridoX <= 1; corridoX++) {
      for (let corridoY = -1; corridoY <= 1; corridoY++) {
        contexto.drawImage(dibujo, GROSOR_BORDE * (1 + corridoX), GROSOR_BORDE * (1 + corridoY));
      }
    }
    contexto.globalCompositeOperation = 'source-in';
    contexto.fillStyle = COLOR_BORDE;
    contexto.fillRect(0, 0, ancho, alto);
    lienzo.refresh();
    return clave;
  }

  // Destello en forma de cruz, arriba a la derecha del residuo.
  crearDestello(escena) {
    this.destello = escena.add.graphics({
      x: this.xOriginal + 22,
      y: this.yOriginal - 22,
    });
    this.destello.fillStyle(COLOR_DESTELLO);
    this.destello.fillRect(-PIXEL / 2, -PIXEL * 2.5, PIXEL, PIXEL * 5);
    this.destello.fillRect(-PIXEL * 2.5, -PIXEL / 2, PIXEL * 5, PIXEL);
    this.destello.setDepth(6);
    this.destello.setScale(0);
  }

  // El borde parpadea y el destello aparece y desaparece; el residuo se queda quieto en el suelo.
  // Cada uno empieza en un momento distinto para que no brillen todos al tiempo.
  animar() {
    const espera = Phaser.Math.Between(0, 700);
    this.scene.tweens.add({
      targets: this.borde,
      alpha: 0.3,
      duration: 600,
      delay: espera,
      yoyo: true,
      repeat: -1,
    });
    this.scene.tweens.add({
      targets: this.destello,
      scale: 1,
      duration: 250,
      delay: espera,
      yoyo: true,
      repeat: -1,
      repeatDelay: 900,
    });
  }

  // El borde y el destello solo se ven mientras el residuo está en el piso.
  mostrarEnPiso(visible) {
    this.enPiso = visible;
    this.setVisible(visible);
    this.borde.setVisible(visible);
    this.destello.setVisible(visible);
  }

  // Crea (una sola vez) la textura del icono pintando cada píxel de arte en un lienzo.
  static crearTextura(escena, icono) {
    const clave = `residuo-${icono}`;
    if (escena.textures.exists(clave)) {
      return clave;
    }
    const [nombreForma, colores = {}] = ICONOS[icono];
    const forma = FORMAS[nombreForma];
    const paleta = {
      ...PALETA,
      ...colores,
    };
    const lienzo = escena.textures.createCanvas(clave, forma[0].length * PIXEL, forma.length * PIXEL);
    const contexto = lienzo.getContext();
    for (let fila = 0; fila < forma.length; fila++) {
      for (let columna = 0; columna < forma[fila].length; columna++) {
        const letra = forma[fila][columna];
        if (letra === '.') {
          continue;
        }
        contexto.fillStyle = paleta[letra];
        contexto.fillRect(columna * PIXEL, fila * PIXEL, PIXEL, PIXEL);
      }
    }
    lienzo.refresh();
    return clave;
  }

  quitarDelPiso() {
    this.mostrarEnPiso(false);
  }

  // Si se clasificó mal, vuelve a su lugar original para recogerlo de nuevo.
  devolverAlPiso() {
    this.mostrarEnPiso(true);
  }

  // Residuos de misión: empiezan escondidos y aparecen al aceptar la misión.
  esconder() {
    this.mostrarEnPiso(false);
  }

  aparecer() {
    this.mostrarEnPiso(true);
  }
}
