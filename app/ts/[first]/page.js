import { tsdocs } from "../_assets/content"
import { getSEOTags } from "@/libs/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const current = tsdocs.find((doc) => doc.slug === params.first);
  if (!current) return null;

  return getSEOTags({
    title: `${current.title} | ShipFast Guide JS`,
    keywords: current.keywords,
    canonicalUrlRelative: current.href,
    openGraph: {
      title: `${current.title} | ShipFast Guide JS`,
      url: `https://shipfast.guide${current.href}`,
    }
  });
}

export default async function Docs({ params }) {
  const current = tsdocs.find((doc) => doc.slug === params.first);
  if (!current) return notFound();

  return (
    <>
      <main className="min-h-screen bg-base-200 sm:pl-64 pb-12">
        <div className="p-8 md:p-12 space-y-8">
          <h1 className="flex items-center gap-2 font-bold text-3xl lg:text-5xl tracking-tight text-base-content flex-wrap">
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
