import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { whatsapp } from "@/lib/contact";
export default function Hero() {
  return (
    <section className="bg-[linear-gradient(110deg,#f8fcfb_30%,#ddf6ef)] text-[#102b43]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-4 px-5 py-12 lg:grid-cols-[1.06fr_1fr] lg:py-16">
        <div>
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-[.15em] text-teal-800">
            <span className="h-0.5 w-8 bg-teal-600" />
            ESTUDIO CONTABLE EN PERÚ
          </p>
          <h1 className="my-6 text-[clamp(2.5rem,5vw,4.55rem)] leading-[1.08] font-extrabold tracking-[-.055em]">
            Tu contabilidad
            <br />
            al día,{" "}
            <span className="text-[#008470]">
              tu negocio
              <br />
              en crecimiento.
            </span>
          </h1>
          <p className="max-w-lg text-lg leading-8 text-slate-600">
            Nos encargamos de tus declaraciones ante SUNAT, libros electrónicos
            y planillas. Asesoría personalizada para emprendedores y pymes en
            todo el Perú.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5 font-bold">
            <a
              className="flex items-center gap-2 rounded-xl bg-[#007965] px-6 py-4 text-white shadow-md hover:bg-teal-900"
              href={whatsapp}
            >
              <MessageCircle />
              Consultar por WhatsApp
            </a>
            <Link
              className="flex items-center gap-2 hover:underline"
              href="/servicios"
            >
              Ver servicios <ArrowRight size={18} />
            </Link>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-600">
            <CheckCircle2 className="text-teal-700" size={17} />
            Primera asesoría gratuita
          </p>
        </div>
        <Image
          src="/balance.svg"
          alt=""
          width={570}
          height={490}
          priority
          className="mx-auto w-full max-w-xl"
        />
      </div>
    </section>
  );
}
