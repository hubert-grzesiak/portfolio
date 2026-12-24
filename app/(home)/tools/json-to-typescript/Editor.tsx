"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { Field } from "../Fields";
import { convert } from "./convert";
const example = JSON.stringify(
  [
    { id: 1, title: "Intro", author: { name: "Alex" }, tags: ["web"] },
    { id: 2, title: "Next steps", author: null },
  ],
  null,
  2,
);
export default function Editor() {
  const [name, setName] = useState("Posts");
  const [data, setData] = useState(example);
  let value = "",
    error;
  try {
    value = convert(data, name.trim());
  } catch (e) {
    error = e instanceof Error ? e.message : "Unable to convert this input.";
  }
  return (
    <>
      <div className={s.fields}>
        <Field label="Type name" value={name} onChange={setName} />
        <label>
          JSON sample
          <textarea
            spellCheck={false}
            rows={13}
            className="font-mono"
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
        </label>
        <div className={s.row}>
          <button type="button" onClick={() => setData("")}>
            Clear
          </button>
          <button type="button" onClick={() => setData(example)}>
            Load example
          </button>
        </div>
      </div>
      <div className={s.result}>
        <Output
          title="TypeScript"
          value={value}
          error={error}
          filename={name.trim() + ".ts"}
        />
        <p className={s.hint}>
          Inferred from this sample only. Dates remain strings and mixed values
          produce unions.
        </p>
      </div>
    </>
  );
}
