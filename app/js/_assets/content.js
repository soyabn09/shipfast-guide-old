import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
// import Link from "next/link";
import CodeInline from "@/components/CodeInline";

export const styles = {
  h2: "font-bold text-3xl mb-6 text-base-content",
  h3: "text-xl font-bold mb-4 text-base-content",
  p: "text-base-content font-medium",
  ul: "list-inside list-decimal space-y-6 leading-relaxed mb-4",
  li: "list-item"
};

export const external = [
  { href: "https://shipfa.st/?via=soyab", text: "Buy ShipFast", icon: "ShoppingCart", target: "_blank" },
];

export const docs = [
  {
    slug: "get-started",
    title: "Get Started",
    href: "/js/get-started",
    icon: "Play",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "get started", "javascript"],
    content: (
      <>
        <div className="space-y-2 leading-relaxed">
          <div className="mb-12">
            <h2 className={styles.h2}>Prerequisites</h2>
            <p className="text-base-content">
              To use ShipFast you will first need to have the following installed:
            </p>
            <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
              {[
                <><span key={1}>
                  Node.js 18.17+
                </span><Callout type="info">
                    <p>To run ShipFast you will need to have Node.js and NPM installed on your machine. You can download it from the <a className="link" href="https://nodejs.org/en/download/" target="_blank">Node.js website</a>.</p>
                  </Callout></>,
                <><span key={1}>
                  Git
                </span><Callout type="info">
                    <p>Git is a version control system and you will need it to get the code from the repository. You can download it from the <a className="link" href="https://git-scm.com/downloads" target="_blank">Git website</a>.</p>
                  </Callout></>,
                <><span key={1}>
                  Stripe CLI
                </span><Callout type="info">
                    <p>Stripe CLI is a command-line tool that will allow you to test the webhook process. You can download it from the <a className="link" href="https://stripe.com/docs/stripe-cli" target="_blank">Stripe CLI documentation</a>.</p>
                  </Callout></>,
              ].map((step, i) => (
                <li key={i} className="list-item">
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={styles.h2}>Installation</h2>
            <h3 className={styles.h3}>JS with Next Auth & Mongo</h3>
            <CodeBlock lang="shell" title="Terminal">{`git clone https://github.com/Marc-Lou-Org/ship-fast.git [YOUR_APP_NAME]
cd [YOUR_APP_NAME]
npm install
git remote remove origin
npm run dev`}</CodeBlock>
            <p className="text-base-content font-medium mt-8 mb-4">
              Rename <CodeInline>.env.example</CodeInline> to <CodeInline>.env.local</CodeInline>
            </p>
            <CodeBlock lang="shell" title="Terminal">{`mv .env.example .env.local`}</CodeBlock>
          </div>
        </div>
      </>
    ),
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/js/tutorials",
    icon: "GraduationCap",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "tutorials", "javascript"],
    content: (
      <>
        <div className="space-y-2 leading-relaxed">
          <Callout type="warning">
            <p>This page is a work in progress. I&rsquo;m still working on it.</p>
          </Callout>
        </div>
      </>
    ),
  },
  {
    slug: "guides",
    title: "Guides",
    href: "/js/tutorials",
    icon: "Book",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "guides", "javascript"],
    content: (
      <></>
    ),
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        href: "/js/guides/ship-in-5-minutes",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "shipin5minutes", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "page-types",
        title: "Page Types",
        href: "/js/guides/page-types",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "page types", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "user-auth",
        title: "User Authentication",
        href: "/js/guides/user-auth",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "user auth", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "api-call",
        title: "API Call",
        href: "/js/guides/api-call",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "api call", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "privacy-policy-gpt",
        title: "Privacy Policy with GPT",
        href: "/js/guides/privacy-policy-gpt",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "privacy policy with gpt", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "seo",
        title: "SEO",
        href: "/js/guides/seo",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "seo", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "database",
        title: "Database",
        href: "/js/guides/database",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "database", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "emails",
        title: "Emails",
        href: "/js/guides/emails",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "emails", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "payments",
        title: "Payments",
        href: "/js/guides/payments",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "payments", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "customer-support",
        title: "Customer Support",
        href: "/js/guides/customer-support",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "customer support", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "error-handling",
        title: "Error Handling",
        href: "/js/guides/error-handling",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "error handling", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "analytics",
        title: "Analytics",
        href: "/js/guides/analytics",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "analytics", "javascript"],
        content: (
          <></>
        )
      }
    ]
  },
  {
    slug: "components",
    title: "Components",
    href: "/js/components",
    icon: "Blocks",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "components", "javascript"],
    content: (
      <></>
    ),
    sub: [
      {
        slug: "header",
        title: "Header",
        href: "/js/components/header",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "header", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "hero",
        title: "Hero",
        href: "/js/components/hero",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "hero", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "problem",
        title: "Problem",
        href: "/js/components/problem",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "problem", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "withwithout",
        title: "WithWithout",
        href: "/js/components/withwithout",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "withwithout", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "features-listicle",
        title: "Features Listicle",
        href: "/js/components/features-listicle",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "features listicle", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "features-accordion",
        title: "Features Accordion",
        href: "/js/components/features-accordion",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "features accordion", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "features-grid",
        title: "Features Grid",
        href: "/js/components/features-grid",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "features grid", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "cta",
        title: "CTA",
        href: "/js/components/cta",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "cta", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "pricing",
        title: "Pricing",
        href: "/js/components/pricing",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "pricing", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "blog",
        title: "Blog",
        href: "/js/components/blog",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "blog", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "faq",
        title: "FAQ",
        href: "/js/components/faq",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "faq", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-small",
        title: "Testimonial Small",
        href: "/js/components/testimonial-small",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial small", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-single",
        title: "Testimonial Single",
        href: "/js/components/testimonial-single",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial single", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-triple",
        title: "Testimonial Tripe",
        href: "/js/components/testimonial-triple",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial triple", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-grid",
        title: "Testimonial Grid",
        href: "/js/components/testimonial-grid",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial grid", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-avatar",
        title: "Testimonial Avatar",
        href: "/js/components/testimonial-avatar",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial avatar", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "footer",
        title: "Footer",
        href: "/js/components/footer",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "footer", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-lead",
        title: "Button Lead",
        href: "/js/components/button-lead",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button lead", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-checkout",
        title: "Button Checkout",
        href: "/js/components/button-checkout",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button checkout", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-sign-in",
        title: "Button Sign In",
        href: "/js/components/button-sign-in",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button sign in", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-account",
        title: "Button Account",
        href: "/js/components/button-account",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button account", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-gradient",
        title: "Button Gradient",
        href: "/js/components/button-gradient",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button gradient", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "button-popover",
        title: "Button Popover",
        href: "/js/components/button-popover",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "button popover", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "better-icon",
        title: "Better Icon",
        href: "/js/components/better-icon",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "better icon", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "rating",
        title: "Rating",
        href: "/js/components/rating",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "rating", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "docs",
        title: "Docs",
        href: "/js/components/docs",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "docs", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "demo",
        title: "Demo",
        href: "/js/components/demo",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "demo", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "story-telling",
        title: "Story Telling",
        href: "/js/components/story-telling",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "story telling", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "testimonial-card",
        title: "Testimonial Card",
        href: "/js/components/testimonial-card",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "testimonial card", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "discount-banner",
        title: "Discount Banner",
        href: "/js/components/discount-banner",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "discount banner", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "featured-on",
        title: "Featured On",
        href: "/js/components/featured-on",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "featured on", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "pain-points",
        title: "Pain Points",
        href: "/js/components/pain-points",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "pain points", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "countdown-timer",
        title: "Countdown Timer",
        href: "/js/components/countdown-timer",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "components", "countdown timer", "javascript"],
        content: (
          <></>
        ),
      },
    ]
  },
  {
    slug: "deployment",
    title: "Deployment",
    href: "/js/deployment",
    icon: "Rocket",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "deployment", "javascript"],
    content: (
      <></>
    ),
  },
  {
    slug: "extras",
    title: "Extras",
    href: "/js/extras",
    icon: "Cherry",
    edited: "2024-05-06",
    keywords: ["shipfast guide", "extras", "javascript"],
    content: (
      <></>
    ),
  }
];
