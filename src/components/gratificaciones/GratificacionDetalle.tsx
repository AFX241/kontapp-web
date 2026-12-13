interface Props {
  sueldo: number;
  asignacion: number;
  horasExtras: number;
  comisiones: number;
  remuneracionComputable: number;
}

export default function GratificacionDetalle({
  sueldo,
  asignacion,
  horasExtras,
  comisiones,
  remuneracionComputable,
}: Props) {

  const money = (n: number) =>
    n.toLocaleString("es-PE", {
      style: "currency",
      currency: "PEN",
    });

  return (
    <div className="mt-10 rounded-2xl border bg-slate-50 p-6">

      <h3 className="mb-6 text-lg font-semibold">
        Detalle del Cálculo
      </h3>

      <div className="space-y-3">

        <div className="flex flex-wrap justify-between gap-1">
          <span>Sueldo</span>
          <strong>{money(sueldo)}</strong>
        </div>

        <div className="flex flex-wrap justify-between gap-1">
          <span>Asignación Familiar</span>
          <strong>{money(asignacion)}</strong>
        </div>

        <div className="flex flex-wrap justify-between gap-1">
          <span>Horas Extras</span>
          <strong>{money(horasExtras)}</strong>
        </div>

        <div className="flex flex-wrap justify-between gap-1">
          <span>Comisiones</span>
          <strong>{money(comisiones)}</strong>
        </div>

        <hr />

        <div className="flex flex-wrap justify-between gap-1 text-lg font-bold">

          <span>Remuneración Computable</span>

          <span>{money(remuneracionComputable)}</span>

        </div>

      </div>

    </div>
  );
}