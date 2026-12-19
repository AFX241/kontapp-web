"use client";

import { MessageCircle } from "lucide-react";
import { chat, inquiry, type Topic } from "@/lib/contact";

export function measure(action: "clic" | "formulario", topic: Topic) {
  if (process.env.NEXT_PUBLIC_CONVERSIONS_ENABLED !== "true") return;
  if (navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  void fetch("/api/conversiones", {
    method: "POST",
    headers: { "X-KontApp-Event": "1" },
    body: action + "/" + topic,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => undefined);
}

export default function WhatsApp({ topic, children = "Cotizar por WhatsApp" }: {
  topic: Topic;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={chat(inquiry(topic))}
      onClick={() => measure("clic", topic)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-center font-bold text-white shadow-sm ring-1 ring-white/50 hover:bg-emerald-900"
    >
      <MessageCircle size={20} aria-hidden />{children}
    </a>
  );
}
