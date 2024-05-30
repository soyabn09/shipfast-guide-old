import { tsdocs } from "../../_assets/content"
import { getSEOTags } from "@/libs/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const previous = tsdocs.find((doc) => doc.slug === params.first);
  const current = previous?.sub.find((doc) => doc.slug === params.second);
  if (!current || !previous) return null;

  return getSEOTags({
    title: `${current.title} | ShipFast Guide TS`,
    keywords: current.keywords,
    canonicalUrlRelative: current.href,
    openGraph: {
      title: `${current.title} | ShipFast Guide TS`,
      url: `https://shipfast.guide${current.href}`,
    }
  });
}

export default async function Docs({ params }) {
  const previous = tsdocs.find((doc) => doc.slug === params.first);
  const current = previous?.sub.find((doc) => doc.slug === params.second);
  if (!current || !previous) return notFound();

  return (
    <>
      <main className="min-h-screen bg-base-200 sm:pl-64 pb-12">
        <div className="p-8 md:p-12 space-y-8">
          <h1 className="flex items-center gap-2 font-bold text-3xl lg:text-5xl tracking-tight text-base-content flex-wrap">
            <span>{previous.title}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60 shrink-0">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
            <span>{current.title}</span>
          </h1>
          <div className={`flex flex-col space-y-12 text-base-content/80 ${current.keywords.includes("components") ? "max-w-3xl" : "max-w-xl"}`}>
            {current.content}
          </div>
        </div>
      </main>
    </>
  );
}
