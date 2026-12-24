export const models = [
  { name: "GPT-5 mini", input: 0.25, output: 2 },
  { name: "GPT-6 Luna (short)", input: 0.1, output: 0.5 },
  { name: "GPT-6 Luna (long)", input: 0.2, output: 0.75 },
  { name: "Claude Haiku 4.5", input: 1, output: 5 },
  { name: "Gemini 3.1 Flash-Lite", input: 0.25, output: 1.5 },
  { name: "DeepSeek Flash (off-peak)", input: 0.15, output: 0.6 },
  { name: "DeepSeek Flash (peak)", input: 0.3, output: 1.2 },
];

export function estimate(
  rate: { input: number; output: number },
  input: number,
  output: number,
  requests: number,
) {
  return ((input * rate.input + output * rate.output) * requests) / 1_000_000;
}
