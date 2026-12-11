'use client';

export default function ErrorCircuitos({ reset }) {
  return (
    <section role="alert" className="bg-panel border border-borde rounded-tarjeta p-8">
      <h1 className="text-3xl font-black">No se pudo cargar el circuito</h1>
      <p className="text-suave mt-3">Comprueba la conexión o vuelve a intentarlo en unos instantes.</p>
      <button onClick={reset} className="mt-6 bg-acento text-asfalto rounded-lg px-5 py-3 font-bold">Reintentar</button>
    </section>
  );
}
