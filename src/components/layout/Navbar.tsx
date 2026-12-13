"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
const links = {
  "/": "Inicio",
  "/servicios": "Servicios",
  "/calculadoras": "Calculadoras",
  "/blog": "Recursos",
  "/contacto": "Contacto",
};
export default function Navbar() {
  const path = usePathname();
  const [open, toggle] = useState(false);
  return (
    <header className="relative z-20 border-b border-slate-100 bg-white text-[#102b43]">
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-2 px-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl"
        >
          <svg width="34" height="36" viewBox="0 0 34 36" aria-hidden>
            <path fill="#008874" d="M0 2h9v32H0zM12 17 24 2h10L21 17z" />
            <path fill="#102b43" d="M12 19h10l12 15H24z" />
          </svg>
          KontApp
        </Link>
        <nav
          className={
            (open ? "flex" : "hidden") +
            " absolute inset-x-0 top-full flex-col gap-5 bg-white p-6 text-sm font-bold shadow-lg lg:static lg:flex lg:flex-row lg:gap-9 lg:p-0 lg:shadow-none"
          }
        >
          {Object.entries(links).map(([href, label]) => (
            <Link
              onClick={() => toggle(false)}
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="hover:text-teal-700 aria-current:text-teal-700"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          onClick={() => toggle(false)}
          href="/login"
          className="ml-auto flex items-center gap-2 rounded-xl bg-[#102b43] px-3 py-3 text-xs font-bold text-white hover:bg-teal-800 sm:px-5 sm:text-sm lg:ml-0"
        >
          <UserRound size={17} />
          <span className="hidden sm:inline">Área de clientes</span>
          <span className="sm:hidden">Clientes</span>
        </Link>
        <button
          className="lg:hidden"
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
