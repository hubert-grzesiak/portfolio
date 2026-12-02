import openApiSpec from "@/public/openapi.json";

export async function GET() {
  return Response.json(openApiSpec, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Vary": "Accept",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
