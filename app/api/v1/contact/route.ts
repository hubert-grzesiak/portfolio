import { NextRequest } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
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

  const { name, email, message, serviceType } = body || {};

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return Response.json(
      {
        error: {
          code: "INVALID_NAME",
          message: "The 'name' field is required and must have at least 2 characters.",
          resolution: "Provide a valid 'name' in the request payload.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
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

  if (!message || typeof message !== "string" || message.trim().length < 10) {
    return Response.json(
      {
        error: {
          code: "INVALID_MESSAGE",
          message: "The 'message' field is required and must have at least 10 characters.",
          resolution: "Provide a descriptive 'message' explaining your inquiry.",
        },
      },
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: "onboarding@resend.dev",
        to: "hubertgrzesiak.dev@gmail.com",
        replyTo: email.trim(),
        subject: `[API Inquiry] From ${name.trim()} (${serviceType || "general"})`,
        html: `
          <div style="font-family: sans-serif; font-size: 16px; color: #333;">
            <h2>New Inquiry via Developer API</h2>
            <p><strong>From:</strong> ${name.trim()}</p>
            <p><strong>Email:</strong> ${email.trim()}</p>
            <p><strong>Service Type:</strong> ${serviceType || "general_inquiry"}</p>
            <hr />
            <p style="white-space: pre-wrap;">${message.trim()}</p>
          </div>
        `,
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
