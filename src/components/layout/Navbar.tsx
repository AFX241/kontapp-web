"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = {
  "/": "Inicio",
  "/servicios": "Servicios Contables",
  "/software": "Software KontApp",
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
            " absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto lg:max-h-none lg:overflow-visible flex-col gap-5 bg-white p-6 text-sm font-bold shadow-lg lg:static lg:flex lg:flex-row lg:gap-6 lg:p-0 lg:shadow-none"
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
        <button
          className="grid size-12 shrink-0 place-items-center lg:hidden"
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
