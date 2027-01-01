import { NextRequest } from "next/server";
import { CONTACT_MAX, cleanEmail, cleanText, sendContactEmail } from "@lib/contact";

// Must match ContactSubmission.serviceType in public/openapi.json.
const SERVICE_TYPES = ["frontend_development", "performance_audit", "consultation", "general_inquiry"];

// shortcut: no server-side rate limit; add a Vercel Firewall rate-limit rule for POST /api/v1/contact and server-action POSTs if spam appears
export async function POST(request: NextRequest) {
  // Requiring JSON forces a CORS preflight, so third-party pages cannot make visitors' browsers post here.
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return Response.json(
      {
        error: {
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: "Content-Type must be application/json.",
          resolution: "Send a JSON body with the header Content-Type: application/json.",
        },
      },
      { status: 415, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: any;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        error: {
          code: "INVALID_JSON",
          message: "Request body must be valid JSON.",
          resolution: "Ensure Content-Type is application/json and the body is well-formed.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const name = cleanText(body?.name, CONTACT_MAX.name, 2);
  if (!name) {
    return Response.json(
      {
        error: {
          code: "INVALID_NAME",
          message: `The 'name' field is required and must have 2-${CONTACT_MAX.name} characters.`,
          resolution: "Provide a valid 'name' in the request payload.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const email = cleanEmail(body?.email);
  if (!email) {
    return Response.json(
      {
        error: {
          code: "INVALID_EMAIL",
          message: "The 'email' field is required and must be a valid email address.",
          resolution: "Provide a valid 'email' in the request payload.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const message = cleanText(body?.message, CONTACT_MAX.message, 10);
  if (!message) {
    return Response.json(
      {
        error: {
          code: "INVALID_MESSAGE",
          message: `The 'message' field is required and must have 10-${CONTACT_MAX.message} characters.`,
          resolution: "Provide a descriptive 'message' explaining your inquiry.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const serviceType = body?.serviceType ?? "general_inquiry";
  if (!SERVICE_TYPES.includes(serviceType)) {
    return Response.json(
      {
        error: {
          code: "INVALID_SERVICE_TYPE",
          message: `The 'serviceType' field must be one of: ${SERVICE_TYPES.join(", ")}.`,
          resolution: "Omit 'serviceType' or use one of the allowed values.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    // Honeypot (same hidden field as the site forms): bots get the normal reply, but no email is sent.
    if (!body?.confirmEmail) {
      await sendContactEmail({
        replyTo: email,
        subject: `[API Inquiry] From ${name} (${serviceType})`,
        text: [
          "New Inquiry via Developer API",
          "",
          `From: ${name}`,
          `Email: ${email}`,
          `Service Type: ${serviceType}`,
          "",
          message,
        ].join("\n"),
      });
    }

    return Response.json(
      {
        success: true,
        message: "Inquiry received successfully. Hubert will follow up within 24 hours.",
      },
      {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Vary": "Accept",
        },
      }
    );
  } catch (error) {
    console.error("Error processing API contact:", error);
    return Response.json(
      {
        error: {
          code: "SERVER_ERROR",
          message: "Failed to dispatch message due to an upstream provider issue.",
          resolution: "You can also contact Hubert directly at hubertgrzesiak.dev@gmail.com.",
        },
      },
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
