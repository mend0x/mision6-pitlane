import { test } from 'vitest';
import assert from 'node:assert/strict';
import { calcularEstrategia } from '../src/lib/estrategia.js';
import { buscarCircuito, circuitos } from '../src/lib/circuitos.js';

test('calcula consumo y añade la reserva', () => {
  assert.deepEqual(calcularEstrategia({ vueltas: 10, consumo: 2.5, reserva: 3 }), { base: 25, reserva: 3, total: 28 });
});
test('acepta los límites mínimos, incluida una reserva de cero', () => {
  assert.deepEqual(calcularEstrategia({ vueltas: 1, consumo: 0.1, reserva: 0 }), { base: 0.1, reserva: 0, total: 0.1 });
});
test('acepta los límites máximos', () => {
  assert.equal(calcularEstrategia({ vueltas: 100, consumo: 10, reserva: 30 }).total, 1030);
});
test('redondea el resultado a dos decimales', () => {
  assert.equal(calcularEstrategia({ vueltas: 3, consumo: 0.333, reserva: 0.1 }).total, 1.1);
});
test('rechaza vueltas cero, negativas, decimales, demasiado altas y cadenas', () => {
  for (const vueltas of [0, -1, 1.5, 101, '10', NaN]) {
    assert.throws(() => calcularEstrategia({ vueltas, consumo: 2, reserva: 0 }), /vueltas/);
  }
});
test('rechaza consumos fuera de rango o no numéricos', () => {
  for (const consumo of [0, 0.09, 10.1, Infinity, NaN, '2']) {
    assert.throws(() => calcularEstrategia({ vueltas: 10, consumo, reserva: 0 }), /consumo/);
  }
});
test('rechaza reservas fuera de rango y valores nulos', () => {
  for (const reserva of [-1, 31, null, NaN, '0']) {
    assert.throws(() => calcularEstrategia({ vueltas: 10, consumo: 2, reserva }), /reserva/);
  }
});
test('encuentra Monza y distingue un slug inexistente', () => {
  assert.equal(buscarCircuito('monza').nombre, 'Monza');
  assert.equal(buscarCircuito('no-existe'), undefined);
});
test('todos los slugs del catálogo son únicos', () => {
  assert.equal(new Set(circuitos.map((c) => c.slug)).size, circuitos.length);
});
