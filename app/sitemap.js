import { tsdocs } from "@/app/ts/_assets/content";
import { jsdocs } from "@/app/js/_assets/content";

export default function sitemap() {
    const extra = [];

    const main = [""].map((route) => ({
        url: `https://shipfast.guide${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: "daily",
        priority: 1,
    }));

    const filterRecursively = (docsArray) => {
        docsArray.forEach((option) => {
            extra.push(
                {
                    url: `https://shipfast.guide${option.href}`,
                    lastModified: new Date().toISOString(),
                    changeFrequency: "daily",
                    priority: 0.8,
                }
            );
            if (option.sub) {
                filterRecursively(option.sub);
            }
        });
    };

    filterRecursively(jsdocs);
    filterRecursively(tsdocs);

    return [...main, ...extra];
}
