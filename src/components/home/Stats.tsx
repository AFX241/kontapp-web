"use client";

import { Building2, BriefcaseBusiness, ShieldCheck, FileText } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: Building2,
    value: "Pymes",
    title: "Servicios contables",
    description: "Brindando servicios contables y tributarios.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: BriefcaseBusiness,
    value: "Asesoría",
    title: "Atención personalizada",
    description: "Cada empresa recibe asesoría según su necesidad.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: ShieldCheck,
    value: "SUNAT",
    title: "Tributos",
    description: "Experiencia en SIRE, declaraciones y fiscalización.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: FileText,
    value: "Informes",
    title: "Reportes financieros",
    description: "Estados financieros claros para tomar decisiones a tiempo.",
    color: "bg-violet-50 text-violet-600",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            ¿Por qué elegir KontApp?
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Contabilidad con tecnología
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Combinamos experiencia contable con herramientas digitales para
            ayudarte a ahorrar tiempo y tomar mejores decisiones.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`mb-5 inline-flex rounded-xl p-3 ${item.color}`}>
                  <Icon size={24} />
                </div>

                <h3 className="text-3xl font-extrabold text-slate-900">
                  {item.value}
                </h3>

                <h4 className="mt-2 text-lg font-semibold text-slate-800">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
