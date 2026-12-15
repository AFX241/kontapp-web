export function chat(message: string) {
  return "https://wa.me/51932361792?text=" + encodeURIComponent(message);
}

export const topics = {
  servicios: "Servicios Contables",
  contabilidad: "Contabilidad integral",
  declaraciones: "Declaraciones SUNAT",
  tributaria: "Asesoría tributaria",
  planillas: "Planillas",
  constitucion: "Constitución de empresas",
  sire: "Registros electrónicos SIRE",
  facturacion: "Facturación electrónica",
  software: "Software KontApp",
  herramientas: "Calculadoras contables",
  otro: "Otra consulta",
};

export type Topic = keyof typeof topics;

export function isTopic(value: unknown): value is Topic {
  return typeof value === "string" && Object.hasOwn(topics, value);
}

export function inquiry(topic: Topic) {
  const greeting = "Hola, KontApp. ";
  if (topic === "software")
    return greeting + "Me interesa Software KontApp. ¿Qué funciones están disponibles y cuáles son los requisitos y costos?";
  if (topic === "otro") return greeting + "Quisiera hacer una consulta.";
  if (topic === "herramientas") return greeting + "Necesito orientación sobre las calculadoras contables.";
  return greeting + "Quisiera cotizar " + topics[topic] + ". ¿Qué incluye el servicio y qué información necesitan para darme un precio?";
}

export const whatsapp = chat(inquiry("servicios"));
