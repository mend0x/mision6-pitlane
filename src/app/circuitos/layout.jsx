import Link from 'next/link';

export default function CircuitosLayout({ children }) {
  return (
    <section>
      <div className="flex justify-between items-center flex-wrap gap-3 border-b border-borde pb-4 mb-8 text-sm">
        <Link href="/circuitos" className="font-bold text-acento hover:underline">Archivo de circuitos</Link>
        <span className="text-suave uppercase tracking-widest text-xs">Race directory / 06</span>
      </div>
      {children}
    </section>
  );
}
