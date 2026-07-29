import Link from "next/link";
import {
  FileSpreadsheet,
  Download,
  CheckCircle2,
  ShieldCheck,
  Clock3,
  ArrowRight,
  Database,
  FileCheck,
  Laptop,
} from "lucide-react";

export default function SirePage() {
  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">

        <div className="mx-auto max-w-7xl px-6">

          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
            Especialistas en SUNAT
          </span>

          <div className="mt-8 flex items-center gap-5">

            <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">

              <FileSpreadsheet
                className="text-cyan-300"
                size={50}
              />

            </div>

            <h1 className="text-6xl font-black text-white">
              Gestión Integral del SIRE
            </h1>

          </div>

          <p className="mt-10 max-w-3xl text-xl leading-9 text-slate-300">

            Administramos tu Registro de Compras y Ventas Electrónico,
            revisamos inconsistencias y presentamos la información conforme
            a los requerimientos de SUNAT.

          </p>

        </div>

      </section>

      {/* DESCRIPCIÓN */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-16 lg:grid-cols-2">

          <div>

            <h2 className="text-4xl font-black">
              ¿Qué es el SIRE?
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600">

              El Sistema Integrado de Registros Electrónicos (SIRE)
              reemplaza los antiguos Libros Electrónicos de Compras y Ventas.
              Su correcta administración es fundamental para evitar observaciones
              tributarias y mantener la información contable actualizada.

            </p>

          </div>

          <div className="rounded-3xl border bg-white p-10 shadow">

            <h3 className="text-2xl font-bold">

              Nuestro servicio incluye

            </h3>

            <div className="mt-8 space-y-5">

              {[
                "Descarga del SIRE desde SUNAT",
                "Registro de Compras",
                "Registro de Ventas",
                "Validación de comprobantes",
                "Corrección de inconsistencias",
                "Presentación mensual",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
                >

                  <CheckCircle2 className="text-green-500" />

                  <span>{item}</span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* PROCESO */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto max-w-7xl px-6">

          <h2 className="text-center text-5xl font-black">
            ¿Cómo trabajamos?
          </h2>

          <div className="mt-20 grid gap-8 lg:grid-cols-4">

            <Step
              icon={<Download size={34} />}
              title="1. Descarga"
              text="Obtenemos la propuesta SIRE desde SUNAT."
            />

            <Step
              icon={<Database size={34} />}
              title="2. Validación"
              text="Revisamos cada comprobante y detectamos inconsistencias."
            />

            <Step
              icon={<FileCheck size={34} />}
              title="3. Corrección"
              text="Regularizamos observaciones antes de presentar."
            />

            <Step
              icon={<Laptop size={34} />}
              title="4. Presentación"
              text="Enviamos el registro dentro del cronograma."
            />

          </div>

        </div>

      </section>

      {/* BENEFICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <h2 className="text-center text-5xl font-black">
          Beneficios
        </h2>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <Benefit
            icon={<Clock3 size={38} />}
            title="Ahorro de Tiempo"
            text="Reducimos horas de trabajo manual."
          />

          <Benefit
            icon={<ShieldCheck size={38} />}
            title="Menos Riesgos"
            text="Evita observaciones y multas tributarias."
          />

          <Benefit
            icon={<FileSpreadsheet size={38} />}
            title="Información Ordenada"
            text="Toda la documentación correctamente registrada."
          />

        </div>

      </section>

      {/* CTA */}

      <section className="pb-28">

        <div className="mx-auto max-w-5xl rounded-[40px] bg-gradient-to-r from-blue-600 to-cyan-500 p-14 text-center text-white">

          <h2 className="text-5xl font-black">
            Simplifica tu gestión del SIRE
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-xl text-blue-100">

            Nosotros nos encargamos del proceso para que puedas concentrarte
            en hacer crecer tu empresa.

          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 font-bold text-blue-700"
          >
            Solicitar Asesoría

            <ArrowRight size={18} />

          </Link>

        </div>

      </section>

    </main>
  );
}

function Step({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-10 shadow-sm">

      <div className="mb-6 text-blue-600">
        {icon}
      </div>

      <h3 className="text-2xl font-bold">{title}</h3>

      <p className="mt-4 leading-8 text-slate-600">{text}</p>

    </div>
  );
}

function Benefit({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border bg-white p-10 shadow-sm">

      <div className="mb-6 text-blue-600">
        {icon}
      </div>

      <h3 className="text-2xl font-bold">{title}</h3>

      <p className="mt-4 leading-8 text-slate-600">{text}</p>

    </div>
  );
}