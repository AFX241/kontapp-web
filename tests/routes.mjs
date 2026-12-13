import test from "node:test";
import assert from "node:assert/strict";

const base = "http://127.0.0.1:3000";
test("Portada con acceso a WhatsApp y enlaces internos disponibles", async () => {
  const page = await fetch(base);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /wa\.me\/51932361792/);
  const paths = new Set(Array.from(html.matchAll(/<a [^>]*href="(\/[^"]*)"/g), m => m[1]));
  assert.ok(paths.has("/blog"));
  for (const path of paths) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    await response.body.cancel();
  }
});
test("Área privada solicita inicio de sesión", async () => {
  for (const path of ["/companies", "/dashboard"]) {
    const response = await fetch(base + path);
    assert.equal(new URL(response.url).pathname, "/login");
  }
  const response = await fetch(base + "/api/companies");
  assert.equal(response.status, 401);
});
