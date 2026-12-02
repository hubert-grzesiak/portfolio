export async function GET() {
  const profile = {
    name: "Hubert Grzesiak",
    headline: "Frontend Developer & Web Performance Specialist",
    location: "Poland / Remote Worldwide",
    email: "hubertgrzesiak.dev@gmail.com",
    website: "https://hubertgrzesiak.com",
    github: "https://github.com/hubert-grzesiak",
    linkedin: "https://www.linkedin.com/in/hubertgrzesiakjs/",
    skills: {
      frontend: ["React 19", "Next.js 16 (App Router)", "TypeScript", "Tailwind CSS", "Framer Motion"],
      performance: ["Core Web Vitals (LCP, INP, CLS)", "Lighthouse", "Web Vitals API", "Asset Streaming"],
      backend: ["PostgreSQL", "Prisma ORM", "MongoDB", "Stripe API", "NextAuth", "Resend API"],
      ai_tooling: ["Claude Code", "Cursor", "v0", "DevTools Automation"],
    },
    experience: [
      {
        company: "Certifier",
        role: "Frontend Developer",
        period: "August 2025 - Present",
        description: "Developing scalable web applications with focus on frontend architecture, UI performance, and design systems.",
      },
      {
        company: "Freelance Web Developer",
        role: "Frontend Developer",
        period: "January 2025 - July 2025",
        description: "Built custom web solutions, SEO-optimized business websites, and SaaS frontends with React, Next.js, and Tailwind CSS.",
      },
      {
        company: "Helpfind",
        role: "Frontend Developer & Intern",
        period: "2023 - January 2025",
        description: "Created responsive customer-facing web interfaces, optimized checkout funnels, and maintained reusable UI components.",
      },
    ],
  };

  return Response.json(profile, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Vary": "Accept",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
