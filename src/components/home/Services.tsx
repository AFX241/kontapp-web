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
  },
  {
    title: "SIRE",
    description:
      "Gestión de compras y ventas electrónicas con revisión y validación de comprobantes.",
    icon: FileSpreadsheet,
    href: "/servicios/sire",
  },
  {
    title: "Constitución de Empresas",
    description:
      "Te acompañamos desde la creación de tu empresa hasta el inicio de actividades.",
    icon: Building2,
    href: "/servicios/constitucion",
  },
  {
    title: "Planillas",
    description:
      "PLAME, AFP, CTS, gratificaciones, vacaciones y liquidaciones.",
    icon: Users,
    href: "/servicios/planillas",
  },
  {
    title: "Asesoría Tributaria",
    description:
      "Optimiza tu carga tributaria y evita contingencias frente a SUNAT.",
    icon: Landmark,
    href: "/servicios/tributaria",
  },
  {
    title: "Herramientas Contables",
    description:
      "Calculadoras gratuitas para IGV, Quinta Categoría, CTS, Gratificaciones y más.",
    icon: Calculator,
    href: "/calculadoras",
  },
];

export default function Services() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Nuestros Servicios
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">

            Todo lo que tu empresa necesita
            para mantenerse al día.

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Desde declaraciones mensuales hasta asesoría tributaria,
            KontApp combina experiencia contable con herramientas digitales.

          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .1 }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
              >

                <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-blue-600">

                  <Icon size={34} />

                </div>

                <h3 className="text-2xl font-bold text-slate-900">

                  {service.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-600">

                  {service.description}

                </p>

                <Link
                  href={service.href}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 transition group-hover:gap-4"
                >
                  Más información

                  <ArrowRight size={18} />

                </Link>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}