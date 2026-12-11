// Función pura: valida entradas y calcula una estimación para simulación.
export function calcularEstrategia({ vueltas, consumo, reserva }) {
  if (!Number.isInteger(vueltas) || vueltas < 1 || vueltas > 100) {
    throw new Error('Las vueltas deben ser un entero entre 1 y 100.');
  }
  if (!Number.isFinite(consumo) || consumo < 0.1 || consumo > 10) {
    throw new Error('El consumo debe estar entre 0,1 y 10 litros por vuelta.');
  }
  if (!Number.isFinite(reserva) || reserva < 0 || reserva > 30) {
    throw new Error('La reserva debe estar entre 0 y 30 litros.');
  }
  const redondear = (numero) => Number(numero.toFixed(2));
  const base = vueltas * consumo;
  return { base: redondear(base), reserva, total: redondear(base + reserva) };
}
