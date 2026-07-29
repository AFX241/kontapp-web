import Link from "next/link";
import {
  Landmark,
  ArrowRight,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  FileSpreadsheet,
} from "lucide-react";

export default function DeclaracionesPage() {
  return (
    <main>
      {/* HERO */}

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">
        <div className="mx-auto max-w-7xl px-6">

          <div className="flex items-center gap-5">

            <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
              <Landmark
                size={44}
                className="text-cyan-300"
              />
            </div>

            <div>

              <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
                Servicio Tributario
              </span>

              <h1 className="mt-5 text-6xl font-black text-white">
                Declaraciones Mensuales
              </h1>

            </div>

          </div>

          <p className="mt-10 max-w-3xl text-xl leading-9 text-slate-300">
            Nos encargamos de presentar correctamente tus obligaciones tributarias ante SUNAT para evitar multas y contingencias.
          </p>

        </div>
      </section>

      {/* SERVICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-4xl font-black">
          ¿Qué realizamos?
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {[
            "Declaración IGV",
            "Renta Mensual",
            "Libros Electrónicos",
            "PLE",
            "PDT",
            "Declaraciones Rectificatorias",
          ].map((item) => (

            <div
              key={item}
              className="rounded-2xl border bg-white p-8 shadow-sm"
            >

              <CheckCircle2 className="mb-5 text-green-500" />

              <h3 className="text-xl font-bold">
                {item}
              </h3>

            </div>

          ))}

        </div>

      </section>

      {/* BENEFICIOS */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">

          <Card
            icon={<Calendar size={36} />}
            title="Presentación Puntual"
            text="Nunca olvides un vencimiento."
          />

          <Card
            icon={<ShieldCheck size={36} />}
            title="Cumplimiento SUNAT"
            text="Reducimos riesgos tributarios."
          />

          <Card
            icon={<FileSpreadsheet size={36} />}
            title="Reportes Mensuales"
            text="Información clara para tu empresa."
          />

        </div>

      </section>

      {/* CTA */}

      <section className="py-28">

        <div className="mx-auto max-w-5xl rounded-[36px] bg-gradient-to-r from-blue-600 to-cyan-500 p-14 text-center text-white">

          <h2 className="text-5xl font-black">
            Deja tus declaraciones en manos expertas
          </h2>

          <p className="mt-6 text-xl text-blue-100">
            Nosotros nos encargamos de cumplir con SUNAT mientras tú haces crecer tu empresa.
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

function Card({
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