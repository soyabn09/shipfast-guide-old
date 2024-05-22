import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import Link from "next/link";
import CodeInline from "@/components/CodeInline";
import Image from "next/image";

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

export const tsdocs = [
  {
    slug: "get-started",
    title: "Get Started",
    href: "/ts/get-started",
    icon: "Play",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "get started", "typescript"],
    content: (
      <>
      </>
    ),
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/ts/tutorials",
    icon: "GraduationCap",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "tutorials", "typescript"],
    content: (
      <>
      </>
    ),
  },
  {
    slug: "guides",
    title: "Guides",
    href: "/ts/guides",
    icon: "Book",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "guides", "typescript"],
    content: (
      <>
      </>
    ),
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        href: "/ts/guides/ship-in-5-minutes",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "shipin5minutes", "typescript"],
        content: (
          <>
          </>
        )
      },
      {
        slug: "page-types",
        title: "Page Types",
        href: "/ts/guides/page-types",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "page types", "typescript"],
        content: (
          <>
          </>
        )
      },
      {
        slug: "user-auth",
        title: "User Authentication",
        href: "/ts/guides/user-auth",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "user auth", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "api-call",
        title: "API Call",
        href: "/ts/guides/api-call",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "api call", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "privacy-policy-gpt",
        title: "Privacy Policy with GPT",
        href: "/ts/guides/privacy-policy-gpt",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "privacy policy with gpt", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "seo",
        title: "SEO",
        href: "/ts/guides/seo",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "seo", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "database",
        title: "Database",
        href: "/ts/guides/database",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "database", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "emails",
        title: "Emails",
        href: "/ts/guides/emails",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "emails", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "payments",
        title: "Payments",
        href: "/ts/guides/payments",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "payments", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "customer-support",
        title: "Customer Support",
        href: "/ts/guides/customer-support",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "customer support", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "error-handling",
        title: "Error Handling",
        href: "/ts/guides/error-handling",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "error handling", "typescript"],
        content: (
          <></>
        )
      },
      {
        slug: "analytics",
        title: "Analytics",
        href: "/ts/guides/analytics",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "analytics", "typescript"],
        content: (
          <></>
        )
      }
    ]
  },
  {
    slug: "components",
    title: "Components",
    href: "/ts/components",
    icon: "Blocks",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "components", "typescript"],
    content: (
      <></>
    ),
    sub: [
      {
        slug: "header",
        title: "Header",
        href: "/ts/components/header",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "header", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "hero",
        title: "Hero",
        href: "/ts/components/hero",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "hero", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "problem",
        title: "Problem",
        href: "/ts/components/problem",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "problem", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "withwithout",
        title: "WithWithout",
        href: "/ts/components/withwithout",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "withwithout", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "features-listicle",
        title: "Features Listicle",
        href: "/ts/components/features-listicle",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "features listicle", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "features-accordion",
        title: "Features Accordion",
        href: "/ts/components/features-accordion",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "features accordion", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "features-grid",
        title: "Features Grid",
        href: "/ts/components/features-grid",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "features grid", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "cta",
        title: "CTA",
        href: "/ts/components/cta",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "cta", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "pricing",
        title: "Pricing",
        href: "/ts/components/pricing",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "pricing", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "blog",
        title: "Blog",
        href: "/ts/components/blog",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "blog", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "faq",
        title: "FAQ",
        href: "/ts/components/faq",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "faq", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-small",
        title: "Testimonial Small",
        href: "/ts/components/testimonial-small",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial small", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-single",
        title: "Testimonial Single",
        href: "/ts/components/testimonial-single",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial single", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-triple",
        title: "Testimonial Triple",
        href: "/ts/components/testimonial-triple",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial triple", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-grid",
        title: "Testimonial Grid",
        href: "/ts/components/testimonial-grid",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial grid", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-avatar",
        title: "Testimonial Avatar",
        href: "/ts/components/testimonial-avatar",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial avatar", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "footer",
        title: "Footer",
        href: "/ts/components/footer",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "footer", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-lead",
        title: "Button Lead",
        href: "/ts/components/button-lead",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button lead", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-checkout",
        title: "Button Checkout",
        href: "/ts/components/button-checkout",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button checkout", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-sign-in",
        title: "Button Sign In",
        href: "/ts/components/button-sign-in",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button sign in", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-account",
        title: "Button Account",
        href: "/ts/components/button-account",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button account", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-gradient",
        title: "Button Gradient",
        href: "/ts/components/button-gradient",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button gradient", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-popover",
        title: "Button Popover",
        href: "/ts/components/button-popover",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button popover", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "better-icon",
        title: "Better Icon",
        href: "/ts/components/better-icon",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "better icon", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "rating",
        title: "Rating",
        href: "/ts/components/rating",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "rating", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "docs",
        title: "Docs",
        href: "/ts/components/docs",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "docs", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "demo",
        title: "Demo",
        href: "/ts/components/demo",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "demo", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "story-telling",
        title: "Story Telling",
        href: "/ts/components/story-telling",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "story telling", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-card",
        title: "Testimonial Card",
        href: "/ts/components/testimonial-card",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial card", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "discount-banner",
        title: "Discount Banner",
        href: "/ts/components/discount-banner",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "discount banner", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "featured-on",
        title: "Featured On",
        href: "/ts/components/featured-on",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "featured on", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "pain-points",
        title: "Pain Points",
        href: "/ts/components/pain-points",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "pain points", "typescript"],
        content: (
          <></>
        ),
      },
      {
        slug: "countdown-timer",
        title: "Countdown Timer",
        href: "/ts/components/countdown-timer",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "countdown timer", "typescript"],
        content: (
          <></>
        ),
      },
    ]
  },
  {
    slug: "deployment",
    title: "Deployment",
    href: "/ts/deployment",
    icon: "Rocket",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "deployment", "typescript"],
    content: (
      <></>
    ),
  },
  {
    slug: "extras",
    title: "Extras",
    href: "/ts/extras",
    icon: "Cherry",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "extras", "typescript"],
    content: (
      <></>
    ),
  }
];
