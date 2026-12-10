// Creditos: el equipo, el curso, el ODS y los recursos que se usaron (el detalle está en assets/CREDITOS.md).
import Boton from '../objetos/Boton.js';
import GrupoBotones from '../objetos/GrupoBotones.js';
import Panel from '../objetos/Panel.js';

const FUENTE = 'Trebuchet MS, Arial, sans-serif';
const CAFE = '#3b2412';

export default class Creditos extends Phaser.Scene {
  constructor() {
    super('Creditos');
  }

  create() {
    this.add.image(640, 360, 'fondoAmanecer').setDisplaySize(1280, 720);
    this.add.rectangle(640, 360, 1280, 720, 0x12261e, 0.3);
    new Panel(this, 640, 366, 880, 640);
    this.add.text(640, 106, 'Créditos', {
      fontFamily: FUENTE,
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#2e8b3a',
    }).setOrigin(0.5);

    this.add.text(640, 178, 'ZonaCero · cero basura en nuestra zona', {
      fontFamily: FUENTE,
      fontSize: '28px',
      fontStyle: 'bold',
      color: CAFE,
    }).setOrigin(0.5);
    this.add.text(640, 214, [
      'Equipo',
      'Jaider Valencia · Juan Camilo Alzate',
      'Julio César Ruiz · Angela Pechené',
      '',
      'Programación III · Ingeniería de Sistemas',
      'Docente: José Alejandro Martínez Pérez',
      '',
      'ODS 12 · meta 12.5: reducir los desechos',
      'Norma: Resolución 2184 de 2019 (código de colores)',
      '',
      'Hecho con Phaser. Arte: hojas del equipo',
      'y recursos de assets/CREDITOS.md',
    ].join('\n'), {
      fontFamily: FUENTE,
      fontSize: '22px',
      color: CAFE,
      align: 'center',
      lineSpacing: 4,
    }).setOrigin(0.5, 0);

    new GrupoBotones(this, [new Boton(this, 640, 624, 'Volver', () => this.scene.start('MenuPrincipal'), {
      color: 'rojo',
      ancho: 260,
    })]);
    this.input.keyboard?.on('keydown-ESC', () => this.scene.start('MenuPrincipal'));
  }
}
