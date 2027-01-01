import Link from "next/link";
import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("agents-md-generator");
export default function Page() {
  return (
    <ToolPage
      slug="agents-md-generator"
      guide={
        <>
          <div>
            <h2>Which file should I choose?</h2>
            <p>
              For Codex, put AGENTS.md in your repository root. For Claude Code
              alone, choose CLAUDE.md. The shared option produces two files.
              Keep them together so the import points to the shared
              instructions.
            </p>
            <a href="https://developers.openai.com/codex/guides/agents-md/">
              Codex instruction files ↗
            </a>
          </div>
          <div>
            <h2>Already have project instructions?</h2>
            <p>
              Merge the sections you need into your existing files. Check each
              command against your project scripts. Keep secrets and personal
              settings out of shared instructions.
            </p>
            <Link href="/news/claude-code-agents-md-import" prefetch={false}>
              How Claude Code chooses its instructions ↗
            </Link>
            <a href="https://code.claude.com/docs/en/memory">
              Claude Code memory guide ↗
            </a>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
