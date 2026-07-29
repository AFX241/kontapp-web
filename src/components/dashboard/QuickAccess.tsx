import {
  Calculator,
  Receipt,
  Landmark,
  Wallet,
} from "lucide-react";

import ToolCard from "../cards/ToolCard";

export default function QuickAccess() {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-6">
      <h2 className="mb-6 text-2xl font-bold">
        Accesos rápidos
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <ToolCard
          title="Calculadora IGV"
          description="Calcula IGV incluido o por agregar."
          href="/calculadora-igv"
          icon={Calculator}
        />

        <ToolCard
          title="Quinta Categoría"
          description="Calcula la retención anual."
          href="/quinta-categoria"
          icon={Wallet}
        />

        <ToolCard
          title="CTS"
          description="Calculadora de Compensación por Tiempo de Servicios."
          href="/calculadoras/cts",
          icon={Landmark}
        />

        <ToolCard
          title="Gratificaciones"
          description="Calculadora laboral."
          href="/gratificaciones"
          icon={Receipt}
        />

      </div>
    </section>
  );
}