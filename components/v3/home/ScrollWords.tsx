import { Fragment } from "react";

type Part = string | { em: string };

// how many words are mid-fade at any moment; higher = softer wave
const WAVE = 4;

const at = (progress: number) =>
  `cover calc(15vh + (50% - 25vh) * ${progress.toFixed(4)})`;

// Apple-style scroll reveal: words go from dim to white as the block nears the viewport centre.
const ScrollWords = ({
  parts,
  emClassName,
}: {
  parts: Part[];
  emClassName?: string;
}) => {
  const tokens = parts.map((part) =>
    (typeof part === "string" ? part : part.em).split(/(\s+)/),
  );
  const total = tokens.flat().filter((token) => token.trim()).length + WAVE;
  let index = 0;

  const words = (list: string[]) =>
    list.map((token, key) => {
      if (!token.trim()) return token;
      const start = index++ / total;

      // plain inline spans keep the heading one continuous text for screen readers and copy/paste
      return (
        <span
          className="scroll-word motion-reduce:opacity-100! contrast-more:opacity-100!"
          key={key}
          style={{
            animationRangeStart: at(start),
            animationRangeEnd: at(start + WAVE / total),
          }}
        >
          {token}
        </span>
      );
    });

  return (
    <span className="scroll-words block">
      {parts.map((part, key) =>
        typeof part === "string" ? (
          <Fragment key={key}>{words(tokens[key])}</Fragment>
        ) : (
          <span className={emClassName} key={key}>
            {words(tokens[key])}
          </span>
        ),
      )}
    </span>
  );
};

export default ScrollWords;
