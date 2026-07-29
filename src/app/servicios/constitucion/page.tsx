import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  FilePlus2,
  BadgeCheck,
  Building,
  ArrowRight,
} from "lucide-react";

const pasos = [
  "Reserva de nombre",
  "Minuta de constitución",
  "Escritura Pública",
  "Inscripción en SUNARP",
  "Obtención del RUC",
  "Clave SOL",
  "Libros societarios",
  "Inicio de actividades",
];

export default function ConstitucionEmpresasPage() {
  return (
    <main>

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">

        <div className="mx-auto max-w-7xl px-6">

          <Building2
            className="text-cyan-300"
            size={58}
          />

          <h1 className="mt-8 text-6xl font-black text-white">
            Constitución de Empresas
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Te acompañamos desde la idea de negocio hasta que tu empresa
            quede formalmente constituida.
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-4xl font-black">
          Nuestro proceso
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {pasos.map((paso) => (

            <div
              key={paso}
              className="flex items-center gap-4 rounded-2xl border p-6"
            >

              <CheckCircle2 className="text-green-500" />

              {paso}

            </div>

          ))}

        </div>

      </section>

      <section className="bg-slate-50 py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">

          <Card
            icon={<FilePlus2 />}
            title="Proceso Completo"
            text="Nos encargamos de toda la documentación."
          />

          <Card
            icon={<BadgeCheck />}
            title="Asesoría"
            text="Elegimos el mejor tipo de empresa."
          />

          <Card
            icon={<Building />}
            title="Formalización"
            text="Empieza a operar rápidamente."
          />

        </div>

      </section>

      <section className="py-24">

        <div className="mx-auto max-w-5xl rounded-[40px] bg-gradient-to-r from-blue-600 to-cyan-500 p-14 text-center text-white">

          <h2 className="text-5xl font-black">
            Formaliza tu negocio
          </h2>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center rounded-2xl bg-white px-8 py-4 font-bold text-blue-700"
          >
            Empezar ahora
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
      <p className="mt-4 text-slate-600">{text}</p>
    </div>
  );
}