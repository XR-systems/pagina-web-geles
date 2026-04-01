const steps = [
  {
    time: "−15 min",
    phase: "Pre-Carrera",
    color: "from-cyan-400 to-blue-500",
    accent: "text-cyan-400",
    borderAccent: "border-cyan-400/30",
    title: "Carga inicial",
    desc: "Toma un VeloGel Classic 15 minutos antes de la salida para elevar los depósitos de glucógeno disponible y arrancar con el tanque lleno.",
    product: "VeloGel Classic",
    tip: "Acompáñalo con 150 ml de agua.",
  },
  {
    time: "Cada 45 min",
    phase: "En Carrera",
    color: "from-emerald-400 to-teal-500",
    accent: "text-emerald-400",
    borderAccent: "border-emerald-400/30",
    title: "Mantenimiento",
    desc: "Cada 45 minutos toma un VeloGel Ultra para reponer carbohidratos y electrolitos sin picos de insulina. Ideal para maratones y ultras.",
    product: "VeloGel Ultra",
    tip: "Funciona mejor sin agua en distancias largas.",
  },
  {
    time: "Últimos 10 km",
    phase: "Final de Carrera",
    color: "from-rose-400 to-fuchsia-500",
    accent: "text-rose-400",
    borderAccent: "border-rose-400/30",
    title: "Explosión final",
    desc: "En la recta final, un VeloGel Sprint te da el pico de cafeína y carbohidratos rápidos que necesitas para dejar todo en la pista.",
    product: "VeloGel Sprint",
    tip: "No tomes más de 2 Sprint al día.",
  },
];

export default function HowToUse() {
  return (
    <section id="como-usar" className="py-24 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-400 mb-4">
            Guía de Uso
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight mb-5">
            El protocolo perfecto
          </h2>
          <p className="text-base text-zinc-400 max-w-sm mx-auto">
            Saca el máximo partido a cada gel con la estrategia de carrera correcta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={step.phase} className={`relative border ${step.borderAccent} bg-zinc-900 p-8 flex flex-col gap-5 group hover:bg-zinc-800 transition-colors duration-300`}>
              {/* Step number */}
              <div className="absolute -top-4 left-8">
                <div className={`w-8 h-8 bg-gradient-to-br ${step.color} flex items-center justify-center text-zinc-950 text-xs font-bold`}>
                  {index + 1}
                </div>
              </div>

              {/* Time badge */}
              <div className="pt-2">
                <span className={`text-[10px] tracking-[0.4em] uppercase font-bold ${step.accent}`}>
                  {step.time}
                </span>
                <h3 className="text-lg font-semibold text-white mt-1">{step.phase}</h3>
              </div>

              {/* Gel visual */}
              <div className={`w-10 h-20 bg-gradient-to-b ${step.color} rounded-full opacity-80 shadow-lg mx-auto`} />

              <div>
                <p className="text-sm font-semibold text-white mb-2">{step.title}</p>
                <p className="text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
                  {step.desc}
                </p>
              </div>

              <div className={`border-t ${step.borderAccent} pt-4 flex items-start gap-3`}>
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 bg-gradient-to-br ${step.color} shrink-0`} />
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-600 mb-0.5">Producto recomendado</p>
                  <p className={`text-sm font-semibold ${step.accent}`}>{step.product}</p>
                  <p className="text-[11px] text-zinc-600 mt-1">{step.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 border border-zinc-800 p-12 sm:p-16 text-center bg-zinc-900">
          <p className="text-2xl sm:text-3xl font-light text-white tracking-tight max-w-lg mx-auto leading-snug">
            Cada kilómetro cuenta.{" "}
            <span className="text-zinc-500">
              Lleva el combustible que te mereces.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
