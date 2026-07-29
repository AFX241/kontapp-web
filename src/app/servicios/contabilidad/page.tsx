import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  FileText,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

export default function ContabilidadPage() {
  return (
    <main>
      {/* HERO */}

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">

        <div className="mx-auto max-w-7xl px-6">

          <div className="flex items-center gap-5">

            <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">

              <Building2
                className="text-cyan-300"
                size={46}
              />

            </div>

            <div>

              <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
                Servicio Contable
              </span>

              <h1 className="mt-5 text-6xl font-black text-white">
                Contabilidad Integral
              </h1>

            </div>

          </div>

          <p className="mt-10 max-w-3xl text-xl leading-9 text-slate-300">
            Gestionamos la contabilidad de tu empresa para que cumplas con SUNAT
            y puedas tomar mejores decisiones financieras.
          </p>

        </div>

      </section>

      {/* DESCRIPCIÓN */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-16 lg:grid-cols-2">

          <div>

            <h2 className="text-4xl font-black">
              Nos encargamos de tu contabilidad
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600">

              Registramos todas las operaciones contables de tu empresa,
              elaboramos estados financieros y garantizamos el cumplimiento
              oportuno de tus obligaciones tributarias.

            </p>

          </div>

          <div className="rounded-3xl border bg-white p-10 shadow">

            <h3 className="text-2xl font-bold">
              Incluye
            </h3>

            <div className="mt-8 space-y-5">

              {[
                "Registro de compras y ventas",
                "Conciliaciones bancarias",
                "Estados financieros",
                "Libros electrónicos",
                "Asesoría permanente",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
                >

                  <CheckCircle2 className="text-green-500" />

                  <span>{item}</span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* BENEFICIOS */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">

          <BenefitCard
            icon={<FileText size={38} />}
            title="Información confiable"
            text="Estados financieros claros para tomar mejores decisiones."
          />

          <BenefitCard
            icon={<BarChart3 size={38} />}
            title="Mayor control"
            text="Seguimiento constante de ingresos, gastos y resultados."
          />

          <BenefitCard
            icon={<ShieldCheck size={38} />}
            title="Cumplimiento SUNAT"
            text="Evita multas y contingencias tributarias."
          />

        </div>

      </section>

      {/* CTA */}

      <section className="py-28">

        <div className="mx-auto max-w-5xl rounded-[36px] bg-gradient-to-r from-blue-600 to-cyan-500 p-14 text-center text-white">

          <h2 className="text-5xl font-black">
            Deja tu contabilidad en manos de expertos
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-xl text-blue-100">
            Agenda una asesoría gratuita y descubre cómo podemos ayudarte.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 font-bold text-blue-700"
          >
            Solicitar Asesoría

            <ArrowRight size={18} />

          </Link>

        </div>

      </section>

    </main>
  );
}

function BenefitCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-10 shadow-sm">

      <div className="mb-6 text-blue-600">
        {icon}
      </div>

      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-4 leading-8 text-slate-600">
        {text}
      </p>

    </div>
  );
}