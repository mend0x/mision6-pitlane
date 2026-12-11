// Este módulo se importa únicamente desde el servidor.
export async function obtenerMeteo(circuito, fetch = globalThis.fetch, modo = process.env.METEO_MODE) {
  // Modos explícitos para poder defender la aplicación sin Internet.
  if (modo === 'error') throw new Error('Error de prueba');
  if (modo === 'demo') {
    return { temperatura: 19, lluvia: 0, viento: 12, hora: 'Sin hora real', demo: true };
  }

  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: String(circuito.lat), longitude: String(circuito.lon),
    current: 'temperature_2m,precipitation,wind_speed_10m', timezone: 'auto',
  }).toString();
  const respuesta = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!respuesta.ok) throw new Error('No se pudo consultar la meteorología.');
  const { current } = await respuesta.json();
  if (!current || ![current.temperature_2m, current.precipitation, current.wind_speed_10m].every(Number.isFinite) || typeof current.time !== 'string') {
    throw new Error('La respuesta meteorológica no es válida.');
  }
  return { temperatura: current.temperature_2m, lluvia: current.precipitation, viento: current.wind_speed_10m, hora: current.time.replace('T', ' '), demo: false };
}
