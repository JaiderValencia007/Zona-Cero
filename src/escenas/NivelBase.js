// NivelBase: lógica común a los 4 niveles (no se usa sola). Cada nivel hijo dibuja su escenario
// y ubica residuos, canecas, personaje y puerta; aquí están recoger, depositar, misión, tiempo, vidas, puerta y pausa.
// Los nombres de los datos son los del diseño algorítmico (CLAUDE.md, sección 11).
import Claudio from '../objetos/Claudio.js';
import Caneca from '../objetos/Caneca.js';
import Residuo from '../objetos/Residuo.js';
import Obstaculo from '../objetos/Obstaculo.js';
import Mensaje from '../objetos/Mensaje.js';
import Sonido from '../objetos/Sonido.js';
import { sortearLugares } from '../datos/Ubicador.js';
import { Controles } from '../datos/Controles.js';
import { Partida } from '../datos/Partida.js';
import { NIVELES } from '../datos/Niveles.js';
import { CatalogoResiduos } from '../datos/CatalogoResiduos.js';

export const ANCHO_MUEBLE = 150;   // ancho en pantalla de los puestos y demás muebles dibujados
import { TipoResiduo, DESTINO_TIPO } from '../datos/TipoResiduo.js';

const DISTANCIA_RECOGER = 40;   // del diseño: distancia(Claudio, residuo) < 40
const DISTANCIA_CANECA = 80;    // las canecas son más grandes que un residuo
const MARGEN_DUDA = 25;         // si dos canecas difieren menos que esto, no se sabe cuál quiso usar (D-048)
const DISTANCIA_HABLAR = 100;
const VIDAS_INICIALES = 3;
const PUNTOS_ACIERTO = 10;
const PUNTOS_ERROR = 5;
const TECLAS = {
  arriba: 'UP',
  abajo: 'DOWN',
  izquierda: 'LEFT',
  derecha: 'RIGHT',
  recoger: 'E',
  depositar: 'SPACE',
  pausar: 'P',
};

export default class NivelBase extends Phaser.Scene {
  constructor(clave, numero) {
    super(clave);
    this.numeroNivel = numero;
  }

  create() {
    this.prepararEstado();
    this.crearEscenario();
    this.crearCanecas();
    this.crearResiduos();

    const [x, y] = this.posicionInicial();
    this.claudio = new Claudio(this, x, y);
    this.physics.add.collider(this.claudio, this.obstaculos);
    this.physics.add.overlap(this.claudio, this.puerta.salida, () => {
      if (this.puerta.abierta) {
        this.terminarNivel();
      }
    });

    this.mensaje = new Mensaje(this);
    this.teclas = this.input.keyboard.addKeys(TECLAS);
    this.iniciarTiempo();
    if (this.personaje && this.datosMision) {
      this.personaje.mostrarMarca(true);
    }

    this.scene.launch('Hud', {
      nivel: this.scene.key,
    });
    this.scene.launch('ControlesTactiles');
    this.events.once('shutdown', () => {
      this.scene.stop('Hud');
      this.scene.stop('ControlesTactiles');
    });
    this.alEmpezar();
  }

  prepararEstado() {
    const datos = NIVELES[this.numeroNivel - 1];
    this.datosNivel = datos;
    this.datosMision = datos.mision;
    this.nivel = datos.numero;
    this.objetivoDelNivel = datos.objetivo;
    this.puntos = 0;
    this.aciertos = 0;          // residuos normales bien clasificados (cuentan para abrir la puerta)
    this.aciertosMision = 0;    // residuos de misión bien clasificados
    this.peligrosos = 0;        // peligrosos llevados al punto posconsumo (nivel 4)
    this.errores = 0;
    this.listaErrores = [];
    this.vidas = this.nivel > 1 ? VIDAS_INICIALES : null; // en el tutorial no hay vidas
    const extra = this.nivel === 4 ? Partida.segundosExtra : 0;
    this.segundosRestantes = datos.segundos === null ? null : datos.segundos + extra; // null = sin límite
    this.residuosDelNivel = [];
    this.residuosMision = [];
    this.canecasDelNivel = [];
    this.obstaculos = [];
    this.residuoEnMano = null;
    this.canecaResaltada = null;
    this.pistaDisponible = Partida.pistas > 0;
    this.mision = {
      aceptada: false,
      cumplida: false,
    };
    this.personaje = null;
    this.terminado = false;
    Controles.reiniciar();
  }

