import Icon from "@/components/Icons";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <main className="bg-base-200">
        <div className="flex flex-col min-h-screen items-center justify-center text-center gap-12 px-8 py-24">
          <h1 className="font-bold text-7xl text-base-content">
            <span className="text-[#ffbf18]">ShipFast </span>
            <span className="text-[#379c6f]">Guide</span></h1>

          <p className="text-2xl text-base-content/80">
            A guide to help you get started with ShipFast, a Saas boilerplate for Next.js.
          </p>

          <div className="px-8 py-8">
            <Link
              className="btn btn-primary bg-[#FFD600] hover:bg-[#FFD600] m-10 border-none"
              href="/js/get-started"
            >
              JavaScript Docs
              <Icon name="ArrowRight" />
            </Link>
            <Link
              className="btn btn-primary bg-[#1976D2] hover:bg-[#1976D2] m-10 border-none"
              href="/ts/get-started"
            >
              TypeScript Docs
              <Icon name="ArrowRight" />
            </Link>
          </div>
        </div>
      </main >
    </>
  );
}
