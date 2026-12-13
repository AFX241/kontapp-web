import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Tools from "@/components/home/Tools";
import CTA from "@/components/home/CTA";
import Link from "next/link";
export const metadata = {
  alternates: { canonical: "https://kontapp.pe/" },
  title: "Estudio contable en Perú para pymes | KontApp",
  description:
    "Asesoría contable en Perú para pymes y emprendedores. Declaraciones SUNAT, SIRE y planillas. Primera consulta gratis por WhatsApp.",
};

export default function Home() {
  return (
    <>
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
