import { countTokens } from "gpt-tokenizer/encoding/o200k_base";
self.onmessage = ({ data }: MessageEvent<{ id: number; text: string }>) => {
  try {
    self.postMessage({
      id: data.id,
      count: countTokens(data.text, { disallowedSpecial: new Set() }),
    });
  } catch {
    self.postMessage({ id: data.id, count: null });
  }
};
