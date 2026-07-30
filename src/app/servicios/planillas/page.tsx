import Link from "next/link";
import {
  Users,
  ArrowRight,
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
    <main>
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Users className="text-cyan-300" size={56} />
          <h1 className="mt-6 text-6xl font-black text-white">
            Gestión de Planillas
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Administramos la nómina de tus trabajadores cumpliendo toda la
            normativa laboral y tributaria vigente.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-4xl font-black">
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

          <Benefit icon={<CalendarClock />} title="Presentaciones Puntuales" />

          <Benefit icon={<FileCheck />} title="Documentación Completa" />

        </div>

      </section>

      <CTA />
    </main>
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
      <div className="mx-auto max-w-5xl rounded-[36px] bg-gradient-to-r from-blue-600 to-cyan-500 p-14 text-center text-white">
        <h2 className="text-5xl font-black">
          Optimiza la gestión de tu personal
        </h2>

        <Link
          href="/contacto"
          className="mt-10 inline-flex rounded-2xl bg-white px-8 py-4 font-bold text-blue-700"
        >
          Solicitar Asesoría
          <ArrowRight className="ml-2" />
        </Link>
      </div>
    </section>
  );
}