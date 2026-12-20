"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import s from "./tools.module.css";

export default function Output({
  value,
  title,
  error,
  filename,
}: {
  value: string;
  title: string;
  error?: string;
  filename?: string;
}) {
  const [status, setStatus] = useState<{ value: string; ok: boolean }>();
  const current = status?.value === value ? status : null;
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus({ value, ok: true });
    } catch {
      setStatus({ value, ok: false });
    }
  }
  return (
    <>
      <div className={s.resultTitle}>
        <h2>{title}</h2>
        <div className="flex flex-wrap gap-2">
          {filename && (
            <button
              type="button"
              disabled={!value || !!error}
              onClick={() => {
                const link = document.createElement("a");
                const url = URL.createObjectURL(
                  new Blob([value], { type: "text/plain;charset=utf-8" }),
                );
                link.href = url;
                link.download = filename;
                link.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
              }}
            >
              Download
            </button>
          )}
          <button
            type="button"
            disabled={!value || !!error}
            onClick={copy}
            aria-live="polite"
          >
            {current?.ok ? (
              <>
                <Check size={16} aria-hidden /> Copied
              </>
            ) : (
              <>
                <Copy size={16} aria-hidden /> Copy
              </>
            )}
          </button>
        </div>
      </div>
      {error ? (
        <p role="status" className={s.error}>
          {error}
        </p>
      ) : (
        <>
          {current?.ok === false && (
            <p className={s.hint} role="status">
              Clipboard access is blocked. Select the result and copy it
              manually.
            </p>
          )}
          <pre tabIndex={0} aria-label={title} className={s.output}>
            {value}
          </pre>
        </>
      )}
    </>
  );
}
