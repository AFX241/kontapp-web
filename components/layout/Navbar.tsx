"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calculator,
  Home,
  BriefcaseBusiness,
  Landmark,
  Phone,
} from "lucide-react";

const menu = [
  {
    name: "Inicio",
    href: "/",
    icon: Home,
  },
  {
    name: "Herramientas",
    href: "/",
    icon: Calculator,
  },
  {
    name: "SUNAT",
    href: "/",
    icon: Landmark,
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow">

            <Calculator size={24} />

          </div>

          <div>

            <h1 className="text-xl font-bold text-slate-800">
              KontApp
            </h1>

            <p className="-mt-1 text-xs text-slate-500">
              Plataforma Contable
            </p>

          </div>

        </Link>

        {/* Menú */}
        <nav className="hidden items-center gap-2 lg:flex">

          {menu.map((item) => {

            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <item.icon size={18} />

                {item.name}
              </Link>
            );
          })}

        </nav>

        {/* Botones */}
        <div className="flex items-center gap-3">

          <a
            href="https://wa.me/51960621456"
            target="_blank"
            className="hidden rounded-xl border border-green-500 px-4 py-2 text-green-600 transition hover:bg-green-50 md:flex"
          >
            WhatsApp
          </a>

          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700">

            <Phone size={18} />

            Contacto

          </button>

        </div>

      </div>

    </header>
  );
}