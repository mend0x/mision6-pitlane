import { test } from 'vitest';
import assert from 'node:assert/strict';
import { obtenerMeteo } from '../src/lib/meteo.js';
import { buscarCircuito } from '../src/lib/circuitos.js';

const monza = buscarCircuito('monza');

test('interpreta los datos de Open-Meteo y pide las coordenadas del circuito', async () => {
  const simularFetch = async (url, opciones) => {
    assert.equal(url.searchParams.get('latitude'), String(monza.lat));
    assert.equal(opciones.cache, 'no-store');
    return Response.json({ current: { temperature_2m: 15, precipitation: 0.4, wind_speed_10m: 10, time: '2026-12-10T12:00' } });
  };
  assert.deepEqual(await obtenerMeteo(monza, simularFetch, 'real'), { temperatura: 15, lluvia: 0.4, viento: 10, hora: '2026-12-10 12:00', demo: false });
});
test('propaga errores HTTP para que error.jsx los gestione', async () => {
  await assert.rejects(obtenerMeteo(monza, async () => new Response(null, { status: 503 }), 'real'), /meteorología/);
});
test('rechaza una respuesta incompleta de la API externa', async () => {
  await assert.rejects(obtenerMeteo(monza, async () => Response.json({ current: {} }), 'real'), /no es válida/);
});
test('propaga un fallo de conexión', async () => {
  await assert.rejects(obtenerMeteo(monza, async () => { throw new Error('Sin conexión'); }, 'real'), /Sin conexión/);
});
test('el modo demo identifica sus datos como ficticios', async () => {
  const resultado = await obtenerMeteo(monza, () => { throw new Error('No debe llamar a la red'); }, 'demo');
  assert.equal(resultado.demo, true);
});
test('el modo error permite probar el límite de errores', async () => {
  await assert.rejects(obtenerMeteo(monza, fetch, 'error'), /Error de prueba/);
});
