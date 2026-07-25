import { Search, Calculator, ArrowRight } from "lucide-react";

interface HeroProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function Hero({
  search,
  onSearchChange,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 px-8 py-16 text-white shadow-xl">

      <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative grid items-center gap-10 lg:grid-cols-2">

        {/* Texto */}
        <div>

          <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
            Plataforma Contable 2026
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight lg:text-6xl">
            Todo lo que un contador necesita
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
            Calculadoras tributarias, laborales y herramientas para
            automatizar tu trabajo diario en un solo lugar.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:scale-105">
              Explorar herramientas
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10">
              Contactar asesor
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

        {/* Lado derecho */}
        <div>

          <div className="rounded-3xl bg-white p-8 shadow-2xl">

            <div className="relative">

              <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar herramienta..."
                className="w-full rounded-xl border border-slate-300 py-4 pl-12 pr-4 text-slate-700 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600"
              />

            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">

              <div className="rounded-2xl bg-slate-100 p-5 text-center">

                <Calculator className="mx-auto mb-3 text-blue-600" />

                <h3 className="text-3xl font-bold text-slate-800">
                  6
                </h3>

                <p className="text-slate-500">
                  Herramientas
                </p>

              </div>

              <div className="rounded-2xl bg-slate-100 p-5 text-center">

                <Calculator className="mx-auto mb-3 text-green-600" />

                <h3 className="text-3xl font-bold text-slate-800">
                  2026
                </h3>

                <p className="text-slate-500">
                  Actualizado
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}