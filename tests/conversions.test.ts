import test from "node:test";
import assert from "node:assert/strict";
import { conversionHandler } from "../src/lib/conversions";

function setup() {
  let time = 0;
  const reports: unknown[] = [];
  const post = conversionHandler(entry => reports.push(entry), () => time);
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
  assert.deepEqual(reports, []);
  advance();
  assert.equal((await send()).status, 204);
  assert.deepEqual(reports, [
    { action: "clic", topic: "software", count: 20 },
    { action: "clic", topic: "sire", count: 1 },
  ]);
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
