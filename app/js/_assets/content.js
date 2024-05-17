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
    author: "Soyab Nandhla",
    edited: "2024-05-06",
    keywords: ["shipfast", "get started", "javascript"],
    sidebar: {
      href: "/js/get-started",
      title: "Get Started",
      icon: "Play",
    },
    content: (
      <></>
    ),
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    author: "Soyab Nandhla",
    edited: "2024-05-06",
    keywords: ["shipfast", "tutorials", "javascript"],
    sidebar: {
      href: "/js/tutorials",
      title: "Tutorials",
      icon: "Play",
    },
    content: (
      <></>
    ),
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/ship-in-5-minutes",
          title: "Ship In 5 Minutes",
        },
        content: (
          <></>
        )
      },
      {
        slug: "staic-page",
        title: "Static Page",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/staic-page",
          title: "Static Page",
        },
        content: (
          <></>
        )
      },
      {
        slug: "user-auth",
        title: "User Authentication",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/user-auth",
          title: "User Authentication",
        },
        content: (
          <></>
        )
      },
      {
        slug: "api-call",
        title: "API Call",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/api-call",
          title: "API Call",
        },
        content: (
          <></>
        )
      },
      {
        slug: "private-page",
        title: "Private Page",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/private-page",
          title: "Private Page",
        },
        content: (
          <></>
        )
      },
      {
        slug: "stripe-subscription",
        title: "Stripe Subscription",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/stripe-subscription",
          title: "Stripe Subscription",
        },
        content: (
          <></>
        )
      },
      {
        slug: "privacy-policy-gpt",
        title: "Privacy Policy with GPT",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "tutorials", "javascript"],
        sidebar: {
          href: "/js/tutorials/privacy-policy-gpt",
          title: "Privacy Policy with GPT",
        },
        content: (
          <></>
        )
      }
    ]
  },
  {
    slug: "features",
    title: "Features",
    author: "Soyab Nandhla",
    edited: "2024-05-06",
    keywords: ["shipfast", "features", "javascript"],
    sidebar: {
      href: "/js/features",
      title: "Features",
      icon: "Play",
    },
    content: (
      <></>
    ),
    sub: [
      {
        slug: "seo",
        title: "SEO",
        author: "Soyab Nandhla",
        edited: "2024-05-06",
        keywords: ["shipfast", "features", "javascript"],
        sidebar: {
          href: "/js/features/seo",
          title: "SEO",
        },
        content: (
          <></>
        )
      },
    ]
  }
];
