import type { Metadata } from "next";
import Link from "next/link";
import { LogIn, UserRound } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";
import "./globals.css";

export const metadata: Metadata = {
  title: "YZ-AWT Course Catalog",
  description:
    "A Next.js course catalog for the Advanced Web Technologies semester project.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  return (
    <html lang="en" className="h-full font-sans antialiased">
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-brand-strong text-white shadow-sm">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-3 py-4 min-[360px]:px-5 sm:px-8 md:justify-between">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-lg font-extrabold tracking-tight"
            >
              YZ-AWT
            </Link>
            <nav
              aria-label="Primary navigation"
              className="flex w-full flex-wrap items-center justify-between gap-1 md:w-auto md:justify-end md:gap-2"
            >
              <Link
                href="/"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-sm font-semibold transition-colors hover:bg-white/10 sm:px-4"
              >
                Home
              </Link>
              <Link
                href="/courses"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-sm font-semibold transition-colors hover:bg-white/10 sm:px-4"
              >
                Courses
              </Link>
              <Link
                href="/filter"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-sm font-semibold transition-colors hover:bg-white/10 sm:px-4"
              >
                Filter
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-sm font-semibold transition-colors hover:bg-white/10 sm:px-4"
              >
                About
              </Link>
              <Link
                href={user ? "/account" : "/login"}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-2 text-sm font-bold text-brand-strong shadow-sm transition-colors hover:bg-blue-100 active:bg-blue-200 sm:px-5 md:ml-4"
              >
                {user ? (
                  <UserRound aria-hidden="true" className="hidden size-4 sm:block" />
                ) : (
                  <LogIn aria-hidden="true" className="hidden size-4 sm:block" />
                )}
                {user ? "Account" : "Log in"}
              </Link>
            </nav>
          </div>
        </header>
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-border bg-surface">
          <div className="mx-auto w-full max-w-6xl px-5 py-6 text-sm text-muted-foreground sm:px-8">
            Advanced Web Technologies · Lab 5
          </div>
        </footer>
      </body>
    </html>
  );
}
