"use client";

import { useState } from "react";

import {
  Wallet,
  Receipt,
  Landmark,
  Calculator,
  Copy,
  RotateCcw,
} from "lucide-react";

import CalculatorLayout from "@/components/calculators/CalculatorLayout";
import CalculatorForm from "@/components/calculators/CalculatorForm";
import CalculatorInput from "@/components/calculators/CalculatorInput";
import CalculatorSelect from "@/components/calculators/CalculatorSelect";
import CalculatorActions from "@/components/calculators/CalculatorActions";
import CalculatorResults from "@/components/calculators/CalculatorResults";
import CalculatorInfo from "@/components/calculators/CalculatorInfo";
import CalculatorCTA from "@/components/calculators/CalculatorCTA";
import CalculatorFeatures from "@/components/calculators/CalculatorFeatures";

export default function CalculadoraCTS() {

  const [sueldo, setSueldo] = useState("");

  const [asignacion, setAsignacion] = useState("si");

  const [horasExtras, setHorasExtras] = useState("");

  const [comisiones, setComisiones] = useState("");

  const [gratificacion, setGratificacion] = useState("");

  const [meses, setMeses] = useState("6");

  const [dias, setDias] = useState("0");

  const [periodo, setPeriodo] = useState("mayo");

  const sueldoBase = Number(sueldo) || 0;

  const asignacionFamiliar =
    asignacion === "si"
      ? 113
      : 0;

  const promedioHoras =
    Number(horasExtras) || 0;

  const promedioComisiones =
    Number(comisiones) || 0;

  const gratificacionComputable =
    Number(gratificacion) || 0;

  const mesesLaborados =
    Number(meses) || 0;

  const diasLaborados =
    Number(dias) || 0;

  const remuneracionComputable =
    sueldoBase +
    asignacionFamiliar +
    promedioHoras +
    promedioComisiones;

  const sextoGratificacion =
    gratificacionComputable / 6;

  const baseCTS =
    remuneracionComputable +
    sextoGratificacion;

  const cts =

    ((baseCTS / 12) * mesesLaborados) +

    ((baseCTS / 360) * diasLaborados);

  function limpiar() {

    setSueldo("");

    setAsignacion("si");

    setHorasExtras("");

    setComisiones("");

    setGratificacion("");

    setMeses("6");

    setDias("0");

    setPeriodo("mayo");

  }

  async function copiar() {

    await navigator.clipboard.writeText(

`CALCULADORA CTS

Remuneración Computable:
S/ ${remuneracionComputable.toFixed(2)}

1/6 Gratificación:
S/ ${sextoGratificacion.toFixed(2)}

Base CTS:
S/ ${baseCTS.toFixed(2)}

CTS:
S/ ${cts.toFixed(2)}
`

    );

    alert("Resultado copiado");

  }

  return (

    <CalculatorLayout

      title="Calculadora CTS"

      description="Calcula la Compensación por Tiempo de Servicios de acuerdo con la legislación peruana."

      icon={Wallet}

      indicator={periodo === "mayo" ? "Mayo" : "Noviembre"}

      indicatorLabel="Período"

    >
              <CalculatorForm
        fields={[
          {
            label: "Sueldo Básico (S/)",
            element: (
              <CalculatorInput
                type="number"
                value={sueldo}
                onChange={setSueldo}
                placeholder="Ej. 2500"
              />
            ),
          },
          {
            label: "Asignación Familiar",
            element: (
              <CalculatorSelect
                value={asignacion}
                onChange={setAsignacion}
                options={[
                  {
                    label: "Sí",
                    value: "si",
                  },
                  {
                    label: "No",
                    value: "no",
                  },
                ]}
              />
            ),
          },
          {
            label: "Promedio Horas Extras (S/)",
            element: (
              <CalculatorInput
                type="number"
                value={horasExtras}
                onChange={setHorasExtras}
                placeholder="0"
              />
            ),
          },
          {
            label: "Promedio Comisiones (S/)",
            element: (
              <CalculatorInput
                type="number"
                value={comisiones}
                onChange={setComisiones}
                placeholder="0"
              />
            ),
          },
          {
            label: "Gratificación Computable (S/)",
            element: (
              <CalculatorInput
                type="number"
                value={gratificacion}
                onChange={setGratificacion}
                placeholder="0"
              />
            ),
          },
          {
            label: "Período CTS",
            element: (
              <CalculatorSelect
                value={periodo}
                onChange={setPeriodo}
                options={[
                  {
                    label: "Mayo",
                    value: "mayo",
                  },
                  {
                    label: "Noviembre",
                    value: "noviembre",
                  },
                ]}
              />
            ),
          },
          {
            label: "Meses Computables",
            element: (
              <CalculatorInput
                type="number"
                value={meses}
                onChange={setMeses}
                placeholder="6"
              />
            ),
          },
          {
            label: "Días Computables",
            element: (
              <CalculatorInput
                type="number"
                value={dias}
                onChange={setDias}
                placeholder="0"
              />
            ),
          },
        ]}
      />

      <CalculatorActions
        onCopy={copiar}
        onClear={limpiar}
      />
            <CalculatorResults
        items={[
          {
            title: "Remuneración Computable",
            value: `S/ ${remuneracionComputable.toFixed(2)}`,
            icon: Receipt,
            color: "blue",
          },
          {
            title: "1/6 de Gratificación",
            value: `S/ ${sextoGratificacion.toFixed(2)}`,
            icon: Calculator,
            color: "orange",
          },
          {
            title: "Base CTS",
            value: `S/ ${baseCTS.toFixed(2)}`,
            icon: Landmark,
            color: "slate",
          },
          {
            title: "CTS a Depositar",
            value: `S/ ${cts.toFixed(2)}`,
            icon: Wallet,
            color: "green",
          },
        ]}
      />
            <CalculatorInfo
  title="¿Cómo se calcula la CTS?"
  description="La Compensación por Tiempo de Servicios (CTS) es un beneficio social que se deposita dos veces al año. El cálculo se realiza sobre la remuneración computable más un sexto de la gratificación."

  leftTitle="Remuneración computable"

  leftItems={[
    "Sueldo básico.",
    "Asignación familiar.",
    "Promedio de horas extras.",
    "Promedio de comisiones.",
  ]}

  rightTitle="Fórmula"

  rightItems={[
    "Base = Remuneración + 1/6 Gratificación.",
    "CTS = (Base ÷ 12 × Meses) + (Base ÷ 360 × Días).",
    "Depósito en mayo o noviembre.",
  ]}
/>

      <CalculatorFeatures
        items={[
          "Cálculo según la normativa peruana.",
          "Incluye asignación familiar.",
          "Permite agregar promedio de horas extras.",
          "Permite agregar promedio de comisiones.",
          "Incluye el sexto de gratificación.",
          "Resultado inmediato y preciso.",
        ]}
      />

      <CalculatorCTA
        title="¿Necesitas ayuda con tu CTS?"
        description="En KontApp te ayudamos a calcular beneficios laborales, planillas y obligaciones laborales para trabajadores y empresas."
        buttonText="Solicitar Asesoría"
        buttonLink="https://wa.me/51960621456"
      />

    </CalculatorLayout>

  );

}