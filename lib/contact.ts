import { Resend } from "resend";

// Mirrored as maxLength in both ContactForm components (they can't import this: it pulls in resend).
export const CONTACT_MAX = { name: 100, email: 254, subject: 200, message: 5000 } as const;

// Permissive on purpose (apostrophes, IDN TLDs are valid); still rejects whitespace/CRLF.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The trimmed value if it is a string of min..max characters, otherwise null. */
export const cleanText = (value: unknown, max: number, min = 1) => {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length >= min && text.length <= max ? text : null;
};

export const cleanEmail = (value: unknown) => {
  const email = cleanText(value, CONTACT_MAX.email);
  return email && EMAIL_RE.test(email) ? email : null;
};

/**
 * Emails a contact message to the site owner. Sent as plain text so user input
 * cannot inject markup. Throws when the key is missing or Resend rejects the send.
 */
export async function sendContactEmail({
  replyTo,
  subject,
  text,
}: {
  replyTo: string;
  subject: string;
  text: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  // The Resend SDK returns { error } on API failures instead of throwing.
  const { error } = await new Resend(apiKey).emails.send({
    // WAŻNE: Użyj 'onboarding@resend.dev' jeśli nie masz zweryfikowanej własnej domeny
    from: "onboarding@resend.dev",
    to: "hubertgrzesiak.dev@gmail.com",
    replyTo,
    subject: subject.replace(/[\r\n]+/g, " "),
    text,
  });
  if (error) throw new Error(`Resend ${error.name}: ${error.message}`);
}
