// import CodeBlock from "@/components/CodeBlock";

export const styles = {
  h1: "flex items-center gap-2 font-bold text-3xl lg:text-5xl tracking-tight text-base-content flex-wrap",
  h2: "font-bold text-xl mb-6 text-base-content",
  h3: "text-xl lg:text-2xl font-bold tracking-tight mb-2 text-base-content",
  p: "text-base-content font-medium",
  ul: "list-inside list-decimal space-y-6 leading-relaxed mb-4",
  li: "list-item",
  codeInline:
    "text-sm bg-base-100 font-mono rounded px-1.5 py-1 text-base-content select-all",
};

export const external = [
  { href: "https://shipfa.st/?via=soyab", text: "Buy ShipFast", icon: "ShoppingCart", target: "_blank" },
];

export const docs = [
  {
    slug: "get-started",
    title: "Get Started",
    href: "/ts/get-started",
    icon: "Play",
    edited: "2024-05-06",
    keywords: ["shipfast", "get started", "typescript"],
    content: (
      <></>
    ),
  },
];
