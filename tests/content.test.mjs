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

const requiredAssetPaths = [
  "/assets/auto-body-hero.png",
  "/assets/local-service.png",
  "/assets/b2b-health.png",
  "/assets/shopify-rescue.png",
  "/assets/agency-overflow.png",
];

test("case data includes the five required proof pages and honesty labels", async () => {
  const source = await readFile(new URL("../src/data/cases.ts", import.meta.url), "utf8");

  for (const slug of requiredCaseSlugs) {
    assert.match(source, new RegExp(`slug: "${slug}"`));
  }

  for (const label of ["Demo build", "Example structure", "Proof concept", "No client data"]) {
    assert.match(source, new RegExp(label));
  }

  for (const assetPath of requiredAssetPaths) {
    assert.match(source, new RegExp(assetPath.replaceAll("/", "\\/")));
  }

  assert.match(source, /Demo proof - not a client result/);
});

test("site exposes live contact fields and no fake phone link", async () => {
  const source = await readFile(new URL("../src/data/site.ts", import.meta.url), "utf8");
  const casePage = await readFile(new URL("../app/cases/[slug]/page.tsx", import.meta.url), "utf8");

  assert.match(source, /grishasidorin@gmail\.com/);
  assert.match(source, /@og_grusha/);
  assert.match(source, /https:\/\/github\.com\/oggrusha/);
  assert.doesNotMatch(casePage, /tel:\+10000000000/);
  assert.match(casePage, /Demo call bar/);
});