  // --- Lo que define cada nivel hijo ---
  crearEscenario() {}
  crearCanecas() {}
  // Zonas de piso despejado [x1, y1, x2, y2] donde pueden salir los residuos (D-051).
  zonasResiduos() {
    return [];
  }
  zonasMision() {
    return [];
  }
  // [x, y] de reserva de cada residuo normal, por si el sorteo no encuentra espacio
  posicionesResiduos() {
    return [];
  }
  // [x, y] de reserva de cada residuo de misión
  posicionesMision() {
    return [];
  }
  posicionInicial() {
    return [640, 600];
  }
  alEmpezar() {}
  alAceptarMision() {}
  alCumplirMision() {}

  // Crea los residuos del catálogo del nivel; los de misión quedan escondidos hasta aceptar la misión.
  crearResiduos() {
    const catalogo = CatalogoResiduos[this.nivel];
    const cantidadMision = catalogo.filter((ficha) => ficha.esDeMision).length;
    const sorteo = sortearLugares(this, catalogo.length - cantidadMision, cantidadMision);
    const normales = sorteo ? sorteo.normales : this.posicionesResiduos();
    const deMision = sorteo ? sorteo.deMision : this.posicionesMision();
    let siguienteNormal = 0;
    let siguienteMision = 0;
    for (let i = 0; i < catalogo.length; i++) {
      if (catalogo[i].esDeMision) {
        const [x, y] = deMision[siguienteMision++];
        const residuo = new Residuo(this, catalogo[i], x, y);
        residuo.esconder();
        this.residuosDelNivel.push(residuo);
        this.residuosMision.push(residuo);
      } else {
        const [x, y] = normales[siguienteNormal++];
        this.residuosDelNivel.push(new Residuo(this, catalogo[i], x, y));
      }
    }
  }

  // Texto de una acción según el dispositivo: la tecla en el PC y el botón en el teléfono.
  tecla(pc, telefono) {
    return this.sys.game.device.input.touch ? telefono : pc;
  }

  // --- Ayudas para que los niveles hijos armen su escenario ---
  agregarObstaculo(x, y, ancho, alto) {
    this.obstaculos.push(new Obstaculo(this, x, y, ancho, alto));
  }

  // Objeto con su imagen apoyada en (x, yBase) y un obstáculo solo en su base.
  agregarMueble(clave, x, yBase, anchoBase, altoBase) {
    const imagen = this.add.image(x, yBase, clave).setOrigin(0.5, 1).setDepth(yBase);
    imagen.setDisplaySize(ANCHO_MUEBLE, ANCHO_MUEBLE * imagen.height / imagen.width);
    this.agregarObstaculo(x - anchoBase / 2, yBase - altoBase, anchoBase, altoBase);
    return imagen;
  }

  // Cambia el dibujo de una imagen (limpio/sucio) manteniendo su ancho en pantalla, aunque los PNG midan distinto.
  cambiarImagen(imagen, clave, ancho) {
    imagen.setTexture(clave);
    imagen.setDisplaySize(ancho, ancho * imagen.height / imagen.width);
  }

  // Fondo completo del nivel (arte de Angela): ocupa todo el lienzo de 1280 x 720.
  agregarFondo(clave) {
    return this.add.image(0, 0, clave).setOrigin(0).setDisplaySize(1280, 720).setDepth(0);
  }

