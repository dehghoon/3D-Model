/** SEL-01 client-side compatibility guard, not catalog approval or hash verification.
 * Existing /api/core-catalogs response must report the same pinned source ref
 * used by the 3D Model bundle. No new catalog data or conversion is stored here.
 */
export function assertPinnedCatalogReference(actual: unknown, expected: string): void {
  if (typeof actual !== "string" || !/^[0-9a-f]{40}$/.test(actual) ||
      !/^[0-9a-f]{40}$/.test(expected) || actual !== expected) {
    throw new Error("CORE_CATALOG_PIN_MISMATCH");
  }
}
