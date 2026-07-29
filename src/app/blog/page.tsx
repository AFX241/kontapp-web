import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Tag,
} from "lucide-react";

const posts = [
  {
    title: "¿Qué es el SIRE y cómo funciona en 2026?",
    description:
      "Aprende cómo presentar correctamente el Registro de Compras y Ventas Electrónico.",
    category: "SUNAT",
    date: "10 Enero 2026",
    time: "5 min",
  },
  {
    title: "Cómo calcular correctamente el IGV",
    description:
      "Guía práctica con ejemplos para empresas y emprendedores.",
    category: "Tributario",
    date: "05 Enero 2026",
    time: "4 min",
  },
  {
    title: "Gratificaciones: guía completa",
    description:
      "Todo lo que debes conocer sobre el cálculo de gratificaciones.",
    category: "Laboral",
    date: "02 Enero 2026",
    time: "6 min",
  },
  {
    title: "CTS paso a paso",
    description:
      "Aprende cómo calcular la Compensación por Tiempo de Servicios.",
    category: "Laboral",
    date: "28 Diciembre 2025",
    time: "5 min",
  },
  {
    title: "Errores frecuentes en las declaraciones SUNAT",
    description:
      "Evita multas revisando estos errores comunes.",
    category: "SUNAT",
    date: "20 Diciembre 2025",
    time: "7 min",
  },
  {
    title: "¿Qué régimen tributario me conviene?",
    description:
      "Comparativa entre RUS, RER, MYPE y Régimen General.",
    category: "Tributario",
    date: "15 Diciembre 2025",
    time: "8 min",
  },
];

export default function BlogPage() {
  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-28">

        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
            Centro de Conocimiento
          </span>

          <h1 className="mt-8 text-6xl font-black text-white">
            Blog KontApp
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Noticias tributarias, guías prácticas y novedades sobre SUNAT,
            SIRE, impuestos y legislación laboral en Perú.
          </p>

        </div>

      </section>

      {/* ARTÍCULO DESTACADO */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="overflow-hidden rounded-[36px] bg-gradient-to-r from-blue-600 to-cyan-500 p-12 text-white">

          <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
            Artículo Destacado
          </span>

          <h2 className="mt-6 max-w-3xl text-5xl font-black">
            Todo lo que debes saber sobre el SIRE en 2026
          </h2>

          <p className="mt-6 max-w-2xl text-lg text-blue-100">
            Conoce las obligaciones, cambios recientes y recomendaciones para evitar observaciones de SUNAT.
          </p>

          <Link
            href="#"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-700"
          >
            Leer artículo
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* ARTÍCULOS */}

      <section className="mx-auto max-w-7xl px-6 pb-28">

        <div className="mb-14 flex items-center gap-3">

          <BookOpen className="text-blue-600" />

          <h2 className="text-4xl font-black">
            Últimos artículos
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {posts.map((post) => (

            <article
              key={post.title}
              className="group rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >

              <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                {post.category}
              </span>

              <h3 className="mt-6 text-2xl font-bold group-hover:text-blue-600">
                {post.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                {post.description}
              </p>

              <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">

                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {post.date}
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  {post.time}
                </div>

              </div>

              <Link
                href="#"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600"
              >
                Leer más

                <ArrowRight size={18} />

              </Link>

            </article>

          ))}

        </div>

      </section>

      {/* CATEGORÍAS */}

      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <h2 className="mb-10 text-center text-4xl font-black">
            Explorar por categoría
          </h2>

          <div className="flex flex-wrap justify-center gap-4">

            {[
              "SUNAT",
              "SIRE",
              "Tributario",
              "Laboral",
              "Facturación Electrónica",
              "Contabilidad",
            ].map((item) => (

              <button
                key={item}
                className="flex items-center gap-2 rounded-full border bg-white px-6 py-3 shadow-sm transition hover:bg-blue-600 hover:text-white"
              >
                <Tag size={18} />
                {item}
              </button>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}