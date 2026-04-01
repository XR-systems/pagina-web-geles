"use client";

import { useState } from "react";
import { products } from "@/src/data/products";
import { waUrl } from "@/src/lib/constants";

export default function ProductGrid() {
  return (
    <section id="productos" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-400 mb-4">
            Nuestra Gama
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight">
            Elige tu{" "}
            <span className="font-bold">combustible</span>
          </h2>
          <p className="text-zinc-500 text-sm mt-4 max-w-md mx-auto">
            Cada fórmula está diseñada para un tipo de esfuerzo distinto. Encuentra el tuyo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pack Entrenamiento Banner */}
        <div className="mt-10 border border-emerald-400/20 bg-emerald-400/5 p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-emerald-400 mb-2">Oferta Especial</p>
            <h3 className="text-2xl font-light text-white tracking-tight">
              Pack Entrenamiento — <span className="font-bold">30 geles mixtos</span>
            </h3>
            <p className="text-zinc-500 text-sm mt-2">
              10 Classic + 10 Ultra + 10 Sprint. El kit completo para cualquier semana de entrenamiento.
            </p>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-3xl font-bold text-white mb-1">€69</div>
            <div className="text-zinc-500 text-xs mb-4 line-through">€84</div>
            <a
              href={waUrl("Hola, quiero el Pack Entrenamiento de 30 geles VeloGel")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-400 text-zinc-950 px-8 py-3 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-emerald-300 transition-colors"
            >
              Pedir Pack
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const [selectedPack, setSelectedPack] = useState(0);
  const pack = product.packs[selectedPack];

  return (
    <div className="bg-zinc-900 border border-zinc-800 flex flex-col group hover:border-zinc-700 transition-colors duration-300">
      {/* Gel visual */}
      <div className={`relative h-56 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        {/* Gel shape */}
        <div className="relative flex items-center justify-center gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-10 h-20 bg-white/20 rounded-full backdrop-blur-sm border border-white/30 shadow-xl transition-transform duration-500 ${
                i === 1 ? "scale-110 group-hover:scale-125" : "scale-95 group-hover:scale-105"
              }`}
              style={{ transform: `rotate(${(i - 1) * 8}deg) translateY(${i === 1 ? -4 : 4}px)` }}
            />
          ))}
        </div>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 right-3 bg-zinc-950/80 text-white text-[9px] font-bold tracking-[0.3em] uppercase px-2.5 py-1.5">
            {product.badge}
          </div>
        )}

        <div className="absolute top-3 left-3 bg-zinc-950/60 text-white text-[9px] font-medium tracking-[0.2em] uppercase px-2 py-1">
          {product.category}
        </div>

        {/* Shine overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white tracking-tight">{product.name}</h3>
          <p className="text-sm text-zinc-500 leading-relaxed mt-2">{product.description}</p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2">
          {product.specs.map((spec) => (
            <div key={spec.label} className="bg-zinc-950 px-3 py-2">
              <div className="text-[9px] tracking-[0.3em] uppercase text-zinc-600">{spec.label}</div>
              <div className="text-sm font-semibold text-white mt-0.5">{spec.value}</div>
            </div>
          ))}
        </div>

        {/* Sabores */}
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-600 mb-2">Sabores</p>
          <div className="flex gap-2 flex-wrap">
            {product.flavors.map((flavor) => (
              <span
                key={flavor}
                className="text-xs text-zinc-400 border border-zinc-700 px-2.5 py-1 tracking-wide"
              >
                {flavor}
              </span>
            ))}
          </div>
        </div>

        {/* Packs */}
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-600 mb-2">Cantidad</p>
          <div className="flex gap-2">
            {product.packs.map((p, i) => (
              <button
                key={p.label}
                onClick={() => setSelectedPack(i)}
                className={`flex-1 py-2 text-xs font-medium tracking-wide transition-colors border ${
                  selectedPack === i
                    ? "bg-emerald-400 text-zinc-950 border-emerald-400"
                    : "bg-transparent text-zinc-400 border-zinc-700 hover:border-zinc-500"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          {pack.saving && (
            <p className="text-[10px] text-emerald-400 mt-1.5 tracking-wide">{pack.saving}</p>
          )}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-zinc-800">
          <div>
            <span className="text-2xl font-bold text-white">€{pack.price.toFixed(2)}</span>
            {pack.qty > 1 && (
              <span className="text-zinc-600 text-xs ml-2">
                (€{(pack.price / pack.qty).toFixed(2)}/ud)
              </span>
            )}
          </div>
          <a
            href={waUrl(
              `Hola, quiero pedir ${pack.qty} ${product.name} (${pack.label}) por €${pack.price.toFixed(2)}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-zinc-950 px-5 py-2.5 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-zinc-100 transition-colors"
          >
            Pedir
          </a>
        </div>
      </div>
    </div>
  );
}
