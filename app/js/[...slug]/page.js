import { jsdocs } from "../_assets/content";
import { getSEOTags } from "@/libs/seo";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const params = [];

  jsdocs.forEach((doc) => {
    // Add main slug
    params.push({ slug: [doc.slug] });

    // Add sub slugs if they exist
    if (doc.sub) {
      doc.sub.forEach((subDoc) => {
        params.push({ slug: [doc.slug, subDoc.slug] });
      });
    }
  });

  return params;
}

export async function generateMetadata({ params }) {
  const [first, second] = params.slug;
  const current = second
    ? jsdocs
        .find((doc) => doc.slug === first)
        ?.sub.find((subDoc) => subDoc.slug === second)
    : jsdocs.find((doc) => doc.slug === first);

  if (!current) return null;

  return getSEOTags({
    title: `${current.title} | ShipFast Guide JS`,
    keywords: current.keywords,
    canonicalUrlRelative: current.href,
    openGraph: {
      title: `${current.title} | ShipFast Guide JS`,
      url: `https://shipfast.guide${current.href}`,
    },
  });
}

export default async function Docs({ params }) {
  const [first, second] = params.slug;
  const current = second
    ? jsdocs
        .find((doc) => doc.slug === first)
        ?.sub.find((subDoc) => subDoc.slug === second)
    : jsdocs.find((doc) => doc.slug === first);

  if (!current) return notFound();

  return (
    <main className="min-h-screen bg-base-200 pb-12 sm:pl-64">
      <div className="space-y-8 p-8 md:p-12">
        <h1 className="flex flex-wrap items-center gap-2 text-3xl font-bold tracking-tight text-base-content lg:text-5xl">
          {second && (
            <>
              <span>{jsdocs.find((doc) => doc.slug === first)?.title}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 opacity-60"
              >
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </>
          )}
          <span>{current.title}</span>
        </h1>
        <div
          className={`flex flex-col space-y-12 text-base-content/80 ${
            current.keywords.includes("components") ? "max-w-3xl" : "max-w-xl"
          }`}
        >
          {current.content}
        </div>
      </div>
    </main>
  );
}
