import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";

/** App-branded 404 — same shell and heading scale as dashboard pages */
export default function NotFound() {
  return (
    <div className="app-shell min-h-screen">
      <div className="app-shell-overlay" aria-hidden />
      <PageContainer className="flex min-h-screen flex-col items-center justify-center gap-4 py-20 text-center sm:p-6">
        <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">
          Page not found
        </h1>
        <p className="max-w-md text-muted-foreground">
          This page does not exist or is no longer available. Return home or
          sign in to continue.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild>
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/sign-in">Sign in</Link>
          </Button>
        </div>
      </PageContainer>
    </div>
  );
}
