import WhatsApp, { ServiceContact } from "@/components/WhatsApp";
import {
  Landmark,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  FileSpreadsheet,
} from "lucide-react";

export default function DeclaracionesPage() {
  return (
    <div className="wrap-anywhere">
      {/* HERO */}

      <section className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="flex flex-wrap items-center gap-5">

            <div className="rounded-3xl bg-blue-50 p-5">
              <Landmark
                size={44}
                className="text-blue-600"
              />
            </div>

            <div>

              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
                Servicio Tributario
              </span>

              <h1 className="mt-5 text-3xl sm:text-6xl font-black text-slate-900">
                Declaraciones Mensuales
              </h1>

            </div>

          </div>

          <p className="mt-10 max-w-3xl text-xl leading-9 text-slate-600">
            Nos encargamos de preparar y presentar tus declaraciones tributarias ante SUNAT.
          </p>
          <ServiceContact topic="declaraciones" />

        </div>
      </section>

      {/* SERVICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-3xl sm:text-4xl font-black">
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
            title="Cronograma SUNAT"
            text="Revisamos las fechas de vencimiento."
          />

          <Card
            icon={<ShieldCheck size={36} />}
            title="Cumplimiento SUNAT"
            text="Revisamos posibles contingencias."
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

        <div className="mx-auto max-w-5xl rounded-[36px] bg-blue-600 p-5 sm:p-14 text-center text-white">

          <h2 className="text-3xl sm:text-5xl font-black">
            Deja tus declaraciones en manos expertas
          </h2>

          <p className="mt-6 text-xl text-blue-100">
            Nosotros nos encargamos de cumplir con SUNAT mientras tú haces crecer tu empresa.
          </p>

          <div className="mt-10"><WhatsApp placement="cierre" topic="declaraciones" /></div>

        </div>

      </section>

    </div>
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