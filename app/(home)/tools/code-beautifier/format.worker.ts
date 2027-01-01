import { format } from "prettier/standalone";
import {
  languages,
  limit,
  type FormatRequest,
  type FormatResult,
} from "./formatter";

async function beautify({
  source,
  language,
  settings,
}: FormatRequest): Promise<FormatResult> {
  // Only parse text. Never mount HTML or evaluate user code.
  if (source.length > limit)
    return { error: "Use a snippet under 100,000 characters." };
  if (language === "json") JSON.parse(source);
  const plugins = await Promise.all([
    ...(language === "html" ? [import("prettier/plugins/html")] : []),
    ...(language === "css" || language === "html"
      ? [import("prettier/plugins/postcss")]
      : []),
    ...(language !== "css" ? [import("prettier/plugins/estree")] : []),
    ...(language === "ts"
      ? [import("prettier/plugins/typescript")]
      : language !== "css"
        ? [import("prettier/plugins/babel")]
        : []),
  ]);
  const output = await format(source, {
    parser: languages[language].parser,
    plugins,
    ...settings,
  });
  return { output };
}

self.onmessage = async (event: MessageEvent<FormatRequest>) => {
  try {
    self.postMessage(await beautify(event.data));
  } catch (error) {
    self.postMessage({
      error:
        error instanceof SyntaxError
          ? error.message.slice(0, 500)
          : "Could not format this snippet. Check the language or reload the page.",
    });
  }
};
