import { conversionHandler } from "../../../lib/conversions";

const validateOnly = conversionHandler();
const measure = conversionHandler(entry => {
  console.info(JSON.stringify({ event: "whatsapp", ...entry }));
});

export function POST(request: Request) {
  return process.env.CONVERSIONS_ENABLED === "true"
    ? measure(request)
    : validateOnly(request);
}
