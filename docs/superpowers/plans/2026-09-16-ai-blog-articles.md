# 5 Practical AI Blog Posts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Author and publish five technical, SEO-targeted blog posts on practical AI workflows for frontend engineers, completely free of AI writing tells and validated by Velite.

**Architecture:** Each post is authored as an MDX document inside `content/blog/` following the Velite post schema. The posts are indexed into `public/llms.txt` and automatically included in `sitemap.xml`.

**Tech Stack:** Next.js 16, Velite, MDX, React 19, Tailwind CSS.

## Global Constraints

- No em dashes (—) or en dashes (–) anywhere in article bodies. Use periods, commas, colons, or parentheses.
- No overused AI vocabulary: crucial, pivotal, delve, landscape, testament, vibrant, showcase, meticulously, fostering, tapestry.
- No "not X but Y" rhetorical constructions unless explicitly correcting a misconception.
- No one-line dramatic summary paragraphs or repeated closers.
- No decorative bold list labels (`- **Label:** description` on every bullet). Use natural prose.
- Frontmatter must contain `title` (<99 chars), `description` (<999 chars), `date` (ISO format), `tags` (string array), `published` (true).
- Headings use sentence case without emojis.

---

### Task 1: Author Post 1 - The AI Stack I Actually Use Daily as a Frontend Developer

**Files:**
- Create: `content/blog/my-daily-ai-developer-stack.mdx`

**Interfaces:**
- Consumes: Velite post schema
- Produces: Article at `/blog/my-daily-ai-developer-stack`

- [ ] **Step 1: Write `my-daily-ai-developer-stack.mdx`**
Include real setup details, tool boundaries (Cursor vs Claude Code vs v0 vs Perplexity), code snippets, and callout tips.

- [ ] **Step 2: Validate frontmatter and MDX compilation with Velite**
Run: `npx velite build --strict`
Expected: build finished with 0 errors.

- [ ] **Step 3: Humanizer check**
Verify zero em dashes and zero banned words via ripgrep:
Run: `grep -E "—|–|delve|pivotal|crucial|tapestry|testament|vibrant" content/blog/my-daily-ai-developer-stack.mdx`
Expected: exit code 1 (no matches).

- [ ] **Step 4: Commit**
```bash
git add content/blog/my-daily-ai-developer-stack.mdx
git commit -m "feat(blog): add my daily ai developer stack article"
```

---

### Task 2: Author Post 2 - Moving AI into the Terminal: Working with Claude Code and CLI Agents

**Files:**
- Create: `content/blog/terminal-ai-claude-code-workflow.mdx`

**Interfaces:**
- Consumes: Velite post schema
- Produces: Article at `/blog/terminal-ai-claude-code-workflow`

- [ ] **Step 1: Write `terminal-ai-claude-code-workflow.mdx`**
Cover why the terminal wins over browser chats, passing repository context, git diff discipline, running tests, and keeping blast radius small.

- [ ] **Step 2: Validate with Velite**
Run: `npx velite build --strict`
Expected: build finished with 0 errors.

- [ ] **Step 3: Humanizer check**
Run: `grep -E "—|–|delve|pivotal|crucial|tapestry|testament|vibrant" content/blog/terminal-ai-claude-code-workflow.mdx`
Expected: exit code 1 (no matches).

- [ ] **Step 4: Commit**
```bash
git add content/blog/terminal-ai-claude-code-workflow.mdx
git commit -m "feat(blog): add terminal ai and claude code workflow article"
```

---

### Task 3: Author Post 3 - Scaffolding Next.js Components with v0 Without the Typical Mess

**Files:**
- Create: `content/blog/scaffolding-nextjs-components-with-v0.mdx`

**Interfaces:**
- Consumes: Velite post schema
- Produces: Article at `/blog/scaffolding-nextjs-components-with-v0`

- [ ] **Step 1: Write `scaffolding-nextjs-components-with-v0.mdx`**
Cover layout prototyping with v0, decomposing oversized generated components, separating server and client boundaries, checking ARIA attributes, and connecting to real server actions.

- [ ] **Step 2: Validate with Velite**
Run: `npx velite build --strict`
Expected: build finished with 0 errors.

- [ ] **Step 3: Humanizer check**
Run: `grep -E "—|–|delve|pivotal|crucial|tapestry|testament|vibrant" content/blog/scaffolding-nextjs-components-with-v0.mdx`
Expected: exit code 1 (no matches).

- [ ] **Step 4: Commit**
```bash
git add content/blog/scaffolding-nextjs-components-with-v0.mdx
git commit -m "feat(blog): add scaffolding nextjs components with v0 article"
```

---

### Task 4: Author Post 4 - Using LLMs to Trace Tricky React Hydration Bugs and Performance Bottlenecks

**Files:**
- Create: `content/blog/debugging-react-performance-hydration-with-ai.mdx`

**Interfaces:**
- Consumes: Velite post schema
- Produces: Article at `/blog/debugging-react-performance-hydration-with-ai`

- [ ] **Step 1: Write `debugging-react-performance-hydration-with-ai.mdx`**
Explain how to construct prompt context for hydration mismatches, debugging localStorage and date issues, interpreting Chrome DevTools flame charts, and verifying fixes with Core Web Vitals.

- [ ] **Step 2: Validate with Velite**
Run: `npx velite build --strict`
Expected: build finished with 0 errors.

- [ ] **Step 3: Humanizer check**
Run: `grep -E "—|–|delve|pivotal|crucial|tapestry|testament|vibrant" content/blog/debugging-react-performance-hydration-with-ai.mdx`
Expected: exit code 1 (no matches).

- [ ] **Step 4: Commit**
```bash
git add content/blog/debugging-react-performance-hydration-with-ai.mdx
git commit -m "feat(blog): add debugging react performance and hydration with ai article"
```

---

### Task 5: Author Post 5 - When I Turn AI Off: The Tasks Where LLMs Waste Developer Time

**Files:**
- Create: `content/blog/when-not-to-use-ai-in-web-development.mdx`

**Interfaces:**
- Consumes: Velite post schema
- Produces: Article at `/blog/when-not-to-use-ai-in-web-development`

- [ ] **Step 1: Write `when-not-to-use-ai-in-web-development.mdx`**
Cover where AI wastes time: fine CSS tweaks, sensitive auth/payment webhooks, database schema ownership, cognitive fatigue from reviewing code you didn't write, and a decision framework.

- [ ] **Step 2: Validate with Velite**
Run: `npx velite build --strict`
Expected: build finished with 0 errors.

- [ ] **Step 3: Humanizer check**
Run: `grep -E "—|–|delve|pivotal|crucial|tapestry|testament|vibrant" content/blog/when-not-to-use-ai-in-web-development.mdx`
Expected: exit code 1 (no matches).

- [ ] **Step 4: Commit**
```bash
git add content/blog/when-not-to-use-ai-in-web-development.mdx
git commit -m "feat(blog): add when not to use ai in web development article"
```

---

### Task 6: Register Articles in `public/llms.txt` and Run Full Verification

**Files:**
- Modify: `public/llms.txt`

- [ ] **Step 1: Add new articles to `public/llms.txt`**
Add the five article URLs, titles, and summaries under the Technical Blog section.

- [ ] **Step 2: Run full production build verification**
Run: `bun run build` or `npx velite build --strict`
Verify that all 5 routes build and sitemap generates.

- [ ] **Step 3: Commit**
```bash
git add public/llms.txt
git commit -m "docs: update llms.txt with 5 practical ai articles"
```
