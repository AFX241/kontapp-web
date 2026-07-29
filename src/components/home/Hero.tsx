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

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900">

      {/* Luces de fondo */}

      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 pt-10 pb-24 lg:flex-row">

        {/* ================= TEXTO ================= */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .7 }}
          className="flex-1"
        >

          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur">

            <ShieldCheck size={16} />

            Especialistas en SUNAT • SIRE • Facturación Electrónica

          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white lg:text-6xl">

            Contabilidad inteligente

            <br />

            para empresas

            <span className="text-cyan-300">
              {" "}que quieren crecer.
            </span>

          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">

            Gestionamos tu contabilidad, declaraciones SUNAT,
            SIRE, planillas, estados financieros y facturación
            electrónica para que puedas enfocarte en hacer crecer
            tu negocio.

          </p>

          {/* BOTONES */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="https://wa.me/51960621456"
              target="_blank"
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-slate-900 transition hover:scale-105"
            >
              <Phone size={20} />
              Solicitar asesoría
            </Link>

            <Link
              href="/calculadoras"
              className="flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-white transition hover:bg-white/10"
            >
              <Calculator size={20} />
              Herramientas gratuitas
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* BADGES */}

          <div className="mt-10 flex flex-wrap gap-3">

            <Badge text="+40 años de experiencia" />

            <Badge text="Especialistas SUNAT" />

            <Badge text="Atención en todo el Perú" />

          </div>

        </motion.div>

        {/* ================= DASHBOARD ================= */}

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="mt-20 flex flex-1 justify-center lg:mt-0"
        >

          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/95 p-8 shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur">

            {/* Header */}

            <div className="mb-8 flex items-center justify-between">

              <div>

                <h3 className="text-xl font-bold text-slate-800">
                  Dashboard KontApp
                </h3>

                <p className="text-sm text-slate-500">
                  Resumen financiero
                </p>

              </div>

              <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">

                ● ONLINE

              </span>

            </div>

            {/* KPI */}

            <div className="grid gap-4">

              <DashboardCard
                icon={<Receipt size={22} />}
                title="Ventas del mes"
                value="S/ 85,460"
                color="bg-blue-50"
              />

              <DashboardCard
                icon={<FileSpreadsheet size={22} />}
                title="Compras SIRE"
                value="1,248 documentos"
                color="bg-green-50"
              />

              <DashboardCard
                icon={<Calculator size={22} />}
                title="IGV estimado"
                value="S/ 5,302"
                color="bg-yellow-50"
              />

              <DashboardCard
                icon={<Building2 size={22} />}
                title="Empresas activas"
                value="55"
                color="bg-purple-50"
              />

            </div>

            {/* Estado */}

            <div className="mt-8 rounded-2xl bg-slate-100 p-5">

              <div className="flex items-center justify-between">

                <span className="font-medium text-slate-600">
                  Estado del sistema
                </span>

                <span className="font-bold text-green-600">
                  Sincronizado
                </span>

              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-300">

                <div className="h-full w-full rounded-full bg-green-500"></div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
      <CheckCircle2 size={16} className="text-green-400" />
      {text}
    </div>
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
    <div
      className={`flex items-center justify-between rounded-2xl ${color} p-5 transition hover:scale-[1.02]`}
    >
      <div className="flex items-center gap-4">

        <div className="rounded-xl bg-white p-3 shadow">
          {icon}
        </div>

        <div>

          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="text-xl font-bold text-slate-900">
            {value}
          </h3>

        </div>

      </div>
    </div>
  );
}