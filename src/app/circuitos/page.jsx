import Link from 'next/link';
import { circuitos } from '../../lib/circuitos.js';
import Trazado from '../../components/Trazado.jsx';

export const metadata = { title: 'Circuitos' };

export default function Catalogo() {
  return (
    <>
      <h1 className="text-4xl md:text-5xl font-black">Elige tu circuito</h1>
      <p className="text-suave mt-3 mb-8">{circuitos.length} trazados para preparar tu próxima sesión.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {circuitos.map((circuito) => (
          <Link href={`/circuitos/${circuito.slug}`} key={circuito.slug} className="block border border-borde hover:border-acento rounded-tarjeta p-5 bg-panel transition-colors">
            <div className="flex justify-between gap-3 text-xs text-suave uppercase tracking-widest"><span>{circuito.pais}</span><span>{circuito.tipo}</span></div>
            <Trazado circuito={circuito} />
            <h2 className="text-xl font-black">{circuito.nombre}</h2>
            <p className="text-suave text-sm mt-2">{circuito.longitud.toLocaleString('es-ES')} km · {circuito.vueltas} vueltas</p>
            <p className="mt-5 text-acento font-bold text-sm">Abrir ficha →</p>
          </Link>
        ))}
      </div>
      <p className="text-suave text-xs mt-6">Trazados reales: F1 Circuits SVG - CC BY 4.0.</p>
    </>
  );
}