  // Muros cuando la salida está abajo: pared de arriba completa, lados y un hueco en el borde de abajo.
  agregarMurosConSalidaAbajo(yPared, xHueco, anchoHueco) {
    const izquierda = xHueco - anchoHueco / 2;
    const derecha = xHueco + anchoHueco / 2;
    this.agregarObstaculo(0, 48, 1280, yPared - 48);
    this.agregarObstaculo(0, 48, 16, 672);
    this.agregarObstaculo(1264, 48, 16, 672);
    this.agregarObstaculo(0, 704, izquierda, 16);
    this.agregarObstaculo(derecha, 704, 1280 - derecha, 16);
  }

  // Pared de arriba con un hueco para la puerta, y bordes en los otros tres lados.
  agregarMuros(yPared, xHueco, anchoHueco) {
    const izquierda = xHueco - anchoHueco / 2;
    const derecha = xHueco + anchoHueco / 2;
    this.agregarObstaculo(0, 48, izquierda, yPared - 48);
    this.agregarObstaculo(derecha, 48, 1280 - derecha, yPared - 48);
    this.agregarObstaculo(0, 48, 16, 720);
    this.agregarObstaculo(1264, 48, 16, 720);
    this.agregarObstaculo(0, 704, 1280, 16);
  }

  agregarCaneca(tipo, x, yBase) {
    this.canecasDelNivel.push(new Caneca(this, tipo, x, yBase));
    this.agregarObstaculo(x - 36, yBase - 36, 72, 36);
  }

  // --- Ciclo del juego: Phaser llama update() unas 60 veces por segundo ---
  update() {
    if (!this.claudio || this.terminado) {
      return;
    }
    this.leerTeclado();
    this.claudio.mover();
    if (Controles.sePresiono('recoger')) {
      this.recoger();
    }
    if (Controles.sePresiono('depositar')) {
      this.depositar();
    }
    if (Controles.sePresiono('pausar')) {
      this.pausar();
    }
    this.actualizarAvisoMision();
  }

  // «E: ver misión» aparece solo si pulsar la tecla de verdad abre la conversación:
  // Claudio cerca del personaje y sin un residuo a su alcance (la misma tecla recoge).
  actualizarAvisoMision() {
    if (!this.personaje) {
      return;
    }
    const hayMision = !this.mision.aceptada;
    if (hayMision && this.estaCercaDelPersonaje() && this.buscarResiduoCercano() === null) {
      this.personaje.mostrarAviso(this.tecla('E: ver misión', 'Recoger: ver misión'));
    } else {
      this.personaje.mostrarAviso(null);
    }
  }

  estaCercaDelPersonaje() {
    const distancia = Phaser.Math.Distance.Between(this.claudio.x, this.claudio.y, this.personaje.x, this.personaje.y);
    return distancia <= DISTANCIA_HABLAR;
  }

  // Frase del globo que invita a la misión y dice el premio antes de hablar.
  invitacionMision() {
    return `¡Tengo una misión para ti! Premio: ${this.datosMision.premioCorto}. Acércate y ${this.tecla('pulsa E', 'toca Recoger')}.`;
  }

  // El teclado solo cambia Controles; la lógica no sabe si la orden vino del teclado o de la pantalla.
  leerTeclado() {
    for (const accion in this.teclas) {
      Controles.teclado[accion] = this.teclas[accion].isDown;
    }
  }

  // Algoritmo 1: recoger (tecla E). Si no hay un residuo cerca, la misma tecla sirve para hablar.
  recoger() {
    const residuo = this.buscarResiduoCercano();
    if (residuo === null) {
      this.hablar();
      return;
    }
    if (this.residuoEnMano !== null) {
      this.mensaje.mostrar(`Ya llevas ${this.residuoEnMano.nombre}. Deposítalo primero.`, 'aviso');
      return;
    }
    this.residuoEnMano = residuo;
    residuo.quitarDelPiso();
    this.claudio.mostrarEnMano(residuo);
    Sonido.tocar('recoger');
    this.mensaje.mostrar(`Llevas: ${residuo.nombre}. ¿En qué caneca va?`, 'aviso');
    this.usarPista(residuo);
    this.actualizarHud();
    this.events.emit('recogido', residuo);
  }

