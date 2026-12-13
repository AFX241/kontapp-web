export function chat(message: string) {
  return "https://wa.me/51932361792?text=" + encodeURIComponent(message);
}
export const whatsapp = chat(
  "Hola KontApp, quiero una primera asesoría contable gratuita para mi negocio.",
);
