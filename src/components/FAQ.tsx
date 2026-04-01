"use client";

import { useState } from "react";

const faqs = [
  {
    q: "¿Cuánto tarda el envío?",
    a: "Procesamos los pedidos en 1–2 días hábiles. Los envíos nacionales llegan en 2–4 días hábiles desde el despacho. También ofrecemos envío express 24h — escríbenos por WhatsApp para solicitarlo.",
  },
  {
    q: "¿Puedo tomar varios geles en el mismo entrenamiento?",
    a: "Sí. Para entrenamientos o carreras de larga distancia lo habitual es tomar 1 gel cada 45 minutos. Para el VeloGel Sprint (100 mg de cafeína) recomendamos un máximo de 2 al día y evitar tomarlos después de las 16h si eres sensible a la cafeína.",
  },
  {
    q: "¿Los geles tienen gluten o lactosa?",
    a: "Todos nuestros geles son libres de gluten y lactosa. Son también aptos para dietas veganas. Si tienes alguna alergia específica, consúltanos antes de pedir y te informamos con detalle de la composición completa.",
  },
  {
    q: "¿Qué diferencia hay entre el Classic, el Ultra y el Sprint?",
    a: "El Classic es el gel polivalente para rodajes y medias maratones (50 mg cafeína, 25 g carbohidratos). El Ultra no tiene cafeína y tiene más carbohidratos (32 g) para esfuerzos de más de 3 horas. El Sprint tiene 100 mg de cafeína y absorción ultrarápida para momentos clave de alta intensidad.",
  },
  {
    q: "¿Es necesario tomar el gel con agua?",
    a: "En distancias cortas e intensidad alta, se puede tomar sin agua. En distancias largas recomendamos acompañar cada gel con 100–150 ml de agua para optimizar la absorción de carbohidratos y evitar molestias gastrointestinales.",
  },
  {
    q: "¿Puedo pedir un pack personalizado con mezcla de sabores?",
    a: "¡Claro! Escríbenos por WhatsApp indicando qué geles y sabores quieres y te preparamos un pack a medida. Para pedidos de más de 24 unidades también tenemos precios especiales.",
  },
  {
    q: "¿Qué pasa si mi pedido llega en mal estado?",
    a: "Garantizamos el 100% de satisfacción. Si recibes un producto dañado o incorrecto, contáctanos por WhatsApp en las 48h siguientes con una foto y lo reponemos o reembolsamos sin ningún coste adicional.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <section id="faq" className="py-24 bg-zinc-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-400 mb-4">
            Preguntas Frecuentes
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight">
            ¿Tienes dudas?
          </h2>
        </div>

        <div className="divide-y divide-zinc-800">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 py-6 text-left group"
              >
                <span
                  className={`text-sm font-medium tracking-tight transition-colors duration-200 ${
                    openIndex === i ? "text-white" : "text-zinc-400 group-hover:text-white"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-45" : "rotate-0"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 transition-colors ${openIndex === i ? "text-emerald-400" : "text-zinc-600"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === i ? "max-h-48 pb-6" : "max-h-0"
                }`}
              >
                <p className="text-sm text-zinc-500 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
