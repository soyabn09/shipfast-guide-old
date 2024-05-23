import { jsdocs } from "@/app/js/_assets/content"
import { getSEOTags } from "@/libs/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const previous = jsdocs.find((doc) => doc.slug === params.first);
  const current = previous?.sub.find((doc) => doc.slug === params.second);
  if (!current || !previous) return null;

  return getSEOTags({
    title: `${current.title} | ShipFast Guide JS`,
    keywords: current.keywords,
    canonicalUrlRelative: current.href,
  });
}

export default async function Docs({ params }) {
  const previous = jsdocs.find((doc) => doc.slug === params.first);
  const current = previous?.sub.find((doc) => doc.slug === params.second);
  if (!current || !previous) return notFound();

  return (
    <>
      <main className="min-h-screen bg-base-200 sm:pl-64 pb-12">
        <div className="p-8 md:p-12">
          <h1 className="flex items-center gap-2 font-bold text-3xl lg:text-5xl tracking-tight text-base-content flex-wrap">
            <span>{previous.title}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60 shrink-0">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
            <span>{current.title}</span>
          </h1>
          <div className="flex flex-col space-y-12 text-base-content/80 max-w-xl">
            <style>
              {`#nprogress { pointer-events: none; } #nprogress .bar { background: #FFBE18; position: fixed; z-index: 9999; top: 0; left: 0; width: 100%; height: 3px; } #nprogress .peg { display: block; position: absolute; right: 0px; width: 100px; height: 100%; box-shadow: 0 0 10px #FFBE18, 0 0 5px #FFBE18; opacity: 1; -webkit-transform: rotate(3deg) translate(0px, -4px); -ms-transform: rotate(3deg) translate(0px, -4px); transform: rotate(3deg) translate(0px, -4px); } #nprogress .spinner { display: block; position: fixed; z-index: 1031; top: 15px; right: 15px; } #nprogress .spinner-icon { width: 18px; height: 18px; box-sizing: border-box; border: solid 2px transparent; border-top-color: #FFBE18; border-left-color: #FFBE18; border-radius: 50%; -webkit-animation: nprogresss-spinner 400ms linear infinite; animation: nprogress-spinner 400ms linear infinite; } .nprogress-custom-parent { overflow: hidden; position: relative; } .nprogress-custom-parent #nprogress .spinner, .nprogress-custom-parent #nprogress .bar { position: absolute; } @-webkit-keyframes nprogress-spinner { 0% { -webkit-transform: rotate(0deg); } 100% { -webkit-transform: rotate(360deg); } } @keyframes nprogress-spinner { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}
            </style>
            {current.content}
          </div>
        </div>
      </main>
    </>
  );
}
