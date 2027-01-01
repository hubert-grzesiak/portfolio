import ToolPage, { toolMetadata } from "../ToolPage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { format } from "prettier/standalone";
import * as html from "prettier/plugins/html";
import Beautifier from "./Beautifier";
import { languages, options } from "./formatter";

export const metadata = toolMetadata("code-beautifier");
export default async function Page() {
  const example = await format(languages.html.sample, {
    parser: "html",
    plugins: [html],
    ...options("2", 80),
  });
  return (
    <ToolPage
      slug="code-beautifier"
      guide={
        <>
          <div>
            <h2>Format a snippet online</h2>
            <p>
              Choose the language and paste over the example. Set your
              indentation and preferred line width, then copy the result or
              download the formatted file. Prettier can keep long strings and
              URLs on a single line even when they exceed your width.
            </p>
            <p>
              Formatting happens locally, with a limit of 100,000 characters per
              snippet. The tool treats your input as text and discards it when
              you reload.
            </p>
          </div>
          <div>
            <h2>Use the same style in VS Code</h2>
            <p>
              Download <code>prettier.config.mjs</code> for your chosen
              indentation and line width. In a new project, put it in the root
              folder and run <strong>Format Document With…</strong> using the
              Prettier extension. If your team already has a configuration,
              compare the settings before changing it.
            </p>
            <Link prefetch={false} href="/news/beautify-extension-vscode-html">
              Formatting HTML in VS Code <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link prefetch={false} href="/blog/essential-vscode-extensions">
              My five essential VS Code extensions{" "}
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </>
      }
    >
      <Beautifier example={example} />
    </ToolPage>
  );
}
