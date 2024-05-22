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
    edited: "2024-05-22",
    keywords: ["shipfast guide", "get started", "typescript"],
    content: (
      <>
        <div className="space-y-2 leading-relaxed">
          <div className="mb-12">
            <h2 id="prerequisites" className={styles.h2}>Prerequisites</h2>
            <p className="text-base-content my-8">
              To use ShipFast you will first need to have the following installed:
            </p>
            <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
              <li className="list-item">
                Node.js 18.17+
              </li>
              <Callout type="info">
                <p>To run ShipFast you will need to have Node.js and NPM installed on your machine. You can download it from the <Link className="link" href="https://nodejs.org/en/download/" target="_blank">Node.js website</Link>.</p>
              </Callout>
              <li className="list-item">
                Git
              </li>
              <Callout type="info">
                <p>Git is a version control system and you will need it to get the code from the repository. You can download it from the <Link className="link" href="https://git-scm.com/downloads" target="_blank">Git website</Link>.</p>
              </Callout>
              <li className="list-item">
                Stripe CLI
              </li>
              <Callout type="info">
                <p>Stripe CLI is a command-line tool that will allow you to test the webhook process. You can download it from the <Link className="link" href="https://stripe.com/docs/stripe-cli" target="_blank">Stripe CLI documentation</Link>.</p>
              </Callout>
            </ul>
          </div>
          <div>
            <h2 id="installation" className={styles.h2}>Installation</h2>
            <div>
              <h3 className={styles.h3}>TS with Next Auth & Mongo</h3>
              <div className="space-y-6">
                <CodeBlock lang="shell" title="Terminal">{`git clone https://github.com/Marc-Lou-Org/ship-fast-ts.git [YOUR_APP_NAME]
cd [YOUR_APP_NAME]
npm install
git remote remove origin
npm run dev`}</CodeBlock>
                <p className="text-base-content font-medium">
                  Rename <CodeInline>.env.example</CodeInline> to <CodeInline>.env.local</CodeInline>
                </p>
                <CodeBlock lang="shell" title="Terminal">{`mv .env.example .env.local`}</CodeBlock>
                <p className="text-base-content font-medium">
                  Open <CodeInline>http://localhost:3000</CodeInline> to see your site.
                </p>
                <Image className="rounded-lg my-8" src="/mongo-project-structure.png" alt="Next Auth & Mongo Project Structure" width={1000} height={500} />
                <p className="text-base-content font-semibold">config.ts file</p>
                <p className="text-base-content font-medium">It is where you configure your app. Each key is documented to know how and why it&apos;s used. Have a thorough look at it: it is the backbone of the app.</p>
                <p className="text-base-content font-semibold">.env file</p>
                <p className="text-base-content font-medium">Rename the <CodeInline>.env.example</CodeInline> file to <CodeInline>.env.local</CodeInline>. Change <CodeInline>NEXTAUTH_SECRET</CodeInline> to anything else. The file content should look like this:</p>
                <CodeBlock lang="plaintext" title=".env.local">{`NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=uhf3874y7fh387u87653947u4rh9394hf
GOOGLE_ID=
GOOGLE_SECRET=
EMAIL_SERVER=
MAILGUN_API_KEY=
MONGODB_URI=
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=`}</CodeBlock>
              </div>
            </div>
            <div className="divider"></div>
            <div>
              <h3 className={styles.h3}>TS with Supabase</h3>
              <div className="space-y-6">
                <CodeBlock lang="shell" title="Terminal">{`git clone https://github.com/Marc-Lou-Org/ship-fast-ts.git [YOUR_APP_NAME]
cd [YOUR_APP_NAME]
git checkout supabase
npm install
git remote remove origin
npm run dev`}</CodeBlock>
                <p className="text-base-content font-medium">
                  Rename <CodeInline>.env.example</CodeInline> to <CodeInline>.env.local</CodeInline>
                </p>
                <CodeBlock lang="shell" title="Terminal">{`mv .env.example .env.local`}</CodeBlock>
                <p className="text-base-content font-medium">
                  Go to the Supabase dashboard, create a new project and paste your 2 Supabase environment variables <CodeInline>NEXT_PUBLIC_SUPABASE_URL</CodeInline> & <CodeInline>NEXT_PUBLIC_SUPABASE_ANON_KEY</CodeInline> in <CodeInline>.env.local</CodeInline>.
                </p>
                <p className="text-base-content font-medium">
                  Open <CodeInline>http://localhost:3000</CodeInline> to see your site.
                </p>
                <Image className="rounded-lg my-8" src="/supabase-project-structure.png" alt="Supabase Project Structure" width={1000} height={500} />
                <p className="text-base-content font-semibold">config.ts file</p>
                <p className="text-base-content font-medium">It is where you configure your app. Each key is documented to know how and why it&apos;s used. Have a thorough look at it: it is the backbone of the app.</p>
                <p className="text-base-content font-semibold">.env file</p>
                <p className="text-base-content font-medium">Rename the <CodeInline>.env.example</CodeInline> file to <CodeInline>.env.local</CodeInline>. Change <CodeInline>NEXTAUTH_SECRET</CodeInline> to anything else. The file content should look like this:</p>
                <CodeBlock lang="plaintext" title=".env.local">{`EMAIL_SERVER=
MAILGUN_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=`}</CodeBlock>
              </div>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/ts/tutorials",
    icon: "GraduationCap",
    edited: "2024-05-22",
    keywords: ["shipfast guide", "tutorials", "typescript"],
    content: (
      <>
        <div className="flex flex-col space-y-12 text-base-content/80 max-w-xl">
          <Link className="block relative border-2 rounded-xl border-dashed border-blue-500/50 hover:border-blue-500 duration-100 cursor-pointer overflow-hidden" href="https://billnalen.beehiiv.com" target="_blank">
            <div className="relative z-20 px-16 py-16  space-y-6 text-center">
              <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                Bill Nalen&apos;s Newsletter
              </p>
              <p className="text-gray-300 drop-shadow">Detailed ShipFast Tutorials & Guides</p>
            </div>
            <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
            <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/bill-nalen-newsletter.png" alt="Bill Nalen's Newsletter" fill={true} />
          </Link>
          <Link className="block relative border-2 rounded-xl border-dashed border-pink-500/50 hover:border-pink-500 duration-100 cursor-pointer overflow-hidden" href="https://www.youtube.com/@marc-lou/streams" target="_blank">
            <div className="relative z-20 px-16 py-16  space-y-6 text-center">
              <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                Marc Lou&apos;s Streams
              </p>
              <p className="text-gray-300 drop-shadow">ShipFast Streams with Marc Lou</p>
            </div>
            <div className="absolute inset-0 z-10 bg-pink-950/70"></div>
            <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/marc-lou-streams.jpg" alt="Marc Lou's Streams" fill={true} />
          </Link>
        </div>
      </>
    ),
  },
  {
    slug: "guides",
    title: "Guides",
    href: "/ts/guides",
    icon: "Book",
    edited: "2024-05-22",
    keywords: ["shipfast guide", "guides", "typescript"],
    content: (
      <>
        <div className="space-y-2 leading-relaxed">
          <p className="text-base-content font-medium">
            This is a collection of guides to help you with certain parts of ShipFast. If you&apos;re looking for a tutorial, check out the <Link className="link link-primary" href="/ts/tutorials">Tutorials</Link> page.
          </p>
        </div>
      </>
    ),
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        href: "/ts/guides/ship-in-5-minutes",
        edited: "2024-05-22",
        keywords: ["shipfast guide", "guides", "shipin5minutes", "typescript"],
        content: (
          <>
            <div className="space-y-4 leading-relaxed">
              <p className="text-base-content font-medium">
                Now that you have setup ShipFast, you can follow this simple tutorial to create a landing page and add forms to collect emails for a waitlist.
              </p>
              <div className="space-y-4">
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                  <li className="list-item">
                    Delete everything in <CodeInline>/app/page.tsx</CodeInline>, and paste this:
                  </li>
                  <CodeBlock lang="typescript" title="/app/page.tsx">{`import { Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import FeaturesAccordion from "@/components/FeaturesAccordion";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      <main>
        <Hero />
        <Problem />
        <FeaturesAccordion />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}`}</CodeBlock>
                  <li className="list-item">
                    Edit the copy to fit your business logic. Each component has tips to help you write copy that sells. Congrats you have a beautiful landing page to show!
                  </li>
                  <Callout type="info">
                    <div className="space-y-4">
                      <p className="text-base-content font-semibold">OPTIONAL</p>
                      <ul className="list-inside list-disc space-y-2 leading-relaxed mb-4">
                        <li className="list-item">
                          To collect emails for a waitlist, set up a <Link className="link link-primary" href="/ts/guides/database">database</Link>.
                        </li>
                        <li className="list-item">
                          Replace the main call-to-action button in <CodeInline>Hero</CodeInline>, <CodeInline>Pricing</CodeInline>, and <CodeInline>CTA</CodeInline> with this:
                        </li>
                        <CodeBlock lang="typescript" title="/componets/Hero.tsx">{`import ButtonLead from "@/components/ButtonLead";

  ...
  </div>

  {/* For the Hero & CTA use this 👇 */}
  <ButtonLead />

  {/* For the Pricing use this instead 👇 */}
  <ButtonLead extraStyle="!max-w-none !w-full" />

  <div>
  ...`}</CodeBlock>
                      </ul>
                    </div>
                  </Callout>
                  <li className="list-item">
                    It&apos;s time to deploy! If you require help here&apos;s a <Link className="link link-primary" href="/ts/deployment">simple tutorial</Link>.
                  </li>
                </ul>
              </div>
            </div>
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
