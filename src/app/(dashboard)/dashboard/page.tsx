import Link from "next/link";
import { agent } from "@/lib/agent";

export default async function Dashboard() {
  const status = await agent.status();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Área de clientes</h1>
      <Link
        href="/companies"
        className="block font-bold text-teal-800 underline"
      >
        Gestionar mis empresas
      </Link>
      <section className="rounded-2xl bg-white p-6">
        <h2 className="text-xl font-bold">KontApp Agent</h2>
        <p>
          {status.connected
            ? "Última sincronización: " + status.syncedAt
            : "Integración en preparación. No se están enviando datos."}
        </p>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        {["Ventas", "Compras", "IGV"].map((key) => (
          <div className="rounded-xl bg-white p-5" key={key}>
            {key}
            <p>Sin datos</p>
          </div>
        ))}
      </div>
    </div>
  );
}
