'use client';

import { useEffect } from 'react';
import { Inter } from 'next/font/google';
import * as Sentry from '@sentry/nextjs';
import { Button } from '@/components/ui/button';
import { PageContainer } from '@/components/layout/page-container';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

/** Root error boundary — replaces the root layout, so it owns html/body and branded fallback UI */
export default function GlobalError({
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
    <html lang="en">
      <body className={inter.className}>
        <div className="app-shell min-h-screen">
          <div className="app-shell-overlay" aria-hidden />
          <PageContainer className="flex min-h-screen flex-col items-center justify-center gap-4 py-20 text-center sm:p-6">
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
                // Hard navigation on purpose — discards the broken root tree instead of soft-routing inside it
                // eslint-disable-next-line @next/next/no-location-assign-relative-destination
                onClick={() => (window.location.href = '/dashboard')}
              >
                Go to dashboard
              </Button>
            </div>
          </PageContainer>
        </div>
      </body>
    </html>
  );
}
