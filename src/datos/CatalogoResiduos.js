// CatalogoResiduos: residuos de cada nivel (propuesta del diseño, CLAUDE.md sección 10).
// icono: dibujo provisional en pixel art (ver Residuo.js) hasta tener la hoja de residuos.
import { TipoResiduo } from './TipoResiduo.js';

const { BLANCA, NEGRA, VERDE, POSCONSUMO } = TipoResiduo;

const LIMPIO_SECO = 'Está limpio y seco: se puede reciclar.';
const SUCIO = 'Está sucio: ya no se puede aprovechar.';
const ORGANICO = 'Es orgánico: se convierte en abono.';
const PELIGROSO = 'Es un residuo peligroso: va al punto posconsumo, no a una caneca.';

// Atajo para escribir cada residuo en una sola línea.
function residuo(nombre, tipo, explicacion, icono, esDeMision = false) {
  return {
    nombre,
    tipo,
    explicacion,
    icono,
    esDeMision,
  };
}

export const RESIDUOS_NIVEL_1 = [
  residuo('Botella plástica limpia', BLANCA, LIMPIO_SECO, 'botella'),
  residuo('Periódico', BLANCA, 'El papel limpio y seco se aprovecha.', 'periodico'),
  residuo('Servilleta usada', NEGRA, SUCIO, 'servilleta'),
  residuo('Empaque metalizado de mecato', NEGRA, 'Los empaques metalizados no se aprovechan.', 'empaque'),
  residuo('Lata de gaseosa', BLANCA, 'El metal limpio se recicla.', 'lata', true),
  residuo('Papel higiénico usado', NEGRA, 'Es un residuo sanitario: va en la negra.', 'papel', true),
];

export const RESIDUOS_NIVEL_2 = [
  residuo('Cáscara de banano', VERDE, 'Los restos de comida se convierten en abono.', 'banano'),
  residuo('Restos de comida', VERDE, 'Lo orgánico va en la verde.', 'comida'),
  residuo('Hojas secas', VERDE, 'Los restos de jardín son orgánicos.', 'hojas'),
  residuo('Botella plástica', BLANCA, LIMPIO_SECO, 'botella'),
  residuo('Lata', BLANCA, 'El metal limpio se recicla.', 'lata'),
  residuo('Caja de cartón limpia', BLANCA, 'El cartón limpio y seco se aprovecha.', 'caja'),
  residuo('Servilleta usada', NEGRA, SUCIO, 'servilleta'),
  residuo('Paquete de mecato', NEGRA, 'Es un empaque metalizado: no se aprovecha.', 'empaque'),
  residuo('Botella de vidrio', BLANCA, 'El vidrio limpio se recicla.', 'vidrio', true),
  residuo('Icopor con restos de comida', NEGRA, SUCIO, 'icopor', true),
  residuo('Cáscara de mango', VERDE, ORGANICO, 'mango', true),
];

export const RESIDUOS_NIVEL_3 = [
  residuo('Caja de pizza limpia', BLANCA, 'Si el cartón está limpio, se aprovecha.', 'pizza'),
  residuo('Caja de pizza con grasa', NEGRA, 'La grasa ensucia el cartón: ya no se aprovecha.', 'pizzagrasa'),
  residuo('Botella de vidrio limpia', BLANCA, 'El vidrio limpio se recicla.', 'vidrio'),
  residuo('Hoja de cuaderno', BLANCA, 'El papel limpio y seco se aprovecha.', 'cuaderno'),
  residuo('Caja de leche limpia', BLANCA, 'Limpia y seca, se aprovecha.', 'tetrapak'),
  residuo('Papel con grasa', NEGRA, 'El papel sucio no se aprovecha.', 'papelgrasa'),
  residuo('Servilleta usada', NEGRA, SUCIO, 'servilleta'),
  residuo('Empaque de mecato', NEGRA, 'Es metalizado: no se aprovecha.', 'empaque'),
  residuo('Icopor con comida', NEGRA, SUCIO, 'icopor'),
  residuo('Cáscara de naranja', VERDE, ORGANICO, 'naranja'),
  residuo('Restos de almuerzo', VERDE, 'Lo orgánico va en la verde.', 'comida'),
  residuo('Bolsita de té usada', VERDE, 'Es orgánica: va en la verde.', 'te'),
  residuo('Vaso de cartón con café', NEGRA, 'Está sucio y tiene recubrimiento: no se aprovecha.', 'vaso', true),
  residuo('Botella plástica limpia', BLANCA, LIMPIO_SECO, 'botella', true),
  residuo('Cáscara de huevo', VERDE, ORGANICO, 'huevo', true),
];

export const RESIDUOS_NIVEL_4 = [
  residuo('Pila usada', POSCONSUMO, PELIGROSO, 'pila'),
  residuo('Medicamentos vencidos', POSCONSUMO, 'Pueden contaminar el agua: van al punto posconsumo.', 'medicina'),
  residuo('Celular dañado', POSCONSUMO, 'Es un aparato eléctrico: va al punto posconsumo.', 'celular'),
  residuo('Bombillo ahorrador', POSCONSUMO, 'Tiene mercurio: va al punto posconsumo.', 'bombillo'),
  residuo('Botella plástica', BLANCA, LIMPIO_SECO, 'botella'),
  residuo('Lata', BLANCA, 'El metal limpio se recicla.', 'lata'),
  residuo('Periódico', BLANCA, 'El papel limpio y seco se aprovecha.', 'periodico'),
  residuo('Cartón limpio', BLANCA, 'El cartón limpio y seco se aprovecha.', 'caja'),
  residuo('Servilleta usada', NEGRA, SUCIO, 'servilleta'),
  residuo('Empaque de mecato', NEGRA, 'Es metalizado: no se aprovecha.', 'empaque'),
  residuo('Caja de pizza con grasa', NEGRA, 'La grasa ensucia el cartón: ya no se aprovecha.', 'pizzagrasa'),
  residuo('Papel higiénico usado', NEGRA, 'Es un residuo sanitario: va en la negra.', 'papel'),
  residuo('Cáscara de banano', VERDE, ORGANICO, 'banano'),
  residuo('Restos de fruta del mercado', VERDE, 'Lo orgánico va en la verde.', 'manzana'),
  residuo('Hojas de lechuga', VERDE, ORGANICO, 'lechuga'),
  residuo('Cáscara de huevo', VERDE, ORGANICO, 'huevo'),
  residuo('Cajas de cartón del mercado', BLANCA, 'El cartón limpio y seco se aprovecha.', 'caja', true),
  residuo('Restos de verdura', VERDE, ORGANICO, 'verdura', true),
  residuo('Bolsa plástica limpia', BLANCA, LIMPIO_SECO, 'bolsa', true),
  residuo('Cáscara de piña', VERDE, ORGANICO, 'pina', true),
];

export const CatalogoResiduos = {
  1: RESIDUOS_NIVEL_1,
  2: RESIDUOS_NIVEL_2,
  3: RESIDUOS_NIVEL_3,
  4: RESIDUOS_NIVEL_4,
};
