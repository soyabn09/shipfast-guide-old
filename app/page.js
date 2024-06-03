import Icon from "@/components/Icons";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <main className="bg-base-200">
        <div className="flex min-h-screen flex-col items-center justify-center gap-12 px-8 py-24 text-center">
          <h1 className="text-7xl font-bold text-base-content">
            <span className="text-[#ffbf18]">ShipFast </span>
            <span className="text-[#379c6f]">Guide</span>
          </h1>

          <p className="text-2xl text-base-content/80">
            A guide to help you get started with ShipFast, a Saas boilerplate
            for Next.js.
          </p>

          <div className="px-8 py-8">
            <Link
              className="btn btn-primary m-10 border-none bg-[#FFD600] hover:bg-[#FFD600]"
              href="/js/get-started"
            >
              JavaScript Docs
              <Icon name="ArrowRight" />
            </Link>
            <Link
              className="btn btn-primary m-10 border-none bg-[#1976D2] hover:bg-[#1976D2]"
              href="/ts/get-started"
            >
              TypeScript Docs
              <Icon name="ArrowRight" />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
