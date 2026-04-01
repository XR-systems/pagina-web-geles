import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import ProductGrid from "@/src/components/ProductGrid";
import Benefits from "@/src/components/Benefits";
import HowToUse from "@/src/components/HowToUse";
import Testimonials from "@/src/components/Testimonials";
import FAQ from "@/src/components/FAQ";
import FloatingWhatsApp from "@/src/components/FloatingWhatsApp";
import { waUrl } from "@/src/lib/constants";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <Benefits />
        <HowToUse />
        <Testimonials />
        <FAQ />

        {/* Footer CTA */}
        <section className="py-24 bg-zinc-900 text-center px-6 border-t border-zinc-800">
          <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-400 mb-6">
            ¿Listo para rendir más?
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight mb-8">
            Tu próxima marca personal{" "}
            <span className="font-bold">empieza aquí.</span>
          </h2>
          <a
            href={waUrl("Hola, quiero pedir geles VeloGel")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-400 text-zinc-950 px-10 py-4 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-emerald-300 transition-colors duration-200"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Pedir por WhatsApp
          </a>
        </section>

        {/* Footer */}
        <footer className="bg-zinc-950 border-t border-zinc-900 py-10 px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-7 h-7 bg-emerald-400 rounded-sm flex items-center justify-center">
              <svg className="w-4 h-4 text-zinc-950" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z" />
              </svg>
            </div>
            <span className="text-white text-xs font-bold tracking-[0.35em] uppercase">
              VeloGel
            </span>
          </div>
          <p className="text-zinc-600 text-xs tracking-wide">
            © {new Date().getFullYear()} VeloGel. Geles Energéticos para Corredores.
          </p>
        </footer>
      </main>
      <FloatingWhatsApp />
    </>
  );
}
