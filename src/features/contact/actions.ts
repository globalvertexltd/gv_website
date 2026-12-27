"use server";

import { z } from "@/lib/zod";
import { getDb } from "@/lib/db";
import { sendToInbox } from "@/lib/mail";
import type { ActionResult } from "@/types";
import { contactSchema } from "./schema";

/**
 * Public action: anyone may send an enquiry, so there is no session check.
 * Input is validated with Zod and errors stay generic.
 * The enquiry is saved first, then emailed. A failed email is only logged, because the
 * message is already safe in the database.
 */
export async function sendEnquiry(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") ?? undefined,
    topic: formData.get("topic"),
    message: formData.get("message"),
    website: formData.get("website") ?? undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the form and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { name, email, company, topic, message } = parsed.data;

  try {
    await getDb().contactMessage.create({
      data: { name, email, company: company || null, topic, message },
    });
  } catch (error) {
    console.error("[contact] failed to save enquiry", error);
    return { status: "error", message: "Something went wrong. Please try again later." };
  }

  try {
    await sendToInbox({
      subject: `Website enquiry: ${topic}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Company: ${company || "-"}`, `Topic: ${topic}`, "", message].join("\n"),
      replyTo: { name, address: email },
    });
  } catch (error) {
    console.error("[contact] enquiry saved, but the notification email failed", error);
  }

  return { status: "success", message: `Thanks ${name}, your message has been sent. We'll reply to ${email}.` };
}
