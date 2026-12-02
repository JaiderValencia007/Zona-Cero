// TipoResiduo: la caneca correcta de cada residuo (Resolución 2184 de 2019).
export const TipoResiduo = Object.freeze({
  BLANCA: 'BLANCA',          // aprovechables, limpios y secos
  NEGRA: 'NEGRA',            // no aprovechables o sucios
  VERDE: 'VERDE',            // orgánicos
  POSCONSUMO: 'POSCONSUMO',  // peligrosos: no van en ninguna caneca
});

// Nombre corto de cada tipo, para las etiquetas de las canecas.
export const ETIQUETA_TIPO = Object.freeze({
  BLANCA: 'Blanca',
  NEGRA: 'Negra',
  VERDE: 'Verde',
  POSCONSUMO: 'Posconsumo',
});

// A dónde va cada tipo, para los mensajes («Iba en la caneca blanca: …»).
export const DESTINO_TIPO = Object.freeze({
  BLANCA: 'la caneca blanca',
  NEGRA: 'la caneca negra',
  VERDE: 'la caneca verde',
  POSCONSUMO: 'el punto posconsumo',
});
