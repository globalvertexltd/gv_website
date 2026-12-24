"use server";

import { z } from "@/lib/zod";
import { getDb } from "@/lib/db";
import type { ActionResult } from "@/types";
import { earlyAccessSchema, WEB_PLATFORM } from "./schema";

/**
 * Public action: anyone may register interest in an app, so there is no
 * session check. Input is validated with Zod and errors stay generic.
 */
export async function requestEarlyAccess(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const parsed = earlyAccessSchema.safeParse({
    email: formData.get("email"),
    appName: formData.get("appName"),
    platform: formData.get("platform"),
    website: formData.get("website") ?? undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the form and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { email, appName, platform } = parsed.data;

  try {
    await getDb().earlyAccessRequest.upsert({
      where: { email_appName: { email, appName } },
      update: { platform },
      create: { email, appName, platform },
    });
  } catch (error) {
    console.error("[early-access] failed to save request", error);
    return { status: "error", message: "Something went wrong. Please try again later." };
  }

  return {
    status: "success",
    message:
      platform === WEB_PLATFORM
        ? `You're on the list for ${appName}. Updates will be sent to ${email}.`
        : `Early access registered for ${appName} (${platform}). Updates will be sent to ${email}.`,
  };
}
