"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { Choice, Field } from "../Fields";
const managers = ["npm", "pnpm", "yarn", "bun"];
const checks = ["test", "lint", "build"];
export default function Editor() {
  const [target, setTarget] = useState("Codex + Claude Code");
  const [project, setProject] = useState("Customer dashboard");
  const [stack, setStack] = useState("Next.js");
  const [language, setLanguage] = useState("TypeScript");
  const [db, setDb] = useState("PostgreSQL");
  const [manager, setManager] = useState("npm");
  const [commands, setCommands] = useState("");
  const [rules, setRules] = useState(
    "Use existing components and follow the naming conventions in neighboring files.\nAdd regression tests for bug fixes.\nKeep changes focused on the requested task.",
  );
  const flutter = stack === "Flutter";
  const defaults = flutter
    ? "flutter analyze\nflutter test"
    : checks.map((name) => manager + " run " + name).join("\n");
  const active = commands.trim() || defaults;
  const markdown =
    [
      "# " + (project.trim() || "Project instructions"),
      "## Stack\n\n" +
        [stack, language, db, flutter ? "" : manager]
          .filter(Boolean)
          .join(" · "),
      "## Verification\n\nRun these checks before handing off changes. Report failures and skipped checks.\n\n```sh\n" +
        active +
        "\n```",
      rules.trim() &&
        "## Working agreements\n\n" +
          rules
            .split("\n")
            .filter((x) => x.trim())
            .map((x) => "- " + x.trim())
            .join("\n"),
    ]
      .filter(Boolean)
      .join("\n\n") + "\n";
  const file = target === "Claude Code" ? "CLAUDE.md" : "AGENTS.md";
  return (
    <>
      <div className={s.fields}>
        <Choice
          label="Assistant"
          options={["Codex + Claude Code", "Codex", "Claude Code"]}
          value={target}
          onChange={setTarget}
        />
        <Field label="Project" value={project} onChange={setProject} />
        <div className={s.row}>
          <Choice
            label="Framework"
            options={[
              "Next.js",
              "React",
              "Vue",
              "Astro",
              "SvelteKit",
              "Flutter",
            ]}
            value={stack}
            onChange={(v) => {
              setStack(v);
              if (v === "Flutter") setLanguage("Dart");
              else if (flutter) setLanguage("TypeScript");
            }}
          />
          <Field label="Language" value={language} onChange={setLanguage} />
        </div>
        <div className={s.row}>
          <Field label="Database (optional)" value={db} onChange={setDb} />
          {!flutter && (
            <Choice
              label="Package manager"
              value={manager}
              onChange={setManager}
              options={managers}
            />
          )}
        </div>
        <Field
          label="Custom commands (one per line)"
          rows={3}
          value={commands}
          placeholder={defaults}
          onChange={setCommands}
        />
        <Field
          label="Team rules (one per line)"
          rows={4}
          value={rules}
          onChange={setRules}
        />
      </div>
      <div className={s.result}>
        <Output title={file} filename={file} value={markdown} />
        {target === "Codex + Claude Code" && (
          <>
            <Output
              title="CLAUDE.md"
              filename="CLAUDE.md"
              value={"@AGENTS.md\n"}
            />
            <p className={s.hint}>
              Download both files to the same folder. Add Claude-specific notes
              below the import.
            </p>
          </>
        )}
      </div>
    </>
  );
}
