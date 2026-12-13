"use client";

import { useMemo, useState } from "react";
import { Gift } from "lucide-react";

import PageHeader from "@/components/layout/PageHeader";

import GratificacionForm from "@/components/gratificaciones/GratificacionForm";
import GratificacionResultados from "@/components/gratificaciones/GratificacionResultados";
import GratificacionDetalle from "@/components/gratificaciones/GratificacionDetalle";

import { calcularGratificacion } from "@/lib/calcularGratificacion";

export default function GratificacionPage() {

  const [sueldo, setSueldo] = useState("");
  const [asignacion, setAsignacion] = useState("no");
  const [horasExtras, setHorasExtras] = useState("");
  const [comisiones, setComisiones] = useState("");
  const [meses, setMeses] = useState("6");
  const [dias, setDias] = useState("0");
  const [bonificacion, setBonificacion] = useState("9");

  const resultado = useMemo(() => {

    return calcularGratificacion({
      sueldo: Number(sueldo) || 0,
      asignacionFamiliar: asignacion === "si",
      horasExtras: Number(horasExtras) || 0,
      comisiones: Number(comisiones) || 0,
      meses: Number(meses) || 0,
      dias: Number(dias) || 0,
      porcentajeBonificacion: Number(bonificacion),
    });

  }, [
    sueldo,
    asignacion,
    horasExtras,
    comisiones,
    meses,
    dias,
    bonificacion,
  ]);

  return (
    <>
      <PageHeader
        title="Calculadora de Gratificaciones"
        description="Calcula la gratificación legal, la bonificación extraordinaria y el total a recibir."
        icon={Gift}
      />

      <div className="rounded-3xl bg-white p-4 sm:p-10 shadow-xl">

        <GratificacionForm
          sueldo={sueldo}
          setSueldo={setSueldo}
          asignacion={asignacion}
          setAsignacion={setAsignacion}
          horasExtras={horasExtras}
          setHorasExtras={setHorasExtras}
          comisiones={comisiones}
          setComisiones={setComisiones}
          meses={meses}
          setMeses={setMeses}
          dias={dias}
          setDias={setDias}
          bonificacion={bonificacion}
          setBonificacion={setBonificacion}
        />

        <GratificacionResultados
          remuneracionComputable={resultado.remuneracionComputable}
          gratificacion={resultado.gratificacion}
          bonificacion={resultado.bonificacion}
          total={resultado.total}
        />

        <GratificacionDetalle
          sueldo={Number(sueldo) || 0}
          asignacion={asignacion === "si" ? 113 : 0}
          horasExtras={Number(horasExtras) || 0}
          comisiones={Number(comisiones) || 0}
          remuneracionComputable={resultado.remuneracionComputable}
        />

      </div>
    </>
  );
}