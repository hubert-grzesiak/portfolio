<!-- BEGIN COMPOUND CODEX TOOL MAP -->
Compound Codex Tool Mapping (Claude Compatibility)
This section maps Claude Code plugin tool references to Codex behavior.
Only this block is managed automatically.

Tool mapping:
Read: use shell reads (cat/sed) or rg
Write: create files via shell redirection or apply_patch
Edit/MultiEdit: use apply_patch
Bash: use shell_command
Grep: use rg (fallback: grep)
Glob: use rg --files or find
LS: use ls via shell_command
WebFetch/WebSearch: use curl or Context7 for library docs
AskUserQuestion/Question: present choices as a numbered list in chat and wait for a reply number. For multi-select (multiSelect: true), accept comma-separated numbers. Never skip or auto-configure — always wait for the user's response before proceeding.
Task (subagent dispatch) / Subagent / Parallel: run sequentially in main thread; use multi_tool_use.parallel for tool calls
TaskCreate/TaskUpdate/TaskList/TaskGet/TaskStop/TaskOutput (Claude Code task-tracking, current): use update_plan (Codex's task-tracking primitive)
TodoWrite/TodoRead (Claude Code task-tracking, legacy — deprecated, replaced by Task* tools): use update_plan
Skill: open the referenced SKILL.md and follow it
Ponytail: use the installed Ponytail Codex plugin and its skills. Ponytail is always-on when its lifecycle hooks are trusted; do not manually reproduce its ruleset when the plugin is active. Claude-style Ponytail slash commands map to Codex skills invoked with @: /ponytail → @ponytail, /ponytail-review → @ponytail-review, /ponytail-audit → @ponytail-audit, /ponytail-debt → @ponytail-debt, /ponytail-gain → @ponytail-gain, /ponytail-help → @ponytail-help. Preserve Ponytail mode arguments where applicable (lite/full/ultra/off).
ExitPlanMode: ignore
<!-- END COMPOUND CODEX TOOL MAP -->

## Antigravity Tool Mapping (Claude / Codex Compatibility)
When operating in Antigravity IDE, map these tool references to native Antigravity primitives:
- **Read**: `view_file` (or shell reads `cat`/`sed`)
- **Write**: `write_to_file`
- **Edit / MultiEdit**: `replace_file_content` or `multi_replace_file_content`
- **Bash / shell_command**: `run_command`
- **Grep**: `grep_search` (or `rg` via `run_command`)
- **Glob / LS**: `list_dir`
- **WebFetch / WebSearch**: `read_url_content` / `search_web` / `browser_subagent`
- **AskUserQuestion / Question**: `ask_question` tool (or present numbered list in chat and wait for reply; never auto-configure or skip)
- **Task / Subagent / Parallel**: Antigravity subagents or sequential execution
- **Task tracking (TaskCreate / update_plan)**: implementation plan / `manage_task`
- **Skill**: open the referenced `SKILL.md` via `view_file` and follow it
- **Ponytail**: use installed Ponytail skills (`ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-gain`, `ponytail-help`)
- **ExitPlanMode**: ignore

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
