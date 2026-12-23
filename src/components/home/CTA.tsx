import Link from "next/link";
import WhatsApp from "@/components/WhatsApp";

export default function CTA() {
  return (
    <section className="bg-[#102b43] px-5 py-16 text-center text-white">
      <h2 className="text-3xl font-extrabold">¿Cuánto cuesta el servicio que necesitas?</h2>
      <p className="my-5">Indica el tipo de negocio y las tareas que quieres delegar.</p>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <WhatsApp placement="cierre" topic="servicios" />
        <Link href="/contacto" className="font-bold underline">Preparar mi solicitud</Link>
      </div>
    </section>
  );
}
