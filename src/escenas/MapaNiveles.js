// MapaNiveles: los 4 niveles sobre el mapa del barrio. Muestra cuáles están desbloqueados, sus estrellas,
// y la descripción, el objetivo y las canecas del nivel elegido.
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';
import MarcadorNivel from '../objetos/MarcadorNivel.js';
import IconoCaneca from '../objetos/IconoCaneca.js';
import { Partida } from '../datos/Partida.js';
import { NIVELES } from '../datos/Niveles.js';

// Posición de cada marcador sobre el dibujo: casa, parque, universidad y ciudad.
const POSICIONES = [
  [151, 290],
  [496, 612],
  [810, 372],
  [1000, 560],
];
const ESTRELLAS_POR_NIVEL = 3;
const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';
const CAFE_CLARO = '#5a3a1e';

export default class MapaNiveles extends Phaser.Scene {
  constructor() {
    super('MapaNiveles');
  }

  create() {
    this.add.image(640, 360, 'fondoMapa').setDisplaySize(1280, 720);
    this.crearBarraSuperior();
    this.crearPanelInformacion();
    this.crearMarcadores();
    this.mostrarAyuda();
    this.input.keyboard?.on('keydown-ESC', () => this.scene.start('MenuPrincipal'));
  }

  // Un nivel se desbloquea al superar el anterior (tener al menos 1 estrella en él).
  estaDesbloqueado(indice) {
    return indice === 0 || Partida.estrellasPorNivel[indice - 1] > 0;
  }

  crearBarraSuperior() {
    let estrellas = 0;
    for (let i = 0; i < Partida.estrellasPorNivel.length; i++) {
      estrellas += Partida.estrellasPorNivel[i];
    }
    const estilo = {
      fontFamily: FUENTE,
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#ffffff',
    };
    this.add.rectangle(640, 28, 1280, 56, 0x1b2433, 0.85);
    this.add.text(24, 28, `Jugador: ${Partida.nombre}`, estilo).setOrigin(0, 0.5);
    this.add.text(640, 28, 'Mapa de niveles', {
      ...estilo,
      fontSize: '30px',
      color: '#7ed957',
    }).setOrigin(0.5);
    const total = NIVELES.length * ESTRELLAS_POR_NIVEL;
    this.add.text(1256, 28, `★ ${estrellas} / ${total}    Puntos: ${Partida.puntosTotales()}`, estilo).setOrigin(1, 0.5);
  }

  crearPanelInformacion() {
    new Panel(this, 220, 545, 400, 340);
    this.titulo = this.add.text(220, 418, '', {
      fontFamily: FUENTE,
      fontSize: '28px',
      fontStyle: 'bold',
      color: CAFE,
    }).setOrigin(0.5);
    this.descripcion = this.add.text(220, 464, '', {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: CAFE_CLARO,
      align: 'center',
      wordWrap: {
        width: 340,
      },
    }).setOrigin(0.5);
    this.detalle = this.add.text(220, 512, '', {
      fontFamily: FUENTE,
      fontSize: '22px',
      fontStyle: 'bold',
      color: CAFE,
    }).setOrigin(0.5);
    this.canecas = this.add.container(0, 0);

    new Boton(this, 135, 662, 'Volver', () => this.scene.start('MenuPrincipal'), {
      color: 'rojo',
      ancho: 150,
      alto: 50,
    });
    new Boton(this, 305, 662, 'Jugar', () => this.jugar(this.grupo.indice), {
      color: 'verde',
      ancho: 170,
      alto: 50,
    });
  }

  crearMarcadores() {
    const marcadores = [];
    for (let i = 0; i < NIVELES.length; i++) {
      const [x, y] = POSICIONES[i];
      const marcador = new MarcadorNivel(this, x, y, NIVELES[i], this.estaDesbloqueado(i), Partida.estrellasPorNivel[i], () => this.jugar(i));
      // Con mouse o toque: el primer clic elige el nivel y el segundo lo juega.
      marcador.on('pointerdown', () => {
        if (this.grupo.indice === i) {
          this.jugar(i);
        } else {
          this.grupo.seleccionar(i);
        }
      });
      marcadores.push(marcador);
    }

    let ultimoDesbloqueado = 0;
    while (ultimoDesbloqueado + 1 < NIVELES.length && this.estaDesbloqueado(ultimoDesbloqueado + 1)) {
      ultimoDesbloqueado++;
    }
    this.grupo = new GrupoBotones(this, marcadores, {
      inicial: ultimoDesbloqueado,
      alSeleccionar: (indice) => this.mostrarNivel(indice),
      seleccionarAlPasar: false,
    });
  }

  // Llena el panel con los datos del nivel elegido.
  mostrarNivel(indice) {
    const nivel = NIVELES[indice];
    this.titulo.setText(`Nivel ${nivel.numero} · ${nivel.nombre}`);
    if (this.estaDesbloqueado(indice)) {
      this.descripcion.setText(nivel.descripcion).setColor(CAFE_CLARO);
      const tiempo = nivel.segundos ? `${nivel.segundos / 60} minutos` : 'Sin límite';
      this.detalle.setText(`${tiempo} · Meta: ${nivel.objetivo} bien`);
    } else {
      this.descripcion.setText(`Supera el nivel ${nivel.numero - 1} para desbloquearlo.`).setColor('#c8323a');
      this.detalle.setText(`Meta: ${nivel.objetivo} bien`);
    }
    this.dibujarCanecas(nivel);
  }

  // Fila de canecas del nivel; la que se estrena en este nivel lleva la etiqueta «¡NUEVA!».
  dibujarCanecas(nivel) {
    this.canecas.removeAll(true);
    const separacion = 72;
    const inicioX = 220 - ((nivel.canecas.length - 1) * separacion) / 2;
    for (let i = 0; i < nivel.canecas.length; i++) {
      const tipo = nivel.canecas[i];
      const x = inicioX + i * separacion;
      this.canecas.add(new IconoCaneca(this, x, 614, tipo, 52));
      if (tipo === nivel.canecaNueva) {
        this.canecas.add(this.add.text(x, 550, '¡NUEVA!', {
          fontFamily: FUENTE,
          fontSize: '22px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: '#c8323a',
          padding: {
            x: 6,
            y: 1,
          },
        }).setOrigin(0.5));
      }
    }
  }

  jugar(indice) {
    if (!this.estaDesbloqueado(indice)) {
      this.avisar(`Primero supera el nivel ${indice}.`);
      return;
    }
    Partida.nivelActual = NIVELES[indice].numero;
    this.scene.start('Instruccion');
  }

  // Aviso temporal debajo de la barra superior.
  avisar(texto) {
    if (this.aviso) {
      this.aviso.destroy();
    }
    this.aviso = this.add.text(640, 92, texto, {
      fontFamily: FUENTE,
      fontSize: '26px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#c8323a',
      padding: {
        x: 16,
        y: 8,
      },
    }).setOrigin(0.5);
    this.time.delayedCall(2000, () => this.aviso.destroy());
  }

  // La ayuda de teclas solo se muestra en el PC.
  mostrarAyuda() {
    if (this.sys.game.device.input.touch) {
      return;
    }
    this.add.text(850, 704, 'Flechas: elegir  ·  ENTER: jugar  ·  ESC: volver', {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: '#ffffff',
      stroke: '#1b2433',
      strokeThickness: 5,
    }).setOrigin(0.5);
  }
}
