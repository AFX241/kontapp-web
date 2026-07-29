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
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700"
        >

          <div className="grid gap-12 p-10 lg:grid-cols-2 lg:p-16">

            <div>

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white">
                Asesoría Profesional
              </span>

              <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white">

                Deja la contabilidad
                <br />
                en manos de especialistas.

              </h2>

              <p className="mt-6 text-lg leading-8 text-blue-100">

                Nos encargamos de tus obligaciones tributarias,
                laborales y contables para que puedas concentrarte
                en hacer crecer tu empresa.

              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="https://wa.me/51960621456?text=Hola,%20quiero%20una%20asesoría%20contable."
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-blue-700 transition hover:scale-105"
                >
                  <Phone size={20} />
                  Hablar por WhatsApp
                </Link>

                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  <CalendarDays size={20} />
                  Solicitar asesoría
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>

            <div className="rounded-3xl bg-white/10 p-8 backdrop-blur">

              <h3 className="text-2xl font-bold text-white">

                ¿Qué obtienes?

              </h3>

              <div className="mt-8 space-y-5">

                {benefits.map((item) => (

                  <div
                    key={item}
                    className="flex items-start gap-4"
                  >

                    <CheckCircle2
                      className="mt-1 text-green-300"
                      size={22}
                    />

                    <span className="text-lg text-white">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-10 rounded-2xl bg-white p-6">

                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Tiempo de respuesta
                </p>

                <h4 className="mt-2 text-3xl font-bold text-slate-900">
                  Menos de 24 horas
                </h4>

                <p className="mt-3 text-slate-600">
                  Nuestro equipo responderá tu consulta y te orientará sin compromiso.
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}