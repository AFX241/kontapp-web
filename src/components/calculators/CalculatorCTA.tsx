import WhatsApp from "@/components/WhatsApp";
export default function CalculatorCTA() {
  return (
    <div className="mt-12 rounded-3xl bg-blue-600 p-8 text-white shadow-xl">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-3xl font-bold">¿Necesitas asesoría contable?</h3>

          <p className="mt-3 text-blue-100">
            Nuestro equipo puede ayudarte con tus obligaciones tributarias.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <WhatsApp placement="resultado" topic="herramientas">Consultar por WhatsApp</WhatsApp>

          <a
            href="mailto:contacto@kontapp.pe"
            className="rounded-2xl border border-white/40 px-8 py-4"
          >
            Correo
          </a>
        </div>
      </div>
    </div>
  );
}
