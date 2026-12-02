"use server";

import { CONTACT_MAX, cleanEmail, cleanText, sendContactEmail } from "@lib/contact";

// Definicja typu danych, które przychodzą z formularza
interface ContactFormData {
  name: string;
  email: string;
  subject: string; // To jest Twoje "How to reach out to you back?"
  message: string;
  confirmEmail?: string; // Honeypot field
}

export const sendContactEmailAction = async (data: ContactFormData) => {
  try {
    // Honeypot check
    if (data?.confirmEmail) {
      return { success: true }; // Silently fail for bots
    }

    // Walidacja serwerowa: akcję można wywołać bezpośrednio, z pominięciem formularza
    const name = cleanText(data?.name, CONTACT_MAX.name);
    const email = cleanEmail(data?.email);
    const subject = cleanText(data?.subject, CONTACT_MAX.subject);
    const message = cleanText(data?.message, CONTACT_MAX.message);
    if (!name) {
      return { success: false, error: `Please enter your name (up to ${CONTACT_MAX.name} characters).` };
    }
    if (!email) {
      return { success: false, error: "Please enter a valid email address." };
    }
    if (!subject) {
      return { success: false, error: `Please tell me how to reach you (up to ${CONTACT_MAX.subject} characters).` };
    }
    if (!message) {
      return { success: false, error: `Please enter a message (up to ${CONTACT_MAX.message} characters).` };
    }

    await sendContactEmail({
      // Dzięki temu klikając "Odpowiedz" w Gmailu, odpiszesz nadawcy
      replyTo: email,
      subject: `Portfolio: Wiadomość od ${name}`,
      text: [
        "Nowa wiadomość z formularza kontaktowego",
        "",
        `Od: ${name}`,
        `Email: ${email}`,
        `Preferowany kontakt (Subject): ${subject}`,
        "",
        "Wiadomość:",
        message,
      ].join("\n"),
    });

    return { success: true };
  } catch (error) {
    console.error("Błąd wysyłania maila:", error);
    return {
      success: false,
      error: "Could not send your message. Please email me directly at hubertgrzesiak.dev@gmail.com.",
    };
  }
};
