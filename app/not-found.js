"use client";

import Link from "next/link";

export default function Custom404() {
  return (
    <section className="flex h-screen w-full flex-col items-center justify-center gap-8 bg-base-100 p-10 text-base-content">
      <h1 className="text-2xl font-semibold md:text-3xl">
        This page doesn&apos;t exist 😅
      </h1>

      <Link href="/" className="btn btn-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="mr-2 h-5 w-5"
        >
          <path
            fillRule="evenodd"
            d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z"
            clipRule="evenodd"
          />
        </svg>
        Back to Home
      </Link>
    </section>
  );
}
