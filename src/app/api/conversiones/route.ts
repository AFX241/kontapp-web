import { isTopic } from "../../../lib/contact";

export async function POST(request: Request) {
  const headers = request.headers;
  if (headers.get("sec-fetch-site") !== "same-origin")
    return new Response(null, { status: 403 });
  if (headers.get("dnt") === "1" || headers.get("sec-gpc") === "1")
    return new Response(null, { status: 204 });

  const length = Number(headers.get("content-length"));
  if (!length || length > 48) return new Response(null, { status: 413 });
  const [action, topic, extra] = (await request.text()).split("/");
  if (extra !== undefined || !isTopic(topic) || !["clic", "formulario"].includes(action))
    return new Response(null, { status: 400 });

  console.info(JSON.stringify({ event: "whatsapp", action, topic }));
  return new Response(null, { status: 204 });
}
