// Catálogo educativo: coordenadas aproximadas y distancias de referencia.
export const circuitos = [
  { slug: 'monza', nombre: 'Monza', pais: 'Italia', longitud: 5.793, vueltas: 53, lat: 45.62, lon: 9.28, tipo: 'Alta velocidad', color: '#f87171', trazado: 'M 25 72 L 110 72 L 125 61 L 118 48 L 82 48 L 70 30 Q 65 15 85 12 L 151 12 Q 174 15 165 38 L 143 63 Q 134 88 109 88 L 35 88 Q 16 88 25 72 Z', descripcion: 'Rectas largas, frenadas intensas y chicanes. Un circuito para buscar velocidad punta.' },
  { slug: 'spa', nombre: 'Spa-Francorchamps', pais: 'Bélgica', longitud: 7.004, vueltas: 44, lat: 50.44, lon: 5.97, tipo: 'Técnico', color: '#60a5fa', trazado: 'M 20 78 L 50 78 L 59 64 L 46 49 L 71 26 L 130 10 L 166 32 L 137 43 L 151 64 L 112 83 L 78 72 L 64 91 L 20 91 Z', descripcion: 'Cambios de elevación, curvas rápidas y condiciones meteorológicas que pueden variar mucho.' },
  { slug: 'suzuka', nombre: 'Suzuka', pais: 'Japón', longitud: 5.807, vueltas: 53, lat: 34.84, lon: 136.54, tipo: 'Técnico', color: '#c084fc', trazado: 'M 23 72 Q 10 54 35 45 L 55 38 Q 72 26 85 42 L 108 61 Q 135 80 165 68 Q 183 55 155 32 Q 139 16 120 33 L 72 70 Q 46 95 23 72 Z', descripcion: 'Su configuración en ocho y sus curvas enlazadas premian un pilotaje preciso.' },
  { slug: 'silverstone', nombre: 'Silverstone', pais: 'Reino Unido', longitud: 5.891, vueltas: 52, lat: 52.08, lon: -1.02, tipo: 'Alta velocidad', color: '#34d399', trazado: 'M 20 38 L 79 15 L 121 18 L 163 43 L 145 61 L 117 50 L 100 74 L 72 65 L 59 88 L 25 72 L 42 54 Z', descripcion: 'Curvas de alta velocidad y cambios de dirección que exigen estabilidad aerodinámica.' },
  { slug: 'barcelona', nombre: 'Barcelona-Catalunya', pais: 'España', longitud: 4.657, vueltas: 66, lat: 41.57, lon: 2.26, tipo: 'Equilibrado', color: '#fbbf24', trazado: 'M 20 81 L 145 81 L 166 61 L 145 42 L 117 42 L 120 20 L 85 15 L 68 35 L 85 53 L 60 62 L 42 42 L 21 55 Z', descripcion: 'Combina rectas, curvas lentas y apoyos largos. Una buena referencia para comparar el comportamiento del coche.' },
  { slug: 'monaco', nombre: 'Mónaco', pais: 'Mónaco', longitud: 3.337, vueltas: 78, lat: 43.74, lon: 7.43, tipo: 'Urbano', color: '#fb923c', trazado: 'M 24 78 L 62 78 L 95 56 L 119 61 L 159 32 L 145 16 L 110 30 L 82 18 L 59 28 L 72 46 L 48 52 L 24 42 L 15 61 Z', descripcion: 'Un trazado urbano estrecho donde la precisión y la concentración son fundamentales.' },
];

export function buscarCircuito(slug) {
  return circuitos.find((circuito) => circuito.slug === slug);
}
