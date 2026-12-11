import { test } from 'vitest';
import assert from 'node:assert/strict';
import { GET, POST } from '../src/app/api/estrategia/route.js';

const url = 'http://localhost:3000/api/estrategia';
const post = (body) => new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('GET devuelve valores de referencia de Monza en JSON', async () => {
  const res = await GET(new Request(`${url}?slug=monza`));
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await res.json(), { circuito: 'Monza', vueltas: 53, consumo: 2.5, reserva: 3 });
});
test('GET sin slug responde 400', async () => {
  const res = await GET(new Request(url));
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /slug/);
});
test('GET con circuito inexistente responde 404', async () => {
  const res = await GET(new Request(`${url}?slug=inexistente`));
  assert.equal(res.status, 404);
  assert.match((await res.json()).error, /no encontrado/);
});
test('POST devuelve cálculo y distancia, con estado 200', async () => {
  const res = await POST(post({ slug: 'monza', vueltas: 10, consumo: 2.5, reserva: 3 }));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { base: 25, reserva: 3, total: 28, distancia: 57.93 });
});
test('POST rechaza valores inválidos aunque se omita el formulario', async () => {
  const res = await POST(post({ slug: 'monza', vueltas: 0, consumo: 2, reserva: 0 }));
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /vueltas/);
});
test('POST rechaza JSON mal formado', async () => {
  const res = await POST(new Request(url, { method: 'POST', body: '{' }));
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /JSON/);
});
test('POST rechaza un cuerpo null o un array', async () => {
  for (const body of [null, [], {}]) {
    const res = await POST(post(body));
    assert.equal(res.status, 400);
  }
});
test('POST con circuito inexistente responde 404', async () => {
  const res = await POST(post({ slug: 'inexistente', vueltas: 10, consumo: 2, reserva: 0 }));
  assert.equal(res.status, 404);
});
