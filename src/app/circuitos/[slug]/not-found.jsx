import Link from 'next/link';

export default function NotFound() {
  return <section className="py-10"><p className="text-acento font-mono">ERROR 404 / FUERA DE PISTA</p><h1 className="text-4xl font-black mt-4">Circuito o página no encontrado</h1><p className="text-suave mt-3">La dirección solicitada no existe en el catálogo.</p><Link href="/circuitos" className="inline-block mt-6 text-acento font-bold underline">Volver a circuitos</Link></section>;
}
