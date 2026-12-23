// Stable codes keep the payload below 48 bytes. Never transmit raw paths.
export const pages: Record<string, string> = {
  "/": "inicio", "/contacto": "contacto", "/software": "software",
  "/servicios": "catalogo", "/servicios/contabilidad": "contabilidad",
  "/servicios/constitucion": "constitucion", "/servicios/sire": "sire",
  "/servicios/declaraciones": "declaraciones", "/servicios/planillas": "planillas",
  "/servicios/tributaria": "tributaria", "/servicios/herramientas-contables": "herramientas",
  "/calculadoras": "calculos", "/calculadoras/cts": "calc-cts", "/cts": "cts",
  "/calculadoras/calculadora-igv": "igv", "/calculadoras/quinta-categoria": "quinta",
  "/gratificaciones": "gratif", "/blog": "blog",
  "/blog/sunat-vencimientos-2026": "art-sunat", "/blog/sire-sunat": "art-sire",
  "/blog/calcular-igv": "art-igv", "/blog/gratificaciones": "art-gratif",
  "/blog/cts": "art-cts", "/blog/errores-declaraciones": "art-errores",
  "/blog/regimen-tributario": "art-regimen",
};

export const placements = ["hero", "cierre", "pie", "directo", "atajo", "tools", "resultado", "catalogo"] as const;
export type Placement = typeof placements[number];
