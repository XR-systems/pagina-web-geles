const testimonials = [
  {
    quote:
      "Llevaba años buscando un gel que no me cayera pesado en carrera. Con VeloGel Ultra terminé mi primera ultra sin bajones ni molestias estomacales. Ya no salgo sin ellos.",
    name: "Marcos Ibáñez",
    detail: "Corredor de ultratrail — UTMB 2024",
    rating: 5,
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    quote:
      "El Sprint es una locura. Lo tomé en el km 38 de Berlín y sentí que podía volar los últimos 4 km. Bajé de las 3h por primera vez. No voy a correr un maratón sin él.",
    name: "Laura Solano",
    detail: "Maratoniana — Maratón de Berlín 2024",
    rating: 5,
    gradient: "from-rose-400 to-fuchsia-500",
  },
  {
    quote:
      "Como nutricionista deportivo los recomiendo a mis atletas. Fórmula limpia, bien dosificada y con una palatabilidad excelente. De lo mejor que hay en el mercado nacional.",
    name: "Dr. Álvaro Reyes",
    detail: "Nutricionista deportivo — Madrid",
    rating: 5,
    gradient: "from-orange-400 to-amber-500",
  },
  {
    quote:
      "Pedí el pack de 30 para probar y en una semana ya había repetido. El sabor Mango del Classic es adictivo y el subidón es real. Envío rapidísimo también.",
    name: "Sofia Pérez",
    detail: "Triatleta — Ironman 70.3",
    rating: 5,
    gradient: "from-cyan-400 to-blue-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-400 mb-4">
            Corredores Reales
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight">
            Ellos ya{" "}
            <span className="font-bold">corrieron más rápido</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-zinc-950 border border-zinc-800 p-8 flex flex-col gap-6 hover:border-zinc-700 transition-colors duration-300 group"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, s) => (
                  <svg key={s} className="w-4 h-4 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-zinc-300 leading-relaxed italic flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-zinc-800">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-zinc-950 font-bold text-sm shrink-0`}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-[11px] text-zinc-600 tracking-wide mt-0.5">{t.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 py-10 border-y border-zinc-800">
          {[
            { icon: "★", label: "4.9/5 valoración media" },
            { icon: "✓", label: "+2.000 pedidos entregados" },
            { icon: "↻", label: "82% repiten compra" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="text-emerald-400 text-lg">{item.icon}</span>
              <span className="text-zinc-400 text-sm tracking-wide">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
