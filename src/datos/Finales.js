// Finales: el final del juego depende de las decisiones del jugador (D-028, propuesta).
// Se mide con dos cosas: cuántas misiones cumplió (0 a 4) y su nivel de aprendizaje (Aprendiz, Separador o Guardián).
// Cada misión, cumplida o no, deja una consecuencia visible en el barrio.

// Una consecuencia por nivel/misión: qué pasó si se cumplió y qué pasó si no.
export const CONSECUENCIAS = [
  {
    lugar: 'La casa',
    bien: 'En casa, la abuela separa todo y su cocina es un ejemplo para la familia.',
    mal: 'En casa la abuela sigue mezclando todo en una sola bolsa: faltó ordenar la cocina.',
  },
  {
    lugar: 'El parque',
    bien: 'El estanque del parque está limpio y Don Ramiro puede seguir aprovechando lo que recoge.',
    mal: 'El estanque del parque sigue sucio: lo mezclado ya no se aprovecha y Don Ramiro lo lamenta.',
  },
  {
    lugar: 'La universidad',
    bien: 'La cafetería de la universidad se volvió un ejemplo: ahora todos separan lo limpio de lo sucio.',
    mal: 'En la cafetería todo sigue revuelto y la grasa sigue ensuciando el material limpio.',
  },
  {
    lugar: 'La ciudad',
    bien: 'La plaza de mercado quedó limpia y los vecinos organizaron jornadas de limpieza cada mes.',
    mal: 'La plaza de mercado sigue sucia: es una tarea pendiente para todo el barrio.',
  },
];

const PUNTOS_APRENDIZAJE = {
  Aprendiz: 0,
  Separador: 1,
  Guardián: 2,
};

// Los 4 finales de victoria, del mejor al más flojo. minimo = puntos necesarios (misiones + aprendizaje, de 0 a 6).
const FINALES = [
  {
    minimo: 6,
    titulo: 'Guardián de ZonaCero',
    frase: 'Separaste bien y ayudaste en cada rincón. Tu barrio es un ejemplo para toda Cali.',
    fondo: 'fondoAmanecer',
    color: '#2e8b3a',
  },
  {
    minimo: 4,
    titulo: 'Un barrio que cambió',
    frase: 'Tus decisiones dejaron huella: el barrio está mucho más limpio, aunque todavía queda algo por mejorar.',
    fondo: 'fondoAmanecer',
    color: '#2e8b3a',
  },
  {
    minimo: 2,
    titulo: 'Un buen comienzo',
    frase: 'Aprendiste a separar, pero varias tareas quedaron pendientes. Con más práctica, el barrio puede brillar.',
    fondo: 'fondoAmanecer',
    color: '#c28a1a',
  },
  {
    minimo: 0,
    titulo: 'Aún queda mucho por hacer',
    frase: 'Llegaste hasta el final, pero el barrio sigue sucio. Vuelve a intentarlo y ayuda a cada personaje.',
    fondo: 'fondoDerrota',
    color: '#c8323a',
  },
];

// Elige el final según las misiones cumplidas (arreglo de 4 booleanos) y el nivel de aprendizaje.
export function calcularFinal(misionesCumplidas, nivelDeAprendizaje) {
  let puntos = PUNTOS_APRENDIZAJE[nivelDeAprendizaje];
  for (let i = 0; i < misionesCumplidas.length; i++) {
    if (misionesCumplidas[i]) {
      puntos++;
    }
  }
  for (let i = 0; i < FINALES.length; i++) {
    if (puntos >= FINALES[i].minimo) {
      return {
        ...FINALES[i],
        puntos,
      };
    }
  }
  return {
    ...FINALES[FINALES.length - 1],
    puntos,
  };
}
