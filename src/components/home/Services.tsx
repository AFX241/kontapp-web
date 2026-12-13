"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  FileSpreadsheet,
  Building2,
  ReceiptText,
  Landmark,
  Users,
} from "lucide-react";

const services = [
  {
    title: "Declaraciones Mensuales",
    description:
      "IGV, Renta, PDT, PLE y cumplimiento oportuno de tus obligaciones tributarias.",
    icon: ReceiptText,
    href: "/servicios/declaraciones",
    color: "bg-blue-50 text-teal-700",
  },
  {
    title: "SIRE",
    description:
      "Gestión de compras y ventas electrónicas con revisión y validación de comprobantes.",
    icon: FileSpreadsheet,
    href: "/servicios/sire",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Constitución de Empresas",
    description:
      "Te acompañamos desde la creación de tu empresa hasta el inicio de actividades.",
    icon: Building2,
    href: "/servicios/constitucion",
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Planillas",
    description:
      "PLAME, AFP, CTS, gratificaciones, vacaciones y liquidaciones.",
    icon: Users,
    href: "/servicios/planillas",
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Asesoría Tributaria",
    description:
      "Optimiza tu carga tributaria y evita contingencias frente a SUNAT.",
    icon: Landmark,
    href: "/servicios/tributaria",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Herramientas Contables",
    description:
      "Calculadoras gratuitas para IGV, Quinta Categoría, CTS, Gratificaciones y más.",
    icon: Calculator,
    href: "/calculadoras",
    color: "bg-rose-50 text-rose-600",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
            Nuestros Servicios
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Servicios contables para tu empresa
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Desde declaraciones mensuales hasta asesoría tributaria, KontApp
            combina experiencia contable con herramientas digitales.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div
                  className={`mb-5 inline-flex self-start rounded-xl p-3.5 ${service.color}`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition group-hover:gap-3"
                >
                  Más información
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
