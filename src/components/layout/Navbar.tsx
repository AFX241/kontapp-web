"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { Menu, X, Phone, User, Mail, MapPin } from "lucide-react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/calculadoras", label: "Calculadoras" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Barra superior de contacto */}
      <div className="hidden border-b border-slate-800 bg-slate-900 text-xs text-slate-300 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a
              href="mailto:contacto@kontapp.pe"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Mail size={14} />
              contacto@kontapp.pe
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} />
              Lima, Perú
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Atención en línea
            </span>
            <a
              href="tel:+51960621456"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Phone size={14} />
              +51 960 621 456
            </a>
          </div>
        </div>
      </div>

      {/* Header principal */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6">

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image
              src="/log.png"
              alt="KontApp"
              width={44}
              height={44}
              priority
              className="h-11 w-11 object-contain"
            />
            <div className="leading-tight">
              <span className="block text-lg font-bold text-slate-900">
                KontApp
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Automatización contable
              </span>
            </div>
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "rounded-lg px-4 py-2 text-sm font-medium transition",
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Acciones desktop */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="https://wa.me/51960621456"
              target="_blank"
              className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
            >
              <Phone size={16} />
              WhatsApp
            </Link>

            <Link
              href="/login"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <User size={16} />
              Área Cliente
            </Link>
          </div>

          {/* Botón móvil */}
          <button
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menú móvil */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden">
            <nav className="flex flex-col">
              {links.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={clsx(
                      "border-b border-slate-100 py-3 text-sm font-medium last:border-0",
                      active ? "text-blue-700" : "text-slate-700"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="https://wa.me/51960621456"
                target="_blank"
                className="flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
              >
                <Phone size={16} />
                WhatsApp
              </Link>

              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white"
              >
                <User size={16} />
                Área Cliente
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
