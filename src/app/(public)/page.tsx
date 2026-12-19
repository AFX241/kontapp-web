import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Tools from "@/components/home/Tools";
import CTA from "@/components/home/CTA";
import Link from "next/link";
export const metadata = {
  alternates: { canonical: "https://kontapp.pe/" },
  title: "Servicios contables en Perú y Software KontApp",
  description:
    "Asesoría contable en Perú para pymes y emprendedores. Declaraciones SUNAT, SIRE y planillas. Cotiza por WhatsApp o consulta por Software KontApp.",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "KontApp",
  url: metadata.alternates.canonical,
  telephone: "+51932361792",
  areaServed: "Perú",
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }} />
      <Hero />
      <Services />
      <Tools />
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-5 text-3xl font-bold">Noticias y guías contables</h2>
        <Link className="font-bold text-teal-800 underline" href="/blog">
          Consultar novedades de SUNAT y guías para mi negocio →
        </Link>
      </section>
      <CTA />
    </>
  );
}
