import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Laptop } from "lucide-react";
import WhatsApp from "@/components/WhatsApp";

export default function Hero() {
  return (
    <section className="bg-linear-to-br from-white via-blue-50 to-emerald-100 text-[#102b43]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-12 lg:grid-cols-[1.15fr_1fr] lg:py-16">
        <div>
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-widest text-teal-800">
            <span className="h-0.5 w-8 bg-teal-600" />
            PARA EMPRESAS Y EMPRENDEDORES EN PERÚ
          </p>
          <h1 className="my-5 text-[clamp(2.1rem,5vw,4.3rem)] leading-[1.08] font-extrabold tracking-tight">
            Servicios Contables <span className="text-teal-800">para tu empresa</span>
          </h1>
          <p className="max-w-lg text-lg leading-8 text-slate-700">
            ¿Buscas un contador? Cotiza la gestión de tus declaraciones ante SUNAT, libros electrónicos y planillas.
          </p>
          <div className="my-7 flex flex-wrap items-center gap-5">
            <WhatsApp placement="hero" topic="servicios" />
            <Link className="flex items-center gap-2 font-bold hover:underline" href="/servicios">
              Ver servicios <ArrowRight size={18} />
            </Link>
          </div>
          <Link href="/software" className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm hover:border-blue-500">
            <Laptop className="hidden shrink-0 rounded-xl bg-blue-50 p-2 text-blue-800 sm:block" size={48} />
            <span>
              <strong className="block text-xl text-blue-900">Software KontApp</strong>
              Consulta funciones, disponibilidad y costos del software.
            </span>
            <ArrowRight className="shrink-0 text-blue-800" />
          </Link>
        </div>
        <Image src="/balance.svg" alt="" width={570} height={490} priority className="mx-auto w-full max-w-xl" />
      </div>
    </section>
  );
}
