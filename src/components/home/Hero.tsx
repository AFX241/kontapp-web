"use client";

import Link from "next/link";
import { ArrowRight, Calculator, Phone, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import HeroIllustration from "./HeroIllustration";

const industries = [
  "Restaurantes",
  "Comercios",
  "Constructoras",
  "Servicios profesionales",
  "Emprendedores",
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-12 lg:pb-16 lg:pt-16">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
              <ShieldCheck size={16} />
              Especialistas en SUNAT · SIRE · Facturación electrónica
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Tu contabilidad al día con SUNAT,{" "}
              <span className="text-blue-600">sin complicaciones</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600 lg:mx-0">
              Para PYMES y emprendedores en Perú. Nos encargamos de tus
              declaraciones, SIRE, planillas y facturación electrónica para que
              evites multas y te enfoques en vender.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="https://wa.me/51960621456?text=Hola,%20quiero%20mi%20diagnóstico%20gratuito."
                target="_blank"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Phone size={18} />
                Agendar diagnóstico gratis
              </Link>

              <Link
                href="/calculadoras"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Calculator size={18} />
                Calculadoras gratuitas
                <ArrowRight size={18} />
              </Link>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Sin costo · Sin compromiso · Respuesta en menos de 24 horas
            </p>
          </motion.div>

          {/* Ilustración */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden justify-self-end lg:block"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full max-w-lg"
            >
              <HeroIllustration />
            </motion.div>
          </motion.div>
        </div>

        {/* Franja de industrias */}
        <div className="mt-12 border-t border-slate-100 pt-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Atendemos a
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {industries.map((item, index) => (
              <span key={item} className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-600">
                  {item}
                </span>

                {index < industries.length - 1 && (
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
