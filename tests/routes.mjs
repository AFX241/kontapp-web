import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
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
test("Área privada y API fuera de servicio", async () => {
  for (const path of ["/companies", "/dashboard", "/login", "/register",
    "/api/auth/session", "/api/auth/register", "/api/companies", "/api/ruc/12345678901"]) {
    for (const method of path.startsWith("/api") ? ["GET", "POST"] : ["GET"]) {
      const response = await fetch(base + path, { method, redirect: "manual" });
      assert.equal(response.status, 404, method + " " + path);
      await response.body.cancel();
    }
  }
});
test("Sitemap y metadatos públicos", async () => {
  const sitemap = "https://kontapp.pe/sitemap.xml";
  assert.ok((await (await fetch(base + "/robots.txt")).text()).includes(sitemap));
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
  assert.ok(urls.some(url => url.includes("/blog/")));
  for (const url of urls) {
    const response = await fetch(base + new URL(url).pathname);
    assert.equal(response.status, 200, url);
    const html = await response.text();
    assert.match(html, /<title>.+?<\/title>/, url);
    assert.ok(html.includes('name="description"'), url);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), url);
  }
});
