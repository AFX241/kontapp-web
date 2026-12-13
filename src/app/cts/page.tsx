"use client";

import { useMemo, useState } from "react";
import { Briefcase } from "lucide-react";

import PageHeader from "@/components/layout/PageHeader";
import CTSForm from "@/components/cts/CTSForm";
import CTSResultados from "@/components/cts/CTSResultados";
import CTSDetalle from "@/components/cts/CTSDetalle";

import { calcularCTS } from "@/lib/calcularCTS";

export default function CTSPage() {
  const [sueldo, setSueldo] = useState("");
  const [asignacion, setAsignacion] = useState("no");
  const [horasExtras, setHorasExtras] = useState("");
  const [comisiones, setComisiones] = useState("");
  const [gratificacion, setGratificacion] = useState("");

  const [meses, setMeses] = useState("6");
  const [dias, setDias] = useState("0");

  const resultado = useMemo(() => {
    return calcularCTS({
      sueldo: Number(sueldo) || 0,
      asignacionFamiliar: asignacion === "si",
      horasExtras: Number(horasExtras) || 0,
      comisiones: Number(comisiones) || 0,
      gratificacion: Number(gratificacion) || 0,
      meses: Number(meses) || 0,
      dias: Number(dias) || 0,
    });
  }, [
    sueldo,
    asignacion,
    horasExtras,
    comisiones,
    gratificacion,
    meses,
    dias,
  ]);

  return (
    <>
      <PageHeader
        title="Calculadora de CTS"
        description="Calcula la Compensación por Tiempo de Servicios según la remuneración computable."
        icon={Briefcase}
      />

      <div className="rounded-3xl bg-white p-4 sm:p-10 shadow-xl">

        <CTSForm
          sueldo={sueldo}
          setSueldo={setSueldo}
          asignacion={asignacion}
          setAsignacion={setAsignacion}
          horasExtras={horasExtras}
          setHorasExtras={setHorasExtras}
          comisiones={comisiones}
          setComisiones={setComisiones}
          gratificacion={gratificacion}
          setGratificacion={setGratificacion}
          meses={meses}
          setMeses={setMeses}
          dias={dias}
          setDias={setDias}
        />

        <CTSResultados
          remuneracionComputable={resultado.remuneracionComputable}
          meses={Number(meses)}
          dias={Number(dias)}
          cts={resultado.cts}
        />

        <CTSDetalle
          sueldo={Number(sueldo) || 0}
          asignacion={asignacion === "si" ? 113 : 0}
          horasExtras={Number(horasExtras) || 0}
          comisiones={Number(comisiones) || 0}
          gratificacion={Number(gratificacion) || 0}
          remuneracionComputable={
            resultado.remuneracionComputable
          }
        />

      </div>
    </>
  );
}