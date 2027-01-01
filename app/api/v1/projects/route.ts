export async function GET() {
  const projects = [
    {
      slug: "parafia-latowice",
      title: "Parafia Latowice",
      description: "Official website of the parish in Latowice, built pro bono with Szymon Grzesiak: weekly announcements, mass times, galleries, documents and a password-protected publishing panel.",
      url: "https://hubertgrzesiak.com/case-studies/parafia-latowice",
      liveUrl: "https://www.parafialatowice.pl/",
      technologies: ["Next.js", "React", "Tailwind CSS", "Supabase", "Cloudinary", "Vercel", "Zod"],
      highlights: [
        "Weekly announcements published as individual prerendered pages",
        "Admin panel on Supabase Auth for non-technical editors",
        "Cloudinary images and video served through next/image",
        "JSON-LD, llms.txt and Markdown content negotiation for search engines and AI assistants",
      ],
    },
    {
      slug: "pallets-service",
      title: "Pallets Service",
      description: "Rebuild of a 2016 website for a Polish wooden-pallet manufacturer: product spec pages, a structured quote form, a logistics blog and PL/EN/DE versions.",
      url: "https://hubertgrzesiak.com/case-studies/pallets-service",
      liveUrl: "https://pallets-service.vercel.app/",
      technologies: ["Astro", "React", "Tailwind CSS", "Vercel"],
      highlights: [
        "Homepage first-visit transfer cut from about 3 MB to about 0.4 MB (lab measurement)",
        "Structured quote form instead of a phone number only",
        "Polish, English and German pages with hreflang and localized URLs",
        "JSON-LD, sitemap, llms.txt and an MCP manifest for search engines and AI assistants",
      ],
    },
    {
      slug: "restly",
      title: "Restly",
      description: "Fullstack booking and vacation rental platform with interactive map exploration, instant booking, and Stripe checkout.",
      url: "https://hubertgrzesiak.com/case-studies/restly",
      technologies: ["Next.js", "React", "Prisma", "PostgreSQL", "Tailwind CSS", "Stripe", "Mapbox", "Cloudinary"],
      highlights: [
        "Interactive geolocation search with Mapbox GL",
        "Secure end-to-end checkout with Stripe Elements",
        "Dynamic calendar pricing and availability scheduling",
        "Full image optimization and asset streaming via Cloudinary",
      ],
    },
  ];

  return Response.json(
    { projects, total: projects.length },
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Vary": "Accept",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      },
    }
  );
}
