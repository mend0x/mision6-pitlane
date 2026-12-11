import Image from 'next/image';

export default function Trazado({ circuito }) {
  return (
    <div className="w-full h-56 my-5 flex items-center justify-center">
      <Image
        src={`/tracks/${circuito.slug}.svg`}
        alt={`Trazado de ${circuito.nombre}`}
        width={500}
        height={500}
        unoptimized
        className="w-full h-full object-contain p-4"
      />
    </div>
  );
}