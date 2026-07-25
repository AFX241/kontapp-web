"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Calculator,
  Landmark,
  Briefcase,
  Building2,
  Settings,
  ChevronRight,
  Gift,
} from "lucide-react";

const sections = [
  {
    title: "Principal",
    items: [
      {
        name: "Dashboard",
        href: "/",
        icon: Home,
      },
    ],
  },
  {
    title: "Tributario",
    items: [
      {
        name: "Calculadora IGV",
        href: "/calculadora-igv",
        icon: Calculator,
      },
      {
        name: "SUNAT",
        href: "/sunat",
        icon: Landmark,
        disabled: true,
      },
    ],
  },
  {
    title: "Laboral",
    items: [
      {
        name: "Quinta Categoría",
        href: "/quinta-categoria",
        icon: Briefcase,
      },
      {
        name: "CTS",
        href: "/cts",
        icon: Briefcase,
      },
      {
  name: "Gratificaciones",
  href: "/gratificaciones",
  icon: Gift,
},
    ],
  },
  {
    title: "Sistema",
    items: [
      {
        name: "Empresas",
        href: "/empresas",
        icon: Building2,
        disabled: true,
      },
      {
        name: "Configuración",
        href: "/configuracion",
        icon: Settings,
        disabled: true,
      },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 h-[calc(100vh-7rem)] w-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-800">
          Panel
        </h2>

        <p className="text-sm text-slate-500">
          Herramientas Contables
        </p>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="mb-8">

          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            {section.title}
          </p>

          <div className="space-y-1">

            {section.items.map((item) => {

              const active =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");

              const Icon = item.icon;

              if (item.disabled) {
                return (
                  <div
                    key={item.name}
                    className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-3 text-slate-400"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      {item.name}
                    </div>

                    <ChevronRight size={16} />
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 transition ${
                    active
                      ? "bg-blue-600 text-white shadow"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.name}
                  </div>

                  <ChevronRight size={16} />
                </Link>
              );
            })}

          </div>

        </div>
      ))}
    </aside>
  );
}