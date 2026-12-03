"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  CalendarDays,
} from "lucide-react";

const benefits = [
  "Primera asesoría gratuita",
  "Especialistas en SUNAT y SIRE",
  "Atención para empresas y emprendedores",
  "Respuesta rápida por WhatsApp",
];

export default function CTA() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl bg-blue-600"
        >
          <div className="grid gap-10 p-10 lg:grid-cols-2 lg:p-14">

            <div>
              <span className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white">
                Asesoría profesional
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Deja la contabilidad en manos de especialistas
              </h2>

              <p className="mt-5 text-lg leading-8 text-blue-100">
                Nos encargamos de tus obligaciones tributarias, laborales y
                contables para que puedas concentrarte en hacer crecer tu
                empresa.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="https://wa.me/51960621456?text=Hola,%20quiero%20una%20asesoría%20contable."
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  <Phone size={18} />
                  Hablar por WhatsApp
                </Link>

                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  <CalendarDays size={18} />
                  Solicitar asesoría
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-7">
              <h3 className="text-xl font-bold text-slate-900">
                ¿Qué obtienes?
              </h3>

              <div className="mt-6 space-y-4">
                {benefits.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-emerald-500"
                      size={20}
                    />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Tiempo de respuesta
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-900">
                  Menos de 24 horas
                </p>

                <p className="mt-2 text-sm text-slate-600">
                  Nuestro equipo responderá tu consulta y te orientará sin
                  compromiso.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
