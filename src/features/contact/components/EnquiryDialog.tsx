"use client";

import { useCallback, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ContactForm } from "./ContactForm";

type Props = {
  /** Heading inside the dialog, e.g. "Enquire: E-Commerce Storefronts" */
  title: string;
  /** Saved with the message so you know what it is about */
  topic: string;
  /** Classes and content for the button that opens the dialog */
  triggerClassName: string;
  children: ReactNode;
};

/** Opens the enquiry form in a pop-up, with the topic already filled in. */
export function EnquiryDialog({ title, topic, triggerClassName, children }: Props) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={triggerClassName}>{children}</DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto rounded-2xl p-6 sm:max-w-lg sm:p-7">
        <DialogHeader className="pr-8">
          <DialogTitle className="font-display text-xl font-bold text-obsidian">{title}</DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Send us a message and we&apos;ll reply by email.
          </DialogDescription>
        </DialogHeader>
        {/* Mounted only while open, so the form starts empty each time. */}
        {open && (
          <ContactForm
            topic={topic}
            onSent={close}
            secondaryAction={
              <DialogClose className="tap-target rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Cancel
              </DialogClose>
            }
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
