"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";

/** Renders inside the marketing layout, so the header and footer stay visible. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorState onRetry={retry} />;
}
