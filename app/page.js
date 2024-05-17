import Icon from "@/app/js/_assets/components/Icons";
import SearchComponent from "@/components/Test";

export default function Page() {
  return (
    <>
      <main className="bg-base-200">
        <div className="flex flex-col min-h-screen items-center justify-center text-center gap-12 px-8 py-24">
          <h1 className="flex items-center gap-2 font-bold text-3xl lg:text-5xl tracking-tight text-base-content flex-wrap"><span>ShipFast Guide</span></h1>

          <p className="text-lg text-base-content/80">
            A guide to help you get started with ShipFast, a Saas boilerplate for Next.js.
          </p>

          <div className="px-8 py-12">
            <a
              className="btn btn-primary m-10"
              href="/js/get-started"
            >
              JavaScript Docs
              <Icon name="ArrowRight" />
            </a>
            <a
              className="btn btn-primary m-10"
              href="/ts/get-started"
            >
              TypeScript Docs
              <Icon name="ArrowRight" />
            </a>
          </div>
          <SearchComponent />
        </div>
      </main >
    </>
  );
}
