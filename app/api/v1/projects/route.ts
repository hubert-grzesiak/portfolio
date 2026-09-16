export async function GET() {
  const projects = [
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
