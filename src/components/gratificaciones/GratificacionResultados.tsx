import CalculatorCard from "@/components/calculators/CalculatorCard";
import {
  Wallet,
  Gift,
  BadgeDollarSign,
  CircleDollarSign,
} from "lucide-react";

interface Props {
  remuneracionComputable: number;
  gratificacion: number;
  bonificacion: number;
  total: number;
}

export default function GratificacionResultados({
  remuneracionComputable,
  gratificacion,
  bonificacion,
  total,
}: Props) {
  const money = (n: number) =>
    n.toLocaleString("es-PE", {
      style: "currency",
      currency: "PEN",
      minimumFractionDigits: 2,
    });

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      <CalculatorCard
        title="Remuneración Computable"
        value={money(remuneracionComputable)}
        icon={Wallet}
        color="bg-blue-50"
      />

      <CalculatorCard
        title="Gratificación"
        value={money(gratificacion)}
        icon={Gift}
        color="bg-green-50"
      />

      <CalculatorCard
        title="Bonificación Extraordinaria"
        value={money(bonificacion)}
        icon={BadgeDollarSign}
        color="bg-yellow-50"
      />

      <CalculatorCard
        title="Total a Recibir"
        value={money(total)}
        icon={CircleDollarSign}
        color="bg-purple-50"
      />
    </div>
  );
}