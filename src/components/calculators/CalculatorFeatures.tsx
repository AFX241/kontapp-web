export default function CalculatorFeatures() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3">

      <div className="rounded-2xl border bg-white p-6 text-center">

        <div className="text-3xl">⚡</div>

        <h4 className="mt-3 font-semibold">
          Cálculo inmediato
        </h4>

        <p className="mt-2 text-sm text-slate-500">
          Obtén resultados en segundos.
        </p>

      </div>

      <div className="rounded-2xl border bg-white p-6 text-center">

        <div className="text-3xl">🇵🇪</div>

        <h4 className="mt-3 font-semibold">
          Legislación peruana
        </h4>

        <p className="mt-2 text-sm text-slate-500">
          Basado en normas tributarias vigentes.
        </p>

      </div>

      <div className="rounded-2xl border bg-white p-6 text-center">

        <div className="text-3xl">🔒</div>

        <h4 className="mt-3 font-semibold">
          Privacidad
        </h4>

        <p className="mt-2 text-sm text-slate-500">
          No almacenamos los datos ingresados.
        </p>

      </div>

    </div>
  );
}