import { buscarCircuito } from '../../../lib/circuitos.js';
import { calcularEstrategia } from '../../../lib/estrategia.js';

// GET devuelve los datos de referencia de un circuito.
export async function GET(request) {
  const slug = new URL(request.url).searchParams.get('slug');
  if (!slug) return Response.json({ error: 'Falta el parámetro slug.' }, { status: 400 });
  const circuito = buscarCircuito(slug);
  if (!circuito) return Response.json({ error: 'Circuito no encontrado.' }, { status: 404 });
  return Response.json({ circuito: circuito.nombre, vueltas: circuito.vueltas, consumo: 2.5, reserva: 3 });
}

// POST procesa una simulación; no crea ni guarda recursos, por eso responde 200.
export async function POST(request) {
  let datos;
  try {
    datos = await request.json();
  } catch {
    return Response.json({ error: 'El cuerpo debe ser JSON válido.' }, { status: 400 });
  }
  if (!datos || typeof datos !== 'object' || Array.isArray(datos) || typeof datos.slug !== 'string' || !datos.slug) {
    return Response.json({ error: 'Se necesita un objeto con slug.' }, { status: 400 });
  }
  const circuito = buscarCircuito(datos.slug);
  if (!circuito) return Response.json({ error: 'Circuito no encontrado.' }, { status: 404 });
  try {
    const resultado = calcularEstrategia(datos);
    return Response.json({ ...resultado, distancia: Number((datos.vueltas * circuito.longitud).toFixed(2)) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
