import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-4">

          <div>
            <h3 className="text-xl font-bold text-blue-600">
              KontApp
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Plataforma contable para empresas y emprendedores.
            </p>
          </div>

          <div>
  <h3 className="text-lg font-semibold text-slate-900">
    Empresa
  </h3>

  <ul className="mt-4 space-y-2 text-sm text-slate-600">

    <li>
      <Link href="/" className="hover:text-blue-600 transition">
        Inicio
      </Link>
    </li>

    <li>
      <Link href="/servicios" className="hover:text-blue-600 transition">
        Servicios
      </Link>
    </li>

    <li>
      <Link href="/contacto" className="hover:text-blue-600 transition">
        Contacto
      </Link>
    </li>

    <li>
      <Link href="/blog" className="hover:text-blue-600 transition">
        Blog
      </Link>
    </li>

  </ul>
</div>

          <div>
  <h3 className="text-lg font-semibold text-slate-900">
    Herramientas
  </h3>

  <ul className="mt-4 space-y-2 text-sm text-slate-600">

    <li>
      <Link
        href="/calculadoras/calculadora-igv"
        className="hover:text-blue-600 transition"
      >
        IGV
      </Link>
    </li>

    <li>
      <Link
        href="/calculadoras/quinta-categoria"
        className="hover:text-blue-600 transition"
      >
        Quinta Categoría
      </Link>
    </li>

    <li>
      <Link
        href="/calculadoras/cts"
        className="hover:text-blue-600 transition"
      >
        CTS
      </Link>
    </li>

    <li>
      <Link
        href="/gratificaciones"
        className="hover:text-blue-600 transition"
      >
        Gratificaciones
      </Link>
    </li>

  </ul>
</div>

          <div>
            <h4 className="font-semibold">Contacto</h4>

            <a
  href="mailto:contacto@kontapp.pe"
  className="text-sm text-slate-600 hover:text-blue-600 transition"
>
  contacto@kontapp.pe
</a>

          </div>

        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} KontApp. Todos los derechos reservados.
        </div>

      </div>
    </footer>
  );
}