const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Energía Instantánea",
    desc: "Fórmula de doble fuente de carbohidratos (glucosa + fructosa) para una absorción máxima y energía disponible en menos de 10 minutos.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Ingredientes Naturales",
    desc: "Sin colorantes artificiales, sin conservantes. Elaborados con extractos naturales y endulzantes de origen vegetal para un rendimiento limpio.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Fórmula Probada",
    desc: "Desarrollado junto a nutricionistas y atletas de élite. Cada lote pasa por controles de calidad rigurosos antes de llegar a tus manos.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: "Fácil de Tomar en Carrera",
    desc: "Textura fluida y sabor suave diseñados para poder tomarse sin agua y sin molestias gastrointestinales, incluso al ritmo de competición.",
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-400 mb-4">
            Por qué VeloGel
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight">
            Diseñado para{" "}
            <span className="font-bold">ganar</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-zinc-900 p-8 flex flex-col gap-6 hover:bg-zinc-800 transition-colors duration-300 group"
            >
              <div className="text-zinc-600 group-hover:text-emerald-400 transition-colors duration-300">
                {b.icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-tight mb-3">
                  {b.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors duration-300">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-3 gap-px bg-zinc-800">
          {[
            { value: "< 10 min", label: "Tiempo de absorción" },
            { value: "97%", label: "Satisfacción clientes" },
            { value: "0 g", label: "Azúcar añadida" },
          ].map((stat) => (
            <div key={stat.label} className="bg-zinc-900 py-10 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-emerald-400 mb-2">{stat.value}</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-zinc-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
