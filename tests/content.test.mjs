import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const requiredCaseSlugs = [
  "auto-body",
  "local-service",
  "b2b-health",
  "shopify-rescue",
  "agency-overflow",
];

test("case data includes the five required proof pages and honesty labels", async () => {
  const source = await readFile(new URL("../src/data/cases.ts", import.meta.url), "utf8");

  for (const slug of requiredCaseSlugs) {
    assert.match(source, new RegExp(`slug: "${slug}"`));
  }

  for (const label of ["Demo build", "Example structure", "Proof concept", "No client data"]) {
    assert.match(source, new RegExp(label));
  }
});

test("homepage exposes manual replacement fields and required contact links", async () => {
  const source = await readFile(new URL("../src/data/site.ts", import.meta.url), "utf8");

  assert.match(source, /replace-with-your-email@example\.com/);
  assert.match(source, /@replace_me/);
  assert.match(source, /https:\/\/github\.com\/oggrusha/);
});
