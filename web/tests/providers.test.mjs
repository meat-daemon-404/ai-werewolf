import assert from "node:assert/strict";
import test from "node:test";
import { PROVIDERS, providerLabel } from "../src/providers.ts";

test("provider IDs are unique and labels resolve for offline display", () => {
  assert.equal(new Set(PROVIDERS.map((provider) => provider.id)).size, PROVIDERS.length);
  for (const provider of PROVIDERS) {
    assert.ok(provider.label);
    assert.equal(providerLabel(provider.id), provider.label);
    assert.ok(provider.defaultModels.length > 0);
  }
});

test("unknown providers keep their original ID for display", () => {
  assert.equal(providerLabel("custom-provider"), "custom-provider");
});

test("the local rules engine does not require an API key or endpoint", () => {
  const local = PROVIDERS.find((provider) => provider.id === "local");
  assert.ok(local);
  assert.equal(local.kind, "local");
  assert.equal(local.needsKey, false);
  assert.equal(local.baseUrl, "");
  assert.ok(local.defaultModels.includes("local-engine"));
});
