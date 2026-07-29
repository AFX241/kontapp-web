import Link from "next/link";
import {
  Scale,
  ShieldCheck,
  SearchCheck,
  Landmark,
  FileWarning,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const servicios = [
  "Planeamiento Tributario",
  "Consultoría Permanente",
  "Fiscalizaciones SUNAT",
  "Reclamos y Apelaciones",
  "Fraccionamientos",
  "Devoluciones de Impuestos",
  "Análisis Tributario",
  "Optimización Fiscal",
];

export default function AsesoriaTributariaPage() {
  return (
    <main>
      {/* HERO */}

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">

        <div className="mx-auto max-w-7xl px-6">

          <Scale
            size={58}
            className="text-cyan-300"
          />

          <h1 className="mt-8 text-6xl font-black text-white">
            Asesoría Tributaria
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Brindamos asesoría especializada para que tu empresa cumpla con
            la normativa tributaria y optimice su carga fiscal.
          </p>

        </div>

      </section>

      {/* SERVICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-4xl font-black">
          ¿Qué ofrecemos?
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {servicios.map((item) => (

            <div
              key={item}
              className="flex items-center gap-4 rounded-2xl border p-6 shadow-sm"
            >

              <CheckCircle2 className="text-green-500" />

              {item}

            </div>

          ))}

        </div>

      </section>

      {/* BENEFICIOS */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-4">

          <Card
            icon={<ShieldCheck />}
            title="Cumplimiento"
            text="Evita sanciones y multas."
          />

          <Card
            icon={<SearchCheck />}
            title="Prevención"
            text="Detectamos riesgos antes de SUNAT."
          />

          <Card
            icon={<Landmark />}
            title="Planeamiento"
            text="Reduce la carga tributaria legalmente."
          />

          <Card
            icon={<FileWarning />}
            title="Defensa"
            text="Te acompañamos en fiscalizaciones."
          />

        </div>

      </section>

      {/* CTA */}

      <section className="py-28">

        <div className="mx-auto max-w-5xl rounded-[40px] bg-gradient-to-r from-blue-600 to-cyan-500 p-14 text-center text-white">

          <h2 className="text-5xl font-black">
            Protege tu empresa frente a SUNAT
          </h2>

          <p className="mt-6 text-xl text-blue-100">
            Nuestro equipo está listo para asesorarte.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center rounded-2xl bg-white px-8 py-4 font-bold text-blue-700"
          >
            Solicitar Asesoría
            <ArrowRight className="ml-2" />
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
      <div className="mb-6 text-blue-600">{icon}</div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-4 leading-8 text-slate-600">{text}</p>
    </div>
  );
}