"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Clipboard,
  Code2,
  Download,
  FileCode2,
  LockKeyhole,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  languages,
  limit,
  options,
  type FormatRequest,
  type FormatResult,
  type Language,
} from "./formatter";
import styles from "./tool.module.css";

function download(name: string, text: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([text], { type: "application/octet-stream" }),
  );
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// A small token preview for short snippets. Keep large results as a single text node.
function Preview({ text }: { text: string }) {
  if (text.length > 8000) return text;
  return text
    .split(
      /("[^"\n]*"|'[^'\n]*'|<\/?[\w-]+|\b(?:type|return|function|const|let|var|true|false|null|number|boolean|string)\b|\b\d+\b)/g,
    )
    .map((part, i) =>
      i % 2 ? (
        <span
          key={i}
          className={/^["']/.test(part) ? styles.string : styles.token}
        >
          {part}
        </span>
      ) : (
        part
      ),
    );
}

export default function Beautifier({ example }: { example: string }) {
  const [language, setLanguage] = useState<Language>("html");
  const [source, setSource] = useState<string | null>(null);
  const [indent, setIndent] = useState("2");
  const [width, setWidth] = useState(80);
  const [result, setResult] = useState<FormatResult | null>({
    output: example,
  });
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const input = useRef<HTMLTextAreaElement>(null);
  const outputRef = useRef<HTMLPreElement>(null);
  const formatter = useRef<Worker | null>(null);
  const text = source ?? languages[language].sample;
  const empty = !text.trim();
  const oversized = text.length > limit;
  const output = result && "output" in result ? result.output : "";
  const lines = output.trimEnd().split("\n").length;
  const error = oversized
    ? "Use a snippet of up to 100,000 characters."
    : result && "error" in result
      ? result.error
      : "";

  // A change invalidates both the old result and any in-flight job.
  function reset() {
    setResult(null);
    setCopy("idle");
  }

  useEffect(
    () => () => {
      formatter.current?.terminate();
      formatter.current = null;
    },
    [],
  );

  useEffect(() => {
    if (result || empty || oversized) return;
    let pending = false;
    let timeout: ReturnType<typeof setTimeout>;
    const timer = setTimeout(() => {
      try {
        formatter.current ??= new Worker(
          new URL("./format.worker.ts", import.meta.url),
          {
            type: "module",
          },
        );
        const worker = formatter.current;
        pending = true;
        worker.onmessage = (event: MessageEvent<FormatResult>) => {
          pending = false;
          setResult(event.data);
        };
        worker.onerror = () =>
          setResult({
            error:
              "The formatter could not load. Reload the page and try again.",
          });
        timeout = setTimeout(
          () =>
            setResult({
              error:
                "This snippet took too long to format. Try a smaller section.",
            }),
          15000,
        );
        worker.postMessage({
          language,
          source: text,
          settings: options(indent, width),
        } satisfies FormatRequest);
      } catch {
        setResult({ error: "The formatter could not start in this browser." });
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      clearTimeout(timeout);
      // Reuse loaded parsers between edits, but discard unfinished work.
      if (pending) {
        formatter.current?.terminate();
        formatter.current = null;
      }
    };
  }, [text, language, indent, width, result, empty, oversized]);

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);
      setCopy("copied");
    } catch {
      if (outputRef.current)
        window.getSelection()?.selectAllChildren(outputRef.current);
      setCopy("failed");
    }
  }

  return (
    <section className={styles.tool} aria-label="Code formatter">
      <div className={styles.toolbar}>
        <div role="group" aria-label="Language" className={styles.languages}>
          {(Object.keys(languages) as Language[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={language === id}
              onClick={() => {
                if (language !== id) {
                  setLanguage(id);
                  reset();
                }
              }}
            >
              {languages[id].name}
            </button>
          ))}
        </div>
        <div className={styles.options}>
          <label>
            Indent
            <select
              value={indent}
              onChange={(e) => {
                setIndent(e.target.value);
                reset();
              }}
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="tabs">Tabs</option>
            </select>
          </label>
          <label>
            Width
            <select
              value={width}
              onChange={(e) => {
                setWidth(Number(e.target.value));
                reset();
              }}
            >
              {[60, 80, 100, 120].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className={styles.editors}>
        <div className={styles.pane}>
          <div className={styles.paneTitle}>
            <label htmlFor="source">
              <Code2 size={17} aria-hidden />
              Input
            </label>
            {source === null || !empty ? (
              <button
                type="button"
                onClick={() => {
                  setSource("");
                  reset();
                  input.current?.focus();
                }}
              >
                <Trash2 size={15} aria-hidden />
                Clear
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSource(null);
                  reset();
                }}
              >
                <RotateCcw size={15} aria-hidden />
                Use example
              </button>
            )}
          </div>
          <textarea
            id="source"
            ref={input}
            value={text}
            placeholder={`Paste your ${languages[language].name} here…`}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            onFocus={(e) => {
              if (source === null) e.target.select();
            }}
            onPaste={(e) => {
              if (source === null) {
                e.preventDefault();
                setSource(e.clipboardData.getData("text/plain"));
                reset();
              }
            }}
            onChange={(e) => {
              setSource(e.target.value);
              reset();
            }}
            aria-describedby="input-status"
            aria-invalid={Boolean(error)}
          />
          <div className={styles.status} id="input-status">
            {source === null
              ? "Example · Paste to replace"
              : `${text.length.toLocaleString("en-US")} / 100,000 characters`}
          </div>
        </div>
        <div className={styles.pane}>
          <div className={styles.paneTitle}>
            <h2>
              <FileCode2 size={17} aria-hidden />
              Output
            </h2>
            <div className={styles.actions}>
              <button
                type="button"
                disabled={!output}
                title="Download formatted file"
                aria-label="Download formatted file"
                onClick={() => download("formatted." + language, output)}
              >
                <Download size={16} aria-hidden />
              </button>
              <button
                type="button"
                className={styles.copy}
                disabled={!output}
                onClick={copyOutput}
              >
                {copy === "copied" ? (
                  <Check size={15} aria-hidden />
                ) : (
                  <Clipboard size={15} aria-hidden />
                )}
                {copy === "copied" ? "Copied" : "Copy code"}
              </button>
            </div>
          </div>
          <pre
            ref={outputRef}
            tabIndex={0}
            aria-label="Formatted code"
            className={error ? styles.error : undefined}
          >
            {error ||
              (output ? (
                <code>
                  <Preview text={output} />
                </code>
              ) : empty ? (
                "Formatted code will appear here."
              ) : (
                "Formatting…"
              ))}
          </pre>
          <div className={styles.status} role="status">
            {copy === "failed"
              ? "Copy unavailable. Select and copy the output manually."
              : copy === "copied"
                ? "Copied to clipboard"
                : error
                  ? "Check your input or language"
                  : output
                    ? `${lines} ${lines === 1 ? "line" : "lines"} · ${output.length.toLocaleString("en-US")} characters`
                    : ""}
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>
          <LockKeyhole size={15} aria-hidden />
          Your code stays in this tab.
        </p>
        <button
          type="button"
          onClick={() =>
            download(
              "prettier.config.mjs",
              `export default ${JSON.stringify(options(indent, width), null, 2)};\n`,
            )
          }
        >
          <Download size={15} aria-hidden />
          Download Prettier config
        </button>
      </div>
    </section>
  );
}
