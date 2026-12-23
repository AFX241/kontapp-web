import WhatsApp, { ServiceContact } from "@/components/WhatsApp";
import {
  Building2,
  CheckCircle2,
  FilePlus2,
  BadgeCheck,
  Building,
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
    <div className="wrap-anywhere">

      <section className="border-b border-slate-200 bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <Building2
            className="text-blue-600"
            size={58}
          />

          <h1 className="mt-8 text-3xl sm:text-6xl font-black text-slate-900">
            Constitución de Empresas
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            Te acompañamos desde la idea de negocio hasta que tu empresa
            quede formalmente constituida.
          </p>
          <ServiceContact topic="constitucion" />

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-3xl sm:text-4xl font-black">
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
            text="Comparamos tipos de empresa."
          />

          <Card
            icon={<Building />}
            title="Formalización"
            text="Revisa los pasos para iniciar actividades."
          />

        </div>

      </section>

      <section className="py-24">

        <div className="mx-auto max-w-5xl rounded-[40px] bg-blue-600 p-5 sm:p-14 text-center text-white">

          <h2 className="text-3xl sm:text-5xl font-black">
            Formaliza tu negocio
          </h2>

          <div className="mt-10"><WhatsApp placement="cierre" topic="constitucion" /></div>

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
      <div className="mb-6 text-blue-600">{icon}</div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-4 text-slate-600">{text}</p>
    </div>
  );
}