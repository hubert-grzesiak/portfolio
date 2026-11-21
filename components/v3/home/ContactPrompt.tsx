"use client";

import ContactModal from "@components/contact/ContactModal";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const ContactPrompt = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("contact") === "open") {
      setOpen(true);
    }
  }, []);

  return (
    <ContactModal open={open} onOpenChange={setOpen}>
      <button
        type="button"
        className="group liquid-glass mx-auto mt-10 flex min-h-16 w-full max-w-[576px] items-center gap-3 rounded-full py-2 pr-2 pl-6 text-left transition-colors [--glass-fill:rgb(255_255_255/0.07)] hover:[--glass-fill:rgb(255_255_255/0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
      >
        <span className="min-w-0 flex-1 text-[15px] leading-5 text-white/80 sm:text-[16px]">
          Ask about a project, audit, or performance fix...
        </span>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black transition-transform motion-safe:group-hover:translate-x-0.5">
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </button>
    </ContactModal>
  );
};

export default ContactPrompt;
