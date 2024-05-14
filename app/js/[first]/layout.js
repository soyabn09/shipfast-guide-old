import { Suspense } from "react";
import Sidebar from "@/app/js/_assets/components/Sidebar";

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
