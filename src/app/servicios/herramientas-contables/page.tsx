import { ServiceContact } from "@/components/WhatsApp";
import Link from "next/link";

export default function HerramientasContablesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-3xl font-bold">
        Herramientas Contables
      </h1>

      <p className="mt-4 text-slate-600">
        <Link className="font-bold text-teal-800 underline" href="/calculadoras">Ver calculadoras de IGV, renta, CTS y gratificaciones</Link>
      </p>
      <ServiceContact topic="herramientas" />
    </main>
  );
}