import "server-only";
import nodemailer from "nodemailer";
import { getEnv } from "@/lib/env";
import { site } from "@/lib/site";

type Mail = {
  subject: string;
  text: string;
  replyTo: { name: string; address: string };
};

/**
 * Emails the company inbox through SMTP (Gmail, port 587 with STARTTLS).
 * Throws if email is not configured or sending fails; callers decide what to do.
 * Timeouts are short because a visitor is waiting for the form to answer.
 */
export async function sendToInbox({ subject, text, replyTo }: Mail): Promise<void> {
  const env = getEnv();
  if (!env.SMTP_USER || !env.SMTP_PASSWORD) throw new Error("SMTP_USER / SMTP_PASSWORD are not set");

  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: false, // STARTTLS: starts plain, then upgrades...
    requireTLS: true, // ...and refuses to log in or send if the upgrade fails
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 10_000,
  });

  await transport.sendMail({
    from: { name: `${site.name} website`, address: env.SMTP_USER },
    to: env.CONTACT_TO || env.SMTP_USER,
    replyTo,
    subject,
    text,
  });
}
