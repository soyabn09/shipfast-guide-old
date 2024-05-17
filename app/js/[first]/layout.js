import { Suspense } from "react";
import Sidebar from "@/app/js/_assets/components/Sidebar";
import Search from "@/app/js/_assets/components/Search";

export default async function DocsLayout({ children }) {

    return (
        <>
            <div>
                <Suspense>
                    <Sidebar />
                    <Search />
                </Suspense>
                {children}
            </div>
        </>
    )
}
