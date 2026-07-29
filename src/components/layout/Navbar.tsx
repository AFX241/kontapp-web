"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import {
  Menu,
  X,
  Phone,
  User,
  Wifi,
} from "lucide-react";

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Barra superior */}

      <div className="hidden bg-slate-900 text-sm text-white lg:block">

        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">

          <div className="flex items-center gap-3">

            <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold">
              NUEVO
            </span>

            <span>
              Plataforma actualizada para SUNAT 2026
            </span>

          </div>

          <span className="text-slate-300">
            contacto@kontapp.pe
          </span>

        </div>

      </div>

      <header className="fixed inset-x-0 top-10 z-50">

        <div
          className={clsx(
            "mx-auto max-w-7xl transition-all duration-300",
            scrolled ? "px-4 pt-2" : "px-6 pt-5"
          )}
        >
          <div
            className={clsx(
              "flex h-20 items-center justify-between rounded-2xl border transition-all duration-300",
              scrolled
                ? "border-slate-200 bg-white/90 shadow-xl backdrop-blur-xl"
                : "border-white/40 bg-white/70 backdrop-blur-md"
            )}
          >
            {/* Logo */}

            <Link
              href="/"
              className="flex items-center gap-4 pl-6"
            >
              <Image
  src="/log.png"
  alt="KontApp"
  width={64}
  height={64}
  priority
  className="object-contain"
 />

              <div>

                <div className="flex items-center gap-2">

                  <h2 className="text-xl font-bold text-slate-900">
                    KontApp
                  </h2>

                                </div>

                <p className="text-xs text-slate-500">
                  Automatización Contable
                </p>

              </div>

            </Link>

            {/* Desktop */}

            <nav className="hidden items-center gap-6 lg:flex">

              {links.map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "relative font-medium transition",
                    pathname === item.href
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-blue-600"
                  )}
                >
                  {item.label}

                  {pathname === item.href && (
                    <span className="absolute -bottom-3 left-0 h-[3px] w-full rounded-full bg-blue-600" />
                  )}

                </Link>

              ))}

                          </nav>

            {/* Botones */}

            <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 lg:flex">

  <span className="relative flex h-3 w-3">

    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>

    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>

  </span>

  <Wifi size={16} className="text-emerald-600" />

  <span className="text-sm font-semibold text-emerald-700">
    Online
  </span>

</div>

            <div className="hidden items-center gap-3 pr-6 lg:flex">

              <Link
                href="https://wa.me/51960621456"
                target="_blank"
                className="rounded-xl border border-slate-200 px-5 py-3 font-medium transition hover:border-blue-500 hover:bg-blue-50"
              >
                <div className="flex items-center gap-2">

                  <Phone size={18} />

                  WhatsApp

                </div>

              </Link>

              <Link
                href="/login"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:scale-105"
              >
                <div className="flex items-center gap-2">

                  <User size={18} />

                  Área Cliente

                </div>

              </Link>

            </div>

            {/* Mobile */}

            <button
              className="mr-6 lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>

          </div>

          {mobileOpen && (

            <div className="mt-3 rounded-2xl border bg-white p-6 shadow-xl lg:hidden">

              <div className="flex flex-col gap-5">

                {links.map((item) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-medium"
                  >
                    {item.label}
                  </Link>

                ))}

              </div>

            </div>

          )}

        </div>

      </header>
    </>
  );
}