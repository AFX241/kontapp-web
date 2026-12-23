import WhatsApp, { ServiceContact } from "@/components/WhatsApp";
import {
  Users,
  CheckCircle2,
  Briefcase,
  CalendarClock,
  FileCheck,
} from "lucide-react";

export default function PlanillasPage() {
  const servicios = [
    "Registro y actualización del T-Registro",
    "Elaboración de planillas mensuales",
    "PLAME",
    "AFP NET y ONP",
    "CTS",
    "Gratificaciones",
    "Vacaciones",
    "Liquidaciones de beneficios sociales",
    "Certificados de trabajo",
    "Boletas de pago electrónicas",
  ];

  return (
    <div className="wrap-anywhere">
      <section className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Users className="text-blue-600" size={56} />
          <h1 className="mt-6 text-3xl sm:text-6xl font-black text-slate-900">
            Gestión de Planillas
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            Administramos la nómina de tus trabajadores y revisamos las obligaciones laborales y tributarias.
          </p>
          <ServiceContact topic="planillas" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-3xl sm:text-4xl font-black">
          Nuestros servicios
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">

          {servicios.map((item) => (
            <div
              key={item}
              className="flex items-center gap-4 rounded-2xl border p-6"
            >
              <CheckCircle2 className="text-green-500" />
              {item}
            </div>
          ))}

        </div>

      </section>

      <section className="bg-slate-50 py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">

          <Benefit icon={<Briefcase />} title="Cumplimiento Laboral" />

          <Benefit icon={<CalendarClock />} title="Cronograma de presentación" />

          <Benefit icon={<FileCheck />} title="Documentación laboral" />

        </div>

      </section>

      <CTA />
    </div>
  );
}

import { ReactNode } from "react";

interface BenefitProps {
  icon: ReactNode;
  title: string;
}

function Benefit({ icon, title }: BenefitProps) {
  return (
    <div className="rounded-3xl bg-white p-10 shadow-sm">
      <div className="mb-5 text-blue-600">{icon}</div>
      <h3 className="text-2xl font-bold">{title}</h3>
    </div>
  );
}

function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl rounded-[36px] bg-blue-600 p-5 sm:p-14 text-center text-white">
        <h2 className="text-3xl sm:text-5xl font-black">
          Optimiza la gestión de tu personal
        </h2>

        <div className="mt-10"><WhatsApp placement="cierre" topic="planillas" /></div>
      </div>
    </section>
  );
}