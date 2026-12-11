import assert from "node:assert/strict";
import { test } from "node:test";
import { assertPinnedCatalogReference } from "../lib/sel01-catalog-pin";
const pin = "b1f25a6b735f4e3c586d4d8497298ebd6f656126";
test("SEL01 accepts exact Core catalog reference", () => {
  assert.doesNotThrow(() => assertPinnedCatalogReference(pin, pin));
});
test("SEL01 fails a different pinned ref", () => {
  assert.throws(() => assertPinnedCatalogReference("a".repeat(40), pin), /MISMATCH/);
});
test("SEL01 fails floating ref", () => {
  assert.throws(() => assertPinnedCatalogReference("latest", pin), /MISMATCH/);
});
