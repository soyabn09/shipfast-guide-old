import Icon from "@/components/Icons";
import Link from "next/link";

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-base-200">
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="mb-6 text-5xl font-bold text-base-content md:text-7xl">
          <span className="text-[#ffbf18]">ShipFast </span>
          <span className="text-[#379c6f]">Guide</span>
        </h1>

        <p className="mx-auto mb-12 max-w-2xl text-xl text-base-content/80 md:text-2xl">
          A comprehensive guide to help you get started with ShipFast, a SaaS
          boilerplate for Next.js.
        </p>

        <div className="flex flex-col justify-center gap-6 sm:flex-row">
          <Link
            className="btn btn-primary border-none bg-[#FFD600] text-black hover:bg-[#FFD600]/90"
            href="/js/get-started"
          >
            JavaScript Docs
            <Icon name="ArrowRight" />
          </Link>
          <Link
            className="btn btn-primary border-none bg-[#1976D2] hover:bg-[#1976D2]/90"
            href="/ts/get-started"
          >
            TypeScript Docs
            <Icon name="ArrowRight" />
          </Link>
        </div>
      </div>
    </main>
  );
}
