"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { useEffect, useRef } from "react";
import { Choice } from "../Fields";
import { models, estimate } from "./pricing";

const money = (n: number) =>
  "$" + n.toFixed(8).replace(/(\.\d{4}\d*?)0+$/, "$1");
export default function Editor() {
  const [prompt, setPrompt] = useState(
    "Write a TypeScript function that groups blog posts by tag.",
  );
  const [manual, setManual] = useState(false);
  const [usage, setUsage] = useState({
    input: "1000",
    output: "500",
    requests: "100",
  });
  const [model, setModel] = useState(models[0].name);
  const [rates, setRates] = useState({
    input: String(models[0].input),
    output: String(models[0].output),
  });
  const [result, setResult] = useState<{
    text: string;
    count: number | null;
  }>();
  const latest = useRef(0);
  const worker = useRef<Worker | null>(null);
  useEffect(
    () => () => {
      worker.current?.terminate();
      worker.current = null;
    },
    [],
  );
  useEffect(() => {
    const id = ++latest.current;
    if (manual || !prompt) return;
    const timer = setTimeout(() => {
      const fail = () => setResult({ text: prompt, count: null });
      try {
        const counter = (worker.current ??= new Worker(
          new URL("./token.worker.ts", import.meta.url),
        ));
        counter.onmessage = ({
          data,
        }: MessageEvent<{ id: number; count: number | null }>) => {
          if (data.id === latest.current)
            setResult({ text: prompt, count: data.count });
        };
        counter.onerror = fail;
        counter.postMessage({ id, text: prompt });
      } catch {
        fail();
      }
    }, 160);
    return () => clearTimeout(timer);
  }, [manual, prompt]);
  const count = manual
    ? Number(usage.input)
    : !prompt
      ? 0
      : result?.text === prompt
        ? result.count
        : undefined;
  const requests = Number(usage.requests),
    output = Number(usage.output);
  const inputPrice = Number(rates.input),
    outputPrice = Number(rates.output);
  const invalid =
    [usage.output, usage.requests, ...(manual ? [usage.input] : [])].some(
      (n) => !/^\d+$/.test(n) || Number(n) > 1e9,
    ) ||
    requests < 1 ||
    Object.values(rates).some(
      (n) =>
        !n || Number(n) < 0 || Number(n) > 1e6 || !Number.isFinite(Number(n)),
    );
  const error = invalid
    ? "Use whole token counts, at least one request and non-negative rates."
    : count === null
      ? "Counter unavailable. Switch to manual entry."
      : count === undefined
        ? "Counting tokens…"
        : undefined;
  const costs = (input: number, outputRate: number) =>
    estimate({ input, output: outputRate }, count ?? 0, output, requests);
  const selected = models.find((m) => m.name === model)!;
  const custom =
    selected.input !== inputPrice || selected.output !== outputPrice;
  return (
    <>
      <div className={s.fields}>
        <label>
          <input
            type="checkbox"
            checked={manual}
            onChange={(e) => setManual(e.target.checked)}
          />
          Enter input token count manually
        </label>
        {manual ? (
          <label>
            Input tokens per request
            <input
              type="number"
              min={0}
              value={usage.input}
              onChange={(e) => setUsage({ ...usage, input: e.target.value })}
            />
          </label>
        ) : (
          <label>
            Prompt <small>{prompt.length} / 100,000</small>
            <textarea
              maxLength={100000}
              rows={5}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </label>
        )}
        <div className={s.row}>
          {(["output", "requests"] as const).map((key) => (
            <label key={key}>
              {key === "output" ? "Output tokens per request" : "Requests"}
              <input
                type="number"
                value={usage[key]}
                min={key === "requests" ? 1 : 0}
                onChange={(e) => setUsage({ ...usage, [key]: e.target.value })}
              />
            </label>
          ))}
        </div>
        <Choice
          label="Pricing preset"
          value={model}
          options={models.map((m) => m.name)}
          onChange={(name) => {
            const m = models.find((item) => item.name === name)!;
            setModel(name);
            setRates({ input: String(m.input), output: String(m.output) });
          }}
        />
        <div className={s.row}>
          {(["input", "output"] as const).map((key) => (
            <label key={key}>
              {key === "input" ? "Input" : "Output"} USD / 1M
              <input
                type="number"
                min={0}
                step="any"
                value={rates[key]}
                onChange={(e) => setRates({ ...rates, [key]: e.target.value })}
              />
            </label>
          ))}
        </div>
        <p className={s.hint}>
          Standard text prices as of Dec 20, 2026. Adjust the rates for your
          plan.
        </p>
      </div>
      <div className={s.result}>
        <p className={s.hint}>
          {manual ? "Manual count" : "o200k_base · Other tokenizers may differ"}
        </p>
        {error ? (
          <p role="status">{error}</p>
        ) : (
          <>
            <div className={s.stat} role="status">
              <strong>{count} input tokens</strong> per request
              <p>
                {money(costs(inputPrice, outputPrice))} total ·{" "}
                {custom ? "Custom rates" : model}
              </p>
            </div>
            <h2>Same usage at preset rates</h2>
            <dl className={s.summary}>
              {models.map((m) => (
                <div key={m.name}>
                  <dt>{m.name}</dt>
                  <dd>{money(costs(m.input, m.output))}</dd>
                </div>
              ))}
            </dl>
            <Output
              title="Estimate"
              value={
                (custom ? "Custom" : model) +
                " · " +
                requests +
                " × (" +
                count +
                " input + " +
                output +
                " output tokens) ≈ " +
                money(costs(inputPrice, outputPrice)) +
                " USD"
              }
            />
          </>
        )}
      </div>
    </>
  );
}
