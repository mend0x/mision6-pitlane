'use client';

import { useState } from 'react';

export default function Calculadora({ slug, vueltasIniciales }) {
  const [vueltas, setVueltas] = useState(String(vueltasIniciales));
  const [consumo, setConsumo] = useState('2.5');
  const [reserva, setReserva] = useState('3');
  const [resultado, setResultado] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [ocupado, setOcupado] = useState(false);

  async function consultarReferencia() {
    setOcupado(true);
    setMensaje('');
    setResultado(null);
    try {
      const respuesta = await fetch(`/api/estrategia?slug=${encodeURIComponent(slug)}`);
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.error || 'Error al consultar.');
      setVueltas(String(datos.vueltas));
      setConsumo(String(datos.consumo));
      setReserva(String(datos.reserva));
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setOcupado(false);
    }
  }

  async function enviar(evento) {
    evento.preventDefault();
    setOcupado(true);
    setMensaje('');
    setResultado(null);
    try {
      if ([vueltas, consumo, reserva].some((valor) => valor.trim() === '')) throw new Error('Completa todos los campos.');
      const respuesta = await fetch('/api/estrategia', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, vueltas: Number(vueltas), consumo: Number(consumo), reserva: Number(reserva) }),
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.error || 'Error al calcular.');
      setResultado(datos);
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setOcupado(false);
    }
  }

  const claseInput = 'w-full mt-2 p-3 rounded-lg bg-asfalto border border-borde';
  return (
    <section className="mt-6 border border-borde rounded-tarjeta bg-panel p-6 md:p-8">
      <div className="flex flex-wrap justify-between gap-4 items-center"><h2 className="text-2xl font-black">Calcula tu combustible</h2><button type="button" disabled={ocupado} onClick={consultarReferencia} className="text-acento text-sm font-bold underline disabled:opacity-50">Cargar valores de referencia (GET)</button></div>
      <p className="text-suave text-sm mt-2 mb-6">Estimación para simuladores. Introduce el consumo de tu coche; los valores iniciales son ejemplos.</p>
      <form onSubmit={enviar}>
        <fieldset disabled={ocupado} className="grid sm:grid-cols-3 gap-4 disabled:opacity-60">
          <label>Vueltas<input className={claseInput} type="number" min="1" max="100" step="1" required value={vueltas} onChange={(e) => { setVueltas(e.target.value); setResultado(null); }} /></label>
          <label>Consumo (L/vuelta)<input className={claseInput} type="number" min="0.1" max="10" step="any" required value={consumo} onChange={(e) => { setConsumo(e.target.value); setResultado(null); }} /></label>
          <label>Reserva (L)<input className={claseInput} type="number" min="0" max="30" step="any" required value={reserva} onChange={(e) => { setReserva(e.target.value); setResultado(null); }} /></label>
          <button type="submit" className="sm:col-span-3 bg-acento text-asfalto font-bold rounded-lg py-3 hover:bg-white">{ocupado ? 'Consultando…' : 'Calcular estrategia (POST)'}</button>
        </fieldset>
      </form>
      {mensaje && <p role="alert" className="text-red-300 mt-4">{mensaje}</p>}
      <div aria-live="polite">
        {resultado && <div className="mt-6 border-t border-borde pt-5 grid sm:grid-cols-3 gap-4"><div><p className="text-suave text-sm">Combustible total</p><p className="text-4xl font-black text-acento">{resultado.total} L</p></div><div><p className="text-suave text-sm">Consumo + reserva</p><p className="text-xl font-bold">{resultado.base} + {resultado.reserva} L</p></div><div><p className="text-suave text-sm">Distancia</p><p className="text-xl font-bold">{resultado.distancia} km</p></div></div>}
      </div>
    </section>
  );
}
