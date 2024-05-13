import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";

export default async function DocsLayout({ children }) {

    return (
        <>
            <div>
                <Suspense>
                    <Sidebar />
                </Suspense>
                {children}
            </div>
        </>
    )
}
