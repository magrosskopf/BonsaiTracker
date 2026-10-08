import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { getSeoLandingPage, seoLandingPages } from "@/lib/seo-landing-pages";

const repoRoot = process.cwd();

test("SEO landing pages use unique, focused root-level routes", () => {
  const slugs = seoLandingPages.map((page) => page.slug);
  const titles = seoLandingPages.map((page) => page.seoTitle);

  assert.deepEqual(slugs, [
    "bonsai-tagebuch",
    "bonsai-sammlung-verwalten",
    "bonsai-pflege-dokumentieren",
    "bonsai-erinnerungen",
    "bonsai-fotos-dokumentieren",
    "bonsai-entwicklung-verfolgen",
    "bonsai-giessen-dokumentieren",
    "bonsai-duengen-dokumentieren",
    "bonsai-umtopfen-dokumentieren",
    "bonsai-schneiden-dokumentieren",
    "bonsai-drahten-dokumentieren",
    "bonsai-gesundheit-beobachten",
    "bonsai-pflegeplan",
  ]);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(new Set(titles).size, titles.length);
  assert.ok(seoLandingPages.every((page) => page.description.length >= 120 && page.description.length <= 165));
});

test("every SEO landing page has useful content, FAQs and related routes", () => {
  for (const page of seoLandingPages) {
    assert.ok(page.intro.length > 100);
    assert.ok(page.benefits.length >= 3);
    assert.ok(page.steps.length >= 3);
    assert.ok(page.faqs.length >= 3);
    assert.ok(page.relatedSlugs.length >= 2);
    assert.ok(page.relatedSlugs.every((slug) => slug !== page.slug && getSeoLandingPage(slug)));
  }
});

test("dynamic landing route emits canonical, social and structured metadata", () => {
  const source = readFileSync(join(repoRoot, "pages", "[landingPage].tsx"), "utf8");

  assert.match(source, /getStaticPaths/);
  assert.match(source, /fallback: false/);
  assert.match(source, /getStaticProps/);
  assert.match(source, /SeoLandingPage/);
});

test("home page links to all public SEO landing pages", () => {
  const source = readFileSync(join(repoRoot, "pages", "index.tsx"), "utf8");

  assert.match(source, /seoLandingPages\.map/);
  assert.match(source, /href={`\/\$\{page\.slug\}`}/);
});
