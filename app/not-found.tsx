import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | RakaVolt" },
  description: "This page is not available. See how RakaVolt automates renewable energy businesses.",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Page not found</h1>
      <p className="mb-8 text-base leading-relaxed text-gray-400 sm:text-lg">
        This page has moved or is no longer available.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
      >
        Go to the home page
      </Link>
    </section>
  );
}
