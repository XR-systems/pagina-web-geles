export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  gradient: string;
  category: string;
  badge?: string;
  flavors: string[];
  specs: { label: string; value: string }[];
  packs: { label: string; qty: number; price: number; saving?: string }[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "VeloGel Classic",
    price: 2.5,
    description:
      "Nuestro gel de entrada perfecta para rodajes y medias maratones. 25 g de carbohidratos de doble fuente y 50 mg de cafeína para mantener el ritmo sin bajones energéticos.",
    gradient: "from-emerald-400 via-teal-400 to-cyan-500",
    category: "Resistencia",
    flavors: ["Mango", "Naranja", "Limón"],
    specs: [
      { label: "Carbohidratos", value: "25 g" },
      { label: "Cafeína", value: "50 mg" },
      { label: "Sodio", value: "55 mg" },
      { label: "Peso", value: "41 g" },
    ],
    packs: [
      { label: "Individual", qty: 1, price: 2.5 },
      { label: "Pack 6", qty: 6, price: 13.5, saving: "Ahorras 15%" },
      { label: "Pack 12", qty: 12, price: 24, saving: "Ahorras 20%" },
    ],
  },
  {
    id: 2,
    name: "VeloGel Ultra",
    price: 2.9,
    description:
      "Diseñado para ultras y maratones completas. Sin cafeína, con 32 g de carbohidratos de liberación progresiva y electrolitos extra para sesiones de más de 3 horas.",
    gradient: "from-orange-400 via-amber-400 to-yellow-300",
    category: "Ultra Distancia",
    badge: "Sin Cafeína",
    flavors: ["Frutos Rojos", "Cola", "Vainilla"],
    specs: [
      { label: "Carbohidratos", value: "32 g" },
      { label: "Cafeína", value: "0 mg" },
      { label: "Sodio", value: "80 mg" },
      { label: "Peso", value: "44 g" },
    ],
    packs: [
      { label: "Individual", qty: 1, price: 2.9 },
      { label: "Pack 6", qty: 6, price: 15.6, saving: "Ahorras 10%" },
      { label: "Pack 12", qty: 12, price: 27.8, saving: "Ahorras 20%" },
    ],
  },
  {
    id: 3,
    name: "VeloGel Sprint",
    price: 3.2,
    description:
      "Máxima carga de cafeína (100 mg) para carreras cortas, competiciones y entrenamientos de alta intensidad. Carbohidratos de absorción ultrarápida para un pico de energía explosivo.",
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    category: "Alta Intensidad",
    badge: "100 mg Cafeína",
    flavors: ["Sandía", "Cereza", "Cítricos"],
    specs: [
      { label: "Carbohidratos", value: "22 g" },
      { label: "Cafeína", value: "100 mg" },
      { label: "Sodio", value: "50 mg" },
      { label: "Peso", value: "40 g" },
    ],
    packs: [
      { label: "Individual", qty: 1, price: 3.2 },
      { label: "Pack 6", qty: 6, price: 17.3, saving: "Ahorras 10%" },
      { label: "Pack 12", qty: 12, price: 30.7, saving: "Ahorras 20%" },
    ],
  },
];
