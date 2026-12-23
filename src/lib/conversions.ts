import { isTopic, type Topic } from "./contact";

import { pages, placements } from "./attribution";
import type { Conversion } from "./conversionStore";

export function conversionHandler(report?: (entry: Conversion) => Promise<void>, now = Date.now) {
  const byTopic = new Map<Topic, number>();
  let minute = -1;
  let attempts = 0;

  return async (request: Request) => {
    const headers = request.headers;
    const reply = (status: number) => new Response(null, { status });
    if (headers.get("sec-fetch-site") !== "same-origin" ||
        headers.get("x-kontapp-event") !== "1") return reply(403);
    if (headers.get("dnt") === "1" || headers.get("sec-gpc") === "1") return reply(204);
    if (!/^text\/plain(?:;\s*charset=utf-8)?$/i.test(headers.get("content-type") ?? "") ||
        headers.has("content-encoding")) return reply(415);
    const length = Number(headers.get("content-length"));
    if (!Number.isInteger(length) || length < 1 || length > 48 || !request.body)
      return reply(413);

    function rotate() {
      const time = now();
      const current = Math.floor(time / 60000);
      if (minute !== current) {
        byTopic.clear();
        minute = current;
        attempts = 0;
      }
    }

    function rateLimited() {
      return new Response(null, { status: 429, headers: {
        "Retry-After": String(60 - Math.floor(now() / 1000) % 60),
      } });
    }

    rotate();
    if (++attempts > 120) return rateLimited();
    const reader = request.body.getReader();
    const bytes = new Uint8Array(length);
    let size = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (size + value.length > length) {
          await reader.cancel();
          return reply(413);
        }
        bytes.set(value, size);
        size += value.length;
      }
    } catch {
      return reply(400);
    }
    const key = new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes);
    const [action, topic, page, placement, extra] = key.split("/");
    if (size !== length || extra !== undefined || !isTopic(topic) ||
        (action !== "clic" && action !== "formulario")) return reply(400);
    // Old clients sent only action/topic.
    if (page !== undefined && (!Object.values(pages).includes(page) ||
        !(action === "formulario" ? page === "contacto" && placement === "form"
          : placements.some(value => value === placement)))) return reply(400);

    rotate();
    const used = byTopic.get(topic) ?? 0;
    if (used >= 20) return rateLimited();
    byTopic.set(topic, used + 1);
    try {
      await report?.({ minute, action, topic, page: page ?? "legacy", placement: placement ?? "legacy" });
    } catch {
      return reply(503);
    }
    return reply(204);
  };
}