  buscarResiduoCercano() {
    for (let i = 0; i < this.residuosDelNivel.length; i++) {
      const residuo = this.residuosDelNivel[i];
      if (!residuo.enPiso) {
        continue;
      }
      if (Phaser.Math.Distance.Between(this.claudio.x, this.claudio.y, residuo.x, residuo.y) < DISTANCIA_RECOGER) {
        return residuo;
      }
    }
    return null;
  }

  // La caneca más cercana a Claudio, sin importar su orden en el arreglo; null si todas están lejos.
  buscarCanecaCercana() {
    let cercana = null;
    let menorDistancia = DISTANCIA_CANECA;
    for (let i = 0; i < this.canecasDelNivel.length; i++) {
      const caneca = this.canecasDelNivel[i];
      const distancia = this.distanciaACaneca(caneca);
      if (distancia < menorDistancia) {
        cercana = caneca;
        menorDistancia = distancia;
      }
    }
    return cercana;
  }

  // Hay duda si otra caneca está casi a la misma distancia que la más cercana (Claudio en medio de dos).
  estaEntreDosCanecas(cercana) {
    const menorDistancia = this.distanciaACaneca(cercana);
    for (let i = 0; i < this.canecasDelNivel.length; i++) {
      const caneca = this.canecasDelNivel[i];
      if (caneca !== cercana && this.distanciaACaneca(caneca) - menorDistancia < MARGEN_DUDA) {
        return true;
      }
    }
    return false;
  }

  distanciaACaneca(caneca) {
    return Phaser.Math.Distance.Between(this.claudio.x, this.claudio.y, caneca.x, caneca.y);
  }

  // La pista (que da la misión de la abuela) resalta una vez la caneca correcta del primer residuo que se recoja.
  usarPista(residuo) {
    if (!this.pistaDisponible) {
      return;
    }
    this.pistaDisponible = false;
    Partida.pistas--;
    for (let i = 0; i < this.canecasDelNivel.length; i++) {
      if (this.canecasDelNivel[i].tipo === residuo.tipo) {
        this.canecaResaltada = this.canecasDelNivel[i];
        this.canecaResaltada.resaltar(true);
      }
    }
    this.mensaje.mostrar('Pista: la caneca correcta está brillando.', 'aviso');
  }

  // Algoritmo 2: clasificar al depositar (tecla ESPACIO).
  depositar() {
    if (this.residuoEnMano === null) {
      this.mensaje.mostrar('No llevas nada en la mano. Primero recoge un residuo.', 'aviso');
      return;
    }
    const caneca = this.buscarCanecaCercana();
    if (caneca === null) {
      this.mensaje.mostrar('Acércate a una caneca para depositar.', 'aviso');
      return;
    }
    if (this.estaEntreDosCanecas(caneca)) {
      this.mensaje.mostrar('Estás entre dos canecas. Acércate más a una.', 'aviso');
      return;
    }

    const residuo = this.residuoEnMano;
    const correcto = residuo.tipo === caneca.tipo;
    caneca.abrir();
    if (correcto) {
      this.registrarAcierto(residuo);
    } else {
      this.registrarError(residuo, caneca);
    }

    if (this.canecaResaltada) {
      this.canecaResaltada.resaltar(false);
      this.canecaResaltada = null;
    }
    this.residuoEnMano = null;
    this.claudio.vaciarMano();
    this.comprobarMision();
    this.actualizarHud();
    this.events.emit('depositado', correcto);

    if (this.vidas === 0) {
      this.perder('Te quedaste sin vidas.');
    } else if (this.objetivoCumplido() && !this.puerta.abierta) {
      this.abrirPuerta();
    }
  }

