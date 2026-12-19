import { conversionHandler } from "../../../lib/conversions";

export const POST = conversionHandler(entry => {
  console.info(JSON.stringify({ event: "whatsapp", ...entry }));
});
