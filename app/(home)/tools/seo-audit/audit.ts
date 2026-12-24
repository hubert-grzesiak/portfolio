import { parse, type DefaultTreeAdapterTypes } from "parse5";
type Element = DefaultTreeAdapterTypes.Element;
function attr(el: Element, key: string) {
  return el.attrs.find((a) => a.name === key)?.value.trim();
}
function text(el: Element) {
  const nodes = [...el.childNodes];
  const chunks: string[] = [];
  while (nodes.length) {
    const node = nodes.pop()!;
    if ("value" in node) chunks.push(node.value);
    else if ("tagName" in node && !["script", "style"].includes(node.tagName))
      for (const child of node.childNodes) nodes.push(child);
  }
  return chunks.reverse().join("").trim();
}
function absolute(value?: string) {
  if (!value) return false;
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
export const maxSize = 2000000;
export function audit(html: string) {
  if (html.length > maxSize)
    throw new Error("Choose a smaller HTML file (up to 2 MB).");
  const tags = new Map<string, Element[]>();
  const stack = [...parse(html).childNodes];
  while (stack.length) {
    const node = stack.pop()!;
    if (!("tagName" in node)) continue;
    const list = tags.get(node.tagName);
    if (list) list.push(node);
    else tags.set(node.tagName, [node]);
    for (const child of node.childNodes) stack.push(child);
  }
  const all = (name: string) => tags.get(name) ?? [];
  const head = (name: string) =>
    all(name).filter(
      (el) =>
        el.parentNode &&
        "tagName" in el.parentNode &&
        el.parentNode.tagName === "head",
    );
  const meta = (key: string) =>
    head("meta")
      .filter((el) => attr(el, "name")?.toLowerCase() === key)
      .map((el) => attr(el, "content") || "");
  const titles = head("title").map(text);
  const descriptions = meta("description");
  const canonical = head("link").filter((el) =>
    attr(el, "rel")?.toLowerCase().split(/\s+/).includes("canonical"),
  );
  const robots = [...meta("robots"), ...meta("googlebot")].join(" ");
  const h1 = all("h1").map(text);
  const imgs = all("img");
  const missing = imgs.filter((el) => attr(el, "alt") === undefined).length;
  const og = ["og:title", "og:description", "og:image", "og:url"].filter(
    (key) =>
      !head("meta").some(
        (el) =>
          attr(el, "property")?.toLowerCase() === key && attr(el, "content"),
      ),
  );
  const schemas = all("script").filter(
    (el) => attr(el, "type") === "application/ld+json",
  );
  const valid = schemas.every((el) => {
    try {
      JSON.parse(text(el));
      return true;
    } catch {
      return false;
    }
  });
  const results: { name: string; ok: boolean; detail: string }[] = [];
  function check(name: string, ok: boolean, info: string, tip: string) {
    results.push({ name, ok, detail: ok ? info.slice(0, 200) : tip });
  }
  check(
    "Page title",
    titles.length === 1 && !!titles[0],
    titles[0],
    "Use one descriptive title in the head.",
  );
  check(
    "Meta description",
    descriptions.length === 1 && !!descriptions[0],
    descriptions[0],
    "Write one concise description of this page.",
  );
  check(
    "Main heading",
    h1.length === 1 && !!h1[0],
    h1[0],
    "Found " +
      h1.length +
      " H1 elements. Check that the page has one clear main heading.",
  );
  check(
    "Language",
    !!attr(all("html")[0], "lang"),
    attr(all("html")[0], "lang") || "",
    "Set the page language on the html element.",
  );
  check(
    "Mobile viewport",
    meta("viewport").some((value) => /width\s*=\s*device-width/i.test(value)),
    "Uses device width.",
    "Check for width=device-width in the viewport tag.",
  );
  const href = canonical[0] && attr(canonical[0], "href");
  check(
    "Canonical URL",
    canonical.length === 1 && absolute(href),
    href || "",
    "Check for one canonical link with an absolute page URL.",
  );
  check(
    "Indexing directives",
    !/(?:^|[\s,])(noindex|none)(?:$|[\s,])/i.test(robots),
    "No noindex directive found in the checked meta tags.",
    "The page asks crawlers to skip indexing. Confirm this is intentional.",
  );
  check(
    "Image alt attributes",
    !missing,
    imgs.length + " images checked.",
    missing +
      " images lack alt attributes. Describe content images and use empty alt text for decoration.",
  );
  check(
    "Open Graph",
    !og.length,
    "All four preview fields are present.",
    "Check " + og.join(", ") + ".",
  );
  check(
    "JSON-LD syntax",
    schemas.length > 0 && valid,
    schemas.length + " JSON-LD blocks parsed.",
    schemas.length
      ? "Fix invalid JSON in the structured data."
      : "No JSON-LD detected. Consider whether a schema fits this page.",
  );
  return results;
}