  registrarAcierto(residuo) {
    this.puntos += PUNTOS_ACIERTO;
    residuo.clasificado = true;
    if (residuo.esDeMision) {
      this.aciertosMision++;
    } else {
      this.aciertos++;
      if (residuo.tipo === TipoResiduo.POSCONSUMO) {
        this.peligrosos++;
      }
    }
    Sonido.tocar('acierto');
    this.mensaje.mostrar(`¡Correcto! +${PUNTOS_ACIERTO}. ${residuo.explicacion}`, 'correcto');
  }

  registrarError(residuo, caneca) {
    this.errores++;
    this.listaErrores.push({
      nombre: residuo.nombre,
      tipo: residuo.tipo,
      explicacion: residuo.explicacion,
    });
    if (this.nivel > 1) {
      this.vidas--;
      this.puntos = Math.max(0, this.puntos - PUNTOS_ERROR);
    }
    const peligroso = residuo.tipo === TipoResiduo.POSCONSUMO;
    this.mensaje.mostrar(peligroso
      ? `${residuo.nombre} no va en ${DESTINO_TIPO[caneca.tipo]}. ${residuo.explicacion}`
      : `Iba en ${DESTINO_TIPO[residuo.tipo]}: ${residuo.explicacion}`, 'error');
    Sonido.tocar('error');
    residuo.devolverAlPiso();
  }

  // Cuántos residuos siguen en el piso (se muestra en el Hud).
  contarPorRecoger() {
    let cantidad = 0;
    for (let i = 0; i < this.residuosDelNivel.length; i++) {
      if (this.residuosDelNivel[i].enPiso) {
        cantidad++;
      }
    }
    return cantidad;
  }

  // La puerta se abre con los aciertos del objetivo y, en el nivel 4, con todos los peligrosos en posconsumo.
  objetivoCumplido() {
    return this.aciertos >= this.objetivoDelNivel && this.peligrosos >= this.datosNivel.peligrosos;
  }

  abrirPuerta() {
    this.puerta.abrir();
    Sonido.tocar('puerta');
    this.mensaje.mostrar('¡La puerta se abrió! Camina hacia ella para salir.', 'correcto');
    this.events.emit('puertaAbierta');
  }

  // --- Personajes y misión ---
  // Habla con el personaje si Claudio está cerca (la misma tecla que recoge).
  hablar() {
    if (!this.personaje) {
      return;
    }
    if (!this.estaCercaDelPersonaje()) {
      return;
    }
    this.claudio.quieto();
    this.scene.pause();
    this.scene.launch('Dialogo', {
      nivel: this.scene.key,
    });
  }

  aceptarMision() {
    if (this.mision.aceptada) {
      return;
    }
    this.mision.aceptada = true;
    for (let i = 0; i < this.residuosMision.length; i++) {
      this.residuosMision[i].aparecer();
    }
    if (this.personaje) {
      this.personaje.mostrarMarca(false);
      this.personaje.decir(null);
      this.personaje.mostrarAviso(null);
    }
    this.darTiempoDeMision();
    Sonido.tocar('misionAceptada');
    this.alAceptarMision();
    this.actualizarHud();
  }

  // Al aceptar la misión se suma tiempo, para alcanzar a recoger los residuos extra (D-045).
  // En el tutorial no hay límite de tiempo, así que no se suma nada.
  darTiempoDeMision() {
    if (this.segundosRestantes === null) {
      return;
    }
    this.segundosRestantes += this.datosMision.segundosAlAceptar;
  }

