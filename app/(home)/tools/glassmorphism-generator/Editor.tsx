"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { Layers } from "lucide-react";

const settings = [
  ["blur", "Blur", 40, "px"],
  ["tint", "Dark tint", 100, "%"],
  ["border", "Border opacity", 100, "%"],
  ["radius", "Corner radius", 56, "px"],
] as const;
export default function Editor() {
  const [bg, setBg] = useState("Sunset");
  const [values, setValues] = useState({
    blur: 14,
    tint: 23,
    border: 42,
    radius: 20,
  });
  const background = `rgba(12, 17, 36, ${values.tint / 100})`;
  const border = `1px solid rgba(255, 255, 255, ${values.border / 100})`;
  const borderRadius = values.radius + "px";
  const backdropFilter = `blur(${values.blur}px)`;
  const css = `.glass {
  background: ${background};
  border: ${border};
  border-radius: ${borderRadius};
  -webkit-backdrop-filter: ${backdropFilter};
  backdrop-filter: ${backdropFilter};
}`;
  return (
    <>
      <div className={s.fields}>
        <label>
          Preview background
          <select value={bg} onChange={(e) => setBg(e.target.value)}>
            {["Sunset", "Ocean", "Slate"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        {settings.map(([key, label, max, unit]) => (
          <label key={key}>
            {label}
            <small>
              {values[key]}
              {unit}
            </small>
            <input
              type="range"
              min={0}
              max={max}
              value={values[key]}
              aria-valuetext={values[key] + unit}
              onChange={(e) =>
                setValues({ ...values, [key]: Number(e.target.value) })
              }
            />
          </label>
        ))}
      </div>
      <div className={s.result}>
        <div className={s.scene} data-bg={bg}>
          <div
            className={s.glass}
            style={{
              background,
              border,
              borderRadius,
              backdropFilter,
              WebkitBackdropFilter: backdropFilter,
            }}
          >
            <Layers size={26} aria-hidden />
            Frosted glass
          </div>
        </div>
        <Output title="CSS" value={css} />
      </div>
    </>
  );
}
