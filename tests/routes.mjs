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
  const titles = new Set();
  for (const url of urls) {
    const response = await fetch(base + new URL(url).pathname);
    assert.equal(response.status, 200, url);
    const html = await response.text();
    assert.match(html, /<title>.+?<\/title>/, url);
    const title = html.match(/<title>(.+?)<\/title>/)[1];
    assert.ok(!titles.has(title), url);
    titles.add(title);
    assert.equal(html.match(/<h1\b/g)?.length, 1, url);
    assert.ok(html.includes('name="description"'), url);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), url);
  }
});

test("Portada, datos estructurados y consultas por servicio", async () => {
  const home = await (await fetch(base)).text();
  assert.match(home, /Servicios Contables/);
  assert.match(home, /href="\/software"/);
  const schema = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(schema.telephone, "+51932361792");
  assert.equal(schema["@type"], "AccountingService");
  const messages = new Set();
  for (const slug of ["contabilidad", "constitucion", "planillas", "declaraciones", "sire", "tributaria", "software"]) {
    const path = slug === "software" ? "/software" : "/servicios/" + slug;
    const html = await (await fetch(base + path)).text();
    const link = html.match(/href="(https:\/\/wa.me\/51932361792\?text=[^"]+)"/);
    assert.ok(link, path);
    messages.add(new URL(link[1]).searchParams.get("text"));
    assert.doesNotMatch(html, /asesoría gratuita|menos de 24 horas/i);
  }
  assert.equal(messages.size, 7);
});

test("Conversiones limitadas a acciones y temas conocidos", async () => {
  const send = (body, site = "same-origin") => fetch(base + "/api/conversiones", {
    method: "POST", body, headers: { "Sec-Fetch-Site": site, "X-KontApp-Event": "1" },
  });
  assert.equal((await send("clic/software")).status, 204);
  assert.equal((await send("formulario/planillas")).status, 204);
  assert.equal((await send("clic/software/texto")).status, 400);
  assert.equal((await send("clic/constructor")).status, 400);
  assert.equal((await send("clic/software", "cross-site")).status, 403);
});

test("Contacto directo y cotización por especialidad", async () => {
  const catalog = await (await fetch(base + "/servicios")).text();
  assert.match(catalog, /<footer\b[^>]*>[\s\S]*?href="https:\/\/wa\.me\/51932361792\?text=/);
  assert.match(catalog.split("<footer")[0], /href="https:\/\/wa\.me\/51932361792\?text=/);
  for (const topic of ["contabilidad", "constitucion", "planillas", "declaraciones",
    "sire", "tributaria", "herramientas", "software"]) {
    const path = topic === "software" ? "/software" :
      "/servicios/" + (topic === "herramientas" ? "herramientas-contables" : topic);
    const html = (await (await fetch(base + path)).text()).split("<footer")[0];
    assert.ok(html.includes('href="/contacto?servicio=' + topic + '#cotizar"'), path);
    assert.match(html, /href="https:\/\/wa\.me\/51932361792\?text=/);
  }
});
