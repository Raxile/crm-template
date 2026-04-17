"use client";
// TODO we will add logger in 
import { useCallback } from "react";

export interface ErrorLogPayload {
  message: string;
  stack?: string;
  digest?: string;
  context?: string;
  extra?: Record<string, unknown>;
}

/**
 * Hook for structured client-side error logging.
 * Swap the console.error calls for your real reporting service
 * (e.g. Sentry, Datadog, LogRocket) without touching call sites.
 */
export function useErrorLogger() {
  const logError = useCallback((error: Error & { digest?: string }, context?: string) => {
    const payload: ErrorLogPayload = {
      message: error.message,
      ...(error.stack && { stack: error.stack }),
      ...(error.digest && { digest: error.digest }),
      ...(context && { context }),
    };

    if (process.env.NODE_ENV === "development") {
      console.group(`[ErrorLogger]${context ? ` — ${context}` : ""}`);
      console.error("Error:", error);
      console.info("Payload:", payload);
      console.groupEnd();
    } else {
      // TODO: Replace with your production error reporting service
      // e.g. Sentry.captureException(error, { extra: payload })
      console.error("[ErrorLogger]", payload);
    }
  }, []);

  const logWarning = useCallback((message: string, extra?: Record<string, unknown>) => {
    if (process.env.NODE_ENV === "development") {
      console.warn("[ErrorLogger warning]", message, extra);
    }
  }, []);

  return { logError, logWarning };
}
