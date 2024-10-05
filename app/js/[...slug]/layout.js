import { Suspense } from "react";
import dynamic from "next/dynamic";

const Sidebar = dynamic(() => import("@/components/Sidebar"), {
  ssr: false,
});
const Search = dynamic(() => import("@/components/Search"), {
  ssr: false,
});

export default function DocsLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-base-200">
      <Suspense>
        <Sidebar language="js" />
      </Suspense>
      <div className="flex-1">
        <Suspense>
          <Search />
        </Suspense>
        {children}
      </div>
    </div>
  );
}
