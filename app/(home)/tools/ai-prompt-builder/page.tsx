import Link from "next/link";
import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("ai-prompt-builder");
export default function Page() {
  return (
    <ToolPage
      slug="ai-prompt-builder"
      guide={
        <>
          <div>
            <h2>What makes a coding prompt useful?</h2>
            <p>
              Describe one change and a way to verify it. For a bug, include the
              smallest example that reproduces it, the observed behavior and
              what should happen instead.
            </p>
          </div>
          <div>
            <h2>Does this send a request to an AI model?</h2>
            <p>
              The builder assembles your text locally. Review it before pasting
              it into a coding assistant. Keep private details out of prompts
              and use placeholders for credentials.
            </p>
            <Link href="/tools/ai-token-counter" prefetch={false}>
              Count the prompt’s tokens ↗
            </Link>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
