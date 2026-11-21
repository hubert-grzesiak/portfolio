import React from "react";
import type { Metadata } from "next";
import Typography from "@components/shared/Typography";

export const metadata: Metadata = {
  title: "Privacy Policy | Hubert Grzesiak",
  description:
    "Privacy Policy for hubertgrzesiak.com. Learn how personal information, contact inquiries, and technical analytics are collected, processed, and protected.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Hubert Grzesiak",
    description:
      "Privacy Policy for hubertgrzesiak.com. Learn how personal data and contact inquiries are collected and handled.",
    url: "https://hubertgrzesiak.com/privacy",
    type: "website",
    images: "/opengraph-image.png",
  },
};

export default function PrivacyPage() {
  const lastUpdated = "September 17, 2026";

  return (
    <main className="container relative mx-auto mt-[100px] w-full max-w-4xl px-6 py-12 md:mt-[140px]">
      <header className="mb-10">
        <Typography
          variant="h1"
          className="text-3xl font-bold tracking-tight text-foreground md:text-5xl"
        >
          Privacy Policy
        </Typography>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: {lastUpdated}
        </p>
      </header>

      <article className="prose prose-neutral max-w-none dark:prose-invert space-y-8 text-foreground/90">
        <section>
          <h2 className="text-xl font-semibold text-foreground">1. Introduction and Overview</h2>
          <p>
            This Privacy Policy governs the practices of <strong>hubertgrzesiak.com</strong>, the personal portfolio and software engineering website operated by Hubert Grzesiak. I respect your privacy and am committed to protecting any personal data you share when interacting with this website, its public API endpoints, or direct contact forms.
          </p>
          <p>
            The website is designed with a privacy-first approach: it collects only the minimum amount of information necessary to respond to client inquiries, provide developer documentation, and monitor site reliability.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">2. Information Collected</h2>
          <p>I collect information in two limited scenarios:</p>
          <ul>
            <li>
              <strong>Direct Inquiries:</strong> When you submit a message through the contact form, use the public Developer API (<code>/api/v1/contact</code>), or send an email directly to <code>hubertgrzesiak.dev@gmail.com</code>, I collect your name, email address, inquiry topic, and message content.
            </li>
            <li>
              <strong>Technical Performance & Telemetry:</strong> To ensure high-speed delivery and optimize Core Web Vitals, anonymous telemetry (such as page load speeds, device type, and country of origin) is gathered without storing personally identifiable IP addresses.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">3. Purpose and Legal Basis for Processing</h2>
          <p>Any information collected is used exclusively for:</p>
          <ul>
            <li>Responding to freelance development inquiries, project consultations, and engineering proposals.</li>
            <li>Operating, debugging, and improving website performance and API uptime.</li>
            <li>Preventing automated spam and malicious abuse of public endpoints.</li>
          </ul>
          <p>
            Under the European General Data Protection Regulation (GDPR), the legal basis for processing inquiry information is your explicit consent upon submitting the contact form and legitimate interest in conducting business communications.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">4. Third-Party Services and Sub-processors</h2>
          <p>
            I do not sell, rent, or trade your personal data. Limited data is processed by the following trusted infrastructure providers solely to deliver website services:
          </p>
          <ul>
            <li>
              <strong>Vercel Inc.:</strong> Hosting platform and edge network infrastructure for secure, global site delivery.
            </li>
            <li>
              <strong>Resend:</strong> Transactional email service used to transmit incoming contact form inquiries directly to my mailbox.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">5. Cookies and Local Storage</h2>
          <p>
            This website does not use tracking cookies for advertising purposes. Standard local storage may be utilized strictly to persist your preferred color theme (dark mode or light mode) across browsing sessions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">6. Your Data Rights</h2>
          <p>Under GDPR and international privacy frameworks, you retain the right to:</p>
          <ul>
            <li>Request a copy of any personal data submitted via forms or emails.</li>
            <li>Request the correction or complete deletion of your contact records.</li>
            <li>Object to or restrict the processing of your data at any time.</li>
          </ul>
          <p>
            To exercise any of these rights, email <strong>hubertgrzesiak.dev@gmail.com</strong> with your request. Requests are processed within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">7. Contact Information</h2>
          <p>
            For any questions, concerns, or legal inquiries regarding this Privacy Policy or your data, contact:
          </p>
          <p>
            <strong>Hubert Grzesiak</strong><br />
            Email: <a href="mailto:hubertgrzesiak.dev@gmail.com" className="underline text-primary">hubertgrzesiak.dev@gmail.com</a><br />
            Website: <a href="https://hubertgrzesiak.com" className="underline text-primary">https://hubertgrzesiak.com</a>
          </p>
        </section>
      </article>
    </main>
  );
}
