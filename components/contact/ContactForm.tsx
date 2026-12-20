"use client";

import { sendContactEmailAction } from "@app/actions/sendContactEmailAction";
import { cn } from "@lib/utils";
import { Send } from "lucide-react";
import { useId } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

export interface ContactFormProps {
  name: string;
  email: string;
  subject: string;
  message: string;
  confirmEmail?: string;
}

interface ContactFormComponentProps {
  className?: string;
  fieldClassName?: string;
  labelClassName?: string;
  submitClassName?: string;
  submitLabel?: string;
  postcard?: boolean;
  onSuccess?: () => void;
}

const ContactForm = ({
  className,
  fieldClassName,
  labelClassName,
  submitClassName,
  submitLabel = "Send message",
  postcard = false,
  onSuccess,
}: ContactFormComponentProps) => {
  // Unique ids so labels and error descriptions stay correct if the form renders twice on a page.
  const id = useId();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormProps>();

  const onSubmit: SubmitHandler<ContactFormProps> = async (data) => {
    const lastSubmission = localStorage.getItem("last_submission");

    if (lastSubmission) {
      const timeSinceLastSubmission = Date.now() - parseInt(lastSubmission, 10);

      if (timeSinceLastSubmission < 60000) {
        toast.error("Please wait a moment", {
          description:
            "You are sending messages too quickly. Please wait a minute.",
        });
        return;
      }
    }

    const result = await sendContactEmailAction(
      postcard ? { ...data, subject: "Email" } : data,
    );

    if (result.success) {
      localStorage.setItem("last_submission", Date.now().toString());
      toast.success("Message sent successfully!", {
        description: "I will get back to you as soon as possible.",
      });
      reset();
      onSuccess?.();
      return;
    }

    toast.error("Sending failed", {
      description: result.error || "Something went wrong. Please try again.",
    });
  };

  // Recessed glass field: faint fill, inner top highlight, soft glow on focus, red rim when invalid.
  const inputClassName = cn(
    "block h-14 w-full rounded-[18px] border border-ink/12 bg-ink/[0.045] px-4 text-[15px] text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.1),inset_0_-1px_0_rgb(0_0_0/0.25)] outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-ink/45 hover:border-ink/20 focus:border-ink/40 focus:bg-ink/[0.07] focus:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_0_0_4px_rgb(178_98_41/0.22)] aria-invalid:border-red-300/70 aria-invalid:focus:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_0_0_4px_rgb(252_165_165/0.2)]",
    fieldClassName,
  );
  const textAreaClassName = cn(inputClassName, "min-h-[140px] resize-y py-4");
  const textLabelClassName = cn(
    "mb-2 block text-[13px] leading-5 font-medium text-ink/80",
    labelClassName,
  );
  const errorClassName =
    "mt-2 text-[13px] leading-5 text-[var(--form-error,#fca5a5)]";

  type Field = Exclude<keyof ContactFormProps, "confirmEmail">;
  const fieldId = (field: Field) => `${id}-${field}`;
  const a11y = (field: Field) => ({
    "aria-required": true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${fieldId(field)}-error` : undefined,
  });

  return (
    <form
      className={cn("space-y-5", className)}
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      noValidate
    >
      <div>
        <label className={textLabelClassName} htmlFor={fieldId("name")}>
          {postcard ? "Your name" : "What's your name?"}
        </label>
        <input
          id={fieldId("name")}
          maxLength={100}
          className={inputClassName}
          autoComplete="name"
          {...a11y("name")}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <p id={`${fieldId("name")}-error`} className={errorClassName}>
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label className={textLabelClassName} htmlFor={fieldId("email")}>
          {postcard ? "Your email" : "What's your email?"}
        </label>
        <input
          id={fieldId("email")}
          maxLength={254}
          type="email"
          className={inputClassName}
          autoComplete="email"
          {...a11y("email")}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Enter a valid email address",
            },
          })}
        />
        {errors.email && (
          <p id={`${fieldId("email")}-error`} className={errorClassName}>
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className={textLabelClassName} htmlFor={fieldId("message")}>
          {postcard
            ? "Your message"
            : "Write something about your project goals and timeframe"}
        </label>
        <textarea
          id={fieldId("message")}
          maxLength={5000}
          className={textAreaClassName}
          {...a11y("message")}
          {...register("message", { required: "Message is required" })}
        />
        {errors.message && (
          <p id={`${fieldId("message")}-error`} className={errorClassName}>
            {errors.message.message}
          </p>
        )}
      </div>

      {!postcard && (
        <div>
          <label className={textLabelClassName} htmlFor={fieldId("subject")}>
            How should I reach you back?
          </label>
          <input
            id={fieldId("subject")}
            maxLength={200}
            className={inputClassName}
            placeholder="Phone number, email, LinkedIn..."
            {...a11y("subject")}
            {...register("subject", {
              required: "Preferred contact is required",
            })}
          />
          {errors.subject && (
            <p id={`${fieldId("subject")}-error`} className={errorClassName}>
              {errors.subject.message}
            </p>
          )}
        </div>
      )}

      {/* Honeypot: hidden from assistive tech and autofill so real visitors never fill it */}
      <div
        className="pointer-events-none absolute -z-50 opacity-0"
        aria-hidden="true"
      >
        <label htmlFor={`${id}-confirm-email`}>Leave this field empty</label>
        <input
          id={`${id}-confirm-email`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("confirmEmail")}
        />
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="submit"
          className={cn(
            "bg-ink text-paper hover:bg-ink/90 focus-visible:outline-ink/70 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto",
            submitClassName,
          )}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : submitLabel}
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
