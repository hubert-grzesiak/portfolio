# Practical AI blog articles for frontend developers

Specification for five in-depth, SEO-optimized blog posts on practical AI workflows in web development. The articles target high-intent search queries from frontend and fullstack engineers looking for real tooling choices and daily workflows rather than generic AI hype.

All articles are written in plain English, following the humanizer guidelines to eliminate typical LLM writing habits (no em dashes, no forced triads, no stock words like "crucial" or "delve", and no decorative bold-colon lists).

## Goals

- Establish authoritative, authentic content for search queries around developer AI tooling.
- Provide concrete, repeatable workflows using Hubert Grzesiak's real developer stack: Next.js, React, TypeScript, Tailwind CSS, Claude Code, Cursor, v0, and Chrome DevTools.
- Connect existing portfolio case studies (such as Restly) and guides to improve internal site architecture.
- Maintain strict human voice and engineering rigor across all five posts.

## Architecture and schema

The posts live under `content/blog/` as MDX files processed by Velite.

Frontmatter schema requirements:
- `title`: String under 99 characters, containing the target keyword.
- `description`: Plain-language summary under 160 characters for search meta descriptions.
- `date`: ISO date string (`2026-09-17`).
- `published`: `true`.
- `tags`: Array of relevant taxonomy tags (`ai`, `developer-tools`, `nextjs`, `react`, `workflow`, `performance`).

Components used:
- Standard markdown (`##`, `###`, code blocks with language specifiers).
- Built-in MDX `<Callout>` component where practical warnings or tips are needed.

## Article specifications

### 1. The AI stack I actually use daily as a frontend developer
- **File**: `content/blog/my-daily-ai-developer-stack.mdx`
- **Target query**: *ai tools for frontend developers*, *daily ai developer stack*
- **Primary keyword**: AI tools for frontend developers
- **Intent**: High intent informational. Developers want to know which tools actually survive daily production work and what role each tool plays.
- **Key sections**:
  - Context: filtering out noise and keeping only tools with measurable utility.
  - In-editor completion: Cursor and GitHub Copilot for boilerplate and autocomplete.
  - Terminal agent: Claude Code for git diff reviews, multi-file renames, and running tests.
  - UI drafting: v0 for quick layout scaffolds.
  - Technical research: Perplexity and official documentation search over generic web queries.
  - Clear boundaries: what tool handles which job, avoiding tool overlap.

### 2. Moving AI into the terminal: working with Claude Code and CLI agents
- **File**: `content/blog/terminal-ai-claude-code-workflow.mdx`
- **Target query**: *claude code workflow*, *terminal ai coding agent*
- **Primary keyword**: Claude Code terminal workflow
- **Intent**: Tactical guide for developers wanting to shift from chat browser windows to agentic CLI tools.
- **Key sections**:
  - Why the terminal makes more sense than browser chat for coding tasks.
  - Giving the agent access to project context: file trees, git history, and linter output.
  - Real tasks that work well: refactoring across three or four files, updating TypeScript interfaces, writing integration tests for existing routes.
  - Safety rules: reviewing git diffs before running commands, keeping commits small, avoiding untrusted scripts.

### 3. Scaffolding Next.js components with v0 without the typical mess
- **File**: `content/blog/scaffolding-nextjs-components-with-v0.mdx`
- **Target query**: *v0 nextjs workflow*, *v0 shadcn tailwind*
- **Primary keyword**: v0 Next.js workflow
- **Intent**: Practical guide on turning generated components into production-grade code.
- **Key sections**:
  - The promise and pitfalls of AI-generated UI code.
  - Giving effective prompts: specifying Tailwind CSS utility preferences and accessibility requirements upfront.
  - The cleanup routine:
    - Splitting bloated monolithic components into smaller units.
    - Separating client and server component concerns (`'use client'` vs server rendering).
    - Checking ARIA attributes, keyboard navigation, and responsive states.
  - Connecting generated UI to real data models (Prisma, server actions).

### 4. Using LLMs to trace tricky React hydration bugs and performance bottlenecks
- **File**: `content/blog/debugging-react-performance-hydration-with-ai.mdx`
- **Target query**: *debug react hydration error with ai*, *ai core web vitals optimization*
- **Primary keyword**: debug React hydration with AI
- **Intent**: Advanced troubleshooting guide for common Next.js and React pitfalls.
- **Key sections**:
  - Why pasting raw stack traces into ChatGPT often fails.
  - Constructing useful context: server-rendered HTML snippets vs client DOM states.
  - Common hydration culprits: `localStorage`, date formatting, random IDs, browser-only extensions.
  - Using AI to interpret Chrome DevTools flame charts and identify unnecessary component re-renders.
  - Verifying the fix: running production builds locally and validating with Lighthouse / Core Web Vitals.

### 5. When I turn AI off: the tasks where LLMs waste developer time
- **File**: `content/blog/when-not-to-use-ai-in-web-development.mdx`
- **Target query**: *when not to use ai in coding*, *limitations of ai programming*
- **Primary keyword**: when not to use AI coding
- **Intent**: Thought-leadership and engineering maturity. Discusses boundary lines where AI tools slow down delivery or introduce subtle bugs.
- **Key sections**:
  - Fine-grained CSS positioning and subtle animation timing: why visual adjustments are faster done by hand in browser devtools.
  - Security-sensitive logic: authentication flows, payment integrations (Stripe webhooks), session management.
  - High-level architectural trade-offs: database schemas and data ownership decisions.
  - The danger of reviewing code you didn't write: cognitive debt and review fatigue.
  - A simple checklist to decide whether to prompt or write by hand.

## Editorial guidelines (Humanizer compliance)

- No em dashes (—) or en dashes (–). Replace with commas, parentheses, colons, or periods.
- No staged run-ups ("Let's dive in", "Let's explore", "Here's what you need to know").
- No one-line dramatic closers ("That is the real win.", "Let that sink in.").
- No "not X but Y" rhetorical structures unless directly correcting an explicit misconception.
- No overused words: "delve", "crucial", "pivotal", "landscape", "testament", "vibrant", "showcase", "fostering", "meticulously".
- No bold labels on every list bullet. Use natural sentences and varied formatting.
- Clear, grounded tone from a working frontend engineer.

## Verification plan

- Run `bun run build` or `npx velite` to verify that all MDX files parse correctly, frontmatter validates against the Velite schema, and slugs are generated.
- Check generated routes in the dev server (`/blog/...`).
- Verify that metadata and OpenGraph data render without errors.
