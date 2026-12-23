"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { chat, inquiry, isTopic, type Topic } from "@/lib/contact";

import { pages, type Placement } from "@/lib/attribution";

export function measure(action: "clic" | "formulario", topic: Topic, placement: Placement | "form") {
  if (process.env.NEXT_PUBLIC_CONVERSIONS_ENABLED !== "true") return;
  if (navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  const page = pages[window.location.pathname];
  if (!page) return;
  void fetch("/api/conversiones", {
    method: "POST",
    headers: { "X-KontApp-Event": "1" },
    body: [action, topic, page, placement].join("/"),
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => undefined);
}

export function FooterWhatsApp() {
  const code = pages[usePathname()];
  const topic = isTopic(code) ? code : "servicios";
  return <WhatsApp placement="pie" topic={topic}>Contacto por WhatsApp</WhatsApp>;
}

export function ServiceContact({ topic }: { topic: Topic }) {
  return (
    <div className="mt-6">
      <WhatsApp placement="hero" topic={topic} />
      <a className="mt-3 block w-fit py-2 font-semibold underline" href={`/contacto?servicio=${topic}#cotizar`}>
        Preparar mi cotización
      </a>
    </div>
  );
}

export default function WhatsApp({ topic, placement, children = "Cotizar por WhatsApp" }: {
  topic: Topic;
  placement: Placement;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={chat(inquiry(topic))}
      onClick={() => measure("clic", topic, placement)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-center font-bold text-white shadow-sm ring-1 ring-white/50 hover:bg-emerald-900"
    >
      <MessageCircle size={20} aria-hidden />{children}
    </a>
  );
}
