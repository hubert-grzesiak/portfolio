export const catalog = {
  "agents-md-generator": {
    name: "AGENTS.md generator",
    title: "Free AGENTS.md & CLAUDE.md Generator for Codex and Claude Code",
    description:
      "Choose a stack, commands and team conventions. Download project instructions for Codex, Claude Code or both.",
    category: "AI",
  },
  "ai-token-counter": {
    name: "AI token counter",
    title: "Free AI Token Counter & API Cost Calculator",
    description:
      "Count text tokens and compare estimated API costs for GPT, Claude, Gemini and DeepSeek. Adjust the rates or enter your own usage.",
    category: "AI",
  },
  "ai-prompt-builder": {
    name: "Coding prompt builder",
    title: "Free AI Prompt Builder for Coding, Debugging & Refactoring",
    description:
      "Turn a coding task, context and acceptance criteria into a prompt for your AI assistant. Preview and copy it without sending a request.",
    category: "AI",
  },
  "seo-audit": {
    name: "SEO audit checker",
    title: "Free Website SEO Audit Checker for HTML",
    description:
      "Check a page’s HTML for titles, descriptions, headings, canonical links and other on-page SEO signals. Get a list of fixes you can copy.",
    category: "SEO",
  },
  "open-graph-image-generator": {
    name: "Open Graph image generator",
    title: "Free Open Graph Image Generator – Download a 1200 × 630 PNG",
    description:
      "Create a social preview image for a blog post or product page. Customize the text, colors and layout, then download a PNG.",
    category: "Design",
  },
  "css-gradient-generator": {
    name: "CSS gradient generator",
    title: "Free CSS Gradient Generator – Mesh, Linear & Radial",
    description:
      "Build a mesh, linear or radial gradient with live color controls. Copy a CSS background for your next page.",
    category: "Design",
  },
  "json-to-typescript": {
    name: "JSON to TypeScript",
    title: "Free JSON to TypeScript Converter – Generate Types Online",
    description:
      "Convert JSON into a TypeScript type. Infer nested objects, optional fields, arrays and unions from real examples.",
    category: "Code",
  },
  "github-readme-generator": {
    name: "GitHub README generator",
    title: "Free GitHub Profile README Generator – Markdown Preview",
    description:
      "Write a GitHub profile with a short bio, skills, featured projects and links. Preview the layout and download README.md.",
    category: "Code",
  },
  "meta-tag-generator": {
    name: "Meta tag generator",
    title: "Free Meta Tag Generator with Search & Social Preview",
    description:
      "Preview a search result and social card as you type. Copy the HTML for your page title, description, canonical URL, Open Graph and Twitter Card tags.",
    category: "SEO",
  },
  "glassmorphism-generator": {
    name: "Glassmorphism generator",
    title: "Free Glassmorphism CSS Generator – Apple Liquid Glass Style",
    description:
      "Create a frosted glass effect inspired by Apple’s Liquid Glass. Preview blur, tint and rounded corners on three backgrounds, then copy the CSS.",
    category: "Design",
  },
  "slug-generator": {
    name: "URL slug generator",
    title: "Free URL Slug Generator – Convert Titles in Bulk",
    description:
      "Turn a list of titles into clean URL slugs. Convert Polish letters, choose a separator and spot duplicates before you publish.",
    category: "SEO",
  },
  "utm-builder": {
    name: "UTM link builder",
    title: "Free UTM Link Builder for Campaign URLs",
    description:
      "Add campaign tags to a link for a newsletter, ad or social post. Keep the original query parameters and page anchor.",
    category: "SEO",
  },
  "code-beautifier": {
    name: "Code beautifier",
    title: "Free Online Code Beautifier – HTML, CSS, JS, TS & JSON",
    description:
      "Format HTML, CSS, JavaScript, TypeScript and JSON in your browser with Prettier. Copy the result or download your code and Prettier settings for VS Code.",
    category: "Code",
  },
} as const;
export type ToolSlug = keyof typeof catalog;
export const slugs = Object.keys(catalog) as ToolSlug[];
export const groups = {
  AI: "AI & coding assistants",
  SEO: "SEO & analytics",
  Design: "Design & CSS",
  Code: "Developer tools",
} as const;
