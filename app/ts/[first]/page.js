import { tsdocs } from "../_assets/content";
import { getSEOTags } from "@/libs/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const current = tsdocs.find((doc) => doc.slug === params.first);
  if (!current) return null;

  return getSEOTags({
    title: `${current.title} | ShipFast Guide TS`,
    keywords: current.keywords,
    canonicalUrlRelative: current.href,
    openGraph: {
      title: `${current.title} | ShipFast Guide TS`,
      url: `https://shipfast.guide${current.href}`,
    },
  });
}

export default async function Docs({ params }) {
  const current = tsdocs.find((doc) => doc.slug === params.first);
  if (!current) return notFound();

  return (
    <>
      <main className="min-h-screen bg-base-200 pb-12 sm:pl-64">
        <div className="space-y-8 p-8 md:p-12">
          <h1 className="flex flex-wrap items-center gap-2 text-3xl font-bold tracking-tight text-base-content lg:text-5xl">
            <span>{current.title}</span>
          </h1>
          <div
            className={`flex flex-col space-y-12 text-base-content/80 ${current.keywords.includes("components") ? "max-w-3xl" : "max-w-xl"}`}
          >
            {current.content}
          </div>
        </div>
      </main>
    </>
  );
}
