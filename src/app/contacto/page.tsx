import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";

export default function ContactoPage() {
  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">

        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
            Estamos para ayudarte
          </span>

          <h1 className="mt-8 text-6xl font-black text-white">
            Contáctanos
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            ¿Necesitas asesoría contable, tributaria o laboral?
            Nuestro equipo está listo para ayudarte.
          </p>

        </div>

      </section>

      {/* INFORMACIÓN + FORMULARIO */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-12 lg:grid-cols-2">

          {/* INFORMACIÓN */}

          <div>

            <h2 className="text-4xl font-black text-slate-900">
              Información de contacto
            </h2>

            <p className="mt-5 text-lg text-slate-600">
              Puedes escribirnos por cualquiera de estos medios.
            </p>

            <div className="mt-10 space-y-6">

              <InfoCard
                icon={<Mail size={26} />}
                title="Correo"
                value="contacto@kontapp.pe"
              />

                          <InfoCard
                icon={<MapPin size={26} />}
                title="Ubicación"
                value="Lima, Perú"
              />

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="https://wa.me/51960621456"
                target="_blank"
                className="flex items-center gap-2 rounded-2xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={22} />

                WhatsApp

              </Link>

              <Link
                href="mailto:contacto@kontapp.pe"
                className="flex items-center gap-2 rounded-2xl border border-slate-300 px-6 py-4 font-semibold hover:bg-slate-100"
              >
                <Mail size={22} />

                Enviar correo

              </Link>

            </div>

          </div>

          {/* FORMULARIO */}

          <div className="rounded-3xl border bg-white p-10 shadow-sm">

            <h2 className="text-3xl font-bold">
              Envíanos un mensaje
            </h2>

            <p className="mt-3 text-slate-600">
              Completa el formulario y nos pondremos en contacto contigo.
            </p>

            <form className="mt-8 space-y-6">

              <input
                type="text"
                placeholder="Nombre completo"
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                placeholder="Correo electrónico"
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="tel"
                placeholder="Teléfono"
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <select className="w-full rounded-xl border p-4 outline-none">

                <option>Selecciona un servicio</option>

                <option>Contabilidad</option>

                <option>Declaraciones SUNAT</option>

                <option>Planillas</option>

                <option>Facturación Electrónica</option>

                <option>Automatización SIRE</option>

                <option>Otro</option>

              </select>

              <textarea
                rows={6}
                placeholder="Escribe tu consulta..."
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 font-bold text-white transition hover:opacity-90"
              >
                <Send size={20} />

                Enviar mensaje

              </button>

            </form>

          </div>

        </div>

      </section>

      {/* MAPA */}

      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <h2 className="mb-10 text-center text-4xl font-black">
            Nuestra ubicación
          </h2>

          <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">

            <iframe
              title="Mapa"
              src="https://www.google.com/maps?q=Lima,+Peru&output=embed"
              className="h-[450px] w-full border-0"
              loading="lazy"
            />

          </div>

        </div>

      </section>

    </main>
  );
}

function InfoCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-5 rounded-2xl border bg-white p-6 shadow-sm">

      <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
        {icon}
      </div>

      <div>

        <h3 className="font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-1 text-slate-600">
          {value}
        </p>

      </div>

    </div>
  );
}