"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  Phone,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const trust = [
  "+40 años de experiencia",
  "Atención en todo el Perú",
  "Respuesta en 24 horas",
];

export default function Hero() {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-2 lg:items-center lg:py-24">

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
            Contabilidad clara y sin complicaciones para tu empresa
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Gestionamos tu contabilidad, declaraciones SUNAT, SIRE, planillas
            y facturación electrónica para que puedas enfocarte en hacer
            crecer tu negocio.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="https://wa.me/51960621456"
              target="_blank"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Phone size={18} />
              Solicitar asesoría
            </Link>

            <Link
              href="/calculadoras"
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <Calculator size={18} />
              Herramientas gratuitas
              <ArrowRight size={18} />
            </Link>
          </div>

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

        {/* Dashboard de muestra */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:justify-self-end"
        >
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Resumen del mes
                </h3>
                <p className="text-sm text-slate-500">
                  Dashboard KontApp
                </p>
              </div>

              <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                En línea
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DashboardCard
                icon={<Receipt size={20} />}
                title="Ventas del mes"
                value="S/ 85,460"
                color="bg-blue-50 text-blue-600"
              />

              <DashboardCard
                icon={<FileSpreadsheet size={20} />}
                title="Compras SIRE"
                value="1,248 docs"
                color="bg-emerald-50 text-emerald-600"
              />

              <DashboardCard
                icon={<Calculator size={20} />}
                title="IGV estimado"
                value="S/ 5,302"
                color="bg-amber-50 text-amber-600"
              />

              <DashboardCard
                icon={<Building2 size={20} />}
                title="Empresas activas"
                value="55"
                color="bg-violet-50 text-violet-600"
              />
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">
                  Estado del sistema
                </span>
                <span className="font-semibold text-emerald-600">
                  Sincronizado
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-full rounded-full bg-emerald-500" />
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DashboardCard({
  icon,
  title,
  value,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4">
      <div className={`inline-flex rounded-lg p-2.5 ${color}`}>
        {icon}
      </div>

      <p className="mt-3 text-xs font-medium text-slate-500">
        {title}
      </p>

      <p className="text-lg font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}
