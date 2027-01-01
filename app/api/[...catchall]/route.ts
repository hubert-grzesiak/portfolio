export async function GET() {
  return Response.json(
    {
      error: {
        code: "ENDPOINT_NOT_FOUND",
        message: "The requested API endpoint does not exist.",
        resolution: "Visit https://hubertgrzesiak.com/openapi.json or https://hubertgrzesiak.com/developers for documentation on all available endpoints.",
      },
    },
    {
      status: 404,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Vary": "Accept",
      },
    }
  );
}

export async function POST() {
  return GET();
}

export async function PUT() {
  return GET();
}

export async function DELETE() {
  return GET();
}

export async function PATCH() {
  return GET();
}
