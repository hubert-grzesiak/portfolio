import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("ai-token-counter");
export default function Page() {
  return (
    <ToolPage
      slug="ai-token-counter"
      guide={
        <>
          <div>
            <h2>Is the count exact for every model?</h2>
            <p>
              The local counter uses the o200k_base encoding for plain text.
              Other tokenizers can split the same words differently. To
              reproduce an invoice, select manual input and enter your
              provider’s reported token counts, including billed reasoning
              tokens.
            </p>
            <p>
              Costs assume the same request size each time. The estimates
              exclude cache discounts, tools, images, free quotas and platform
              fees.
            </p>
          </div>
          <div>
            <h2>When were prices checked?</h2>
            <p>
              Standard text rates in USD per million tokens, checked December
              20, 2026. Choose the appropriate context or time tier. For a
              different rate, edit the prices above.
            </p>
            <a href="https://developers.openai.com/api/docs/pricing/">
              OpenAI pricing ↗
            </a>
            <a href="https://developers.openai.com/api/docs/models/gpt-5-mini">
              GPT-5 mini ↗
            </a>
            <a href="https://platform.claude.com/docs/en/about-claude/pricing">
              Claude pricing ↗
            </a>
            <a href="https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite">
              Gemini pricing ↗
            </a>
            <a href="https://api-docs.deepseek.com/quick_start/pricing/">
              DeepSeek pricing ↗
            </a>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
