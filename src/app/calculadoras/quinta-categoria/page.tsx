"use client";

import { useMemo, useState } from "react";
import { Briefcase, Wallet, Calculator } from "lucide-react";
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

const UIT = CONFIG.UIT;

export default function QuintaCategoriaPage() {

  const [sueldo, setSueldo] = useState("");

  const [gratificaciones, setGratificaciones] =
    useState("2");

  const [bonificacion, setBonificacion] =
    useState("9");

  const [asignacion, setAsignacion] =
    useState("No");

  const [extras, setExtras] =
    useState("");

  const sueldoMensual =
    Number(sueldo) || 0;

  const horasExtras =
    Number(extras) || 0;

  const asignacionFamiliar =
    asignacion === "Si"
      ? 113
      : 0;

  const ingresoMensual =
    sueldoMensual +
    asignacionFamiliar +
    horasExtras;

  const ingresoAnual =
    ingresoMensual * 12 +
    ingresoMensual *
      Number(gratificaciones);

  const bonificacionExtra =
    ingresoMensual *
    Number(gratificaciones) *
    (Number(bonificacion) / 100);

  const rentaBruta =
    ingresoAnual +
    bonificacionExtra;

  const rentaNeta =
    Math.max(
      0,
      rentaBruta - UIT * 7
    );

  const UIT_VALOR = UIT;

const tramos = [
  { limite: 5 * UIT_VALOR, tasa: 0.08 },
  { limite: 20 * UIT_VALOR, tasa: 0.14 },
  { limite: 35 * UIT_VALOR, tasa: 0.17 },
  { limite: 45 * UIT_VALOR, tasa: 0.20 },
  { limite: Infinity, tasa: 0.30 },
];

let impuesto = 0;
let restante = rentaNeta;
let anterior = 0;

for (const tramo of tramos) {

  if (restante <= 0) break;

  const rango = tramo.limite - anterior;

  const montoGravado = Math.min(restante, rango);

  impuesto += montoGravado * tramo.tasa;

  restante -= montoGravado;

  anterior = tramo.limite;

}

const retencion = impuesto / 12;

  function limpiar() {

    setSueldo("");

    setExtras("");

    setAsignacion("No");

    setBonificacion("9");

    setGratificaciones("2");

  }

  async function copiar() {

    await navigator.clipboard.writeText(

`Ingreso anual: S/ ${ingresoAnual.toFixed(2)}

Impuesto anual: S/ ${impuesto.toFixed(2)}

Retención mensual: S/ ${retencion.toFixed(2)}`

    );

  }

  return (

    <CalculatorLayout

      title="Calculadora de Quinta Categoría"

      description="Calcula la retención mensual estimada del Impuesto a la Renta."

      icon={Briefcase}

      indicator={`UIT ${UIT}`}

      indicatorLabel="Valor UIT"

    >

      <CalculatorForm

        fields={[

          {

            label:"Remuneración mensual",

            element:(

              <CalculatorInput

                prefix="S/"

                value={sueldo}

                onChange={setSueldo}

                placeholder="2500"

              />

            )

          },

          {

            label:"Gratificaciones",

            element:(

              <CalculatorSelect

                value={gratificaciones}

                onChange={setGratificaciones}

                options={[

                  {
                    label:"2 Gratificaciones",
                    value:"2"
                  },

                  {
                    label:"1 Gratificación",
                    value:"1"
                  },

                  {
                    label:"0 Gratificaciones",
                    value:"0"
                  }

                ]}

              />

            )

          },

          {

            label:"Bonificación",

            element:(

              <CalculatorSelect

                value={bonificacion}

                onChange={setBonificacion}

                options={[

                  {
                    label:"9%",
                    value:"9"
                  },

                  {
                    label:"6.75%",
                    value:"6.75"
                  }

                ]}

              />

            )

          },

          {

            label:"Asignación Familiar",

            element:(

              <CalculatorSelect

                value={asignacion}

                onChange={setAsignacion}

                options={[

                  {
                    label:"Sí",
                    value:"Si"
                  },

                  {
                    label:"No",
                    value:"No"
                  }

                ]}

              />

            )

          }

        ]}

      />

      <div className="mt-8">
  <label className="mb-2 block text-sm font-medium text-slate-700">
    Horas extras / Bonos
  </label>

  <CalculatorInput
    prefix="S/"
    value={extras}
    onChange={setExtras}
    placeholder="0"
  />
</div>

      <CalculatorActions

        onCopy={copiar}

        onClear={limpiar}

      />
            <CalculatorResults
        items={[
          {
            title: "Ingreso Anual",
            value: `S/ ${ingresoAnual.toFixed(2)}`,
            icon: Wallet,
            color: "slate",
          },
          {
            title: "Impuesto Anual",
            value: `S/ ${impuesto.toFixed(2)}`,
            icon: Calculator,
            color: "blue",
          },
          {
            title: "Retención Mensual",
            value: `S/ ${retencion.toFixed(2)}`,
            icon: Briefcase,
            color: "green",
          },
        ]}
      />

      <CalculatorInfo
        title="¿Cómo se calcula la Quinta Categoría?"
        description="La renta de quinta categoría grava los ingresos de los trabajadores dependientes. Primero se proyecta el ingreso anual, luego se descuentan 7 UIT y sobre el excedente se aplica la escala progresiva acumulativa establecida por SUNAT."

        leftTitle="Ingreso anual"

        leftItems={[
          "12 remuneraciones",
          "Gratificaciones",
          "Bonificación extraordinaria",
          "Otros ingresos computables",
        ]}

        rightTitle="Cálculo del impuesto"

        rightItems={[
          "Se descuentan 7 UIT",
          "Se aplican los tramos progresivos",
          "Se obtiene el impuesto anual",
          "La retención mensual es referencial",
        ]}
      />

      <CalculatorCTA />

      <CalculatorFeatures />

    </CalculatorLayout>

  );

}