import Link from "next/link";
import { posts } from "./posts";
export const metadata = {
  alternates: { canonical: "https://kontapp.pe/blog" },
  title: "Noticias contables y guías SUNAT en Perú | KontApp",
  description:
    "Consulta novedades tributarias, ejemplos de IGV, CTS y gratificaciones para empresas peruanas.",
};
export default function Blog() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 text-slate-900">
      <h1 className="mb-6 text-4xl font-extrabold">
        Noticias y guías contables
      </h1>
      <Link className="font-bold text-teal-800 underline" href="/calculadoras">
        Herramientas y calculadoras gratuitas →
      </Link>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {posts.map((post, i) => (
          <Link
            key={post.slug}
            href={"/blog/" + post.slug}
            className={
              "rounded-2xl border p-7 hover:border-teal-700 " +
              (i === 0 ? "bg-teal-50 md:col-span-2" : "")
            }
          >
            <strong className="text-teal-800">
              {post.category} · 13 dic 2026
            </strong>
            <h2 className="my-4 text-2xl font-bold">{post.title}</h2>
            <p>{post.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
