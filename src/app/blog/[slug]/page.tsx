import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "../posts";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { title, description, slug } = await getPost(props);
  return {
    title: title + " | KontApp",
    alternates: { canonical: "https://kontapp.pe/blog/" + slug },
    description,
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: "2026-12-13",
    },
  };
}
export default async function Article(props: Props) {
  const p = await getPost(props);
  return (
    <article className="mx-auto max-w-3xl px-6 py-14 text-lg leading-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.description,
            datePublished: "2026-12-13",
            author: { "@type": "Organization", name: "KontApp" },
          }),
        }}
      />
      <Link href="/blog" className="text-teal-800">
        ← Recursos
      </Link>{" "}
      · 13 diciembre 2026
      <h1 className="my-6 text-4xl font-extrabold text-slate-900">{p.title}</h1>
      <p>{p.description}</p>
      {p.steps.map(([title, text]) => (
        <section key={title}>
          <h2 className="mt-8 mb-2 text-2xl font-bold">{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p className="my-8 text-sm">
        Información orientativa. Consulta las reglas vigentes en{" "}
        {p.category === "Planillas" ? (
          <a className="underline" href="https://www.gob.pe/mtpe">
            MTPE
          </a>
        ) : (
          <a className="underline" href="https://www.sunat.gob.pe/">
            SUNAT
          </a>
        )}
        .
      </p>
      <Link className="font-bold text-teal-800 underline" href={p.link}>
        {p.action} →
      </Link>
    </article>
  );
}
