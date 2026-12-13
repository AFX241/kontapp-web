interface Props {
  sueldo: string;
  setSueldo: (value: string) => void;

  asignacion: string;
  setAsignacion: (value: string) => void;

  horasExtras: string;
  setHorasExtras: (value: string) => void;

  comisiones: string;
  setComisiones: (value: string) => void;

  meses: string;
  setMeses: (value: string) => void;

  dias: string;
  setDias: (value: string) => void;

  bonificacion: string;
  setBonificacion: (value: string) => void;
}

export default function GratificacionForm({
  sueldo,
  setSueldo,
  asignacion,
  setAsignacion,
  horasExtras,
  setHorasExtras,
  comisiones,
  setComisiones,
  meses,
  setMeses,
  dias,
  setDias,
  bonificacion,
  setBonificacion,
}: Props) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">

      <div>
        <label className="mb-2 block font-medium">
          Sueldo
        </label>

        <input
          type="number"
          value={sueldo}
          onChange={(e) => setSueldo(e.target.value)}
          className="w-full rounded-xl border p-4"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Asignación Familiar
        </label>

        <select
          value={asignacion}
          onChange={(e) => setAsignacion(e.target.value)}
          className="w-full rounded-xl border p-4"
        >
          <option value="no">No</option>
          <option value="si">Sí</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Promedio Horas Extras
        </label>

        <input
          type="number"
          value={horasExtras}
          onChange={(e) => setHorasExtras(e.target.value)}
          className="w-full rounded-xl border p-4"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Promedio Comisiones
        </label>

        <input
          type="number"
          value={comisiones}
          onChange={(e) => setComisiones(e.target.value)}
          className="w-full rounded-xl border p-4"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Meses Computables
        </label>

        <input
          type="number"
          value={meses}
          onChange={(e) => setMeses(e.target.value)}
          className="w-full rounded-xl border p-4"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Días Computables
        </label>

        <input
          type="number"
          value={dias}
          onChange={(e) => setDias(e.target.value)}
          className="w-full rounded-xl border p-4"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Régimen de Salud
        </label>

        <select
          value={bonificacion}
          onChange={(e) => setBonificacion(e.target.value)}
          className="w-full rounded-xl border p-4"
        >
          <option value="9">EsSalud (9%)</option>
          <option value="6.75">EPS (6.75%)</option>
        </select>
      </div>

    </div>
  );
}