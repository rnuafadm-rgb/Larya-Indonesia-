import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

test("health reports live service even before D1 is configured", async () => {
  const response = await worker.fetch(new Request("https://api.example.test/api/health"), {});
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    service: "Larya API",
    version: "0.2.0",
    databaseConfigured: false
  });
});

test("health reports when a database binding is present", async () => {
  const response = await worker.fetch(
    new Request("https://api.example.test/api/health"),
    { DB: {} }
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.databaseConfigured, true);
});

test("preflight allows the configured site origin and credentialed API methods", async () => {
  const response = await worker.fetch(
    new Request("https://api.example.test/api/wallet", {
      method: "OPTIONS",
      headers: { Origin: "https://rnuafadm-rgb.github.io" }
    }),
    { ALLOWED_ORIGIN: "https://rnuafadm-rgb.github.io" }
  );
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://rnuafadm-rgb.github.io");
  assert.equal(response.headers.get("access-control-allow-credentials"), "true");
  assert.match(response.headers.get("access-control-allow-methods") || "", /PATCH/);
});

test("rejects an untrusted browser origin", async () => {
  const response = await worker.fetch(
    new Request("https://api.example.test/api/health", {
      headers: { Origin: "https://untrusted.example" }
    }),
    { ALLOWED_ORIGIN: "https://rnuafadm-rgb.github.io" }
  );
  assert.equal(response.status, 403);
});

test("non-health API routes clearly report missing D1 binding", async () => {
  const response = await worker.fetch(
    new Request("https://api.example.test/api/wallet"),
    {}
  );
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, "Database belum dikonfigurasi.");
});
