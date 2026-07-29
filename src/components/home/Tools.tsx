"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calculator,
  ArrowRight,
  Percent,
  Wallet,
  Receipt,
  Landmark,
  Clock3,
  Briefcase,
} from "lucide-react";

const calculators = [
  {
    title: "Calculadora IGV",
    description: "Calcula el IGV, base imponible y total de una operación.",
    href: "/calculadoras/calculadora-igv",
    available: true,
    badge: "Popular",
    icon: Percent,
  },
  {
    title: "Renta de Quinta",
    description: "Calcula la retención de quinta categoría según SUNAT.",
    href: "/calculadoras/quinta-categoria",
    available: true,
    badge: "SUNAT",
    icon: Calculator,
  },
  {
    title: "CTS",
    description:
      "Calcula automáticamente tu Compensación por Tiempo de Servicios.",
    href: "/calculadoras/cts",
    available: true,
    badge: "Gratis",
    icon: Wallet,
  },
  {
    title: "Gratificaciones",
    description:
      "Calcula gratificaciones con bonificación extraordinaria.",
    href: "/calculadoras/gratificaciones",
    available: true,
    badge: "Gratis",
    icon: Receipt,
  },
  {
    title: "Vacaciones",
    description: "Próximamente disponible.",
    href: "#",
    available: false,
    badge: "Próximamente",
    icon: Briefcase,
  },
  {
    title: "Liquidación",
    description: "Calculadora de beneficios sociales al cese del trabajador.",
    href: "#",
    available: false,
    badge: "Próximamente",
    icon: Landmark,
  },
];

export default function Tools() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Herramientas Gratuitas
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Calculadoras Contables
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Utiliza nuestras herramientas gratuitas para realizar cálculos
            contables, laborales y tributarios en pocos segundos.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {calculators.map((tool, index) => {
            const Icon = tool.icon;

            const cardClasses = tool.available
              ? "group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-2 hover:border-blue-600 hover:bg-white hover:shadow-xl"
              : "rounded-3xl border border-slate-200 bg-slate-100 p-8 opacity-70";

            const CardContent = (
              <>
                <div className="mb-6 flex items-center justify-between">
                  <div className="rounded-2xl bg-blue-100 p-4 text-blue-600">
                    <Icon size={30} />
                  </div>

                  <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {tool.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {tool.description}
                </p>

                {tool.available ? (
                  <div className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 transition-all group-hover:gap-4">
                    Abrir herramienta
                    <ArrowRight size={18} />
                  </div>
                ) : (
                  <div className="mt-8 inline-flex items-center gap-2 font-semibold text-slate-400">
                    Próximamente
                  </div>
                )}
              </>
            );

            return (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                {tool.available ? (
                  <Link href={tool.href} className={cardClasses}>
                    {CardContent}
                  </Link>
                ) : (
                  <div className={cardClasses}>{CardContent}</div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-12 text-center text-white">
          <Clock3 className="mx-auto mb-5" size={48} />

          <h3 className="text-3xl font-bold">
            Muy pronto
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-blue-100">
            Estamos desarrollando nuevas herramientas como Liquidación,
            Vacaciones, AFP, Horas Extras, Utilidades, Detracciones,
            Retenciones, Percepciones, Conversor XML a Excel y Procesador
            SIRE.
          </p>
        </div>
      </div>
    </section>
  );
}