"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";

/** Segment error boundary — captures route errors; complements app/global-error.tsx */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="app-shell min-h-screen">
      <div className="app-shell-overlay" aria-hidden />
      <PageContainer className="flex min-h-screen flex-col items-center justify-center gap-4 sm:p-6 py-20 text-center">
        <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">
          Something went wrong
        </h1>
        <p className="max-w-md text-muted-foreground">
          An unexpected error occurred. You can try again or return to the
          dashboard.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button type="button" onClick={() => reset()}>
            Try again
          </Button>
          <Button
            type="button"
            variant="outline"
            // Hard navigation on purpose — discards the broken client tree/cache instead of soft-routing inside it
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            onClick={() => (window.location.href = "/dashboard")}
          >
            Go to dashboard
          </Button>
        </div>
      </PageContainer>
    </div>
  );
}
