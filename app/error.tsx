"use client";

// Error boundaries must be Client Components.
// Next.js 16.2+ uses `unstable_retry` (replaces legacy `reset`).

import { useEffect } from "react";
import ErrorFallback from "../components/ui/ErrorFallback";
import { useErrorLogger } from "../hooks/useErrorLogger";

interface ErrorPageProps {
  error: Error & { digest?: string };
  /** Re-fetches and re-renders the error boundary's children */
  unstable_retry: () => void;
}

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
  const { logError } = useErrorLogger();

  useEffect(() => {
    logError(error, "route-error-boundary");
  }, [error, logError]);

  return (
    <ErrorFallback
      error={error}
      onRetry={unstable_retry}
      showHomeButton
    />
  );
}
