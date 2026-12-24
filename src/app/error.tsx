"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";

/** Fallback for errors outside the marketing layout (e.g. in the marketing layout itself). */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorState onRetry={retry} />;
}
