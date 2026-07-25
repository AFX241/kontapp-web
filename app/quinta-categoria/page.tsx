"use client";

import { useMemo, useState } from "react";
import { Briefcase } from "lucide-react";

import PageHeader from "@/components/layout/PageHeader";
import QuintaForm from "@/components/quinta/QuintaForm";
import QuintaResultados from "@/components/quinta/QuintaResultados";
import QuintaDetalle from "@/components/quinta/QuintaDetalle";
import { calcularQuinta } from "@/lib/calcularQuinta";

export default function QuintaCategoria() {
  const [sueldo, setSueldo] = useState("");
  const [gratificaciones, setGratificaciones] = useState("2");
  const [bonificacion, setBonificacion] = useState("9");
  const [asignacion, setAsignacion] = useState("no");
  const [horasExtras, setHorasExtras] = useState("");
  const [bonos, setBonos] = useState("");
  const [mesIngreso, setMesIngreso] = useState(1);
  const [mesCalculo, setMesCalculo] = useState(
    new Date().getMonth() + 1
  );

  const resultado = useMemo(() => {
    return calcularQuinta({
      sueldo: Number(sueldo) || 0,
      gratificaciones: Number(gratificaciones),
      bonificacion: Number(bonificacion),
      asignacionFamiliar: asignacion === "si",
      horasExtras: Number(horasExtras) || 0,
      bonos: Number(bonos) || 0,
      mesIngreso,
      mesCalculo,
    });
  }, [
    sueldo,
    gratificaciones,
    bonificacion,
    asignacion,
    horasExtras,
    bonos,
    mesIngreso,
    mesCalculo,
  ]);

  return (
    <>
      <PageHeader
        title="Calculadora Quinta Categoría"
        description="Calcula la proyección anual de ingresos y la retención mensual del Impuesto a la Renta de Quinta Categoría."
        icon={Briefcase}
      />

      <div className="rounded-3xl bg-white p-10 shadow-xl">
        <QuintaForm
          sueldo={sueldo}
          setSueldo={setSueldo}
          gratificaciones={gratificaciones}
          setGratificaciones={setGratificaciones}
          bonificacion={bonificacion}
          setBonificacion={setBonificacion}
          asignacion={asignacion}
          setAsignacion={setAsignacion}
          horasExtras={horasExtras}
          setHorasExtras={setHorasExtras}
          bonos={bonos}
          setBonos={setBonos}
          mesIngreso={mesIngreso}
          setMesIngreso={setMesIngreso}
          mesCalculo={mesCalculo}
          setMesCalculo={setMesCalculo}
        />

        <div className="mt-10">
          <QuintaResultados
            ingresoAnual={resultado.ingresoAnual}
            rentaNeta={resultado.rentaNeta}
            impuesto={resultado.impuesto}
            retencionMensual={resultado.retencionMensual}
          />
        </div>

        <div className="mt-10">
          <QuintaDetalle detalle={resultado} />
        </div>
      </div>
    </>
  );
}