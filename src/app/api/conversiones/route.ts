import { getCloudflareContext } from "@opennextjs/cloudflare/cloudflare-context";
import { conversionHandler } from "../../../lib/conversions";
import { persist, type ConversionDB } from "../../../lib/conversionStore";

declare global {
  interface CloudflareEnv {
    CONVERSIONS_DB?: ConversionDB;
  }
}

const validateOnly = conversionHandler();
const measure = conversionHandler(async entry => {
  const db = getCloudflareContext().env.CONVERSIONS_DB;
  if (!db) throw new Error("Falta CONVERSIONS_DB");
  await persist(db, entry);
});

export function POST(request: Request) {
  return process.env.CONVERSIONS_ENABLED === "true"
    ? measure(request)
    : validateOnly(request);
}
