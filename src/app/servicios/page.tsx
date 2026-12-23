import WhatsApp from "@/components/WhatsApp";
import Link from "next/link";
import {
  Calculator,
  Building2,
  FileSpreadsheet,
  Landmark,
  Receipt,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Contabilidad Integral",
    description:
      "Registro contable, estados financieros y asesoría contable para empresas.",
    href: "/servicios/contabilidad",
    icon: Building2,
  },
  {
    title: "Declaraciones Mensuales",
    description:
      "IGV, Renta, PDT, PLE y revisión de tus obligaciones tributarias.",
    href: "/servicios/declaraciones",
    icon: Landmark,
  },
  {
    title: "SIRE",
    description:
      "Gestión de compras y ventas electrónicas con revisión y validación de comprobantes.",
    href: "/servicios/sire",
    icon: FileSpreadsheet,
  },
  {
    title: "Constitución de Empresas",
    description:
      "Te acompañamos desde la creación de tu empresa hasta el inicio de actividades.",
    href: "/servicios/constitucion",
    icon: Receipt,
  },
  {
    title: "Planillas",
    description:
      "PLAME, AFP, CTS, gratificaciones, vacaciones y liquidaciones laborales.",
    href: "/servicios/planillas",
    icon: Users,
  },
  {
    title: "Asesoría Tributaria",
    description:
      "Revisa tus obligaciones y riesgos tributarios ante SUNAT.",
    href: "/servicios/tributaria",
    icon: Landmark,
  },
  {
    title: "Herramientas Contables",
    description:
      "Calculadoras gratuitas para IGV, Quinta Categoría, CTS y Gratificaciones.",
    href: "/calculadoras",
    icon: Calculator,
  },
];

export default function ServiciosPage() {
  return (
    <main>
      {/* HERO */}
      <section className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
            Servicios Profesionales
          </span>

          <h1 className="mt-8 max-w-3xl text-4xl sm:text-6xl font-black text-slate-900">
            Servicios Contables para empresas
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-slate-600">
            Ayudamos a empresas de todo el Perú a cumplir con SUNAT, automatizar
            procesos y mantener una contabilidad confiable.
          </p>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900">
            Nuestros Servicios
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
            Elige el servicio que necesitas cotizar.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border bg-white p-5 sm:p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                  <Icon className="text-blue-600" size={32} />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold">{service.title}</h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
                >
                  Más información
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl sm:text-5xl font-black">
            ¿Por qué elegir KontApp?
          </h2>

          <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Gestión de planillas",
              "Declaraciones SUNAT",
              "Atención personalizada",
              "Automatización contable",
            ].map((item) => (
              <div key={item} className="rounded-3xl bg-white p-5 sm:p-8 shadow">
                <CheckCircle2 className="mb-5 text-green-500" size={34} />

                <h3 className="text-xl font-bold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28">
        <div className="mx-auto max-w-5xl rounded-[40px] bg-blue-600 p-5 sm:p-14 text-center text-white">
          <h2 className="text-3xl sm:text-5xl font-black">¿Necesitas un contador?</h2>

          <p className="mx-auto mt-6 max-w-2xl text-xl text-blue-100">
            Cuéntanos qué tareas necesitas delegar para solicitar una cotización.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <WhatsApp placement="catalogo" topic="servicios" />
            <Link
              href="/contacto#cotizar"
              className="inline-flex rounded-2xl bg-white px-4 sm:px-8 py-4 text-lg font-bold text-blue-700"
            >
              Preparar mi cotización
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
