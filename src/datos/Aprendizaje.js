// Aprendizaje: nivel de aprendizaje según el porcentaje de aciertos (GDD, sección 13).
// Aprendiz (menos del 60 %), Separador (del 60 % al 84 %) y Guardián (85 % o más).
export function porcentajeDeAciertos(aciertos, errores) {
  const total = aciertos + errores;
  return total === 0 ? 0 : (aciertos * 100) / total;
}

export function nivelDeAprendizaje(aciertos, errores) {
  const porcentaje = porcentajeDeAciertos(aciertos, errores);
  if (porcentaje >= 85) {
    return 'Guardián';
  }
  if (porcentaje >= 60) {
    return 'Separador';
  }
  return 'Aprendiz';
}
