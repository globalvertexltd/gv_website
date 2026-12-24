"use client";

import { startTransition, useActionState, useEffect, useId, useRef, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ActionResult } from "@/types";
import { sendEnquiry } from "../actions";
import { contactTopics } from "../schema";
import { submitSafely } from "@/lib/submitSafely";

const initialState: ActionResult = { status: "idle" };
const submitEnquiry = submitSafely(sendEnquiry);

const labelClass = "text-xs font-semibold tracking-wider text-slate-600 uppercase";
const fieldClass = "h-12 rounded-xl px-3.5";

type Props = {
  /** Fixed topic (e.g. "Project enquiry: E-Commerce Storefronts"). Without it a topic dropdown is shown. */
  topic?: string;
  /** Called after a successful send, e.g. to close a dialog. */
  onSent?: () => void;
  /** Extra buttons placed before the submit button (e.g. Cancel in a dialog). */
  secondaryAction?: React.ReactNode;
};

export function ContactForm({ topic, onSent, secondaryAction }: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const errors = state.status === "error" ? state.fieldErrors : undefined;

  // Submit via onSubmit rather than <form action>, so React does not clear the
  // fields after an error (which would make people retype their message).
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message);
      formRef.current?.reset();
      onSent?.();
    } else if (state.status === "error" && !state.fieldErrors) {
      toast.error(state.message);
    }
  }, [state, onSent]);

  const fieldProps = (name: string) => {
    const error = errors?.[name]?.[0];
    return {
      id: `${uid}-${name}`,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${uid}-${name}-error` : undefined,
    };
  };
  const fieldError = (name: string) => {
    const error = errors?.[name]?.[0];
    return error ? (
      <p id={`${uid}-${name}-error`} className="text-xs font-medium text-red-600">
        {error}
      </p>
    ) : null;
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${uid}-name`} className={labelClass}>
            Your Name
          </Label>
          <Input {...fieldProps("name")} required autoComplete="name" className={fieldClass} />
          {fieldError("name")}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${uid}-email`} className={labelClass}>
            Email Address
          </Label>
          <Input
            {...fieldProps("email")}
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${uid}-company`} className={labelClass}>
          Company <span className="font-normal normal-case tracking-normal text-slate-500">(optional)</span>
        </Label>
        <Input {...fieldProps("company")} autoComplete="organization" className={fieldClass} />
        {fieldError("company")}
      </div>

      {topic ? (
        <input type="hidden" name="topic" value={topic} />
      ) : (
        <div className="space-y-1.5">
          <Label htmlFor={`${uid}-topic`} className={labelClass}>
            Topic
          </Label>
          <select
            {...fieldProps("topic")}
            defaultValue={contactTopics[0]}
            className="h-12 w-full rounded-xl border border-input bg-white px-3.5 outline-none focus:border-blue-600"
          >
            {contactTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {fieldError("topic")}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor={`${uid}-message`} className={labelClass}>
          Message
        </Label>
        <textarea
          {...fieldProps("message")}
          required
          rows={5}
          placeholder="Tell us about your project or question…"
          className={cn(
            "w-full rounded-xl border border-input bg-white px-3.5 py-3 outline-none focus:border-blue-600",
            errors?.message && "border-red-500",
          )}
        />
        {fieldError("message")}
      </div>

      <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
        {secondaryAction}
        <button
          type="submit"
          disabled={pending}
          className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700 disabled:opacity-70"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          <span>{pending ? "Sending…" : "Send Message"}</span>
        </button>
      </div>
    </form>
  );
}
