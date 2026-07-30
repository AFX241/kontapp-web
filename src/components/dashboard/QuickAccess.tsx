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
          icon={Calculator}
          title="Calculadora IGV"
          description="Calcula IGV incluido o por agregar."
          href="/calculadoras/calculadora-igv"
        />

        <ToolCard
          icon={Wallet}
          title="Quinta Categoría"
          description="Calcula la retención anual."
          href="/calculadoras/quinta-categoria"
        />

        <ToolCard
          icon={Landmark}
          title="CTS"
          description="Calculadora de Compensación por Tiempo de Servicios."
          href="/calculadoras/cts"
        />

        <ToolCard
          icon={Receipt}
          title="Gratificaciones"
          description="Calculadora laboral."
          href="/calculadoras/gratificaciones"
        />
      </div>
    </section>
  );
}