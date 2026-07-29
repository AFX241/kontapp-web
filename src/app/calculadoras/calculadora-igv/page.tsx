"use client";

import { useState } from "react";
import {
  Calculator,
  Receipt,
  Wallet,
} from "lucide-react";

import { CONFIG } from "@/lib/config";

import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import CalculatorForm from "@/components/calculators/CalculatorForm";
import CalculatorInput from "@/components/calculators/CalculatorInput";
import CalculatorSelect from "@/components/calculators/CalculatorSelect";
import CalculatorResults from "@/components/calculators/CalculatorResults";
import CalculatorActions from "@/components/calculators/CalculatorActions";
import CalculatorInfo from "@/components/calculators/CalculatorInfo";
import CalculatorCTA from "@/components/calculators/CalculatorCTA";
import CalculatorFeatures from "@/components/calculators/CalculatorFeatures";

export default function CalculadoraIGV() {
  const [modo, setModo] = useState<"con" | "sin">("con");
  const [monto, setMonto] = useState("");

  const [tasaIGV, setTasaIGV] = useState(
    CONFIG.TASAS_IGV[0].valor
  );

  const [tasaPersonalizada, setTasaPersonalizada] =
    useState("18");

  const valor = Number(monto) || 0;

  const tasa =
    tasaIGV === -1
      ? Number(tasaPersonalizada) || 18
      : tasaIGV;

  const porcentaje = tasa / 100;

  let subtotal = 0;
  let igv = 0;
  let total = 0;

  if (modo === "con") {
    total = valor;
    subtotal = total / (1 + porcentaje);
    igv = total - subtotal;
  } else {
    subtotal = valor;
    igv = subtotal * porcentaje;
    total = subtotal + igv;
  }

  function limpiar() {
    setMonto("");
    setTasaIGV(CONFIG.TASAS_IGV[0].valor);
    setTasaPersonalizada("18");
  }

  async function copiar() {
    await navigator.clipboard.writeText(
`Base Imponible: S/ ${subtotal.toFixed(2)}
IGV (${tasa}%): S/ ${igv.toFixed(2)}
Total: S/ ${total.toFixed(2)}`
    );
  }

  return (
    <CalculatorLayout
      title="Calculadora de IGV"
      description="Calcula el IGV incluido o por agregar de forma rápida y precisa."
      icon={Calculator}
      indicator={`${tasa}%`}
      indicatorLabel="Tasa vigente"
    >

      <CalculatorForm
        fields={[
          {
            label: "Tasa de IGV",
            element: (
              <CalculatorSelect
                value={tasaIGV}
                onChange={(value) => setTasaIGV(Number(value))}
                options={CONFIG.TASAS_IGV.map((item) => ({
                  label: item.nombre,
                  value: item.valor,
                }))}
              />
            ),
          },

          {
            label: "Tipo de cálculo",
            element: (
              <CalculatorSelect
                value={modo}
                onChange={(value) =>
                  setModo(value as "con" | "sin")
                }
                options={[
                  {
                    label: "Monto con IGV",
                    value: "con",
                  },
                  {
                    label: "Monto sin IGV",
                    value: "sin",
                  },
                ]}
              />
            ),
          },
        ]}
      />

      {tasaIGV === -1 && (
        <div className="mt-8">
  <label className="mb-2 block text-sm font-semibold text-slate-700">
    Tasa personalizada (%)
  </label>

  <CalculatorInput
    value={tasaPersonalizada}
    onChange={setTasaPersonalizada}
    placeholder="18"
    type="number"
  />
</div>
      )}

      <div className="mt-8">
        <CalculatorInput
          label={
            modo === "con"
              ? "Monto con IGV"
              : "Monto sin IGV"
          }
          prefix="S/"
          value={monto}
          onChange={setMonto}
          placeholder="0.00"
        />
      </div>

      <CalculatorActions
        onCopy={copiar}
        onClear={limpiar}
      />

            <CalculatorResults
        items={[
          {
            title: "Base Imponible",
            value: `S/ ${subtotal.toFixed(2)}`,
            icon: Receipt,
            color: "slate",
          },
          {
            title: `IGV (${tasa}%)`,
            value: `S/ ${igv.toFixed(2)}`,
            icon: Calculator,
            color: "blue",
          },
          {
            title: "Total",
            value: `S/ ${total.toFixed(2)}`,
            icon: Wallet,
            color: "green",
          },
        ]}
      />

      <CalculatorInfo
        title="¿Cómo se calcula el IGV?"
        description={`El Impuesto General a las Ventas (IGV) es un tributo aplicado a la venta de bienes y prestación de servicios en el Perú. Actualmente la tasa utilizada es ${tasa}%.`}
        leftTitle="Si el monto ya incluye IGV"
        leftItems={[
          `Base = Total ÷ ${(1 + porcentaje).toFixed(2)}`,
          "IGV = Total − Base",
        ]}
        rightTitle="Si el monto NO incluye IGV"
        rightItems={[
          `IGV = Base × ${porcentaje.toFixed(2)}`,
          "Total = Base + IGV",
        ]}
      />

      <CalculatorCTA />

      <CalculatorFeatures />

    </CalculatorLayout>
  );
}