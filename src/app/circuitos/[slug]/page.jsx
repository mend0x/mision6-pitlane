import { notFound } from 'next/navigation';
import { buscarCircuito } from '../../../lib/circuitos.js';
import { obtenerMeteo } from '../../../lib/meteo.js';
import Trazado from '../../../components/Trazado.jsx';
import Calculadora from '../../../components/Calculadora.jsx';

// La ficha necesita datos frescos en cada petición, no durante el build.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const circuito = buscarCircuito(slug);
  return { title: circuito ? circuito.nombre : 'Circuito no encontrado' };
}

export default async function Detalle({ params }) {
  const { slug } = await params;
  const circuito = buscarCircuito(slug);
  if (!circuito) notFound();
  const meteo = await obtenerMeteo(circuito);
  return (
    <>
      <p className="text-acento uppercase tracking-widest text-xs font-bold">{circuito.pais} / {circuito.tipo}</p>
      <h1 className="text-4xl md:text-6xl font-black mt-3">{circuito.nombre}</h1>
      <p className="text-suave mt-4 max-w-2xl">{circuito.descripcion}</p>
      <div className="grid lg:grid-cols-2 gap-5 mt-8">
        <article className="bg-panel border border-borde rounded-tarjeta p-6">
          <h2 className="font-bold text-xl">Ficha del trazado</h2>
          <Trazado circuito={circuito} />
          <dl className="grid grid-cols-2 gap-4"><div><dt className="text-suave text-sm">Longitud</dt><dd className="text-2xl font-bold">{circuito.longitud.toLocaleString('es-ES')} km</dd></div><div><dt className="text-suave text-sm">Vueltas de referencia</dt><dd className="text-2xl font-bold">{circuito.vueltas}</dd></div></dl>
        </article>
        <article className="bg-panel border border-borde rounded-tarjeta p-6">
          <h2 className="font-bold text-xl">Condiciones meteorológicas</h2>
          <p className="text-suave text-xs mt-2">{meteo.demo ? 'MODO DEMO · Datos ficticios' : `Open-Meteo · ${meteo.hora} (hora local)`}</p>
          <dl className="grid grid-cols-2 gap-5 mt-8">
            <div className="col-span-2"><dt className="text-suave text-sm">Temperatura del aire</dt><dd className="text-5xl font-black text-acento">{meteo.temperatura} °C</dd></div>
            <div><dt className="text-suave text-sm">Precipitación</dt><dd className="text-xl font-bold">{meteo.lluvia} mm</dd></div>
            <div><dt className="text-suave text-sm">Viento</dt><dd className="text-xl font-bold">{meteo.viento} km/h</dd></div>
          </dl>
          <p className="text-suave text-sm mt-7">{meteo.lluvia > 0 ? 'Precipitación detectada en el modelo meteorológico.' : 'Sin precipitación en el intervalo consultado.'} No representa el estado real del asfalto.</p>
        </article>
      </div>
      <Calculadora key={circuito.slug} slug={circuito.slug} vueltasIniciales={circuito.vueltas} />
    </>
  );
}