  // La misión se cumple cuando todos sus residuos están bien clasificados.
  comprobarMision() {
    if (!this.mision.aceptada || this.mision.cumplida) {
      return;
    }
    if (this.aciertosMision < this.residuosMision.length) {
      return;
    }
    this.mision.cumplida = true;
    const premio = this.datosMision.recompensa;
    this.puntos += premio.puntos;
    if (premio.vida > 0 && this.vidas !== null) {
      this.vidas = Math.min(VIDAS_INICIALES, this.vidas + premio.vida);
    }
    // Las pistas y los segundos extra se ganan una sola vez, aunque se repita el nivel.
    if (!Partida.misionesCumplidas[this.nivel - 1]) {
      Partida.pistas += premio.pista;
      Partida.segundosExtra += premio.segundos;
    }
    this.alCumplirMision();
    this.mensaje.mostrar(`Misión cumplida: ${this.datosMision.titulo}. ${premio.texto}.`, 'correcto');
  }

  iniciarTiempo() {
    if (this.segundosRestantes === null) {
      return;
    }
    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        this.segundosRestantes--;
        this.actualizarHud();
        if (this.segundosRestantes <= 0) {
          this.perder('Se acabó el tiempo.');
        }
      },
    });
  }

  // La pausa congela esta escena (y su tiempo) sin perder el estado.
  pausar() {
    this.claudio.quieto();
    this.scene.pause();
    this.scene.launch('MenuPausa', {
      nivel: this.scene.key,
    });
  }

  // Estrellas: 1 por pasar el nivel, 1 por cometer máximo 2 errores y 1 por cumplir la misión.
  terminarNivel() {
    if (this.terminado) {
      return;
    }
    this.terminado = true;
    this.claudio.quieto();

    let estrellas = 1;
    if (this.errores <= 2) {
      estrellas++;
    }
    if (this.mision.cumplida) {
      estrellas++;
    }

    Partida.registrarNivel(this.nivel - 1, {
      puntos: this.puntos,
      aciertos: this.aciertos + this.aciertosMision,
      errores: this.errores,
      estrellas,
      mision: this.mision.cumplida,
    });
    Partida.listaErrores = this.listaErrores;

    const resumen = {
      nivel: this.nivel,
      puntos: this.puntos,
      aciertos: this.aciertos + this.aciertosMision,
      errores: this.errores,
      vidas: this.vidas,
      estrellas,
      listaErrores: this.listaErrores,
      mision: this.mision.cumplida,
    };
    Sonido.tocar(this.nivel === NIVELES.length ? 'victoria' : 'puerta');
    this.scene.start(this.nivel === NIVELES.length ? 'RecorridoFinal' : 'FinNivel', resumen);
  }

  perder(motivo) {
    if (this.terminado) {
      return;
    }
    this.terminado = true;
    Partida.listaErrores = this.listaErrores;
    Sonido.tocar('derrota');
    this.scene.start('Derrota', {
      nivel: this.nivel,
      motivo,
      listaErrores: this.listaErrores,
    });
  }

  // Datos que muestra el Hud; se envían cada vez que algo cambia.
  estadoHud() {
    const extras = [`Por recoger: ${this.contarPorRecoger()}`];
    if (this.datosNivel.peligrosos > 0) {
      extras.push(`Peligrosos: ${this.peligrosos} / ${this.datosNivel.peligrosos}`);
    }
    if (this.mision.cumplida) {
      extras.push('Misión cumplida');
    } else if (this.mision.aceptada) {
      extras.push(`Misión: ${this.aciertosMision} / ${this.residuosMision.length}`);
    } else if (this.personaje) {
      extras.push(`Misión disponible: ${this.datosMision.personaje}`);
    }
    if (Partida.pistas > 0 || this.canecaResaltada) {
      extras.push(`Pistas: ${Partida.pistas}`);
    }
    return {
      titulo: `Nivel ${this.nivel} · ${this.datosNivel.nombre}`,
      puntos: this.puntos,
      vidas: this.vidas,
      segundos: this.segundosRestantes,
      aciertos: this.aciertos,
      objetivo: this.objetivoDelNivel,
      enMano: this.residuoEnMano ? this.residuoEnMano.nombre : null,
      extras,
    };
  }

  actualizarHud() {
    this.events.emit('hud', this.estadoHud());
  }
}
