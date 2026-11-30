import Link from "next/link";
import { Nav } from "@/components/Nav";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Nav initialTone="light" />
      <main id="main" className="flex min-h-screen flex-col items-center justify-center bg-stone-bg px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">404</p>
        <h1 className="mt-6 font-display text-[40px] leading-tight text-ink sm:text-6xl">
          This page moved on.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
          The link you followed no longer leads anywhere. These do.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="rounded-full bg-accent px-8 py-3.5 text-base font-medium text-white transition-opacity hover:opacity-90">
            Back to home
          </Link>
          <Link href="/solutions" className="rounded-full bg-ink/5 px-8 py-3.5 text-base font-medium text-ink transition-colors hover:bg-ink/10">
            See what Koqi does
          </Link>
          <Link href="/blog" className="rounded-full bg-ink/5 px-8 py-3.5 text-base font-medium text-ink transition-colors hover:bg-ink/10">
            Read the blog
          </Link>
        </div>
      </main>
    </>
  );
}
