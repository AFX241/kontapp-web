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

function badgeClasses(badge: string) {
  if (badge === "Gratis") return "bg-emerald-100 text-emerald-700";
  if (badge === "Próximamente") return "bg-slate-200 text-slate-600";
  return "bg-blue-100 text-blue-700";
}

export default function Tools() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <span className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
            Herramientas Gratuitas
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Calculadoras contables
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Realiza cálculos contables, laborales y tributarios en pocos
            segundos, sin registrarte.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {calculators.map((tool, index) => {
            const Icon = tool.icon;

            const cardClasses = tool.available
              ? "group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              : "flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-100 p-7 opacity-75";

            const CardContent = (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Icon size={26} />
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClasses(tool.badge)}`}
                  >
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {tool.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {tool.description}
                </p>

                {tool.available ? (
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-all group-hover:gap-3">
                    Abrir herramienta
                    <ArrowRight size={16} />
                  </span>
                ) : (
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
                    Próximamente
                  </span>
                )}
              </>
            );

            return (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="h-full"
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-600">
            ¿Necesitas otra calculadora o una herramienta para tu rubro?
            La desarrollamos contigo.
          </p>

          <Link
            href="https://wa.me/51960621456?text=Hola,%20necesito%20una%20calculadora%20para%20mi%20empresa."
            target="_blank"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Pedir por WhatsApp
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
