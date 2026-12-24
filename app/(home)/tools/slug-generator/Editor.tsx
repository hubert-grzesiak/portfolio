"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { slugify, webUrl } from "../generate";
export default function Editor() {
  const [titles, setTitles] = useState(
    "A guide to Łódź\nCafé culture in Kraków\nWhat's new in CSS?",
  );
  const [separator, setSeparator] = useState("-");
  const [base, setBase] = useState("");
  const url = webUrl(base);
  const prefix = url ? url.href.replace(/\/+$/, "") + "/" : "";
  const slugs = titles
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => slugify(line, separator));
  const duplicates = slugs.length - new Set(slugs).size;
  const error =
    base.trim() && (!url || /[?#]/.test(base))
      ? "Use an HTTP or HTTPS base URL without a query or anchor."
      : !slugs.length
        ? "Enter at least one title."
        : slugs.includes("")
          ? "Each nonblank line needs a letter or number."
          : undefined;
  const tooLong = prefix.length * slugs.length > 500000;
  return (
    <>
      <div className={s.fields}>
        <label>
          Titles (one per line)
          <textarea
            rows={6}
            value={titles}
            onChange={(e) => setTitles(e.target.value)}
            maxLength={50000}
          />
        </label>
        <label>
          Separator
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
          >
            <option value="-">Hyphen (-)</option>
            <option value="_">Underscore (_)</option>
          </select>
        </label>
        <label>
          Base URL (optional)
          <input
            value={base}
            placeholder="https://example.com/blog/"
            onChange={(e) => setBase(e.target.value)}
            type="url"
          />
        </label>
      </div>
      <div className={s.result}>
        <Output
          title={url ? "Full URLs" : "URL slugs"}
          error={
            error ||
            (tooLong
              ? "Shorten the base URL or split the list into smaller batches."
              : undefined)
          }
          value={tooLong ? "" : slugs.map((slug) => prefix + slug).join("\n")}
        />
        {!error && !tooLong && (
          <p role="status" className={duplicates ? s.error : s.hint}>
            {slugs.length} {slugs.length === 1 ? "title" : "titles"} ·{" "}
            {duplicates} {duplicates === 1 ? "duplicate" : "duplicates"}
            {duplicates > 0 &&
              " — edit matching titles to avoid repeated URLs."}
          </p>
        )}
        <p className={s.hint}>
          Up to 50,000 input characters. Polish accents are converted, and
          scripts such as Japanese are preserved.
        </p>
      </div>
    </>
  );
}
