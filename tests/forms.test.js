import test from "node:test";
import assert from "node:assert/strict";
import handler, { valid } from "../api/inquiry.js";
test("Walidacja i pułapka spamowa", () => {
  const b = { business: true, email: "test@example.org" };
  assert.ok(valid(b));
  for (const item of [
    { website: "spam" },
    { count: "-1" },
    { email: "x" },
    { mode: "x" },
    { message: "x".repeat(1501) },
  ])
    assert.ok(!valid({ ...b, ...item }));
});
test("Wyłączona bramka", async () => {
  delete process.env.FORM_ENABLED;
  await handler(
    {},
    {
      status(n) {
        assert.equal(n, 404);
        return { json: (b) => assert.equal(b.accepted, false) };
      },
    },
  );
});
import { safeTags } from "../src/metrics.js";
test("UTM tylko z listy", () =>
  assert.deepEqual(
    safeTags("?utm_source=google&utm_campaign=user@example.org&email=private"),
    { utm_source: "google" },
  ));
