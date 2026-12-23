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
  if (topic === "planillas") return greeting + "Quiero cotizar la gestión mensual de planillas. ¿Incluye beneficios laborales?";
  if (topic === "sire") return greeting + "Quisiera cotizar la revisión de mis registros de compras y ventas en SIRE.";
  if (topic === "constitucion") return greeting + "Quiero constituir una empresa. ¿Qué trámites incluye la cotización y cuánto demora?";
  if (topic === "declaraciones") return greeting + "Necesito declarar ante SUNAT. ¿Qué documentos requieren y cuánto cuesta el servicio?";
  if (topic === "tributaria") return greeting + "Quisiera cotizar una asesoría sobre mis obligaciones tributarias. ¿Cómo puedo coordinar una consulta?";
  if (topic === "contabilidad") return greeting + "Quisiera cotizar la contabilidad mensual de mi negocio. ¿Qué incluye y cómo calculan el precio?";
  if (topic === "software")
    return greeting + "Me interesa Software KontApp. ¿Qué funciones están disponibles y cuáles son los requisitos y costos?";
  if (topic === "otro") return greeting + "Quisiera hacer una consulta.";
  if (topic === "herramientas") return greeting + "Necesito orientación sobre las calculadoras contables.";
  return greeting + "Quisiera cotizar " + topics[topic] + ". ¿Qué incluye el servicio y qué información necesitan para darme un precio?";
}

export const whatsapp = chat(inquiry("servicios"));

export const questions: Record<Topic, string> = {
  servicios: "¿A qué se dedica tu negocio?",
  contabilidad: "¿Cuántos comprobantes manejas al mes?",
  declaraciones: "¿Qué periodo necesitas declarar?",
  tributaria: "¿En qué régimen tributario estás?",
  planillas: "¿Cuántos trabajadores tienes?",
  constitucion: "¿Cuántos socios participarán?",
  sire: "¿Qué periodo necesitas revisar?",
  facturacion: "¿Qué tipo de comprobante necesitas emitir?",
  software: "¿Qué tarea quieres automatizar?",
  herramientas: "¿Qué calculadora estás usando?",
  otro: "¿Qué tema te interesa?",
};

export function quote(topic: Topic, answer: string, details: string) {
  return [inquiry(topic), answer.trim() && questions[topic] + " " + answer.trim(),
    details.trim()].filter(Boolean).join("\n");
}
