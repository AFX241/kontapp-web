import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const companyLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios Contables" },
  { href: "/software", label: "Software KontApp" },
  { href: "/calculadoras", label: "Calculadoras" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

const toolLinks = [
  { href: "/calculadoras/calculadora-igv", label: "IGV" },
  { href: "/calculadoras/quinta-categoria", label: "Quinta Categoría" },
  { href: "/calculadoras/cts", label: "CTS" },
  { href: "/gratificaciones", label: "Gratificaciones" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/log.png"
                alt="KontApp"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <span className="text-lg font-bold text-slate-900">KontApp</span>
            </Link>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Plataforma contable para empresas y emprendedores. Cumplimiento
              SUNAT, planillas y herramientas digitales.
            </p>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Empresa
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition hover:text-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Herramientas */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Herramientas
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm">
              {toolLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition hover:text-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Contacto
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href="mailto:contacto@kontapp.pe"
                  className="flex items-center gap-2.5 transition hover:text-blue-600"
                >
                  <Mail size={16} className="text-slate-400" />
                  contacto@kontapp.pe
                </a>
              </li>

              <li>
                <a
                  href="tel:+51932361792"
                  className="flex items-center gap-2.5 transition hover:text-blue-600"
                >
                  <Phone size={16} className="text-slate-400" />
                  +51 932 361 792
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="text-slate-400" />
                Lima, Perú
              </li>
            </ul>
          </div>
        </div>

        {process.env.NEXT_PUBLIC_CONVERSIONS_ENABLED === "true" && <p className="mt-8 text-sm text-slate-600">Para medir el interés en WhatsApp agrupamos los intentos por minuto, acción y servicio, sin incluir el mensaje ni datos de contacto en la medición.</p>}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} KontApp. Todos los derechos reservados.
          </p>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Contacto por WhatsApp
          </span>
        </div>
      </div>
    </footer>
  );
}
