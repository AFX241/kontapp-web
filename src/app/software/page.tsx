import Link from "next/link";
import WhatsApp from "@/components/WhatsApp";

export const metadata = {
  title: "Software KontApp en Perú | Funciones y disponibilidad",
  description: "Consulta qué funciones de Software KontApp están disponibles para tu empresa, los requisitos de acceso y los costos aplicables.",
  alternates: { canonical: "https://kontapp.pe/software" },
};

export default function Software() {
  return (
    <section className="bg-linear-to-br from-blue-50 to-emerald-50 px-5 py-16">
      <div className="mx-auto max-w-4xl">
        <p className="font-bold text-teal-800">Software como servicio (SaaS)</p>
        <h1 className="my-5 text-4xl font-black text-blue-950 sm:text-6xl">Software KontApp</h1>
        <p className="max-w-2xl text-lg leading-8">
          ¿Quieres que tu equipo gestione la contabilidad en línea? Cuéntanos qué proceso necesitas resolver para consultar las funciones disponibles y su costo.
        </p>
        <ul className="my-8 grid gap-4 sm:grid-cols-3">
          {["¿Qué tareas quieres automatizar?", "¿Cuántas personas necesitan acceso?", "¿Qué sistema utilizas hoy?"].map(question => (
            <li key={question} className="rounded-2xl bg-white p-6 font-bold text-blue-950 shadow-sm">{question}</li>
          ))}
        </ul>
        <WhatsApp placement="directo" topic="software">Consultar software por WhatsApp</WhatsApp>
        <Link href="/contacto?servicio=software#cotizar" className="mt-4 block w-fit py-2 font-semibold underline">Preparar mi consulta</Link>
        <p className="mt-10">¿Prefieres delegar la gestión? <Link href="/servicios" className="font-bold text-teal-800 underline">Ver Servicios Contables</Link></p>
      </div>
    </section>
  );
}
