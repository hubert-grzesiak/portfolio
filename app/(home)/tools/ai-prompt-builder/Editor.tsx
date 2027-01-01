"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { Choice, Field } from "../Fields";
const modes = {
  "Fix a bug":
    "Reproduce the issue, identify its cause and make the smallest fix. Add a regression test.",
  "Build a feature":
    "Inspect the existing patterns first. Implement the feature with tests for the main path and failure states.",
  Refactor:
    "Preserve observable behavior and public interfaces. Run relevant tests before and after the change.",
  "Review code":
    "Review only. List concrete findings by severity with file locations, a failure example and a suggested fix.",
  "Improve performance":
    "Establish a baseline, identify a bottleneck and compare the same measurement after the change.",
};
export default function Editor() {
  const [mode, setMode] = useState("Fix a bug");
  const [goal, setGoal] = useState(
    "Keep the active search query when a visitor returns from a product page.",
  );
  const [context, setContext] = useState(
    "Next.js App Router, TypeScript. Search results live at /products.",
  );
  const [limits, setLimits] = useState(
    "Keep existing URLs working. Use the existing router.",
  );
  const [criteria, setCriteria] = useState(
    "Searching for boots, opening an item and going back restores the query and results.",
  );
  const [format, setFormat] = useState("Summary and verification");
  const text = [
    mode + "\n" + goal.trim(),
    modes[mode as keyof typeof modes],
    context.trim() && "Context\n" + context.trim(),
    limits.trim() && "Constraints\n" + limits.trim(),
    criteria.trim() && "Acceptance criteria\n" + criteria.trim(),
    format === "Summary and verification"
      ? "Summarize your findings or changes and state what you verified. Flag anything still untested."
      : format === "Step-by-step explanation"
        ? "Explain each decision and the tradeoffs in order."
        : "Respond with a concise checklist of outcomes and remaining work.",
  ]
    .filter(Boolean)
    .join("\n\n");
  return (
    <>
      <div className={s.fields}>
        <Choice
          label="Task"
          options={Object.keys(modes)}
          value={mode}
          onChange={setMode}
        />
        <Field label="Goal" value={goal} onChange={setGoal} rows={2} />
        <Field
          label="Technical context"
          value={context}
          onChange={setContext}
          rows={2}
        />
        <Field
          label="Constraints"
          value={limits}
          onChange={setLimits}
          rows={2}
        />
        <Field
          label="Acceptance criteria"
          value={criteria}
          onChange={setCriteria}
          rows={2}
        />
        <Choice
          label="Response format"
          options={[
            "Summary and verification",
            "Step-by-step explanation",
            "Checklist",
          ]}
          value={format}
          onChange={setFormat}
        />
      </div>
      <div className={s.result}>
        <Output
          title="Coding prompt"
          value={text}
          error={
            goal.trim() ? undefined : "Describe what you want to accomplish."
          }
          filename="prompt.md"
        />
      </div>
    </>
  );
}
