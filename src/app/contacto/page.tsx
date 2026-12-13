"use client";
import Link from "next/link";
import { chat, whatsapp } from "@/lib/contact";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";

export default function ContactoPage() {
  return (
    <main>
      {/* HERO */}

      <section className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
            Estamos para ayudarte
          </span>

          <h1 className="mt-8 text-4xl sm:text-6xl font-black text-slate-900">
            Contáctanos
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            ¿Necesitas asesoría contable, tributaria o laboral? Nuestro equipo
            está listo para ayudarte.
          </p>
        </div>
      </section>

      {/* INFORMACIÓN + FORMULARIO */}

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* INFORMACIÓN */}

          <div className="min-w-0">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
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
                href={whatsapp}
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

          <div className="rounded-3xl border bg-white p-5 sm:p-10 shadow-sm">
            <h2 className="text-3xl font-bold">Envíanos un mensaje</h2>

            <p className="mt-3 text-slate-600">
              Revisa y envía tu consulta en WhatsApp. Evita incluir claves o
              datos financieros.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const message = Array.from(data.entries())
                  .filter(([, value]) => value)
                  .map(([name, value]) => name + ": " + value)
                  .join("\n");
                window.location.assign(chat(message));
              }}
              className="mt-8 space-y-6"
            >
              <input
                type="text"
                name="Nombre"
                aria-label="Nombre"
                required
                placeholder="Nombre completo"
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                name="Correo"
                aria-label="Correo"
                placeholder="Correo electrónico"
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="tel"
                name="Teléfono"
                aria-label="Teléfono"
                placeholder="Teléfono"
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <select
                name="Servicio"
                aria-label="Servicio"
                required
                className="w-full rounded-xl border p-4 outline-none"
              >
                <option value="">Selecciona un servicio</option>

                <option>Contabilidad</option>

                <option>Declaraciones SUNAT</option>

                <option>Planillas</option>

                <option>Facturación Electrónica</option>

                <option>Automatización SIRE</option>

                <option>Otro</option>
              </select>

              <textarea
                name="Consulta"
                aria-label="Consulta"
                required
                rows={6}
                placeholder="Escribe tu consulta..."
                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 font-bold text-white transition hover:opacity-90"
              >
                <Send size={20} />
                Continuar en WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAPA */}

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-10 text-center text-3xl sm:text-4xl font-black">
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
    <div className="flex items-start gap-3 break-words rounded-2xl border bg-white p-4 sm:p-6 shadow-sm">
      <div className="rounded-xl bg-blue-100 p-3 text-blue-600">{icon}</div>

      <div className="min-w-0">
        <h3 className="font-bold text-slate-900">{title}</h3>

        <p className="mt-1 text-slate-600">{value}</p>
      </div>
    </div>
  );
}
