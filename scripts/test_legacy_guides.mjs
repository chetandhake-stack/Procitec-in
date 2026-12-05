import assert from "node:assert/strict";
import { test } from "node:test";
import { URL } from "node:url";
import { legacyGuidesDestination } from "../src/lib/content/legacy-guide-links.ts";

test("legacy Guides bookmarks keep their selection and other URL parameters", () => {
  const source = new URL("https://procitec.in/guides/?tag=lockout-tagout-loto&campaign=training");
  assert.equal(legacyGuidesDestination(source).href,
    "https://procitec.in/enghub/guides/tags/original/loto/?campaign=training");
});

test("retired Topics reach Categories and unknown tags fall back to Guides", () => {
  const categories = new URL("https://procitec.in/guides/?tag=arc-flash-arc-blast&campaign=training#topics-heading");
  const unknown = new URL("https://procitec.in/guides/?tag=unknown#topics-heading");
  assert.equal(legacyGuidesDestination(categories).href,
    "https://procitec.in/enghub/guides/?campaign=training#categories-heading");
  assert.equal(legacyGuidesDestination(unknown).href,
    "https://procitec.in/enghub/guides/?tag=unknown#categories-heading");
});
