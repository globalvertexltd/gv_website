import type { ActionResult } from "@/types";

/** Shown when a submission never gets a normal answer: rate limited (HTTP 429), offline or server down. */
export const SUBMIT_FAILED_MESSAGE =
  "We couldn't send that right now. Please wait a minute and try again, or email us directly.";

type Action = (prev: ActionResult, formData: FormData) => Promise<ActionResult>;

/**
 * Wraps a Server Action for useActionState. When nginx rate limits a form (429) or the
 * network fails, the action call throws; without this the error boundary would replace
 * the page. Instead the form gets an ordinary error result and shows a toast.
 */
export function submitSafely(action: Action): Action {
  return async (prev, formData) => {
    try {
      return await action(prev, formData);
    } catch {
      return { status: "error", message: SUBMIT_FAILED_MESSAGE };
    }
  };
}
