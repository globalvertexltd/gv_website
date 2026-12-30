"use client";

import { startTransition, useActionState, useEffect, useId, useState, type FormEvent } from "react";
import { Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/types";
import { requestEarlyAccess } from "../actions";
import { submitSafely } from "@/lib/submitSafely";
import { ANDROID_PLATFORM, platforms, WEB_PLATFORM } from "../schema";

const initialState: ActionResult = { status: "idle" };
const submitEarlyAccess = submitSafely(requestEarlyAccess);

type Props = {
  /** App, product or store name (must be listed in earlyAccessNames). */
  appName: string;
  /** Mobile apps ask which store; SaaS products and retail lines do not. */
  isMobileApp?: boolean;
  /** Android-only apps do not ask which store. */
  androidOnly?: boolean;
  /** Status shown in the dialog. Defaults to PROJECT_STATUS. */
  status?: string;
};

export function EarlyAccessDialog({ appName, isMobileApp = true, androidOnly = false, status }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="tap-cta flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 sm:text-sm">
        <Bell className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
        <span>Request Early Access / Notify Me</span>
      </DialogTrigger>

      <DialogContent className="rounded-2xl p-6 sm:max-w-md sm:p-7">
        {/* Remount the form each time the dialog opens so it starts empty. */}
        {open && (
          <EarlyAccessForm
            appName={appName}
            isMobileApp={isMobileApp}
            androidOnly={androidOnly}
            status={status}
            setOpen={setOpen}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function EarlyAccessForm({
  appName,
  isMobileApp,
  androidOnly,
  status,
  setOpen,
}: Props & { setOpen: (open: boolean) => void }) {
  const uid = useId();
  const asksPlatform = isMobileApp && !androidOnly;
  const launchPlace = androidOnly ? " on Google Play" : isMobileApp ? " on iOS & Android" : "";
  const [state, formAction, pending] = useActionState(submitEarlyAccess, initialState);
  const emailError = state.status === "error" ? state.fieldErrors?.email?.[0] : undefined;

  // Submit via onSubmit rather than <form action>, so React does not clear the
  // fields after an error (which would make people retype their email).
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message);
      setOpen(false);
    } else if (state.status === "error" && !state.fieldErrors) {
      toast.error(state.message);
    }
  }, [state, setOpen]);

  return (
    <>
      <DialogHeader className="pr-8">
        <StatusBadge label={status} className="w-fit" />
        <DialogTitle className="mt-2 font-display text-xl font-bold text-obsidian">Early Access: {appName}</DialogTitle>
        <DialogDescription className="text-xs text-slate-500">
          Register your email to be notified when {appName} launches{launchPlace}.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <input type="hidden" name="appName" value={appName} />
        {/* Honeypot for bots; hidden from people and assistive tech. */}
        <div aria-hidden="true" className="hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${uid}-email`} className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
            Email Address
          </Label>
          <Input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? `${uid}-email-error` : undefined}
            className="h-12 rounded-xl px-3.5"
          />
          {emailError && (
            <p id={`${uid}-email-error`} className="text-xs font-medium text-red-600">
              {emailError}
            </p>
          )}
        </div>

        {!asksPlatform && (
          <input type="hidden" name="platform" value={androidOnly ? ANDROID_PLATFORM : WEB_PLATFORM} />
        )}

        {asksPlatform && (
          <div className="space-y-1.5">
            <Label
              htmlFor={`${uid}-platform`}
              className="text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Preferred Platform
            </Label>
            <select
              id={`${uid}-platform`}
              name="platform"
              defaultValue={platforms[0].value}
              className="h-12 w-full rounded-xl border border-input bg-white px-3.5 outline-none focus:border-blue-600"
            >
              {platforms.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        )}

        <DialogFooter className="mx-0 mb-0 flex-col-reverse gap-2.5 border-0 bg-transparent p-0 pt-2 sm:flex-row sm:justify-end">
          <DialogClose className="tap-target rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Cancel
          </DialogClose>
          <button
            type="submit"
            disabled={pending}
            className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700 disabled:opacity-70"
          >
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            <span>{pending ? "Sending…" : "Notify Me"}</span>
          </button>
        </DialogFooter>
      </form>
    </>
  );
}
