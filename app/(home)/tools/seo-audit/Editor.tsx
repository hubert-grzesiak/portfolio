"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { useEffect, useRef } from "react";
import type { audit } from "./audit";
const sample = `<!doctype html>
<html lang="en">
<head>
  <title>Lisbon guide | City Notes</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="canonical" href="https://example.com/lisbon">
</head>
<body>
  <h1>A weekend in Lisbon</h1>
  <img src="/lisbon.jpg">
</body>
</html>`;
export default function Editor() {
  const [html, setHtml] = useState(sample);
  const [report, setReport] = useState<ReturnType<typeof audit>>();
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const job = useRef<Worker | null>(null);
  const version = useRef(0);
  useEffect(
    () => () => {
      job.current?.terminate();
      version.current++;
    },
    [],
  );
  function reset(text: string) {
    version.current++;
    job.current?.terminate();
    job.current = null;
    setHtml(text);
    setError("");
    setRunning(false);
    setReport(undefined);
  }
  async function load(file?: File) {
    if (!file) return;
    reset("");
    const id = version.current;
    if (file.size > 2000000) {
      setError("Use an HTML file up to 2 MB.");
      return;
    }
    try {
      const source = await file.text();
      if (id === version.current) setHtml(source);
    } catch {
      if (id === version.current)
        setError("Unable to read this file. Paste the HTML instead.");
    }
  }
  function run() {
    reset(html);
    if (html.length > 2000000 || !/<[a-z]/i.test(html) || !html.includes(">")) {
      setError("Provide HTML markup up to 2 million characters.");
      return;
    }
    const id = version.current;
    const fail = () => {
      if (version.current === id) {
        reset(html);
        setError("Could not analyze this HTML. Try a smaller page.");
      }
    };
    try {
      const worker = new Worker(new URL("./audit.worker.ts", import.meta.url));
      job.current = worker;
      worker.onerror = fail;
      worker.onmessage = ({
        data,
      }: MessageEvent<ReturnType<typeof audit> | null>) => {
        if (version.current !== id) return;
        if (!data) {
          fail();
          return;
        }
        setReport(data);
        setRunning(false);
        worker.terminate();
      };
      setRunning(true);
      worker.postMessage(html);
    } catch {
      fail();
    }
  }
  const details =
    report
      ?.map(
        (row) =>
          (row.ok ? "OK" : "Review") + " · " + row.name + " — " + row.detail,
      )
      .join("\n") || "";
  return (
    <>
      <div className={s.fields}>
        <label>
          HTML source
          <textarea
            rows={16}
            spellCheck={false}
            value={html}
            onChange={(e) => reset(e.target.value)}
            className="font-mono"
          />
        </label>
        <label>
          Or load an HTML file
          <input
            type="file"
            accept=".htm,.html,text/html"
            onChange={(e) => {
              load(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </label>
        <div className={s.row}>
          <button
            type="button"
            disabled={running || !html.trim()}
            onClick={run}
          >
            {running ? "Checking…" : "Run audit"}
          </button>
          <button type="button" onClick={() => reset("")}>
            Clear
          </button>
        </div>
        <p className={s.hint}>
          The parser runs locally. Scripts, links and images in your HTML stay
          inactive.
        </p>
      </div>
      <div className={s.result}>
        {error ? (
          <p role="alert" className={s.error}>
            {error}
          </p>
        ) : report ? (
          <>
            <h2 className={s.stat} role="status">
              <strong>
                {report.filter((row) => row.ok).length} of {report.length}{" "}
                checks passed
              </strong>
              Review the suggestions below.
            </h2>
            <ul className={s.report}>
              {report.map((row) => (
                <li key={row.name}>
                  <strong
                    className={row.ok ? "text-emerald-200" : "text-amber-200"}
                  >
                    {row.ok ? "✓" : "Review ·"} {row.name}
                  </strong>
                  <p>{row.detail}</p>
                </li>
              ))}
            </ul>
            <details>
              <summary className="cursor-pointer">Export report</summary>
              <Output
                title="Text report"
                filename="seo-audit.txt"
                value={details}
              />
            </details>
          </>
        ) : (
          <div className={s.stat} role="status">
            <strong>{running ? "Checking HTML…" : "10 on-page checks"}</strong>
            <p>
              Run the sample or paste a page to inspect search snippets, page
              structure, indexing directives, images and social metadata.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
