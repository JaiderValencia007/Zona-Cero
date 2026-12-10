// Ubicador: sortea dónde aparece cada residuo (D-051). Un punto solo sirve si:
// 1) está en una de las zonas permitidas del nivel (rectángulos [x1, y1, x2, y2] de piso despejado),
// 2) Claudio puede caminar hasta él desde donde empieza,
// 3) no queda encima de un obstáculo, una caneca, el personaje o la interfaz, ni pegado a otro residuo.

const PASO = 10;                 // lado de cada casilla de la cuadrícula, en píxeles
const ANCHO_LIENZO = 1280;
const ALTO_LIENZO = 720;
const MITAD_PIES = 15;           // los pies de Claudio (lo único que choca) miden 30 x 18
const ALTO_PIES = 18;
const MITAD_RESIDUO = 22;        // un residuo mide unos 44 x 44
const SEPARACION = 70;           // distancia mínima entre dos residuos (se recogen a menos de 40)
const LEJOS_DEL_INICIO = 80;     // para que ninguno aparezca debajo de Claudio
const INTENTOS = 30;

// Partes de la pantalla tapadas por la interfaz.
const TAPADO_SIEMPRE = [
  [0, 0, 1280, 60],              // barra de arriba
  [0, 0, 500, 175],              // «Llevas en la mano» y los datos de la misión
];
const TAPADO_EN_PC = [[0, 650, 400, 720]];                          // ayuda de teclas
const TAPADO_EN_TELEFONO = [[0, 465, 275, 720], [975, 535, 1280, 720]]; // joystick y botones

function dentro(x, y, [x1, y1, x2, y2]) {
  return x >= x1 && x <= x2 && y >= y1 && y <= y2;
}

function dentroDeAlguno(x, y, rectangulos) {
  return rectangulos.some((rectangulo) => dentro(x, y, rectangulo));
}

// ¿Se cruzan el rectángulo [x1, y1, x2, y2] y algún obstáculo?
function chocaConObstaculo(x1, y1, x2, y2, obstaculos) {
  return obstaculos.some(({ body }) => x1 < body.x + body.width && x2 > body.x && y1 < body.y + body.height && y2 > body.y);
}

// ¿Puede Claudio pararse con los pies en (x, y)?
function cabeClaudio(x, y, obstaculos) {
  if (x < MITAD_PIES || x > ANCHO_LIENZO - MITAD_PIES || y < ALTO_PIES || y > ALTO_LIENZO) {
    return false;
  }
  return !chocaConObstaculo(x - MITAD_PIES, y - ALTO_PIES, x + MITAD_PIES, y, obstaculos);
}

// Recorre el mapa casilla por casilla desde el inicio, como una mancha de pintura que no atraviesa obstáculos.
// Devuelve todos los puntos a los que Claudio puede llegar caminando.
export function puntosAlcanzables(inicio, obstaculos) {
  const columnas = ANCHO_LIENZO / PASO;
  const filas = ALTO_LIENZO / PASO;
  const primero = [Math.round(inicio[0] / PASO), Math.round(inicio[1] / PASO)];
  const visitadas = new Set([`${primero[0]},${primero[1]}`]);
  const porRevisar = [primero];
  const alcanzables = [];
  for (let i = 0; i < porRevisar.length; i++) {
    const [columna, fila] = porRevisar[i];
    alcanzables.push([columna * PASO, fila * PASO]);
    const vecinas = [[columna + 1, fila], [columna - 1, fila], [columna, fila + 1], [columna, fila - 1]];
    for (const [c, f] of vecinas) {
      const clave = `${c},${f}`;
      if (c < 0 || c > columnas || f < 0 || f > filas || visitadas.has(clave)) {
        continue;
      }
      if (cabeClaudio(c * PASO, f * PASO, obstaculos)) {
        visitadas.add(clave);
        porRevisar.push([c, f]);
      }
    }
  }
  return alcanzables;
}

// Zonas alrededor de las canecas y del personaje donde un residuo quedaría escondido o estorbaría.
function zonasOcupadas(escena) {
  const ocupadas = escena.canecasDelNivel.map(({ x, y }) => [x - 60, y - 100, x + 60, y + 60]);
  if (escena.personaje) {
    const { x, y } = escena.personaje;
    ocupadas.push([x - 70, y - 150, x + 70, y + 40]);
  }
  return ocupadas;
}

// Elige `cantidad` puntos al azar entre los candidatos, sin que queden pegados entre sí ni a los ya usados.
function elegir(candidatos, cantidad, usados) {
  const elegidos = [];
  const mezclados = Phaser.Utils.Array.Shuffle([...candidatos]);
  for (let i = 0; i < mezclados.length && elegidos.length < cantidad; i++) {
    const [x, y] = mezclados[i];
    const libre = [...usados, ...elegidos].every(([ux, uy]) => Phaser.Math.Distance.Between(x, y, ux, uy) >= SEPARACION);
    if (libre) {
      elegidos.push([x, y]);
    }
  }
  return elegidos.length === cantidad ? elegidos : null;
}

// Sortea los lugares de los residuos normales y de los de misión.
// Devuelve { normales, deMision }, o null si no encontró espacio para todos.
export function sortearLugares(escena, cantidadNormales, cantidadMision) {
  const inicio = escena.posicionInicial();
  const tapado = [...TAPADO_SIEMPRE, ...(escena.sys.game.device.input.touch ? TAPADO_EN_TELEFONO : TAPADO_EN_PC)];
  const ocupado = [...tapado, ...zonasOcupadas(escena)];
  const libres = puntosAlcanzables(inicio, escena.obstaculos).filter(([x, y]) =>
    !dentroDeAlguno(x, y, ocupado)
    && !chocaConObstaculo(x - MITAD_RESIDUO, y - MITAD_RESIDUO, x + MITAD_RESIDUO, y + MITAD_RESIDUO, escena.obstaculos)
    && Phaser.Math.Distance.Between(x, y, inicio[0], inicio[1]) >= LEJOS_DEL_INICIO);

  const paraMision = libres.filter(([x, y]) => dentroDeAlguno(x, y, escena.zonasMision()));
  const paraNormales = libres.filter(([x, y]) => dentroDeAlguno(x, y, escena.zonasResiduos()));

  // A veces el azar deja un hueco demasiado pequeño al final: se vuelve a intentar.
  for (let intento = 0; intento < INTENTOS; intento++) {
    // Primero los de misión, porque su zona es la más pequeña.
    const deMision = elegir(paraMision, cantidadMision, []);
    const normales = deMision && elegir(paraNormales, cantidadNormales, deMision);
    if (normales) {
      return { normales, deMision };
    }
  }
  return null;
}
