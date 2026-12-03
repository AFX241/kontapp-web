"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const trust = [
  "Diagnóstico sin costo",
  "Respuesta en 24 horas",
  "Atención en todo el Perú",
];

const checklist = [
  "Declaraciones IGV y PDT al día",
  "Compras y ventas SIRE validadas",
  "Planillas y PLAME sin observaciones",
  "Renta anual y obligaciones SUNAT",
];

export default function Hero() {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-10 lg:grid-cols-2 lg:items-start lg:gap-12 lg:pb-20 lg:pt-12">

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
            <ShieldCheck size={16} />
            Especialistas en SUNAT · SIRE · Facturación electrónica
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Tu contabilidad al día con SUNAT,{" "}
            <span className="text-blue-600">sin complicaciones</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Para PYMES y emprendedores en Perú. Nos encargamos de tus
            declaraciones, SIRE, planillas y facturación electrónica para que
            evites multas y te enfoques en vender.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="https://wa.me/51960621456?text=Hola,%20quiero%20mi%20diagnóstico%20gratuito."
              target="_blank"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Phone size={18} />
              Agendar diagnóstico gratis
            </Link>

            <Link
              href="/calculadoras"
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <Calculator size={18} />
              Calculadoras gratuitas
              <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Sin costo · Sin compromiso · Respuesta en menos de 24 horas
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {trust.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm text-slate-600"
              >
                <CheckCircle2 size={18} className="text-emerald-500" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Tarjeta de diagnóstico */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:justify-self-end"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Diagnóstico gratuito
              </span>
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              ¿Tu empresa está al día con SUNAT?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Revisamos tu situación tributaria y te decimos exactamente qué
              regularizar antes de que llegue una multa.
            </p>

            <ul className="mt-5 space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-500"
                  />
                  <span className="text-sm text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-600">
              <Clock3 size={16} className="shrink-0 text-slate-400" />
              Revisión en menos de 24 horas, sin costo y sin compromiso.
            </div>

            <Link
              href="https://wa.me/51960621456?text=Hola,%20quiero%20mi%20diagnóstico%20gratuito."
              target="_blank"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-700"
            >
              <Phone size={18} />
              Agendar por WhatsApp
            </Link>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <MapPin size={14} />
              Atendemos empresas de todo el Perú
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
