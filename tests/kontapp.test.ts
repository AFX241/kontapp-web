import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { calcularCTS } from "../src/lib/calcularCTS";
import { calcularGratificacion } from "../src/lib/calcularGratificacion";
import { posts } from "../src/app/blog/posts";
import { chat, whatsapp } from "../src/lib/contact";
import { agent } from "../src/lib/agent";
const base = {
  asignacionFamiliar: false,
  horasExtras: 0,
  comisiones: 0,
  dias: 0,
};
test("CTS semestral incluye un sexto de la gratificación", () => {
  assert.equal(
    calcularCTS({ ...base, sueldo: 1800, gratificacion: 1800, meses: 6 }).cts,
    1050,
  );
});
test("Gratificación proporcional con bonificación", () => {
  assert.equal(
    calcularGratificacion({
      ...base,
      sueldo: 2400,
      meses: 4,
      porcentajeBonificacion: 9,
    }).total,
    1744,
  );
});
test("WhatsApp conserva la consulta como un solo parámetro", () => {
  assert.equal(new URL(whatsapp).pathname, "/51932361792");
  const message = "Asesoría & planillas + IGV #1";
  assert.equal(new URL(chat(message)).searchParams.get("text"), message);
});
test("Artículos con rutas únicas y destinos disponibles", () => {
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length);
  for (const p of posts)
    assert.ok(existsSync("src/app" + p.link + "/page.tsx"), p.link);
});
test("Agent inicia sin conexión", async () =>
  assert.deepEqual(await agent.status(), { connected: false }));
