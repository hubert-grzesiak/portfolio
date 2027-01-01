"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { Colors, Choice } from "../Fields";
const palettes = {
  Dusk: ["#ffa86f", "#7de1de", "#6736bd"],
  Lagoon: ["#dbff86", "#2abd95", "#013856"],
  Bloom: ["#fdc9d7", "#ff7676", "#4a24a4"],
};
export default function Editor() {
  const [mode, setMode] = useState("Mesh");
  const [colors, setColors] = useState(palettes.Dusk);
  const [angle, setAngle] = useState(130);
  const [spread, setSpread] = useState(72);
  const [x, setX] = useState(14);
  const [y, setY] = useState(10);
  const pos = x + "% " + y + "%";
  const gradient =
    mode === "Linear"
      ? "linear-gradient(" + angle + "deg, " + colors.join(", ") + ")"
      : mode === "Radial"
        ? "radial-gradient(circle at " + pos + ", " + colors.join(", ") + ")"
        : [
            "radial-gradient(ellipse at " +
              pos +
              ", " +
              colors[0] +
              ", transparent " +
              spread +
              "%)",
            "radial-gradient(ellipse at " +
              (100 - x) +
              "% " +
              (100 - y) +
              "%, " +
              colors[1] +
              ", transparent " +
              spread +
              "%)",
            colors[2],
          ].join(",\n    ");
  function slider(
    label: string,
    v: number,
    set: (n: number) => void,
    max = 100,
    min = 0,
  ) {
    return (
      <label>
        {label}
        <small>
          {v}
          {max === 360 ? "°" : "%"}
        </small>
        <input
          type="range"
          min={min}
          max={max}
          value={v}
          onChange={(e) => set(Number(e.target.value))}
        />
      </label>
    );
  }
  return (
    <>
      <div className={s.fields}>
        <Choice
          label="Gradient type"
          options={["Mesh", "Linear", "Radial"]}
          value={mode}
          onChange={setMode}
        />
        <div className={s.row}>
          {Object.entries(palettes).map(([name, palette]) => (
            <button key={name} type="button" onClick={() => setColors(palette)}>
              {name}
            </button>
          ))}
        </div>
        <Colors colors={colors} onChange={setColors} />
        <button type="button" onClick={() => setColors([...colors].reverse())}>
          Reverse palette
        </button>
        {mode === "Linear" ? (
          slider("Angle", angle, setAngle, 360)
        ) : (
          <>
            {slider("Horizontal center", x, setX)}
            {slider("Vertical center", y, setY)}
          </>
        )}
        {mode === "Mesh" && slider("Spread", spread, setSpread, 140, 10)}
      </div>
      <div className={s.result}>
        <div
          className={s.artboard}
          style={{ background: gradient }}
          role="img"
          aria-label="Gradient preview"
        />
        <Output
          title="CSS background"
          value={".gradient {\n  background: " + gradient + ";\n}"}
        />
      </div>
    </>
  );
}
