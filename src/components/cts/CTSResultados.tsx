import {
  Wallet,
  CalendarDays,
  Landmark,
} from "lucide-react";

import CalculatorCard from "@/components/calculators/CalculatorCard";

interface Props {
  remuneracionComputable: number;
  meses: number;
  dias: number;
  cts: number;
}

export default function CTSResultados({
  remuneracionComputable,
  meses,
  dias,
  cts,
}: Props) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      <CalculatorCard
        title="Remuneración Computable"
        value={`S/ ${remuneracionComputable.toFixed(2)}`}
        icon={Wallet}
      />

      <CalculatorCard
        title="Tiempo Computable"
        value={`${meses} meses ${dias} días`}
        icon={CalendarDays}
        color="bg-blue-50"
      />

      <CalculatorCard
        title="CTS a Depositar"
        value={`S/ ${cts.toFixed(2)}`}
        icon={Landmark}
        color="bg-emerald-50"
      />
    </div>
  );
}