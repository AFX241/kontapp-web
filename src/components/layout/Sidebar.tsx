"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  ShoppingCart,
  Receipt,
  Landmark,
  BarChart3,
  Settings,
  Calculator,
  FileSpreadsheet,
} from "lucide-react";

const menu = [
  {
    title: "GENERAL",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Empresas",
        href: "/companies",
        icon: Building2,
      },
    ],
  },
  {
    title: "TRIBUTARIO",
    items: [
      {
        name: "Compras",
        href: "/compras",
        icon: ShoppingCart,
      },
      {
        name: "Ventas",
        href: "/ventas",
        icon: Receipt,
      },
      {
        name: "SIRE",
        href: "/sire",
        icon: FileSpreadsheet,
      },
      {
        name: "SUNAT",
        href: "/sunat",
        icon: Landmark,
      },
    ],
  },
  {
    title: "UTILIDADES",
    items: [
      {
        name: "Calculadora IGV",
        href: "/calculadora-igv",
        icon: Calculator,
      },
      {
        name: "Reportes",
        href: "/reportes",
        icon: BarChart3,
      },
      {
        name: "Configuración",
        href: "/configuracion",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r bg-white">

      <div className="border-b p-6">

        <h1 className="text-3xl font-bold text-blue-600">
          KontApp
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Plataforma Contable
        </p>

      </div>

      <nav className="space-y-8 p-6">

        {menu.map((group) => (
          <div key={group.title}>

            <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400">
              {group.title}
            </p>

            <div className="space-y-1">

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Icon size={20} />
                    {item.name}
                  </Link>
                );
              })}

            </div>

          </div>
        ))}

      </nav>

    </aside>
  );
}