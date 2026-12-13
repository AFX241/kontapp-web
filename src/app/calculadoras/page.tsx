"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Search,
  Receipt,
  Wallet,
  Gift,
  Briefcase,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const calculadoras = [
  {
    titulo: "Calculadora de IGV",
    descripcion: "Calcula Base Imponible, IGV y Total.",
    href: "/calculadoras/calculadora-igv",
    icono: Receipt,
    color: "bg-blue-50",
    badge: "Más utilizada",
  },
  {
    titulo: "Quinta Categoría",
    descripcion: "Calcula la retención mensual.",
    href: "/calculadoras/quinta-categoria",
    icono: Briefcase,
    color: "bg-indigo-50",
    badge: "",
  },
  {
    titulo: "CTS",
    descripcion: "Calcula el depósito CTS.",
    href: "/calculadoras/cts",
    icono: Wallet,
    color: "bg-emerald-50",
    badge: "",
  },
  {
    titulo: "Gratificaciones",
    descripcion: "Calcula la gratificación y bonificación extraordinaria.",
    href: "/gratificaciones",
    icono: Gift,
    color: "bg-orange-50",
    badge: "",
  },
];

export default function CalculadorasPage() {
  const [buscar, setBuscar] = useState("");

  const lista = calculadoras.filter((c) =>
    c.titulo.toLowerCase().includes(buscar.toLowerCase()),
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-blue-700">
          <Sparkles size={18} />
          Herramientas gratuitas
        </div>

        <h1 className="mt-6 text-3xl sm:text-5xl font-bold">Calculadoras Contables</h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          Herramientas profesionales para empresas, contadores y emprendedores.
        </p>
      </div>

      <div className="relative mx-auto mt-12 max-w-xl">
        <Search
          className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          size={22}
        />

        <input
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          placeholder="Buscar calculadora..."
          className="h-16 w-full rounded-2xl border border-slate-300 pl-14 pr-6 text-lg shadow-sm"
        />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
        {lista.map((item) => {
          const Icon = item.icono;

          return (
            <Link
              key={item.titulo}
              href={item.href}
              className="group rounded-3xl border bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className={`inline-flex rounded-2xl p-4 ${item.color}`}>
                <Icon size={30} />
              </div>

              {item.badge && (
                <div className="mt-5 inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                  {item.badge}
                </div>
              )}

              <h2 className="mt-5 text-xl sm:text-2xl font-bold">{item.titulo}</h2>

              <p className="mt-3 text-slate-600">{item.descripcion}</p>

              <div className="mt-8 flex items-center gap-2 font-semibold text-blue-600">
                Abrir
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-20 rounded-3xl bg-slate-50 p-10">
        <h2 className="text-3xl font-bold">Próximamente</h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            "Vacaciones",
            "Liquidación",
            "Utilidades",
            "ITAN",
            "Detracciones",
            "Retenciones",
            "Tipo de Cambio",
            "Renta Anual",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-dashed bg-white p-5 text-slate-500"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
