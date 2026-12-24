"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { useEffect, useRef } from "react";
import { Field, Choice, Colors } from "../Fields";
import { paint } from "./draw";
export default function Editor() {
  const [title, setTitle] = useState("A field guide to the open web");
  const [label, setLabel] = useState("Design notes / 01");
  const [author, setAuthor] = useState("Alex Morgan · example.com");
  const [layout, setLayout] = useState("Editorial");
  const [colors, setColors] = useState(["#171535", "#9984ff", "#fff2df"]);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const valid =
    !!title.trim() &&
    title.length <= 180 &&
    label.length <= 60 &&
    author.length <= 70;
  useEffect(() => {
    if (ref.current)
      paint(
        ref.current,
        title.slice(0, 180),
        label.slice(0, 60),
        author.slice(0, 70),
        colors,
        layout,
      );
  }, [title, label, author, colors, layout]);
  function download() {
    const canvas = ref.current;
    if (!canvas || !paint(canvas, title, label, author, colors, layout)) {
      setFailed(true);
      return;
    }
    canvas.toBlob((blob) => {
      setFailed(!blob);
      if (!blob) return;
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = "open-graph.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }
  return (
    <>
      <div className={s.fields}>
        <Choice
          label="Layout"
          value={layout}
          options={["Editorial", "Modern", "Centered"]}
          onChange={setLayout}
        />
        <Field label="Headline" value={title} onChange={setTitle} rows={3} />
        <Field label="Eyebrow (optional)" value={label} onChange={setLabel} />
        <Field
          label="Author or website (optional)"
          value={author}
          onChange={setAuthor}
        />
        <Colors colors={colors} onChange={setColors} />
        <p className={s.hint}>
          Background, accent and text colors, in that order.
        </p>
      </div>
      <div className={s.result}>
        <canvas
          ref={ref}
          width={1200}
          height={630}
          role="img"
          aria-label={"Social preview: " + title}
          className={s.artboard}
        />
        <div className={s.resultTitle}>
          <h2>1200 × 630 px</h2>
          <button type="button" disabled={!valid} onClick={download}>
            Download PNG
          </button>
        </div>
        {!valid && (
          <p role="status" className={s.error}>
            Use 1–180 characters for the headline, up to 60 for the eyebrow and
            70 for the author.
          </p>
        )}
        {failed && (
          <p role="alert">
            Could not export this image. Try a shorter headline or another
            browser.
          </p>
        )}
        <Output
          title="Image alt text"
          value={[label, title, author].filter((x) => x.trim()).join(" — ")}
        />
      </div>
    </>
  );
}
