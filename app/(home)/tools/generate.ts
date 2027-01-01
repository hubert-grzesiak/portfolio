export function webUrl(value: string) {
  const text = value.trim();
  if (!/^https?:\/\/[^/\s?#]/i.test(text) || /[\r\n\t\\]/.test(text))
    return null;
  try {
    const url = new URL(text);
    return url.username || url.password ? null : url;
  } catch {
    return null;
  }
}

function escapeHtml(text: string) {
  return text
    .trim()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function metaTags(
  title: string,
  description: string,
  page: URL,
  image: URL | null,
) {
  const t = escapeHtml(title),
    d = escapeHtml(description),
    href = escapeHtml(page.href);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<link rel="canonical" href="${href}">`,
    "",
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${href}">`,
    ...(image
      ? [`<meta property="og:image" content="${escapeHtml(image.href)}">`]
      : []),
    "",
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${t}">`,
    `<meta name="twitter:description" content="${d}">`,
    ...(image
      ? [`<meta name="twitter:image" content="${escapeHtml(image.href)}">`]
      : []),
  ].join("\n");
}

export function campaignUrl(page: URL, tags: Record<string, string>) {
  const url = new URL(page);
  for (const [name, value] of Object.entries(tags)) {
    const key = "utm_" + name;
    if (value.trim()) url.searchParams.set(key, value.trim());
    else url.searchParams.delete(key);
  }
  return url.href;
}

const latin: Record<string, string> = {
  ł: "l",
  ø: "o",
  ß: "ss",
  æ: "ae",
  œ: "oe",
  đ: "d",
  ð: "d",
  þ: "th",
};
const separators = new RegExp("[^\\p{L}\\p{N}\\p{M}]+", "gu");

export function slugify(text: string, separator: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[łøßæœđðþ]/g, (char) => latin[char])
    .replace(/['’]/g, "")
    .replace(separators, " ")
    .trim()
    .replaceAll(" ", separator);
}
