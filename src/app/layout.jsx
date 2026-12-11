import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: { default: 'PITLANE | Circuitos y estrategia', template: '%s | PITLANE' },
  description: 'Explora circuitos, consulta la meteorología y prepara una simulación de combustible.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-borde">
          <nav aria-label="Navegación principal" className="max-w-6xl mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="text-2xl font-black italic tracking-tight">PIT<span className="text-acento">LANE</span><span className="text-xs not-italic ml-2 text-suave">/ 06</span></Link>
            <div className="flex gap-5 text-sm font-bold"><Link className="hover:text-acento" href="/">Inicio</Link><Link className="hover:text-acento" href="/circuitos">Circuitos</Link></div>
          </nav>
        </header>
        <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-10 md:py-16">{children}</main>
        <footer className="border-t border-borde text-suave text-sm"><div className="max-w-6xl mx-auto px-5 py-6 flex flex-wrap justify-between gap-3"><span>PITLANE · Proyecto académico M6 / U7</span><span>Simulación, no asesoramiento de competición.</span></div></footer>
      </body>
    </html>
  );
}
