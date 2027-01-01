"use client";

import ContactForm from "@components/contact/ContactForm";
import * as Dialog from "@radix-ui/react-dialog";
import { Mail, X } from "lucide-react";
import type { ReactNode } from "react";

interface ContactModalProps {
  /** Trigger element; Radix returns focus to it when the dialog closes. */
  children: ReactNode;
  className?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/70";

// Built from the Radix primitives (not components/ui/dialog) so the overlay and
// close button can be glass without touching the archive's dialog.
const ContactModal = ({
  children,
  className = "",
  open,
  onOpenChange,
}: ContactModalProps) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1090] bg-black/55 backdrop-blur-[6px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        {/* .contact-modal-content (globals.css) owns z-index and the enter/exit animation */}
        <Dialog.Content
          className={`contact-modal-content liquid-glass-strong fixed top-1/2 left-1/2 flex max-h-[calc(100svh-32px)] w-[calc(100%-32px)] max-w-[940px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[32px] text-ink ${className}`}
        >
          {/* Scroll inside, so the glass rim and the close button stay put. */}
          <div className="grid min-h-0 overflow-y-auto overscroll-contain lg:grid-cols-[0.86fr_1.14fr]">
            <aside className="border-b border-ink/10 p-6 pr-16 sm:p-8 sm:pr-16 lg:border-r lg:border-b-0 lg:pr-8">
              <p className="mb-5 text-[12px] leading-none font-semibold tracking-[0.2em] text-ink/70 uppercase">
                Project inquiry
              </p>
              <Dialog.Title className="max-w-90 font-display text-[38px] leading-[1.02] font-normal text-ink sm:text-[48px]">
                Tell me what you are trying to build.
              </Dialog.Title>
              <Dialog.Description className="mt-5 max-w-97.5 text-[15px] leading-7 text-ink/70">
                Share the goal, timeline, and the best way to reach you. I will
                reply with the next practical step.
              </Dialog.Description>

              <div className="mt-8 text-[14px] text-ink/75">
                <a
                  className={`flex items-center gap-3 rounded-full break-all transition-colors hover:text-ink ${focusRing}`}
                  href="mailto:hubertgrzesiak.dev@gmail.com"
                >
                  <span className="liquid-glass grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  hubertgrzesiak.dev@gmail.com
                </a>
              </div>
            </aside>

            <div className="p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>

          <Dialog.Close
            aria-label="Close"
            className={`liquid-glass absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full text-ink/80 transition-colors hover:text-ink hover:[--glass-fill:rgb(255_255_255/0.14)] ${focusRing}`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ContactModal;
