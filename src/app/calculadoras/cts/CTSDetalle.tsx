interface Props {
  sueldo: number;
  asignacion: number;
  horasExtras: number;
  comisiones: number;
  gratificacion: number;
  remuneracionComputable: number;
}

export default function CTSDetalle({
  sueldo,
  asignacion,
  horasExtras,
  comisiones,
  gratificacion,
  remuneracionComputable,
}: Props) {
  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h3 className="mb-6 text-xl font-bold text-slate-800">
        Detalle del cálculo
      </h3>

      <div className="space-y-3 text-slate-700">

        <div className="flex justify-between">
          <span>Sueldo</span>
          <span>S/ {sueldo.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Asignación Familiar</span>
          <span>S/ {asignacion.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Promedio Horas Extras</span>
          <span>S/ {horasExtras.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Promedio Comisiones</span>
          <span>S/ {comisiones.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>1/6 Gratificación</span>
          <span>S/ {(gratificacion / 6).toFixed(2)}</span>
        </div>

        <hr />

        <div className="flex justify-between text-lg font-bold text-blue-600">
          <span>Remuneración Computable</span>
          <span>S/ {remuneracionComputable.toFixed(2)}</span>
        </div>

      </div>
    </div>
  );
}