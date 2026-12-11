import Link from 'next/link';
import { circuitos } from '../lib/circuitos.js';
import Trazado from '../components/Trazado.jsx';

export default function Inicio() {
  return (
    <>
      <section className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-acento font-bold tracking-widest text-xs uppercase mb-5">Cuaderno de pista / edición 01</p>
          <h1 className="text-5xl sm:text-7xl font-black leading-[0.94] tracking-tight">Tu próxima<br /> <span className="text-acento">vuelta.</span></h1>
          <p className="text-suave text-lg max-w-lg mt-6 leading-relaxed">Seis circuitos míticos. Consulta las condiciones meteorológicas y calcula el combustible de tu próxima sesión en el simulador.</p>
          <Link href="/circuitos" className="inline-block mt-8 bg-acento text-asfalto font-bold rounded-lg px-6 py-3 hover:bg-white">Explorar circuitos →</Link>
        </div>
        <div className="bg-panel border border-borde rounded-tarjeta p-7 md:p-10">
          <div className="flex justify-between gap-3 text-xs uppercase tracking-widest text-suave"><span>En portada</span><span>01 / Italia</span></div>
          <Trazado circuito={circuitos[0]} />
          <div className="flex justify-between items-end gap-3"><div><p className="text-3xl font-black">Monza</p><p className="text-suave mt-1">El templo de la velocidad</p></div><p className="font-mono text-acento text-xl">5,793 km</p></div>
        </div>
      </section>
      <section className="grid sm:grid-cols-3 gap-4 mt-12" aria-label="Funciones">
        {[['01', 'Explora', 'Fichas individuales con información de cada circuito.'], ['02', 'Consulta', 'Meteorología obtenida en el servidor desde Open-Meteo.'], ['03', 'Planifica', 'Calculadora interactiva conectada a nuestra propia API.']].map(([numero, titulo, texto]) => <article key={numero} className="border-t border-borde pt-5"><p className="font-mono text-acento text-sm">{numero}</p><h2 className="text-xl font-bold my-2">{titulo}</h2><p className="text-suave">{texto}</p></article>)}
      </section>
    </>
  );
}
