"use client";

import { Building2, BriefcaseBusiness, ShieldCheck, Clock3 } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: Building2,
    value: "+40",
    title: "Años de experiencia",
    description: "Brindando servicios contables y tributarios."
  },
  {
    icon: BriefcaseBusiness,
    value: "100%",
    title: "Atención personalizada",
    description: "Cada empresa recibe asesoría según su necesidad."
  },
  {
    icon: ShieldCheck,
    value: "SUNAT",
    title: "Especialistas",
    description: "Experiencia en SIRE, declaraciones y fiscalización."
  },
  {
    icon: Clock3,
    value: "24h",
    title: "Respuesta rápida",
    description: "Atendemos consultas en el menor tiempo posible."
  }
];

export default function Stats() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            ¿Por qué elegir KontApp?
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Contabilidad con tecnología
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Combinamos experiencia contable con herramientas digitales
            para ayudarte a ahorrar tiempo y tomar mejores decisiones.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-blue-100 p-4 text-blue-600">
                  <Icon size={28} />
                </div>

                <h3 className="text-4xl font-extrabold text-slate-900">
                  {item.value}
                </h3>

                <h4 className="mt-3 text-xl font-semibold text-slate-800">
                  {item.title}
                </h4>

                <p className="mt-4 leading-7 text-slate-600">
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