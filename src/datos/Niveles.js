// Niveles: datos de los 4 niveles que usan el mapa, la instrucción, los diálogos y los niveles (GDD, secciones 6 a 11).
import { TipoResiduo } from './TipoResiduo.js';

const { BLANCA, NEGRA, VERDE, POSCONSUMO } = TipoResiduo;

export const NIVELES = [
  {
    numero: 1,
    nombre: 'La casa',
    escena: 'NivelCasa',
    descripcion: 'La abuela te enseña a separar en casa.',
    segundos: null, // tutorial: sin límite de tiempo
    objetivo: 3,
    peligrosos: 0,
    canecas: [BLANCA, NEGRA],
    canecaNueva: null,
    antes: null,
    instruccion: {
      titulo: 'Aprende a separar en casa',
      texto: 'En casa todo va a una sola bolsa y así lo que se podía aprovechar se ensucia. Separa desde el origen.',
      ejemplos: [
        {
          tipo: BLANCA,
          texto: 'Limpio y seco: botellas, papel y latas.',
        },
        {
          tipo: NEGRA,
          texto: 'Sucio o no aprovechable: servilletas usadas y empaques de mecato.',
        },
      ],
    },
    mision: {
      personaje: 'Abuela',
      titulo: 'Ordenar la cocina',
      saludo: 'Mijo, esto no va todo junto: lo limpio y seco a la blanca y lo sucio a la negra.',
      oferta: '¿Me ayudas a ordenar la cocina? Hay dos cosas más por separar. Si lo logras, te doy una pista para el siguiente nivel.',
      aceptada: '¡Gracias, mijo! Los residuos están en la cocina.',
      recordatorio: 'Te faltan residuos de la cocina. ¡Tú puedes!',
      cumplida: '¡Qué cocina tan ordenada! Toma una pista para el parque.',
      fallida: 'La abuela dice que puedes volver a practicar.',
      recompensa: {
        puntos: 20,
        pista: 1,
        vida: 0,
        segundos: 0,
        texto: '+20 puntos y 1 pista',
      },
      segundosAlAceptar: 0,
      premioCorto: '1 pista',   // lo que dice el globo del personaje
      cambioEnElBarrio: 'La cocina queda ordenada y mejora tu final',
    },
  },
  {
    numero: 2,
    nombre: 'El parque',
    escena: 'NivelParque',
    descripcion: 'Ayuda a Don Ramiro antes de que anochezca.',
    segundos: 120,
    objetivo: 6,
    peligrosos: 0,
    canecas: [BLANCA, NEGRA, VERDE],
    canecaNueva: VERDE,
    antes: 'Antes de entrar al parque: los restos de comida y de jardín van en la caneca verde.',
    instruccion: {
      titulo: 'Lo orgánico va en la verde',
      texto: 'Los restos de comida y de jardín se convierten en abono. Si se mezclan con lo demás, ya no se aprovechan.',
      ejemplos: [
        {
          tipo: VERDE,
          texto: 'Cáscaras, restos de comida y hojas secas.',
        },
        {
          tipo: BLANCA,
          texto: 'Botellas, latas y cartón limpios y secos.',
        },
        {
          tipo: NEGRA,
          texto: 'Servilletas usadas y empaques de mecato.',
        },
      ],
    },
    mision: {
      personaje: 'Don Ramiro',
      titulo: 'Limpiar el estanque',
      saludo: 'Si se mezcla, ya no se aprovecha. Los restos de comida van a la verde.',
      oferta: 'Los vecinos ensuciaron el estanque. ¿Me ayudas a limpiarlo antes de que anochezca?',
      aceptada: '¡Gracias! Los residuos están alrededor del estanque.',
      recordatorio: 'Aún quedan residuos en el estanque. ¡Ánimo!',
      cumplida: '¡El estanque quedó limpio! Toma, recuperas una vida.',
      fallida: 'El estanque sigue sucio: lo mezclado ya no se aprovecha.',
      recompensa: {
        puntos: 30,
        pista: 0,
        vida: 1,
        segundos: 0,
        texto: '+30 puntos y recuperas 1 vida',
      },
      segundosAlAceptar: 30,
      premioCorto: '1 vida',   // lo que dice el globo del personaje
      cambioEnElBarrio: 'El estanque queda limpio y mejora tu final',
    },
  },
  {
    numero: 3,
    nombre: 'La universidad',
    escena: 'NivelUniversidad',
    descripcion: 'En la cafetería lo limpio y lo sucio se mezclan.',
    segundos: 120,
    objetivo: 9,
    peligrosos: 0,
    canecas: [BLANCA, NEGRA, VERDE],
    canecaNueva: null,
    antes: 'Antes de entrar a la universidad: el cartón con grasa ya no se aprovecha y va a la negra.',
    instruccion: {
      titulo: 'Limpio y seco, o sucio',
      texto: 'Un residuo aprovechable deja de serlo si está sucio: el cartón con grasa va a la negra.',
      ejemplos: [
        {
          tipo: BLANCA,
          texto: 'Caja de pizza limpia, hojas de cuaderno y vidrio limpio.',
        },
        {
          tipo: NEGRA,
          texto: 'Caja de pizza con grasa, papel con grasa e icopor con comida.',
        },
        {
          tipo: VERDE,
          texto: 'Cáscaras, restos de almuerzo y bolsitas de té.',
        },
      ],
    },
    mision: {
      personaje: 'Profesora',
      titulo: 'Ordenar la cafetería',
      saludo: 'Cartón con grasa va a la negra: lo sucio contamina lo limpio.',
      oferta: 'La cafetería está revuelta. ¿Ordenamos las mesas?',
      aceptada: '¡Gracias! Los residuos están en las mesas.',
      recordatorio: 'Aún quedan residuos en las mesas de la cafetería.',
      cumplida: '¡Gracias! Te regalo 15 segundos extra para el último nivel.',
      fallida: 'La cafetería sigue revuelta: la grasa ensucia el material limpio.',
      recompensa: {
        puntos: 40,
        pista: 0,
        vida: 0,
        segundos: 15,
        texto: '+40 puntos y 15 segundos extra en el nivel 4',
      },
      segundosAlAceptar: 30,
      premioCorto: '15 s extra en el nivel 4',   // lo que dice el globo del personaje
      cambioEnElBarrio: 'La cafetería queda ordenada y mejora tu final',
    },
  },
  {
    numero: 4,
    nombre: 'La ciudad',
    escena: 'NivelCiudad',
    descripcion: 'Jornada final de limpieza con los vecinos.',
    segundos: 120,
    objetivo: 12,
    peligrosos: 4,
    canecas: [BLANCA, NEGRA, VERDE, POSCONSUMO],
    canecaNueva: POSCONSUMO,
    antes: 'Antes de entrar a la ciudad: hay residuos peligrosos que no van en ninguna caneca.',
    instruccion: {
      titulo: 'Hay residuos que no van en ninguna caneca',
      texto: 'Pilas, medicamentos, aparatos dañados y bombillos son peligrosos. Llévalos al punto posconsumo: en una caneca contaminan y te quitan una vida.',
      ejemplos: [
        {
          tipo: POSCONSUMO,
          texto: 'Pilas, medicamentos vencidos, celulares dañados y bombillos.',
        },
        {
          tipo: BLANCA,
          texto: 'Botellas, latas, periódico y cartón limpios.',
        },
        {
          tipo: VERDE,
          texto: 'Cáscaras, restos de fruta y hojas de lechuga.',
        },
      ],
    },
    mision: {
      personaje: 'Líder del barrio',
      titulo: 'Limpiar la plaza de mercado',
      saludo: '¡Vecinos, todos a la jornada! Pilas, aparatos y medicamentos van al punto posconsumo.',
      oferta: 'Falta limpiar la plaza de mercado. ¿Nos ayudas?',
      aceptada: '¡Gracias! Los residuos están en los puestos de la plaza.',
      recordatorio: 'Aún quedan residuos en la plaza de mercado.',
      cumplida: '¡La plaza quedó limpia! Los vecinos te lo agradecen.',
      fallida: 'La plaza quedó sucia: queda como tarea pendiente.',
      recompensa: {
        puntos: 50,
        pista: 0,
        vida: 0,
        segundos: 0,
        texto: '+50 puntos y el agradecimiento de los vecinos',
      },
      segundosAlAceptar: 40,
      premioCorto: '+50 puntos',   // lo que dice el globo del personaje
      cambioEnElBarrio: 'La plaza queda limpia y mejora tu final',
    },
  },
];
