import assert from "node:assert/strict";
import test from "node:test";
import { convert } from "../app/(home)/tools/json-to-typescript/convert.ts";
import { audit } from "../app/(home)/tools/seo-audit/audit.ts";
import { estimate } from "../app/(home)/tools/ai-token-counter/pricing.ts";
import {
  campaignUrl,
  metaTags,
  slugify,
  webUrl,
} from "../app/(home)/tools/generate.ts";

test("slugs fold Polish diacritics and collapse consecutive separators", () => {
  assert.equal(slugify("  Zażółć gęślą — jaźń! ", "-"), "zazolc-gesla-jazn");
  assert.equal(slugify("Łódź", "-"), slugify("Lodz", "-"));
  assert.equal(slugify("What's new? 東京", "_"), "whats_new_東京");
  assert.equal(slugify("---!?", "-"), "");
});

test("URL fields reject non-web URLs and credentials", () => {
  for (const value of [
    "example.com",
    "//example.com",
    "javascript:void(0)",
    "https://user@example.com",
    "https://",
  ]) {
    assert.equal(webUrl(value), null);
  }
  assert.equal(webUrl(" https://example.com ")?.href, "https://example.com/");
});

test("UTM changes preserve other parameters and the page anchor", () => {
  const page = new URL(
    "https://example.com/?lang=pl&utm_source=a&utm_term=old&utm_source=b#map",
  );
  const result = campaignUrl(page, {
    source: " ads & blog ",
    term: "",
    campaign: "Łódź",
  });
  const url = new URL(result);
  assert.deepEqual(url.searchParams.getAll("utm_source"), ["ads & blog"]);
  assert.equal(url.searchParams.get("lang"), "pl");
  assert.equal(url.searchParams.get("utm_campaign"), "Łódź");
  assert.equal(url.searchParams.has("utm_term"), false);
  assert.equal(url.hash, "#map");
  assert.equal(page.searchParams.get("utm_term"), "old");
});

test("HTML metadata escapes text and attributes and omits absent images", () => {
  const page = new URL("https://example.com/?x=1&y=2");
  const tags = metaTags("A & B</title>", 'Go "here"', page, null);
  assert.ok(tags.includes("<title>A &amp; B&lt;/title&gt;</title>"));
  assert.ok(tags.includes('content="Go &quot;here&quot;"'));
  assert.ok(tags.includes("?x=1&amp;y=2"));
  assert.ok(!tags.includes("og:image"));
  const withImage = metaTags(
    "Title",
    "Description",
    page,
    new URL("https://example.com/image.jpg"),
  );
  assert.ok(
    withImage.includes("og:image") && withImage.includes("twitter:image"),
  );
});

test("cost estimates apply input and output rates per million to every request", () => {
  const rate = { input: 0.25, output: 2 };
  assert.equal(estimate(rate, 1000, 500, 100), 0.125);
  assert.equal(estimate(rate, 0, 1000000, 1), 2);
  assert.equal(estimate(rate, 0, 0, 15), 0);
});

test("JSON arrays merge shapes, keep null distinct and quote unusual keys", () => {
  const result = convert(
    '[{"id":1,"data":{"x-y":true}},{"id":null,"data":{}},{"id":3}]',
    "Rows",
  );
  assert.match(result, /id: number \| null;/);
  assert.ok(result.includes("data?: {"));
  assert.ok(result.includes('"x-y"?: boolean;'));
  assert.ok(convert('{"items":[]}', "Data").includes("Array<unknown>"));
  assert.throws(() => convert("[]", "Array"));
  assert.throws(() => convert("not json", "Data"));
  assert.throws(() => convert("[".repeat(40) + "]".repeat(40), "Data"));
});

test("SEO report checks head metadata separately from embedded content", () => {
  const source = `<html lang="pl"><head><title>Test</title>
 <meta name="robots" content="follow, NOINDEX">
 <meta name="description" content="Hello">
 <link rel="canonical" href="https://example.com/">
 <script type="application/ld+json">{"@type":"WebPage"}</script></head>
 <body><svg><title>Logo</title></svg><h1>Hi <em>there</em></h1>
 <img alt=""><script>throw new Error("never execute")</script></body></html>`;
  const rows = audit(source);
  const check = (name) => rows.find((r) => r.name === name);
  assert.equal(rows.length, 10);
  assert.equal(check("Indexing directives").ok, false);
  assert.equal(check("Page title").detail, "Test");
  assert.equal(check("Main heading").detail, "Hi there");
  assert.equal(check("Image alt attributes").ok, true);
  assert.equal(check("JSON-LD syntax").ok, true);
  assert.equal(check("Open Graph").ok, false);
});

test("audit flags duplicate titles, missing alt and broken structured data", () => {
  const source =
    '<title>A</title><title>B</title><img><script type="application/ld+json">{bad}</script>';
  const failed = audit(source)
    .filter((r) => !r.ok)
    .map((r) => r.name);
  for (const key of ["Page title", "Image alt attributes", "JSON-LD syntax"])
    assert.ok(failed.includes(key));
});
