import test from "node:test";
import assert from "node:assert/strict";
import { conversionHandler } from "../src/lib/conversions";

import { openStore } from "./sqlite.mjs";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { persist, type Conversion } from "../src/lib/conversionStore";
import { pages } from "../src/lib/attribution";
import sitemap from "../src/app/sitemap";
import { inquiry, quote } from "../src/lib/contact";

function setup(save?: (entry: Conversion) => Promise<void>) {
  let time = 0;
  const reports: unknown[] = [];
  const post = conversionHandler(save ?? (async entry => { reports.push(entry); }), () => time);
  const send = (body = "clic/software", headers = {}) => post(new Request("http://localhost/api/conversiones", {
    method: "POST", body, headers: {
      "sec-fetch-site": "same-origin", "x-kontapp-event": "1",
      "content-length": String(Buffer.byteLength(body)), ...headers,
    },
  }));
  return { reports, send, advance: () => time += 60000 };
}

test("Límites por tema, recuperación y totales sin datos personales", async () => {
  const { send, advance, reports } = setup();
  for (const header of ["dnt", "sec-gpc"])
    assert.equal((await send("clic/software", { [header]: "1" })).status, 204);
  for (let i = 0; i < 20; i++) assert.equal((await send()).status, 204);
  const blocked = await send("formulario/software");
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get("retry-after"), "60");
  assert.equal((await send("clic/sire")).status, 204);
  assert.equal(reports.length, 21);
  advance();
  assert.equal((await send()).status, 204);
  assert.deepEqual(reports.at(-1), {
    action: "clic", topic: "software", minute: 1, page: "legacy", placement: "legacy",
  });
});

test("Rechaza formatos inesperados y limita incluso intentos inválidos", async () => {
  const { send } = setup();
  assert.equal((await send(undefined, { "x-kontapp-event": "" })).status, 403);
  assert.equal((await send(undefined, { "content-type": "application/json" })).status, 415);
  assert.equal((await send("a".repeat(49))).status, 413);
  assert.equal((await send("clic/software", { "content-length": "5" })).status, 413);
  for (let i = 1; i < 120; i++) assert.equal((await send("abc")).status, 400);
  assert.equal((await send()).status, 429);
});

test("Sin medición se conservan la validación y el límite por tema", async () => {
  const post = conversionHandler(undefined, () => 0);
  const send = (body: string) => post(new Request("http://localhost/api/conversiones", {
    method: "POST", body, headers: {
      "sec-fetch-site": "same-origin", "x-kontapp-event": "1",
      "content-length": String(Buffer.byteLength(body)),
    },
  }));
  assert.equal((await send("clic/desconocido")).status, 400);
  for (let i = 0; i < 20; i++) assert.equal((await send("clic/software")).status, 204);
  assert.equal((await send("clic/software")).status, 429);
});

test("El último evento persiste al cerrar y reabrir sin más tráfico", async t => {
  const dir = mkdtempSync(join(tmpdir(), "kontapp-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "events.db");
  const db = openStore(file);
  const { send } = setup(event => persist(db, event));
  const responses = await Promise.all(Array.from({ length: 25 }, () => send("clic/sire/sire/hero")));
  assert.equal(responses.filter(r => r.status === 204).length, 20);
  assert.equal(responses.filter(r => r.status === 429).length, 5);
  assert.equal((await send("formulario/planillas/contacto/form")).status, 204);
  db.close();
  const reopened = openStore(file);
  assert.deepEqual(reopened.rows(), [
    { minuto: 0, accion: "clic", servicio: "sire", pagina: "sire", ubicacion: "hero", total: 20 },
    { minuto: 0, accion: "formulario", servicio: "planillas", pagina: "contacto", ubicacion: "form", total: 1 },
  ]);
  reopened.close();
});

test("Errores de escritura y datos fuera del vocabulario", async () => {
  const { send } = setup(async () => { throw new Error("offline"); });
  for (const body of ["clic/sire/inicio?tel=123/hero", "clic/sire/inicio/texto",
    "clic/sire/inicio/hero/extra", "formulario/sire/inicio/form", "clic/sire/inicio/form"])
    assert.equal((await send(body)).status, 400);
  assert.equal((await send("clic/sire/inicio/pie")).status, 503);
});

test("Atribución de cada página pública y preguntas opcionales", () => {
  const codes = sitemap().map(({ url }) => pages[new URL(url).pathname]);
  assert.ok(codes.every(Boolean));
  assert.equal(new Set(codes).size, codes.length);
  assert.equal(quote("sire", " ", ""), inquiry("sire"));
  assert.match(quote("planillas", "12", "Abril"), /trabajadores.*12\nAbril/);
});
