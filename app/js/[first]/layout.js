import { Suspense } from "react";
import Sidebar from "../_assets/components/Sidebar";
import Search from "../_assets/components/Search";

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
    );
}
