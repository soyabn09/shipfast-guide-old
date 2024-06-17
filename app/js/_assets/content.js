import CodeBlock from "@/components/CodeBlock";
import DiffBlock from "@/components/DiffBlock";
import Callout from "@/components/Callout";
import Link from "next/link";
import CodeInline from "@/components/CodeInline";
import Image from "next/image";
import Icons from "@/components/Icons";

export const styles = {
  h2: "mb-6 text-3xl font-bold text-base-content",
  h3: "mb-4 text-2xl font-bold text-base-content",
  toc: "mb-4 text-xl font-medium text-base-content",
  p: "font-medium text-base-content",
  ul: "mb-4 list-inside list-decimal space-y-6 leading-relaxed",
  li: "list-item",
};

export const external = [
  {
    href: "https://shipfa.st/?via=shipfast-guide&ref=shipfast_guide",
    text: "Buy ShipFast",
    icon: "ShoppingCart",
    target: "_blank",
  },
  {
    href: "https://soyabnandhla.beehiiv.com/subscribe?ref=shipfast_guide",
    text: "Newsletter",
    icon: "Newspaper",
    target: "_blank",
  },
];

export const jsdocs = [
  {
    slug: "get-started",
    title: "Get Started",
    href: "/js/get-started",
    icon: "Play",
    edited: "2024-05-22",
    keywords: ["shipfast guide", "get started", "javascript"],
    content: (
      <>
        <div className="space-y-8 leading-relaxed">
          <div className="mb-10 rounded-lg border border-base-content/20 p-4">
            <h3 className={styles.toc}>Table of Contents:</h3>
            <ul className="space-y-2 leading-relaxed">
              <li className="list-item">
                <Link href="#prerequisites">Prerequisites</Link>
              </li>
              <li className="list-item">
                <Link href="#installation">Installation</Link>
              </li>
              <ul className="ml-6 space-y-2 leading-relaxed">
                <li className="list-item">
                  <Link href="#nextauth-mongo">NextAuth &amp; Mongo</Link>
                </li>
                <li className="list-item">
                  <Link href="#supabase">Supabase</Link>
                </li>
              </ul>
            </ul>
          </div>
          <h2 id="prerequisites" className={styles.h2}>
            Prerequisites
          </h2>
          <p className="my-8 text-base-content">
            To use ShipFast you will first need to have the following installed:
          </p>
          <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
            <li className="list-item">Node.js 18.17+</li>
            <Callout type="info">
              <p>
                To run ShipFast you will need to have Node.js and NPM installed
                on your machine. You can download it from the{" "}
                <Link
                  className="link link-primary"
                  href="https://nodejs.org/en/download/"
                  target="_blank"
                >
                  Node.js website
                </Link>
                .
              </p>
            </Callout>
            <li className="list-item">Git</li>
            <Callout type="info">
              <p>
                Git is a version control system and you will need it to get the
                code from the repository. You can download it from the{" "}
                <Link
                  className="link link-primary"
                  href="https://git-scm.com/downloads"
                  target="_blank"
                >
                  Git website
                </Link>
                .
              </p>
            </Callout>
            <li className="list-item">Stripe CLI</li>
            <Callout type="info">
              <p>
                Stripe CLI is a command-line tool that will allow you to test
                the webhook process. You can download it from the{" "}
                <Link
                  className="link link-primary"
                  href="https://stripe.com/docs/stripe-cli"
                  target="_blank"
                >
                  Stripe CLI documentation
                </Link>
                .
              </p>
            </Callout>
          </ul>
        </div>
        <div>
          <h2 id="installation" className={styles.h2}>
            Installation
          </h2>
          <div>
            <h3 id="nextauth-mongo" className={styles.h3}>
              JS with Next Auth & Mongo
            </h3>
            <div className="space-y-6">
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`git clone https://github.com/Marc-Lou-Org/ship-fast.git [YOUR_APP_NAME]
cd [YOUR_APP_NAME]
npm install
git remote remove origin
npm run dev`}</CodeBlock>
              <p className="font-medium text-base-content">
                Rename <CodeInline>.env.example</CodeInline> to{" "}
                <CodeInline>.env.local</CodeInline>
              </p>
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`mv .env.example .env.local`}</CodeBlock>
              <p className="font-medium text-base-content">
                Open <CodeInline>http://localhost:3000</CodeInline> to see your
                site.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/mongo-project-structure.png"
                alt="Next Auth & Mongo Project Structure"
                width={1000}
                height={500}
              />
              <p className="font-semibold text-base-content">config.js file</p>
              <p className="font-medium text-base-content">
                It is where you configure your app. Each key is documented to
                know how and why it&apos;s used. Have a thorough look at it: it
                is the backbone of the app.
              </p>
              <p className="font-semibold text-base-content">.env file</p>
              <p className="font-medium text-base-content">
                Rename the <CodeInline>.env.example</CodeInline> file to{" "}
                <CodeInline>.env.local</CodeInline>. Change{" "}
                <CodeInline>NEXTAUTH_SECRET</CodeInline> to anything else. The
                file content should look like this:
              </p>
              <CodeBlock
                lang="plaintext"
                title=".env.local"
              >{`NEXTAUTH_URL=http://localhost:3000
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
            <h3 id="supabase" className={styles.h3}>
              JS with Supabase
            </h3>
            <div className="space-y-6">
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`git clone https://github.com/Marc-Lou-Org/ship-fast.git [YOUR_APP_NAME]
cd [YOUR_APP_NAME]
git checkout supabase
npm install
git remote remove origin
npm run dev`}</CodeBlock>
              <p className="font-medium text-base-content">
                Rename <CodeInline>.env.example</CodeInline> to{" "}
                <CodeInline>.env.local</CodeInline>
              </p>
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`mv .env.example .env.local`}</CodeBlock>
              <p className="font-medium text-base-content">
                Go to the Supabase dashboard, create a new project and paste
                your 2 Supabase environment variables{" "}
                <CodeInline>NEXT_PUBLIC_SUPABASE_URL</CodeInline> &{" "}
                <CodeInline>NEXT_PUBLIC_SUPABASE_ANON_KEY</CodeInline> in{" "}
                <CodeInline>.env.local</CodeInline>.
              </p>
              <p className="font-medium text-base-content">
                Open <CodeInline>http://localhost:3000</CodeInline> to see your
                site.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/supabase-project-structure.png"
                alt="Supabase Project Structure"
                width={1000}
                height={500}
              />
              <p className="font-semibold text-base-content">config.js file</p>
              <p className="font-medium text-base-content">
                It is where you configure your app. Each key is documented to
                know how and why it&apos;s used. Have a thorough look at it: it
                is the backbone of the app.
              </p>
              <p className="font-semibold text-base-content">.env file</p>
              <p className="font-medium text-base-content">
                Rename the <CodeInline>.env.example</CodeInline> file to{" "}
                <CodeInline>.env.local</CodeInline>. Change{" "}
                <CodeInline>NEXTAUTH_SECRET</CodeInline> to anything else. The
                file content should look like this:
              </p>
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
      </>
    ),
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/js/tutorials",
    icon: "GraduationCap",
    edited: "2024-05-22",
    keywords: ["shipfast guide", "tutorials", "javascript"],
    content: (
      <>
        <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
          <Link
            className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
            href="https://billnalen.beehiiv.com?ref=shipfast_guide"
            target="_blank"
          >
            <div className="relative z-20 space-y-6 px-16 py-16 text-center">
              <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                Bill Nalen&apos;s Newsletter
              </p>
              <p className="text-gray-300 drop-shadow">
                Detailed ShipFast Tutorials & Guides
              </p>
            </div>
            <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
            <Image
              className="absolute inset-0 h-full w-full object-cover object-center"
              src="/bill-nalen-newsletter.png"
              alt="Bill Nalen's Newsletter"
              fill={true}
            />
          </Link>
          <Link
            className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-pink-500/50 duration-100 hover:border-pink-500"
            href="https://www.youtube.com/@marc-lou/streams?ref=shipfast_guide"
            target="_blank"
          >
            <div className="relative z-20 space-y-6 px-16 py-16 text-center">
              <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                Marc Lou&apos;s Streams
              </p>
              <p className="text-gray-300 drop-shadow">
                ShipFast Streams with Marc Lou
              </p>
            </div>
            <div className="absolute inset-0 z-10 bg-pink-950/70"></div>
            <Image
              className="absolute inset-0 h-full w-full object-cover object-center"
              src="/marc-lou-streams.jpg"
              alt="Marc Lou's Streams"
              fill={true}
            />
          </Link>
        </div>
      </>
    ),
  },
  {
    slug: "guides",
    title: "Guides",
    href: "/js/guides",
    icon: "Book",
    edited: "2024-05-22",
    keywords: ["shipfast guide", "guides", "javascript"],
    content: (
      <>
        <div className="space-y-8 leading-relaxed">
          <p className="font-medium text-base-content">
            This is a collection of guides to help you with certain parts of
            ShipFast. If you&apos;re looking for a tutorial, check out the{" "}
            <Link className="link link-primary" href="/js/tutorials">
              Tutorials
            </Link>{" "}
            page.
          </p>
        </div>
      </>
    ),
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        href: "/js/guides/ship-in-5-minutes",
        edited: "2024-05-22",
        keywords: ["shipfast guide", "guides", "shipin5minutes", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                Now that you have setup ShipFast, you can follow this simple
                tutorial to create a landing page and add forms to collect
                emails for a waitlist.
              </p>
              <div className="space-y-4">
                <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                  <li className="list-item">
                    Delete everything in <CodeInline>/app/page.js</CodeInline>,
                    and paste this:
                  </li>
                  <CodeBlock
                    lang="javascript"
                    title="/app/page.js"
                  >{`import { Suspense } from "react";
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
                    Edit the copy to fit your business logic. Each component has
                    tips to help you write copy that sells. Congrats you have a
                    beautiful landing page to show!
                  </li>
                  <Callout type="info">
                    <div className="space-y-4">
                      <p className="font-semibold text-base-content">
                        OPTIONAL
                      </p>
                      <ul className="mb-4 list-inside list-disc space-y-2 leading-relaxed">
                        <li className="list-item">
                          To collect emails for a waitlist, set up a{" "}
                          <Link
                            className="link link-primary"
                            href="/js/guides/database"
                          >
                            database
                          </Link>
                          .
                        </li>
                        <li className="list-item">
                          Replace the main call-to-action button in{" "}
                          <CodeInline>Hero</CodeInline>,{" "}
                          <CodeInline>Pricing</CodeInline>, and{" "}
                          <CodeInline>CTA</CodeInline> with this:
                        </li>
                        <CodeBlock
                          lang="javascript"
                          title="/componets/Hero.js"
                        >{`import ButtonLead from "@/components/ButtonLead";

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
                    It&apos;s time to deploy! If you require help here&apos;s a{" "}
                    <Link className="link link-primary" href="/js/deployment">
                      simple tutorial
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </>
        ),
      },
      {
        slug: "page-types",
        title: "Page Types",
        href: "/js/guides/page-types",
        edited: "2024-05-22",
        keywords: ["shipfast guide", "guides", "page types", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#static-page">Static Page</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#private-page">Private Page</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#nextauth-mongo">NextAuth &amp; Mongo</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#supabase">Supabase</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="static-page" className={styles.h2}>
                Static Page
              </h2>
              <p className="font-medium text-base-content">
                ShipFast comes with many components to help you build
                SEO-optimized pages (like a landing page) in no time.
              </p>
              <div className="space-y-4">
                <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                  <li className="list-item">
                    The <CodeInline>/components</CodeInline> folder contains all
                    you need (hero, pricing, FAQ sections). Checkout each
                    component docs.
                  </li>
                  <li className="list-item">
                    The <CodeInline>/libs/seo.js</CodeInline> file helps you set
                    SEO tags to better rank on Google. Make sure to{" "}
                    <Link className="link link-primary" href="/js/guides/seo">
                      customize SEO tags
                    </Link>
                    .
                  </li>
                </ul>
                <p className="font-medium text-base-content">
                  A simple landing page can done like this in the{" "}
                  <CodeInline>pages.js</CodeInline> file:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/app/page.js"
                >{`import { getSEOTags } from "@/libs/seo";

export const metadata = getSEOTags({ canonicalUrlRelative: "/" });

export default function Landing() {
  return (
    <>
      <main className="min-h-screen p-12 pb-24 text-center" data-theme="dark">
        <section className="max-w-xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-extrabold">
            Food recipes you&apos;ll love 🥦
          </h1>

          <p className="text-lg leading-relaxed text-base-content/80">
            Our AI will generate recipes based on your preferences. New recipes
            will be added every week!
          </p>

          <img
            src="https://images.unsplash.com/photo-1518843875459-f738682238a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3484&q=80"
            alt="Vegetables"
            width={500}
            height={250}
            className="rounded-lg mx-auto"
          />

          <button className="btn btn-primary btn-wide">Get started</button>
        </section>
      </main>
    </>
  );
}`}</CodeBlock>
              </div>
              <h2 id="private-page" className={styles.h2}>
                Private Page
              </h2>
              <p className="font-medium text-base-content">
                Once{" "}
                <Link className="link link-primary" href="/js/guides/user-auth">
                  user is authenticated
                </Link>
                , you can build private routes like a user dashboard, account,
                etc.
              </p>
              <Callout type="info">
                <p>
                  If you want to make protected API calls, follow{" "}
                  <Link
                    className="link link-primary"
                    href="/js/guides/api-call"
                  >
                    this tutorial
                  </Link>
                  .
                </p>
              </Callout>
              <div className="space-y-4">
                <p className="font-medium text-base-content">
                  The <CodeInline>layout.js</CodeInline> in{" "}
                  <CodeInline>/dashboard</CodeInline> ensures any pages &
                  subpages are private. If the user is not authenticated,
                  he&apos;ll be redirected to the login page (see{" "}
                  <CodeInline>auth</CodeInline> in{" "}
                  <CodeInline>config.js</CodeInline>).
                </p>
                <h3 id="nextauth-mongo" className={styles.h3}>
                  NextAuth &amp; Mongo
                </h3>
                <p className="font-medium text-base-content">
                  Here&apos;s an example of a simple user dashboard showing
                  private user data in a server component:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/app/dashboard/page.js"
                >{`import { getServerSession } from "next-auth";
import { authOptions } from "@/libs/next-auth";
import connectMongo from "@/libs/mongoose";
import User from "@/models/User";

export default async function Dashboard() {
  await connectMongo();
  const session = await getServerSession(authOptions);
  const user = await User.findById(session.user.id);

  return (
    <>
      <main className="min-h-screen p-8 pb-24">
        <section className="max-w-xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-extrabold">
            User Dashboard
          </h1>
          <p>Welcome {user.name} 👋</p>
          <p>Your email is {user.email}</p>
        </section>
      </main>
    </>
  );
}`}</CodeBlock>
                <div className="divider"></div>
                <h3 id="supabase" className={styles.h3}>
                  Supabase
                </h3>
                <p className="font-medium text-base-content">
                  Here&apos;s an example of a simple user dashboard showing
                  private user data in a server component:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/app/dashboard/page.js"
                >{`import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

export const dynamic = "force-dynamic";

// This is a private page: It's protected by the layout.js component which ensures the user is authenticated.
// It's a server compoment which means you can fetch data (like the user profile) before the page is rendered.
export default async function Dashboard() {
  const supabase = createServerComponentClient({ cookies });
  const { data } = await supabase.from("todos").select();

  return (
    <main className="min-h-screen p-8 pb-24">
      <section className="max-w-xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-extrabold">Private Page</h1>

        {/* You will only see something if you create an SQL table called todos with at least 1 row */}
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </section>
    </main>
  );
}`}</CodeBlock>
              </div>
            </div>
          </>
        ),
      },
      {
        slug: "user-auth",
        title: "User Authentication",
        href: "/js/guides/user-auth",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "user auth", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#google-oauth">Google Oauth</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#google-nextauth-mongo">
                        NextAuth &amp; Mongo
                      </Link>
                    </li>
                    <li className="list-item">
                      <Link href="#google-supabase">Supabase</Link>
                    </li>
                  </ul>
                  <li className="list-item">
                    <Link href="#magic-links">Magic Links</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#magic-links-nextauth-mongo">
                        NextAuth &amp; Mongo
                      </Link>
                    </li>
                    <li className="list-item">
                      <Link href="#magic-links-supabase">Supabase</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="google-oauth" className={styles.h2}>
                Google Oauth
              </h2>
              <h3 id="google-nextauth-mongo" className={styles.h3}>
                NextAuth &amp; Mongo
              </h3>
              <p className="font-medium text-base-content">
                ShipFast uses{" "}
                <Link
                  className="link link-primary"
                  href="https://next-auth.js.org/"
                >
                  NextAuth
                </Link>{" "}
                by default to authenticate users. You can configure it in the{" "}
                <CodeInline>/libs/next-auth.js</CodeInline> file.
              </p>
              <div className="space-y-4">
                <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                  <li className="list-item">
                    If you haven&apos;t done it yet, add this to your{" "}
                    <CodeInline>.env.local</CodeInline>:
                  </li>
                  <CodeBlock
                    lang="plaintext"
                    title=".env.local"
                  >{`NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=4348yhu34h3ui4ofjndfsdfeirh4b637u5sfd3`}</CodeBlock>
                  <Callout type="warning">
                    <CodeInline>NEXTAUTH_SECRET</CodeInline> is a random string
                    that you&apos;ll need to generate. You can use{" "}
                    <Link
                      className="link"
                      href="https://generate-secret.now.sh/"
                    >
                      this tool
                    </Link>{" "}
                    to generate one.
                  </Callout>
                  <li className="list-item">
                    Create a new project on{" "}
                    <Link
                      className="link link-primary"
                      href="https://console.cloud.google.com/"
                    >
                      Google Cloud
                    </Link>
                    .
                  </li>
                  <li className="list-item">
                    Go to APIs & Services then Credentials
                  </li>
                  <li className="list-item">
                    Click [Configure Consent Screen]
                  </li>
                  <li className="list-item">
                    Fill info. Use the ChatGPT prompts in{" "}
                    <CodeInline>/tos/page.js</CodeInline>&{" "}
                    <CodeInline>/privacy-policy/page.js</CodeInline>to generate
                    yours automatically.
                  </li>
                  <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                    <li className="list-item">
                      Add <CodeInline>userinfo.email</CodeInline> &{" "}
                      <CodeInline>userinfo.profile</CodeInline> to scope
                    </li>
                    <li className="list-item">Add yourself as a test user</li>
                    <li className="list-item">Submit</li>
                  </ul>
                  <li className="list-item">
                    Go to Credentials and click [+ Create Credentials] then
                    [Oauth Client ID]
                  </li>
                  <li className="list-item">Choose [Web Application].</li>
                  <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                    <li className="list-item">
                      Add <CodeInline>http://localhost:3000</CodeInline> &{" "}
                      <CodeInline>https://your-site.com</CodeInline> to
                      Authorized JavaScript origins
                    </li>
                    <li className="list-item">
                      Add{" "}
                      <CodeInline>
                        http://localhost:3000/api/auth/callback/google
                      </CodeInline>{" "}
                      &{" "}
                      <CodeInline>
                        https://your-site.com/api/auth/callback/google
                      </CodeInline>{" "}
                      to Authorized redirect URIs (if you&apos;re using a
                      subdomain like www, make sure to add it too).
                    </li>
                    <li className="list-item">Click [Create]</li>
                  </ul>
                  <li className="list-item">
                    Copy paste the Client ID in{" "}
                    <CodeInline>GOOGLE_ID</CodeInline> and Client Secret in{" "}
                    <CodeInline>GOOGLE_SECRET</CodeInline> to{" "}
                    <CodeInline>.env.local</CodeInline>.
                  </li>
                  <li className="list-item">
                    Go to [Oauth Consent Screen] and click [Publish App] then
                    submit for verification.
                  </li>
                  <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                    <li className="list-item">
                      Click [Prepare for verification] and fill the missing
                      information.
                    </li>
                    <li className="list-item">
                      Google will email you and you will have to reply to start
                      the process. You&apos;ll need to have your domain verified
                      with{" "}
                      <Link
                        className="link link-primary"
                        href="https://search.google.com/search-console"
                      >
                        Google Search Console
                      </Link>
                      . You can go ahead and do that now.
                    </li>
                    <li className="list-item">
                      You can already login with Google on localhost. On
                      production, it will work too but show a warning until
                      you&apos;re verified (takes a few days).
                    </li>
                  </ul>
                </ul>
                <Callout type="info">
                  <p>
                    The mongoDB adapter saves new users in the database when
                    they successfully log in with Google. You have to{" "}
                    <Link
                      className="link link-primary"
                      href="/js/guides/database"
                    >
                      configure the database
                    </Link>{" "}
                    first.
                  </p>
                </Callout>
              </div>
              <h3 id="google-supabase" className={styles.h3}>
                Supabase
              </h3>
              <div className="space-y-4">
                <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                  <li className="list-item">
                    Create a new project on{" "}
                    <Link
                      className="link link-primary"
                      href="https://console.cloud.google.com/"
                    >
                      Google Cloud
                    </Link>
                    .
                  </li>
                  <li className="list-item">
                    Go to APIs & Services then Credentials
                  </li>
                  <li className="list-item">
                    Click [Configure Consent Screen]
                  </li>
                  <li className="list-item">
                    Fill info. Use the ChatGPT prompts in{" "}
                    <CodeInline>/tos/page.js</CodeInline>&{" "}
                    <CodeInline>/privacy-policy/page.js</CodeInline>to generate
                    yours automatically.
                  </li>
                  <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                    <li className="list-item">
                      Add <CodeInline>userinfo.email</CodeInline> &{" "}
                      <CodeInline>userinfo.profile</CodeInline> to scope
                    </li>
                    <li className="list-item">Add yourself as a test user</li>
                    <li className="list-item">Submit</li>
                  </ul>
                  <li className="list-item">
                    Go to Credentials and click [+ Create Credentials] then
                    [Oauth Client ID]
                  </li>
                  <li className="list-item">Choose [Web Application].</li>
                  <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                    <li className="list-item">
                      Add <CodeInline>http://localhost:3000</CodeInline> &{" "}
                      <CodeInline>https://your-project.supabase.co</CodeInline>{" "}
                      to Authorized JavaScript origins
                    </li>
                    <li className="list-item">
                      Add{" "}
                      <CodeInline>
                        https://your-project.supabase.co/auth/v1/callback
                      </CodeInline>{" "}
                      to Authorized redirect URIs (if you&apos;re using a
                      subdomain like www, make sure to add it too).
                    </li>
                    <li className="list-item">Click [Create]</li>
                  </ul>
                  <li className="list-item">
                    Copy paste the Client ID in{" "}
                    <CodeInline>GOOGLE_ID</CodeInline> and Client Secret in{" "}
                    <CodeInline>GOOGLE_SECRET</CodeInline> to your Supabase
                    dashboard (Authentication &gt; Providers &gt; Google).
                  </li>
                  <li className="list-item">
                    In Supabase, go to [Authentication] then [URL Configuration]
                    and add <CodeInline>http://localhost:3000</CodeInline> to
                    [Site URL]. Then add{" "}
                    <CodeInline>http://localhost:3000/*</CodeInline> to
                    [Redirect URLs].
                  </li>
                  <li className="list-item">
                    Go to [Oauth Consent Screen] and click [Publish App] then
                    submit for verification.
                  </li>
                  <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                    <li className="list-item">
                      Click [Prepare for verification] and fill the missing
                      information.
                    </li>
                    <li className="list-item">
                      Google will email you and you will have to reply to start
                      the process. You&apos;ll need to have your domain verified
                      with{" "}
                      <Link
                        className="link link-primary"
                        href="https://search.google.com/search-console"
                      >
                        Google Search Console
                      </Link>
                      . You can go ahead and do that now.
                    </li>
                    <li className="list-item">
                      You can already login with Google on localhost. On
                      production, it will work too but show a warning until
                      you&apos;re verified (takes a few days).
                    </li>
                  </ul>
                </ul>
                <div id="supabase-production-checklist">
                  <Callout type="info">
                    <p>
                      Going to production? In Supabase dashboard, go to
                      [Authentication] then [URL Configuration] and add{" "}
                      <CodeInline>https://your-domain.com</CodeInline> to [Site
                      URL]. Then add{" "}
                      <CodeInline>https://your-domain.com/*</CodeInline> to
                      [Redirect URLs].
                    </p>
                  </Callout>
                </div>
              </div>
              <div className="divider"></div>
              <h2 id="magic-links" className={styles.h2}>
                Magic Links
              </h2>
              <h3 id="magic-links-nextauth-mongo" className={styles.h3}>
                NextAuth &amp; Mongo
              </h3>
              <p className="font-medium text-base-content">
                ShipFast uses{" "}
                <Link
                  className="link link-primary"
                  href="https://next-auth.js.org/"
                >
                  NextAuth
                </Link>{" "}
                by default to authenticate users. You can configure it in the{" "}
                <CodeInline>/libs/next-auth.js</CodeInline> file.
              </p>
              <div className="space-y-4">
                <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                  <li className="list-item">
                    If you haven&apos;t done it yet, add this to your{" "}
                    <CodeInline>.env.local</CodeInline>:
                  </li>
                  <CodeBlock
                    lang="plaintext"
                    title=".env.local"
                  >{`NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=4348yhu34h3ui4ofjndfsdfeirh4b637u5sfd3`}</CodeBlock>
                  <Callout type="warning">
                    <CodeInline>NEXTAUTH_SECRET</CodeInline> is a random string
                    that you&apos;ll need to generate. You can use{" "}
                    <Link
                      className="link"
                      href="https://generate-secret.now.sh/"
                    >
                      this tool
                    </Link>{" "}
                    to generate one.
                  </Callout>
                  <li className="list-item">
                    If you haven&apos;t set up sending/receiving emails,{" "}
                    <Link
                      className="link link-primary"
                      href="/js/guides/emails"
                    >
                      do it first
                    </Link>
                    .
                  </li>
                  <li className="list-item">
                    In config.js file, add an <CodeInline>from</CodeInline>{" "}
                    field to <CodeInline>mailgun.fromNoReply</CodeInline>{" "}
                    (usually noreply@mail.yourdomain.com).
                  </li>
                </ul>
                <Callout type="info">
                  <p>
                    The mongoDB adapter saves new users in the database when
                    they click the login link they receive by email. You have to{" "}
                    <Link
                      className="link link-primary"
                      href="/js/guides/database"
                    >
                      configure the database
                    </Link>{" "}
                    first.
                  </p>
                </Callout>
              </div>
              <h3 id="magic-links-supabase" className={styles.h3}>
                Supabase
              </h3>
              <p className="font-medium text-base-content">
                Supabase handles Magic Links automatically for you.
              </p>
              <div className="divider"></div>
              <p className="font-medium text-base-content">
                Once you&apos;ve setup either Magic Links or Google Oauth, you
                can login users with the{" "}
                <Link
                  className="link link-primary"
                  href="/js/components/button-sign-in"
                >
                  Button Sign In
                </Link>{" "}
                component.
              </p>
              <Callout type="info">
                <p>
                  The <CodeInline>callbackUrl</CodeInline> variable in the{" "}
                  <CodeInline>config.js</CodeInline> file is used across the app
                  to redirect the user at the right place after a successful
                  sign-up/login. It&apos;s usually a private page like{" "}
                  <CodeInline>/dashboard</CodeInline>.
                </p>
              </Callout>
            </div>
          </>
        ),
      },
      {
        slug: "api-call",
        title: "API Call",
        href: "/js/guides/api-call",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "api call", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#protected-api-calls">Protected API Calls</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#nextauth-mongo">NextAuth &amp; Mongo</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#supabase">Supabase</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                Any file named <CodeInline>route.js</CodeInline> in the{" "}
                <CodeInline>/app/api</CodeInline> folder is an API endpoint. Use
                the helper <CodeInline>/libs/api.js</CodeInline> (axios instance
                with interceptors) to simplify API calls:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Automatically display error messages
                </li>
                <li className="list-item">
                  Redirect to login page upon error 401
                </li>
                <li className="list-item">
                  Add <CodeInline>/api</CodeInline> as a base URL:
                  /api/user/posts → /user/posts
                </li>
              </ul>
              <h2 id="protected-api-calls" className={styles.h2}>
                Protected API Calls
              </h2>
              <h3 id="nextauth-mongo" className={styles.h3}>
                NextAuth &amp; Mongo
              </h3>
              <div className="space-y-4">
                <p className="font-medium text-base-content">
                  NextAuth automatically handles the authentication with
                  cookies. Just make a normal API call on the front-end like
                  this:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/components/UserProfile.js"
                >{`"use client";

import { useState } from "react";
import apiClient from "@/libs/api";

const UserProfile = () => {
  const [isLoading, setIsLoading] = useState(false);

  const saveUser = async () => {
    setIsLoading(true);

    try {
      const { data } = await apiClient.post("/user", {
        email: "new@gmail.com",
      });

      console.log(data);
    } catch (e) {
      console.error(e?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button className="btn btn-primary" onClick={() => saveUser()}>
      {isLoading && (
        <span className="loading loading-spinner loading-sm"></span>
      )}
      Save
    </button>
  );
};

export default UserProfile;`}</CodeBlock>
                <p className="font-medium text-base-content">
                  In the backend, we get the session and we can use it to
                  retrieve the user from the database. You have to{" "}
                  <Link
                    className="link link-primary"
                    href="/js/guides/database"
                  >
                    configure the database
                  </Link>{" "}
                  first.
                </p>
                <p className="font-medium text-base-content">
                  The API file should look like this:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/user/route.js"
                >{`import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/libs/next-auth";
import connectMongo from "@/libs/mongoose";
import User from "@/models/User";

export async function POST(req) {
  const session = await getServerSession(authOptions);

  if (session) {
    await connectMongo();

    const { id } = session.user;

    const body = await req.json();

    if (!body.email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    try {
      const user = await User.findById(id);

      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      user.email = body.email;
      await user.save();

      return NextResponse.json({ data: user }, { status: 200 });
    } catch (e) {
      console.error(e);
      return NextResponse.json(
        { error: "Something went wrong" },
        { status: 500 }
      );
    }
  } else {
    // Not Signed in
    NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
}`}</CodeBlock>
              </div>
              <div className="divider"></div>
              <h3 id="supabase" className={styles.h3}>
                Supabase
              </h3>
              <div className="space-y-4">
                <p className="font-medium text-base-content">
                  Supabase automatically handles the authentication with
                  cookies. Just make a normal API call on the front-end like
                  this:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/components/UserProfile.js"
                >{`"use client";

import { useState } from "react";
import apiClient from "@/libs/api";

const UserProfile = () => {
  const [isLoading, setIsLoading] = useState(false);

  const saveUser = async () => {
    setIsLoading(true);

    try {
      const { data } = await apiClient.post("/user", {
        email: "new@gmail.com",
      });

      console.log(data);
    } catch (e) {
      console.error(e?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button className="btn btn-primary" onClick={() => saveUser()}>
      {isLoading && (
        <span className="loading loading-spinner loading-sm"></span>
      )}
      Save
    </button>
  );
};

export default UserProfile;`}</CodeBlock>
                <p className="font-medium text-base-content">
                  In the backend, we get the session and we can use it to
                  retrieve the user from the database. You have to{" "}
                  <Link
                    className="link link-primary"
                    href="/js/guides/database"
                  >
                    configure the database
                  </Link>{" "}
                  first.
                </p>
                <p className="font-medium text-base-content">
                  The API file should look like this:
                </p>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/user/route.js"
                >{`import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const supabase = createRouteHandlerClient({ cookies });
  const { data } = await supabase.auth.getSession();
  const { session } = data;

  if (session) {
    const body = await req.json();

    if (!body.email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    try {
      // This call will fail if you haven't created a table named "users" in your database
      const { data } = await supabase
        .from("users")
        .insert({ email: body.email })
        .select();

      return NextResponse.json({ data }, { status: 200 });
    } catch (e) {
      console.error(e);
      return NextResponse.json(
        { error: "Something went wrong" },
        { status: 500 }
      );
    }
  } else {
    // Not Signed in
    NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
}`}</CodeBlock>
              </div>
            </div>
          </>
        ),
      },
      {
        slug: "privacy-policy-gpt",
        title: "Privacy Policy with GPT",
        href: "/js/guides/privacy-policy-gpt",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "guides",
          "privacy policy with gpt",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-4 leading-relaxed">
              <p className="font-medium text-base-content">
                Privacy policy & terms of service are mandatory when you set a
                Stripe account or apply for Google Oauth consent screen.
              </p>
              <p className="font-medium text-base-content">
                ShipFast boilerplate includes ChatGPT prompts to help you
                generate these boring documents in minutes.
              </p>
              <p className="font-medium text-base-content">
                Go the the <CodeInline>/app/tos/page.js</CodeInline> &{" "}
                <CodeInline>/app/privacy-policy/page.js</CodeInline> files in
                the repo to get the prompts. Add your business details, prompt
                ChatGPT, and you&apos;re up & running!
              </p>
            </div>
          </>
        ),
      },
      {
        slug: "seo",
        title: "SEO",
        href: "/js/guides/seo",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "seo", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#setup">Setup</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#make-a-blog-in-minutes">
                      Make a Blog in minutes
                    </Link>
                  </li>
                </ul>
              </div>
              <h2 id="setup" className={styles.h2}>
                Setup
              </h2>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Open <CodeInline>config.js</CodeInline> file and add values
                  for <CodeInline>appName</CodeInline>,{" "}
                  <CodeInline>appDescription</CodeInline>, and{" "}
                  <CodeInline>domainName</CodeInline>. These values will be used
                  as default SEO tags. The helper{" "}
                  <CodeInline>/libs/seo.js</CodeInline> adds all the important
                  SEO tags (with your default values) to all pages thanks to the
                  main <CodeInline>/app/layout.js</CodeInline> file.
                </li>
                <li className="list-item">
                  To add custom SEO tags to a page without rewriting all the
                  tags, do this:
                </li>
                <CodeBlock lang="javascript" title="/app/tos/page.js">{`
import { getSEOTags } from "@/libs/seo";
...

export const metadata = getSEOTags({
  title: "Terms and Conditions | ShipFast",
  canonicalUrlRelative: "/tos",
});

export default async function TermsAndConditions() {
...`}</CodeBlock>
                <Callout type="info">
                  <p>
                    Marc Lou recommends setting <CodeInline>title</CodeInline> &{" "}
                    <CodeInline>andcanonicalUrlRelative</CodeInline>for each
                    pages.
                  </p>
                </Callout>
                <li className="list-item">
                  When relevant, add Structured Data to a page using the{" "}
                  <CodeInline>renderSchemaTags()</CodeInline> function in{" "}
                  <CodeInline>/libs/seo.js</CodeInline>. It helps Google
                  understand better your website and can get you a rich snippet.
                  Open the component for more documentation. Here&apos;s an
                  example:
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/page.js"
                >{`import { renderSchemaTags } from "@/libs/seo";

export default function Page() {
  return (
    <>
      {renderSchemaTags()}

      <main className="flex min-h-screen flex-col items-center justify-center text-center gap-12 p-8">
        <h1 className="text-3xl font-extrabold">Ship Fast</h1>
        ...
      </main>
    </>
  );
}`}</CodeBlock>
                <li className="list-item">
                  There are 2 way to get a <CodeInline>sitemap.xml</CodeInline>{" "}
                  & <CodeInline>robotx.txt</CodeInline> file.
                </li>
                <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                  <li className="list-item">
                    Add your root URL to siteUrl (i.e. https://yourdomain.com)
                    in the <CodeInline>next-sitemap.config.js</CodeInline> file,
                    in the root folder. It will generate a{" "}
                    <CodeInline>sitemap.xml</CodeInline> &{" "}
                    <CodeInline>robotx.txt</CodeInline> file for all your pages
                    (at build time).
                  </li>
                  <li className="list-item">
                    Create a <CodeInline>robots.js</CodeInline> &{" "}
                    <CodeInline>sitemap.js</CodeInline> file in the root folder
                    and it will generate when people visit{" "}
                    <CodeInline>/robots.txt</CodeInline> &{" "}
                    <CodeInline>/sitemap.xml</CodeInline>.
                  </li>
                </ul>
              </ul>
              <CodeBlock
                lang="javascript"
                title="/app/robots.js"
              >{`export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: 'https://example.com/sitemap.xml',
    }
}`}</CodeBlock>
              <CodeBlock
                lang="javascript"
                title="/app/sitemap.js"
              >{`import { articles } from "./blog/_assets/content";

export default function sitemap() {
  const routes = ["", "/blog"].map((route) => ({
    url: \`https://example.com\${route}\`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: 1,
  }));

  const blog = articles.map((article) => ({
    url: \`https://example.com/blog/\${article.slug}\`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: 0.5,
  }));

  return [...routes, ...blog];
}`}</CodeBlock>

              <Callout type="info">
                <p>
                  Claim your domain ownership on{" "}
                  <Link
                    className="link link-primary"
                    href="https://search.google.com/search-console"
                    target="_blank"
                  >
                    Google Search Console
                  </Link>{" "}
                  to help indexing.
                </p>
              </Callout>
              <div className="divider"></div>
              <h2 id="make-a-blog-in-minutes" className={styles.h2}>
                Make a Blog in minutes
              </h2>
              <p className="font-medium text-base-content">
                In the <CodeInline>/app/blog/_assets</CodeInline> folder, you
                have a <CodeInline>content.js</CodeInline> file that contains
                all your blog posts, authors, categories and style. Simply add
                your content there and ShipFast will generate a blog for you.
                See the{" "}
                <Link className="link link-primary" href="/js/components/blog">
                  blog section
                </Link>{" "}
                for more details.
              </p>
            </div>
          </>
        ),
      },
      {
        slug: "database",
        title: "Database",
        href: "/js/guides/database",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "database", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#mongodb">MongoDB</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#mongodb-setup">Setup</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#mongoose">Mongoose (Optional)</Link>
                    </li>
                  </ul>
                  <li className="list-item">
                    <Link href="#supabase">Supabase</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#supabase-setup">Setup</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#supabase-migrate">Migrate to SSR</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="mongodb" className={styles.h2}>
                MongoDB
              </h2>
              <h3 id="mongodb-setup" className={styles.h3}>
                Setup
              </h3>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new project and deploy a cluster on{" "}
                  <Link
                    className="link link-primary"
                    href="https://cloud.mongodb.com/"
                    target="_blank"
                  >
                    MongoDB Atlas
                  </Link>
                </li>
                <Callout type="info">
                  <p>
                    Run a local database for your dev setup so you can work
                    offline and it&apos;s faster. You can read more{" "}
                    <Link
                      className="link link-primary"
                      href="https://www.mongodb.com/docs/compass/current/"
                    >
                      here
                    </Link>
                    .
                  </p>
                </Callout>
                <li className="list-item">
                  In your project on MongoDB Altas, click [Network Access] then
                  [+ Add IP Address]. Enter <CodeInline>0.0.0.0/0</CodeInline>{" "}
                  in [Access List Entry]. This allows connections from your
                  computer and your production deployment(s) (Vercel for
                  instance).
                </li>
                <li className="list-item">
                  If you haven&apos;t done it yet, rename{" "}
                  <CodeInline>.env.example</CodeInline> to{" "}
                  <CodeInline>.env.local</CodeInline>. Then add your connection
                  string to <CodeInline>MONGODB_URI</CodeInline> in{" "}
                  <CodeInline>.env.local</CodeInline>.
                </li>
              </ul>
              <h3 id="mongoose" className={styles.h3}>
                Mongoose (Optional)
              </h3>
              <p className="font-medium text-base-content">
                Mongoose makes it easier to deal with MongoDB and has some cool
                features.
              </p>
              <p className="font-medium text-base-content">
                Models are defined in the folder{" "}
                <CodeInline>/models</CodeInline>. Add any new models there.
              </p>
              <p className="font-medium text-base-content">
                The plugin toJSON is added to all models to remove the{" "}
                <CodeInline>_id</CodeInline> and <CodeInline>__v</CodeInline>{" "}
                (easier on front-end). Also if you add{" "}
                <CodeInline>private: true</CodeInline> to any field it will be
                removed from the response. I.e. make email private so it&apos;s
                not sent to the front-end.
              </p>
              <div className="divider"></div>
              <h2 id="supabase" className={styles.h2}>
                Supabase
              </h2>
              <h3 id="supabase-setup" className={styles.h3}>
                Setup
              </h3>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  In Supabase SQL Editor, run this query to add a{" "}
                  <CodeInline>profiles</CodeInline> table (an extension of the
                  authenticated user to store data like Stripe{" "}
                  <CodeInline>customer_id</CodeInline>, subscription access,
                  etc...):
                </li>
                <CodeBlock
                  lang="sql"
                  title="Supabase SQL Editor"
                >{`create table public.profiles (
  id uuid not null references auth.users on delete cascade,
  customer_id text,
  price_id text,
  has_access boolean,
  email text,

  primary key (id)
);

alter table public.profiles enable row level security;`}</CodeBlock>
                <li className="list-item">
                  Go to the new <CodeInline>profiles</CodeInline> table and add
                  2 RLS policies:
                </li>
                <ul className="mb-4 ml-6 list-inside list-disc space-y-6 leading-relaxed">
                  <li className="list-item">
                    Enable read access for authenticated users only
                  </li>
                  <li className="list-item">
                    Enable insert access for authenticated users only
                  </li>
                </ul>
                <Image
                  className="my-8 rounded-lg"
                  src="/supabase-rls1.png"
                  alt="Supabase RLS - Enable read access for authenticated users only"
                  width={1000}
                  height={500}
                />
                <Image
                  className="my-8 rounded-lg"
                  src="/supabase-rls2.png"
                  alt="Supabase RLS - Enable insert access for authenticated users only"
                  width={1000}
                  height={500}
                />
                <li className="list-item">
                  (Optional) If you want to collect leads with{" "}
                  <Link
                    className="link link-primary"
                    href="/js/components/button-lead"
                  >
                    ButtonLead
                  </Link>
                  , create a new table called <CodeInline>leads</CodeInline> and
                  add a RLS policy with insert access for anyone:
                </li>
                <CodeBlock
                  lang="sql"
                  title="Supabase SQL Editor"
                >{`create table public.leads (
  id uuid default gen_random_uuid(),
  email text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,

  primary key (id)
);

alter table public.leads enable row level security;`}</CodeBlock>
              </ul>
              <h3 id="supabase-migrate" className={styles.h3}>
                Migrate to SSR
              </h3>
            </div>
          </>
        ),
      },
      {
        slug: "emails",
        title: "Emails",
        href: "/js/guides/emails",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "emails", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="warning">
                <div className="space-y-4">
                  <p>
                    Mailgun silently removed their &quot;pay-as-you-go&quot;
                    flex tier from their pricing page, but it&apos;s still
                    there.
                  </p>
                  <p>
                    Start a free trial for the $35 tier, then cancel it.
                    You&apos;ll be downgraded to the &quot;pay-as-you-go&quot;
                    free tier. If you send &lt;1000 emails/mo you&apos;ll pay
                    $1/mo.
                  </p>
                  <p>
                    Prefer to use Resend? Here&apos;s a{" "}
                    <Link
                      className="link link-primary"
                      href="https://billnalen.beehiiv.com/p/replacing-mailgun-with-resend?ref=shipfast_guide"
                    >
                      tutorial
                    </Link>{" "}
                    made by{" "}
                    <Link
                      className="link link-primary"
                      href="https://x.com/nalenb"
                    >
                      Bill Nalen
                    </Link>
                    .
                  </p>
                </div>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#setup">Setup</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#sending-emails">Sending Emails</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#receiving-emails">Receiving Emails</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#avoid-spam-folder-checklist">
                      Avoid Spam Folder Checklist
                    </Link>
                  </li>
                </ul>
              </div>
              <h2 id="setup" className={styles.h2}>
                Setup
              </h2>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new account on{" "}
                  <Link
                    className="link link-primary"
                    href="https://www.mailgun.com/"
                  >
                    Mailgun
                  </Link>
                </li>
                <li className="list-item">
                  In [Sending] click [Domains] then [Add New Domain]. It&apos;s
                  recommended to add a subdomain like{" "}
                  <CodeInline>mail.yourdomain.com</CodeInline>
                </li>
                <Callout type="info">
                  <div className="space-y-4">
                    <p>
                      If you pick the EU region, add the URL below to the
                      Mailgun client setup in{" "}
                      <CodeInline>/libs/mailgun.js</CodeInline> right under{" "}
                      <CodeInline>username: &quot;api&quot;:</CodeInline> like
                      this:
                    </p>
                    <CodeBlock
                      lang="javascript"
                      title="/libs/mailgun.js"
                    >{`url: "https://api.eu.mailgun.net/"`}</CodeBlock>
                  </div>
                </Callout>
                <li className="list-item">
                  Do all the DNS verification steps. If you use a subdomain,
                  make sure it&apos;s reflected in your DNS records.
                </li>
                <li className="list-item">
                  Add extra DMARC for better deliverability:{" "}
                  <CodeInline>TXT</CodeInline> |{" "}
                  <CodeInline>_dmarc.mail.yourdomain.com</CodeInline> |{" "}
                  <CodeInline>v=DMARC1; p=none</CodeInline>
                </li>
                <li className="list-item">
                  Go to [Domain Settings] then [SMTP Credentials] then [Reset
                  Password], choose [Automatic] and then [Create Password]
                </li>
                <li className="list-item">
                  Click [Copy] at the bottom right of the modal. In{" "}
                  <CodeInline>.env.local</CodeInline>, set{" "}
                  <CodeInline>EMAIL_SERVER</CodeInline> without the brackets to:
                </li>
                <CodeBlock
                  lang="plaintext"
                  title=".env.local"
                >{`EMAIL_SERVER=smtp://postmaster@[mail.yourdomain.com]:[copied_password]@smtp.mailgun.org:587`}</CodeBlock>
                <p>
                  or if you picked EU region then set{" "}
                  <CodeInline>EMAIL_SERVER</CodeInline> without the brackets to:
                </p>
                <CodeBlock
                  lang="plaintext"
                  title=".env.local"
                >{`EMAIL_SERVER=smtp://postmaster@[mail.yourdomain.com]:[copied_password]@smtp.eu.mailgun.org:587`}</CodeBlock>
                <li className="list-item">
                  In [Sending API Keys] click [Create sending key] and add it to{" "}
                  <CodeInline>.env.local</CodeInline> as{" "}
                  <CodeInline>MAILGUN_API_KEY</CodeInline>
                </li>
                <li className="list-item">
                  (skip if do not need to receive emails)
                </li>
                <ul className="mb-4 ml-6 list-inside list-decimal space-y-6 leading-relaxed">
                  <li className="list-item">
                    In [Receiving] click [Create Route].
                  </li>
                  <li className="list-item">
                    Select [Match Recipient] and add the email you want to send
                    from. (i.e. name@mail.yourdomain.com). Make sure to match
                    the email you set up at{" "}
                    <CodeInline>mailgun.supportEmail</CodeInline> in the{" "}
                    <CodeInline>config.js</CodeInline> file.
                  </li>
                  <li className="list-item">
                    Forward to{" "}
                    <CodeInline>
                      https://[your-domain].com/api/webhook/mailgun
                    </CodeInline>
                    .
                  </li>
                  <li className="list-item">Click [Create Route].</li>
                  <li className="list-item">
                    Then add your receiving email (I use my Gmail for instance)
                    in <CodeInline>mailgun.forwardREpliesTo</CodeInline> in the{" "}
                    <CodeInline>config.js</CodeInline> file.
                  </li>
                </ul>
              </ul>
              <Callout type="info">
                <p>
                  Check your records are valid on{" "}
                  <Link
                    className="link"
                    href="https://mxtoolbox.com/SuperTool.aspx"
                  >
                    MxToolbox
                  </Link>{" "}
                  (enter your subdomain if you used one)
                </p>
              </Callout>
              <h2 id="sending-emails" className={styles.h2}>
                Sending Emails
              </h2>
              <p className="font-medium text-base-content">
                There are 2 ways to send emails:
              </p>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  SMTP - Emails sent for magic login links will be sent using
                  SMTP, for instance.
                </li>
                <li className="list-item">
                  Mailgun API - To send any other emails, use the{" "}
                  <CodeInline>sendEmail()</CodeInline> function in{" "}
                  <CodeInline>/libs/mailgun.js</CodeInline>.
                </li>
              </ul>
              <h2 id="receiving-emails" className={styles.h2}>
                Receiving Emails
              </h2>
              <p className="font-medium text-base-content">
                Mailgun doesn&apos;t forward emails automatically, nor store
                them.
              </p>
              <p className="font-medium text-base-content">
                So we created a route that match emails sent to our support
                email (<CodeInline>mailgun.supportEmail</CodeInline> in{" "}
                <CodeInline>config.js</CodeInline>) and forward them to our API
                (your-domain.com/api/webhook/mailgun) which forwards them to our{" "}
                <CodeInline>forwardRepliesTo</CodeInline> email in{" "}
                <CodeInline>config.js</CodeInline> file.
              </p>
              <p className="font-medium text-base-content">
                It automatically adds the sender in reply-to so you can reply
                directly from your inbox.
              </p>
              <div className="divider"></div>
              <h2 id="avoid-spam-folder-checklist" className={styles.h2}>
                Avoid Spam Folder Checklist
              </h2>
              <ul className="mb-4 space-y-6 leading-relaxed">
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="Check" width="24" className="text-green-500" />
                    <p>Send for a subdomain (mail.example.com)</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="Check" width="24" className="text-green-500" />
                    <p>Add a SPF Record (in subdomain)</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="Check" width="24" className="text-green-500" />
                    <p>Add a DKIM Record (in subdomain)</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="Check" width="24" className="text-green-500" />
                    <p>Add a DMARC Record (in subdomain)</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="Check" width="24" className="text-green-500" />
                    <p>Add an unsubscribe link at the bottom</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="Check" width="24" className="text-green-500" />
                    <p>Personalise email with recipient name</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="X" width="24" className="text-red-500" />
                    <p>Avoid spam trigger words like free or earn money</p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="X" width="24" className="text-red-500" />
                    <p>
                      Avoid uncommon fonts, weird layout or extreme punctuation
                    </p>
                  </div>
                </li>
                <li className="list-item">
                  <div className="flex flex-row gap-4">
                    <Icons name="X" width="24" className="text-red-500" />
                    <p>Avoid links to non-reputable websites</p>
                  </div>
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "stripe-payments",
        title: "Stripe",
        href: "/js/guides/stripe-payments",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "stripe payments", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#setup">Setup</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#one-time-payments">One Time Payments</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#subscriptions">Subscriptions</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#create-checkout">Create Checkout</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#stripe-webhooks">Stripe Webhooks</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#production-checklist">
                      Production Checklist
                    </Link>
                  </li>
                </ul>
              </div>
              <h2 id="setup" className={styles.h2}>
                Setup
              </h2>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new account on{" "}
                  <Link
                    className="link link-primary"
                    href="https://stripe.com/"
                  >
                    Stripe
                  </Link>{" "}
                  and activate payments
                </li>
                <li className="list-item">
                  In your Settings → Business → Public Details, add your website
                  URL
                </li>
                <li className="list-item">
                  In your Settings → Business → Branding, add your logo &
                  colours
                </li>
                <li className="list-item">
                  In your Settings → Business→ Customer Emails, turn on emails
                  for successful payments & refunds
                </li>
                <li className="list-item">
                  In your Settings → Billing → Customer Portal, activate link to
                  customer portal (in case you need later)
                </li>
                <li className="list-item">
                  In the search box, type <CodeInline>rules</CodeInline> and
                  click [Radar &gt; Rules] , make sure the second 3DS rule is
                  enabled{" "}
                  <CodeInline>
                    Request 3DS if 3D Secure is recommended for card
                  </CodeInline>{" "}
                  and turn on the third 3DS rule{" "}
                  <CodeInline>
                    Request 3DS if 3D Secure is supported for card
                  </CodeInline>
                  . Enable CVC check and block payments if CVC fails{" "}
                  <CodeInline>Block if CVC verification fails</CodeInline>.
                </li>
                <li className="list-item">Turn ON Test Mode</li>
              </ul>
              <h2 id="one-time-payments" className={styles.h2}>
                One Time Payments
              </h2>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new product and copy the price ID{" "}
                  <CodeInline>price_1ju5GD464564</CodeInline> in{" "}
                  <CodeInline>config.stripe.plans[0].priceId</CodeInline> in to
                  the <CodeInline>config.js</CodeInline> file.
                </li>
                <li className="list-item">
                  In your Developers → API keys, copy your public & private keys
                  and add them to the <CodeInline>STRIPE_SECRET_KEY</CodeInline>{" "}
                  & <CodeInline>STRIPE_PUBLIC_KEY</CodeInline> in{" "}
                  <CodeInline>.env.local</CodeInline> file.
                </li>
                <li className="list-item">
                  To set up the webhook locally, follow the steps in Developers
                  → Webhooks → Test in local environment. After login to Stripe
                  CLI, use this command to forward webhook events to our API:
                </li>
              </ul>
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`stripe listen --forward-to localhost:3000/api/webhook/stripe`}</CodeBlock>
              <p className="font-medium text-base-content">
                Copy the signing secret and add it to{" "}
                <CodeInline>STRIPE_WEBHOOK_SECRET</CodeInline> in{" "}
                <CodeInline>.env.local</CodeInline> file.
              </p>
              <h2 id="subscriptions" className={styles.h2}>
                Subscriptions
              </h2>
              <Callout type="info">
                <p>The flow is the same for one-time payments.</p>
              </Callout>
              <p className="font-medium text-base-content">
                Let&apos;s create a Stripe Checkout to set up a subscription and
                let our webhook handle the logic to provision access to the
                user.
              </p>
              <p className="font-medium text-base-content">
                You need to have both{" "}
                <Link className="link link-primary" href="#setup">
                  Stripe
                </Link>{" "}
                &{" "}
                <Link className="link link-primary" href="/js/guides/database">
                  Database
                </Link>{" "}
                to complete this.
              </p>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  In your{" "}
                  <Link
                    className="link link-primary"
                    href="https://dashboard.stripe.com/"
                  >
                    Stripe dashboard
                  </Link>
                  , Click [More +] → [Product Catalogue] → [+ Add Product]. Set
                  a name and a monthly price (or anything according to your
                  business model). Then click [Save Product].
                </li>
                <li className="list-item">
                  In the [Pricing] section, copy the product price ID (starts
                  with <CodeInline>price_</CodeInline>) and add it to the first
                  plan in the <CodeInline>stripe.plans</CodeInline> array in the{" "}
                  <CodeInline>config.js</CodeInline> file.
                </li>
                <li className="list-item">
                  In <CodeInline>/app/dashboard/page.js</CodeInline>, paste
                  this:
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/dashboard/page.js"
                >{`import ButtonAccount from "@/components/ButtonAccount";
import ButtonCheckout from "@/components/ButtonCheckout";
import config from "@/config";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  return (
    <main className="min-h-screen p-8 pb-24">
      <section className="max-w-xl mx-auto space-y-8">
        <ButtonAccount />

        <h1 className="text-3xl md:text-4xl font-extrabold">
          Subscribe to get access:
        </h1>

        <ButtonCheckout
          mode="subscription"
          priceId={config.stripe.plans[0].priceId}
        />
      </section>
    </main>
  );
}`}</CodeBlock>
                <li className="list-item">
                  Open <CodeInline>http://localhost:3000/dashboard</CodeInline>{" "}
                  in your browser, log-in and click the button to make a payment
                  with the credit card number{" "}
                  <CodeInline>4242 4242 4242 4242</CodeInline> expiry date set
                  to a future date and a random CVV number.
                </li>
                <li className="list-item">
                  Our webhook{" "}
                  <CodeInline>/app/api/webhook/stripe/route.js</CodeInline>{" "}
                  listens to Stripe events and will handle the logic to
                  provision access (or not) to the user—See the Boolean{" "}
                  <CodeInline>hasAccess</CodeInline> in the{" "}
                  <CodeInline>User.js</CodeInline> schema (NextAuth) or{" "}
                  <CodeInline>has_access</CodeInline> in your Supabase{" "}
                  <CodeInline>profiles</CodeInline> table.
                </li>
                <Callout type="info">
                  <p>
                    You need to have a{" "}
                    <Link
                      className="link link-primary"
                      href="https://dashboard.stripe.com/test/webhooks/create?endpoint_location=local"
                    >
                      Stripe local endpoint
                    </Link>{" "}
                    running on your computer for this to work in dev mode.
                  </p>
                </Callout>
                <li className="list-item">
                  You can add your own logic in{" "}
                  <CodeInline>/app/api/webhook/stripe/route.js</CodeInline> like
                  sending abandoned cart emails, remove credits, etc.
                </li>
                <li className="list-item">
                  Users can manage their account with:
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/dashboard/page.js"
                >{`<ButtonAccount /> // (cancel subscription, update credit card, etc.)`}</CodeBlock>
              </ul>
              <p className="font-medium text-base-content">
                That&apos;s it. You can build your SaaS on top of this flow!
              </p>
              <h2 id="create-checkout" className={styles.h2}>
                Create Checkout
              </h2>
              <p className="font-medium text-base-content">
                From the front-end, use the
                <CodeInline>ButtonCheckout</CodeInline> component to
                automatically create a checkout session (one-time payment or
                subscription).
              </p>
              <h2 id="stripe-webhooks" className={styles.h2}>
                Stripe Webhooks
              </h2>
              <p className="font-medium text-base-content">
                Our API listens to Stripe selected webhooks events & update the
                user accordingly. It turns boolean{" "}
                <CodeInline>hasAccess</CodeInline> (or{" "}
                <CodeInline>has_access </CodeInline> in Supabase) to true/false
                based on whether the user should have access to a paid resource
                or not.
              </p>
              <p className="font-medium text-base-content">
                You can add your own business logic to the{" "}
                <CodeInline>/app/api/webhook/stripe/route.js</CodeInline> API
                endpoint (add credits to a user, send email with a paid e-book
                etc.)
              </p>
              <h2 id="production-checklist" className={styles.h2}>
                Production Checklist
              </h2>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Turn OFF Test Mode in your Stripe Dashboard
                </li>
                <li className="list-item">
                  In your Developers → API keys copy your public & private keys
                  and add them to <CodeInline>STRIPE_SECRET_KEY</CodeInline> &{" "}
                  <CodeInline>STRIPE_PUBLIC_KEY</CodeInline> in your production
                  environment variables.
                </li>
                <li className="list-item">
                  In your Developers → Webhook → Add Endpoint. Set your domain +
                  /api/webhook/stripe (i.e{" "}
                  <CodeInline>example.com/api/webhook/stripe</CodeInline>).
                  Select <CodeInline>checkout.session.completed</CodeInline>{" "}
                  event (or more if needed). Copy the signing secret and add it
                  to <CodeInline>STRIPE_WEBHOOK_SECRET</CodeInline> in your
                  production environment variables.
                </li>
                <li className="list-item">
                  Optional: In Settings → Business → Bank accounts and
                  currencies, set a specific date of the month to receive your
                  payouts (I use the 10th of each month)
                </li>
                <li className="list-item">
                  Optional: In Settings → Business → Customer Emails, activate
                  emails for successful payments & refunds
                </li>
              </ul>
              <div className="divider"></div>
              <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
                  href="https://byedispute.com/?via=shipfast_guide&ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      ByeDispute
                    </p>
                    <p className="text-gray-300 drop-shadow">
                      Don&apos;t get banned from Stripe for 1 dispute.
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/byedispute.png"
                    alt="ByeDispute"
                    fill={true}
                  />
                </Link>
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-green-500/50 duration-100 hover:border-green-500"
                  href="https://zenvoice.io/?ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      ZenVoice
                    </p>
                    <p className="text-gray-300 drop-shadow">
                      Save money by not giving Stripe 0.4% per invoice.
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-green-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/zenvoice.png"
                    alt="ZenVoice"
                    fill={true}
                  />
                </Link>
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-red-500/50 duration-100 hover:border-red-500"
                  href="https://www.marvinbot.com/?ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Marvin
                    </p>
                    <p className="text-gray-300 drop-shadow">
                      Tired of filling in Stripe test cards?
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-red-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/marvin.png"
                    alt="Marvin"
                    fill={true}
                  />
                </Link>
              </div>
            </div>
          </>
        ),
      },
      {
        slug: "lemonsqueezy-payments",
        title: "Lemon Squeezy",
        href: "/js/guides/lemonsqueezy-payments",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "guides",
          "lemonsqueezy payments",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#mongodb-setup">MongoDB Setup</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#supabase-setup">Supabase Setup</Link>
                  </li>
                </ul>
              </div>
              <h2 id="mongodb-setup" className={styles.h2}>
                MongoDB Setup
              </h2>
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/iwahabshaikh"
                  >
                    Wahab Shaikh
                  </Link>{" "}
                  for{" "}
                  <Link
                    className="link link-primary"
                    href="https://wahabshaikh.notion.site/Payments-with-Lemon-Squeezy-in-ShipFast-96fbf8e9e621469eba26058e8ddd151b"
                  >
                    this guide
                  </Link>
                  .
                </p>
              </Callout>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">Install the package</li>
                <CodeBlock
                  lang="shell"
                  title="Terminal"
                >{`npm install @lemonsqueezy/lemonsqueezy.js`}</CodeBlock>
                <li className="list-item">Add the environment variables</li>
                <CodeBlock
                  lang="plaintext"
                  title=".env.local"
                >{`LEMONSQUEEZY_API_KEY=
LEMONSQUEEZY_STORE_ID=
LEMONSQUEEZY_SIGNING_SECRET=`}</CodeBlock>
                <ul className="mb-4 ml-6 list-inside list-disc space-y-6 leading-relaxed">
                  <li className="list-item">
                    Create a new API key from{" "}
                    <Link
                      className="link link-primary"
                      href="https://app.lemonsqueezy.com/settings/api"
                    >
                      Settings &gt; API
                    </Link>
                  </li>
                  <li className="list-item">
                    Find your store ID from{" "}
                    <Link
                      className="link link-primary"
                      href="https://app.lemonsqueezy.com/settings/stores"
                    >
                      Settings &gt; Stores
                    </Link>
                  </li>
                  <Callout type="info">
                    <p>Just copy the number, without the #</p>
                  </Callout>
                  <li className="list-item">
                    Generate a random string for the signing secret
                  </li>
                </ul>
                <li className="list-item">
                  Create a new product from{" "}
                  <Link
                    className="link link-primary"
                    href="https://app.lemonsqueezy.com/products"
                  >
                    Settings &gt; Products
                  </Link>
                  . Make sure to add a variant, even if you plan to have a
                  single price.
                </li>
                <callout type="info">
                  You can get the <CodeInline>variantId</CodeInline> by
                  selecting the variant and then copying the number from the
                  URL. It follows the convention:{" "}
                  <CodeInline>
                    https://app.lemonsqueezy.com/product/[productId]/variants/[variantId]
                  </CodeInline>
                  .
                </callout>
                <li className="list-item">Update your config</li>
                <DiffBlock
                  lang="javascript"
                  title="/config.js"
                  added={[2, 6, 9, 11, 28, 31, 33]}
                  removed={[1, 5, 8, 10, 27, 30, 32]}
                >{`stripe: {
lemonsqueezy: {
    plans: [
      {
        priceId:
        variantId:
          process.env.NODE_ENV === "development"
            ? "price_1Niyy5AxyNprDp7iZIqEyD2h"
            ? "123456"
            : "price_456",
            : "456789",
        name: "Starter",
        description: "Perfect for small projects",
        price: 79,
        priceAnchor: 99,
        features: [
          {
            name: "NextJS boilerplate",
          },
          { name: "User oauth" },
          { name: "Database" },
          { name: "Emails" },
        ],
      },
      {
        isFeatured: true,
        priceId:
        variantId:
          process.env.NODE_ENV === "development"
            ? "price_1Niyy5AxyNprDp7iZIqEyD2h"
            ? "123456"
            : "price_456",
            : "456789",
        name: "Advanced",
        description: "You need more power",
        price: 99,
        priceAnchor: 149,
        features: [
          {
            name: "NextJS boilerplate",
          },
          { name: "User oauth" },
          { name: "Database" },
          { name: "Emails" },
          { name: "1 year of updates" },
          { name: "24/7 support" },
        ],
      },
    ],
  },`}</DiffBlock>
                <li className="list-item">
                  Update your <CodeInline>/models/User.js</CodeInline> file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/models/User.js"
                  added={[26]}
                  removed={[20, 21, 22, 23, 25, 27, 28, 29, 30]}
                >{`import mongoose from "mongoose";
import toJSON from "./plugins/toJSON";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      private: true,
    },
    image: {
      type: String,
    },
    customerId: {
      type: String,
      validate(value) {
        return value.includes("cus_");
      },
    },
    priceId:
    variantId: {
      type: String,
      validate(value) {
        return value.includes("price_");
      },
    },
    hasAccess: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

userSchema.plugin(toJSON);

export default mongoose.models.User || mongoose.model("User", userSchema);`}</DiffBlock>
                <li className="list-item">
                  Update your <CodeInline>/components/Pricing.js</CodeInline>{" "}
                  file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/components/Pricing.js"
                  added={[18, 19, 89]}
                  removed={[16, 17, 88]}
                  start={15}
                >{`<div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8">
  {config.stripe.plans.map((plan) => (
    <div key={plan.priceId} className="relative w-full max-w-lg">
  {config.lemonsqueezy.plans.map((plan) => (
    <div key={plan.variantId} className="relative w-full max-w-lg">
      {plan.isFeatured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <span
            className={\`badge text-xs text-primary-content font-semibold border-0 bg-primary\`}
          >
                  POPULAR
                </span>
            </div>
      )}

            {plan.isFeatured && (
              <div
                className={\`absolute -inset-[1px] rounded-[9px] bg-primary z-10\`}
              ></div>
            )}

            <div className="relative flex flex-col h-full gap-5 lg:gap-8 z-10 bg-base-100 p-8 rounded-lg">
              <div className="flex justify-between items-center gap-4">
                <div>
                  <p className="text-lg lg:text-xl font-bold">{plan.name}</p>
                  {plan.description && (
                    <p className="text-base-content/80 mt-2">{plan.description}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                {plan.priceAnchor && (
                  <div className="flex flex-col justify-end mb-[4px] text-lg ">
                    <p className="relative">
                      <span className="absolute bg-base-content h-[1.5px] inset-x-0 top-[53%]"></span>
                      <span className="text-base-content/80">
                        \${plan.priceAnchor}
                      </span>
                    </p>
                  </div>
                )}
                <p className={\`text-5xl tracking-tight font-extrabold\`}>
                  \${plan.price}
                </p>
                <div className="flex flex-col justify-end mb-[4px]">
                  <p className="text-xs text-base-content/60 uppercase font-semibold">
                    USD
                  </p>
                </div>
              </div>
              {plan.features && (
                <ul className="space-y-2.5 leading-relaxed text-base flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-[18px] h-[18px] opacity-80 shrink-0"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>

                      <span>{feature.name} </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="space-y-2">
                <ButtonCheckout priceId={plan.priceId} />
                <ButtonCheckout variantId={plan.variantId} />

                <p className="flex items-center justify-center gap-2 text-sm text-center text-base-content/80 font-medium relative">
                  Pay once. Access forever.
                </p>
              </div>
            </div>
          </div>
  ))}
</div >; `}</DiffBlock>
                <li className="list-item">
                  Update your{" "}
                  <CodeInline>/components/ButtonCheckout.js</CodeInline> file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/components/ButtonCheckout.js"
                  added={[8, 22, 23, 24, 25, 26, 27, 28, 29]}
                  removed={[7, 15, 16, 17, 18, 19, 20, 21]}
                >{`"use client";

import { useState } from "react";
import apiClient from "@/libs/api";
import config from "@/config";

const ButtonCheckout = ({ priceId, mode = "payment" }) => {
const ButtonCheckout = ({ variantId }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);

    try {
	  const res = await apiClient.post("/stripe/create-checkout", {
        priceId,
        mode,
        successUrl: window.location.href,
        cancelUrl: window.location.href,
      });
      window.location.href = res.url;
      const { url } = await apiClient.post(
        "/lemonsqueezy/create-checkout",
        {
          variantId,
          redirectUrl: window.location.href,
        }
      );
      window.location.href = url;
    } catch (e) {
      console.error(e);
    }

    setIsLoading(false);
  };

  return (
    <button
      className="btn btn-primary btn-block group"
      onClick={() => handlePayment()}
    >
      {isLoading ? (
        <span className="loading loading-spinner loading-xs"></span>
      ) : (
        <svg
          className="w-5 h-5 fill-primary-content group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-200"
          viewBox="0 0 375 509"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M249.685 14.125C249.685 11.5046 248.913 8.94218 247.465 6.75675C246.017 4.57133 243.957 2.85951 241.542 1.83453C239.126 0.809546 236.463 0.516683 233.882 0.992419C231.301 1.46815 228.917 2.69147 227.028 4.50999L179.466 50.1812C108.664 118.158 48.8369 196.677 2.11373 282.944C0.964078 284.975 0.367442 287.272 0.38324 289.605C0.399039 291.938 1.02672 294.226 2.20377 296.241C3.38082 298.257 5.06616 299.929 7.09195 301.092C9.11775 302.255 11.4133 302.867 13.75 302.869H129.042V494.875C129.039 497.466 129.791 500.001 131.205 502.173C132.62 504.345 134.637 506.059 137.01 507.106C139.383 508.153 142.01 508.489 144.571 508.072C147.131 507.655 149.516 506.503 151.432 504.757L172.698 485.394C247.19 417.643 310.406 338.487 359.975 250.894L373.136 227.658C374.292 225.626 374.894 223.327 374.882 220.99C374.87 218.653 374.243 216.361 373.065 214.341C371.887 212.322 370.199 210.646 368.17 209.482C366.141 208.318 363.841 207.706 361.5 207.707H249.685V14.125Z" />
        </svg>
      )}
      Get {config?.appName}
    </button>
  );
};

export default ButtonCheckout;
`}</DiffBlock>
                <li className="list-item">
                  Update your{" "}
                  <CodeInline>/components/ButtonAccount.js</CodeInline> file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/components/ButtonAccount.js"
                  added={[23]}
                  removed={[20, 21, 22]}
                >{`/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Popover, Transition } from "@headlessui/react";
import { useSession, signOut } from "next-auth/react";
import apiClient from "@/libs/api";

const ButtonAccount = () => {
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };
  const handleBilling = async () => {
    setIsLoading(true);

    try {
      const { url } = await apiClient.post("/stripe/create-portal", {
        returnUrl: window.location.href,
      });
      const { url } = await apiClient.post("/lemonsqueezy/create-portal");

      window.location.href = url;
    } catch (e) {
      console.error(e);
    }

    setIsLoading(false);
  };

  // Don't show anything if not authenticated (we don't have any info about the user)
  if (status === "unauthenticated") return null;

  return (
    <Popover className="relative z-10">
      {({ open }) => (
        <>
          <Popover.Button className="btn">
            {session?.user?.image ? (
              <img
                src={session?.user?.image}
                alt={session?.user?.name || "Account"}
                className="w-6 h-6 rounded-full shrink-0"
                referrerPolicy="no-referrer"
                width={24}
                height={24}
              />
            ) : (
              <span className="w-6 h-6 bg-base-300 flex justify-center items-center rounded-full shrink-0">
                {session?.user?.name?.charAt(0) ||
                  session?.user?.email?.charAt(0)}
              </span>
            )}

            {session?.user?.name || "Account"}

            {isLoading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className={\`w-5 h-5 duration-200 opacity-50 \${
                    open ? "transform rotate-180 " : ""
                  }\`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </Popover.Button>
          <Transition
            enter="transition duration-100 ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-75 ease-out"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0"
          >
            <Popover.Panel className="absolute left-0 z-10 mt-3 w-screen max-w-[16rem] transform">
              <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-base-content ring-opacity-5 bg-base-100 p-1">
                <div className="space-y-0.5 text-sm">
                  <button
                    className="flex items-center gap-2 hover:bg-base-300 duration-200 py-1.5 px-4 w-full rounded-lg font-medium"
                    onClick={handleBilling}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2.5 4A1.5 1.5 0 001 5.5V6h18v-.5A1.5 1.5 0 0017.5 4h-15zM19 8.5H1v6A1.5 1.5 0 002.5 16h15a1.5 1.5 0 001.5-1.5v-6zM3 13.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zm4.75-.75a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Billing
                  </button>
                  <button
                    className="flex items-center gap-2 hover:bg-error/20 hover:text-error duration-200 py-1.5 px-4 w-full rounded-lg font-medium"
                    onClick={handleSignOut}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 4.25A2.25 2.25 0 015.25 2h5.5A2.25 2.25 0 0113 4.25v2a.75.75 0 01-1.5 0v-2a.75.75 0 00-.75-.75h-5.5a.75.75 0 00-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 00.75-.75v-2a.75.75 0 011.5 0v2A2.25 2.25 0 0110.75 18h-5.5A2.25 2.25 0 013 15.75V4.25z"
                        clipRule="evenodd"
                      />
                      <path
                        fillRule="evenodd"
                        d="M6 10a.75.75 0 01.75-.75h9.546l-1.048-.943a.75.75 0 111.004-1.114l2.5 2.25a.75.75 0 010 1.114l-2.5 2.25a.75.75 0 11-1.004-1.114l1.048-.943H6.75A.75.75 0 016 10z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
};

export default ButtonAccount;`}</DiffBlock>
                <li className="list-item">
                  Create a <CodeInline>/libs/lemonsqueezy.js</CodeInline> file
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/libs/lemonsqueezy.js"
                >{`import {
  createCheckout,
  getCustomer,
  lemonSqueezySetup,
} from "@lemonsqueezy/lemonsqueezy.js";

// This is used to create a Lemon Squeezy Checkout for one-time payments. It's usually triggered with the <ButtonCheckout /> component. Webhooks are used to update the user's state in the database.
export const createLemonSqueezyCheckout = async ({
  user,
  redirectUrl,
  variantId,
  discountCode,
}) => {
  try {
    lemonSqueezySetup({ apiKey: process.env.LEMONSQUEEZY_API_KEY });

    const storeId = process.env.LEMONSQUEEZY_STORE_ID;

    const newCheckout = {
      productOptions: {
        redirectUrl,
      },
      checkoutData: {
        discountCode,
        email: user?.email,
        name: user?.name,
        custom: {
          userId: user?._id.toString(),
        },
      },
    };

    const { data, error } = await createCheckout(
      storeId,
      variantId,
      newCheckout
    );

    if (error) {
      throw error;
    }

    return data.data.attributes.url;
  } catch (e) {
    console.error(e);
    return null;
  }
};

// This is used to create Customer Portal sessions, so users can manage their subscriptions (payment methods, cancel, etc..)
export const createCustomerPortal = async ({ customerId }) => {
  try {
    lemonSqueezySetup({ apiKey: process.env.LEMONSQUEEZY_API_KEY });

    const { data, error } = await getCustomer(customerId);

    if (error) {
      throw error;
    }

    return data.data.attributes.urls.customer_portal;
  } catch (error) {
    console.error(error);
    return null;
  }
};`}</CodeBlock>
                <li className="list-none">
                  Create an API route for creating a Checkout session
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/lemonsqueezy/create-checkout/route.js"
                >{`import { createLemonSqueezyCheckout } from "@/libs/lemonsqueezy";
import connectMongo from "@/libs/mongoose";
import { authOptions } from "@/libs/next-auth";
import User from "@/models/User";
import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";

// This function is used to create a Lemon Squuezy Checkout Session (one-time payment or subscription)
// It's called by the <ButtonCheckout /> component
// By default, it doesn't force users to be authenticated. But if they are, it will prefill the Checkout data with their email and/or credit card
export async function POST(req) {
  const body = await req.json();

  if (!body.variantId) {
    return NextResponse.json(
      { error: "Variant ID is required" },
      { status: 400 }
    );
  } else if (!body.redirectUrl) {
    return NextResponse.json(
      { error: "Redirect URL is required" },
      { status: 400 }
    );
  }

  try {
    const session = await getServerSession(authOptions);

    await connectMongo();

    const user = await User.findById(session?.user?.id);

    const { variantId, redirectUrl } = body;

    const checkoutURL = await createLemonSqueezyCheckout({
      variantId,
      redirectUrl,
      // If user is logged in, this will automatically prefill Checkout data like email and/or credit card for faster checkout
      user,
      // If you send coupons from the frontend, you can pass it here
      // discountCode: body.discountCode,
    });

    return NextResponse.json({ url: checkoutURL });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: e?.message }, { status: 500 });
  }
}
`}</CodeBlock>
                <li className="list-item">
                  Create an API route for creating a Customer Portal session
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/lemonsqueezy/create-portal/route.js"
                >{`import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/libs/next-auth";
import connectMongo from "@/libs/mongoose";
import User from "@/models/User";
import { createCustomerPortal } from "@/libs/lemonsqueezy";

export async function POST() {
  const session = await getServerSession(authOptions);

  if (session) {
    try {
      await connectMongo();

      const { id } = session.user;

      const user = await User.findById(id);

      if (!user?.customerId) {
        return NextResponse.json(
          {
            error:
              "You don't have a billing account yet. Make a purchase first.",
          },
          { status: 400 }
        );
      }

      const url = await createCustomerPortal({
        customerId: user.customerId,
      });

      return NextResponse.json({
        url,
      });
    } catch (e) {
      console.error(e);
      return NextResponse.json({ error: e?.message }, { status: 500 });
    }
  } else {
  // Not Signed in
  return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
}
`}</CodeBlock>
                <li className="list-item">
                  Add your webhook URL on{" "}
                  <Link
                    className="link link-primary"
                    href="https://app.lemonsqueezy.com/settings/webhooks"
                  >
                    Settings &gt; Webhooks
                  </Link>
                </li>
                <li className="list-item">
                  Create an API route for your Lemon Sqeeuzy webhook
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/webhook/lemonsqueezy/route.js"
                >{`import { NextResponse } from "next/server";
import { headers } from "next/headers";
import connectMongo from "@/libs/mongoose";
import crypto from "crypto";
import config from "@/config";
import User from "@/models/User";

// This is where we receive LemonSqueezy webhook events
// It used to update the user data, send emails, etc...
// By default, it'll store the user in the database
// See more: https://shipfa.st/docs/features/payments
export async function POST(req) {
  const secret = process.env.LEMONSQUEEZY_SIGNING_SECRET;
  if (!secret) {
    return new Response("LEMONSQUEEZY_SIGNING_SECRET is required.", {
      status: 400,
    });
  }

  await connectMongo();

  // Verify the signature
  const text = await req.text();

  const hmac = crypto.createHmac("sha256", secret);
  const digest = Buffer.from(hmac.update(text).digest("hex"), "utf8");
  const signature = Buffer.from(headers().get("x-signature"), "utf8");

  if (!crypto.timingSafeEqual(digest, signature)) {
    return new Response("Invalid signature.", {
      status: 400,
    });
  }

  // Get the payload
  const payload = JSON.parse(text);

  const eventName = payload.meta.event_name;
  const customerId = payload.data.attributes.customer_id.toString();

  try {
    switch (eventName) {
      case "order_created": {
        // ✅ Grant access to the product
        const userId = payload.meta?.custom_data?.userId;

        const email = payload.data.attributes.user_email;
        const name = payload.data.attributes.user_name;
        const variantId =
          payload.data.attributes.first_order_item.variant_id.toString();

        const plan = config.lemonsqueezy.plans.find(
          (p) => p.variantId === variantId
        );
        if (!plan) {
          throw new Error("Plan not found for variantId:", variantId);
        }

        let user;

        // Get or create the user. userId is normally pass in the checkout session (clientReferenceID) to identify the user when we get the webhook event
        if (userId) {
          user = await User.findById(userId);
        } else if (email) {
          user = await User.findOne({ email });

          if (!user) {
            user = await User.create({
              email,
              name,
            });

            await user.save();
          }
        } else {
          throw new Error("No user found");
        }

        // Update user data + Grant user access to your product. It's a boolean in the database, but could be a number of credits, etc...
        user.variantId = variantId;
        user.customerId = customerId;
        user.hasAccess = true;
        await user.save();

        // Extra: send email with user link, product page, etc...
        // try {
        //   await sendEmail(...);
        // } catch (e) {
        //   console.error("Email issue:" + e?.message);
        // }

        break;
      }

      case "subscription_cancelled": {
        // The customer subscription stopped
        // ❌ Revoke access to the product

        const user = await User.findOne({ customerId });

        // Revoke access to your product
        user.hasAccess = false;
        await user.save();

        break;
      }

      default:
      // Unhandled event type
    }
  } catch (e) {
    console.error("lemonsqueezy error: ", e.message);
  }

  return NextResponse.json({});
}
`}</CodeBlock>
              </ul>
              <h2 id="supabase-setup" className={styles.h2}>
                Supabase Setup
              </h2>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">Install the package</li>
                <CodeBlock
                  lang="shell"
                  title="Terminal"
                >{`npm install @lemonsqueezy/lemonsqueezy.js`}</CodeBlock>
                <li className="list-item">Add the environment variables</li>
                <CodeBlock
                  lang="plaintext"
                  title=".env.local"
                >{`LEMONSQUEEZY_API_KEY=
LEMONSQUEEZY_STORE_ID=
LEMONSQUEEZY_SIGNING_SECRET=`}</CodeBlock>
                <ul className="mb-4 ml-6 list-inside list-disc space-y-6 leading-relaxed">
                  <li className="list-item">
                    Create a new API key from{" "}
                    <Link
                      className="link link-primary"
                      href="https://app.lemonsqueezy.com/settings/api"
                    >
                      Settings &gt; API
                    </Link>
                  </li>
                  <li className="list-item">
                    Find your store ID from{" "}
                    <Link
                      className="link link-primary"
                      href="https://app.lemonsqueezy.com/settings/stores"
                    >
                      Settings &gt; Stores
                    </Link>
                  </li>
                  <Callout type="info">
                    <p>Just copy the number, without the #</p>
                  </Callout>
                  <li className="list-item">
                    Generate a random string for the signing secret
                  </li>
                </ul>
                <li className="list-item">
                  Create a new product from{" "}
                  <Link
                    className="link link-primary"
                    href="https://app.lemonsqueezy.com/products"
                  >
                    Settings &gt; Products
                  </Link>
                  . Make sure to add a variant, even if you plan to have a
                  single price.
                </li>
                <callout type="info">
                  You can get the <CodeInline>variantId</CodeInline> by
                  selecting the variant and then copying the number from the
                  URL. It follows the convention:{" "}
                  <CodeInline>
                    https://app.lemonsqueezy.com/product/[productId]/variants/[variantId]
                  </CodeInline>
                  .
                </callout>
                <li className="list-item">Update your config</li>
                <DiffBlock
                  lang="javascript"
                  title="/config.js"
                  added={[2, 6, 9, 11, 28, 31, 33]}
                  removed={[1, 5, 8, 10, 27, 30, 32]}
                >{`stripe: {
lemonsqueezy: {
    plans: [
      {
        priceId:
        variantId:
          process.env.NODE_ENV === "development"
            ? "price_1Niyy5AxyNprDp7iZIqEyD2h"
            ? "123456"
            : "price_456",
            : "456789",
        name: "Starter",
        description: "Perfect for small projects",
        price: 79,
        priceAnchor: 99,
        features: [
          {
            name: "NextJS boilerplate",
          },
          { name: "User oauth" },
          { name: "Database" },
          { name: "Emails" },
        ],
      },
      {
        isFeatured: true,
        priceId:
        variantId:
          process.env.NODE_ENV === "development"
            ? "price_1Niyy5AxyNprDp7iZIqEyD2h"
            ? "123456"
            : "price_456",
            : "456789",
        name: "Advanced",
        description: "You need more power",
        price: 99,
        priceAnchor: 149,
        features: [
          {
            name: "NextJS boilerplate",
          },
          { name: "User oauth" },
          { name: "Database" },
          { name: "Emails" },
          { name: "1 year of updates" },
          { name: "24/7 support" },
        ],
      },
    ],
  },`}</DiffBlock>
                <li className="list-item">
                  Update your <CodeInline>/components/Pricing.js</CodeInline>{" "}
                  file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/components/Pricing.js"
                  added={[18, 19, 89]}
                  removed={[16, 17, 88]}
                  start={15}
                >{`<div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8">
  {config.stripe.plans.map((plan) => (
    <div key={plan.priceId} className="relative w-full max-w-lg">
  {config.lemonsqueezy.plans.map((plan) => (
    <div key={plan.variantId} className="relative w-full max-w-lg">
      {plan.isFeatured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <span
            className={\`badge text-xs text-primary-content font-semibold border-0 bg-primary\`}
          >
                  POPULAR
                </span>
            </div>
      )}

            {plan.isFeatured && (
              <div
                className={\`absolute -inset-[1px] rounded-[9px] bg-primary z-10\`}
              ></div>
            )}

            <div className="relative flex flex-col h-full gap-5 lg:gap-8 z-10 bg-base-100 p-8 rounded-lg">
              <div className="flex justify-between items-center gap-4">
                <div>
                  <p className="text-lg lg:text-xl font-bold">{plan.name}</p>
                  {plan.description && (
                    <p className="text-base-content/80 mt-2">{plan.description}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                {plan.priceAnchor && (
                  <div className="flex flex-col justify-end mb-[4px] text-lg ">
                    <p className="relative">
                      <span className="absolute bg-base-content h-[1.5px] inset-x-0 top-[53%]"></span>
                      <span className="text-base-content/80">
                        \${plan.priceAnchor}
                      </span>
                    </p>
                  </div>
                )}
                <p className={\`text-5xl tracking-tight font-extrabold\`}>
                  \${plan.price}
                </p>
                <div className="flex flex-col justify-end mb-[4px]">
                  <p className="text-xs text-base-content/60 uppercase font-semibold">
                    USD
                  </p>
                </div>
              </div>
              {plan.features && (
                <ul className="space-y-2.5 leading-relaxed text-base flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-[18px] h-[18px] opacity-80 shrink-0"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>

                      <span>{feature.name} </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="space-y-2">
                <ButtonCheckout priceId={plan.priceId} />
                <ButtonCheckout variantId={plan.variantId} />

                <p className="flex items-center justify-center gap-2 text-sm text-center text-base-content/80 font-medium relative">
                  Pay once. Access forever.
                </p>
              </div>
            </div>
          </div>
  ))}
</div >; `}</DiffBlock>
                <li className="list-item">
                  Update your{" "}
                  <CodeInline>/components/ButtonCheckout.js</CodeInline> file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/components/ButtonCheckout.js"
                  added={[8, 22, 23, 24, 25, 26, 27, 28, 29]}
                  removed={[7, 15, 16, 17, 18, 19, 20, 21]}
                >{`"use client";

import { useState } from "react";
import apiClient from "@/libs/api";
import config from "@/config";

const ButtonCheckout = ({ priceId, mode = "payment" }) => {
const ButtonCheckout = ({ variantId }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);

    try {
	  const res = await apiClient.post("/stripe/create-checkout", {
        priceId,
        mode,
        successUrl: window.location.href,
        cancelUrl: window.location.href,
      });
      window.location.href = res.url;
      const { url } = await apiClient.post(
        "/lemonsqueezy/create-checkout",
        {
          variantId,
          redirectUrl: window.location.href,
        }
      );
      window.location.href = url;
    } catch (e) {
      console.error(e);
    }

    setIsLoading(false);
  };

  return (
    <button
      className="btn btn-primary btn-block group"
      onClick={() => handlePayment()}
    >
      {isLoading ? (
        <span className="loading loading-spinner loading-xs"></span>
      ) : (
        <svg
          className="w-5 h-5 fill-primary-content group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-200"
          viewBox="0 0 375 509"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M249.685 14.125C249.685 11.5046 248.913 8.94218 247.465 6.75675C246.017 4.57133 243.957 2.85951 241.542 1.83453C239.126 0.809546 236.463 0.516683 233.882 0.992419C231.301 1.46815 228.917 2.69147 227.028 4.50999L179.466 50.1812C108.664 118.158 48.8369 196.677 2.11373 282.944C0.964078 284.975 0.367442 287.272 0.38324 289.605C0.399039 291.938 1.02672 294.226 2.20377 296.241C3.38082 298.257 5.06616 299.929 7.09195 301.092C9.11775 302.255 11.4133 302.867 13.75 302.869H129.042V494.875C129.039 497.466 129.791 500.001 131.205 502.173C132.62 504.345 134.637 506.059 137.01 507.106C139.383 508.153 142.01 508.489 144.571 508.072C147.131 507.655 149.516 506.503 151.432 504.757L172.698 485.394C247.19 417.643 310.406 338.487 359.975 250.894L373.136 227.658C374.292 225.626 374.894 223.327 374.882 220.99C374.87 218.653 374.243 216.361 373.065 214.341C371.887 212.322 370.199 210.646 368.17 209.482C366.141 208.318 363.841 207.706 361.5 207.707H249.685V14.125Z" />
        </svg>
      )}
      Get {config?.appName}
    </button>
  );
};

export default ButtonCheckout;
`}</DiffBlock>
                <li className="list-item">
                  Update your{" "}
                  <CodeInline>/components/ButtonAccount.js</CodeInline> file
                </li>
                <DiffBlock
                  lang="javascript"
                  title="/components/ButtonAccount.js"
                  added={[42]}
                  removed={[39, 40, 41]}
                >{`/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { Popover, Transition } from "@headlessui/react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import apiClient from "@/libs/api";

// A button to show user some account actions
//  1. Billing: open a Stripe Customer Portal to manage their billing (cancel subscription, update payment method, etc.).
//     You have to manually activate the Customer Portal in your Stripe Dashboard (https://dashboard.stripe.com/test/settings/billing/portal)
//     This is only available if the customer has a customerId (they made a purchase previously)
//  2. Logout: sign out and go back to homepage
// See more at https://shipfa.st/docs/components/buttonAccount
const ButtonAccount = () => {
  const supabase = createClientComponentClient();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();

      setUser(data.user);
    };

    getUser();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const handleBilling = async () => {
    setIsLoading(true);

    try {
      const { url } = await apiClient.post("/stripe/create-portal", {
        returnUrl: window.location.href,
      });
      const { url } = await apiClient.post("/lemonsqueezy/create-portal");

      window.location.href = url;
    } catch (e) {
      console.error(e);
    }

    setIsLoading(false);
  };

  return (
    <Popover className="relative z-10">
      {({ open }) => (
        <>
          <Popover.Button className="btn">
            {user?.user_metadata?.avatar_url ? (
              <img
                src={user?.user_metadata?.avatar_url}
                alt={"Profile picture"}
                className="w-6 h-6 rounded-full shrink-0"
                referrerPolicy="no-referrer"
                width={24}
                height={24}
              />
            ) : (
              <span className="w-8 h-8 bg-base-100 flex justify-center items-center rounded-full shrink-0 capitalize">
                {user?.email?.charAt(0)}
              </span>
            )}

            {user?.user_metadata?.name ||
              user?.email?.split("@")[0] ||
              "Account"}

            {isLoading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className={\`w-5 h-5 duration-200 opacity-50 \${open ? "transform rotate-180 " : ""
                  }\`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </Popover.Button>
          <Transition
            enter="transition duration-100 ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-75 ease-out"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0"
          >
            <Popover.Panel className="absolute left-0 z-10 mt-3 w-screen max-w-[16rem] transform">
              <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-base-content ring-opacity-5 bg-base-100 p-1">
                <div className="space-y-0.5 text-sm">
                  <button
                    className="flex items-center gap-2 hover:bg-base-300 duration-200 py-1.5 px-4 w-full rounded-lg font-medium"
                    onClick={handleBilling}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2.5 4A1.5 1.5 0 001 5.5V6h18v-.5A1.5 1.5 0 0017.5 4h-15zM19 8.5H1v6A1.5 1.5 0 002.5 16h15a1.5 1.5 0 001.5-1.5v-6zM3 13.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zm4.75-.75a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Billing
                  </button>
                  <button
                    className="flex items-center gap-2 hover:bg-error/20 hover:text-error duration-200 py-1.5 px-4 w-full rounded-lg font-medium"
                    onClick={handleSignOut}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 4.25A2.25 2.25 0 015.25 2h5.5A2.25 2.25 0 0113 4.25v2a.75.75 0 01-1.5 0v-2a.75.75 0 00-.75-.75h-5.5a.75.75 0 00-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 00.75-.75v-2a.75.75 0 011.5 0v2A2.25 2.25 0 0110.75 18h-5.5A2.25 2.25 0 013 15.75V4.25z"
                        clipRule="evenodd"
                      />
                      <path
                        fillRule="evenodd"
                        d="M6 10a.75.75 0 01.75-.75h9.546l-1.048-.943a.75.75 0 111.004-1.114l2.5 2.25a.75.75 0 010 1.114l-2.5 2.25a.75.75 0 11-1.004-1.114l1.048-.943H6.75A.75.75 0 016 10z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
};

export default ButtonAccount;
`}</DiffBlock>
                <li className="list-item">
                  Create a <CodeInline>/libs/lemonsqueezy.js</CodeInline> file
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/libs/lemonsqueezy.js"
                >{`import {
    createCheckout,
    getCustomer,
    lemonSqueezySetup,
} from "@lemonsqueezy/lemonsqueezy.js";

// This is used to create a Lemon Squeezy Checkout for one-time payments. It's usually triggered with the <ButtonCheckout /> component. Webhooks are used to update the user's state in the database.
export const createLemonSqueezyCheckout = async ({
    user,
    redirectUrl,
    variantId,
    discountCode,
}) => {
    try {
        lemonSqueezySetup({ apiKey: process.env.LEMONSQUEEZY_API_KEY });

        const storeId = process.env.LEMONSQUEEZY_STORE_ID;

        const newCheckout = {
            productOptions: {
                redirectUrl,
            },
            checkoutData: {
                discountCode,
                email: user?.email,
                name: user?.name,
                custom: {
                    userId: user?.id.toString(),
                },
            },
        };

        const { data, error } = await createCheckout(
            storeId,
            variantId,
            newCheckout
        );

        if (error) {
            throw error;
        }

        return data.data.attributes.url;
    } catch (e) {
        console.error(e);
        return null;
    }
};

// This is used to create Customer Portal sessions, so users can manage their subscriptions (payment methods, cancel, etc..)
export const createCustomerPortal = async ({ customerId }) => {
    try {
        lemonSqueezySetup({ apiKey: process.env.LEMONSQUEEZY_API_KEY });

        const { data, error } = await getCustomer(customerId);

        if (error) {
            throw error;
        }

        return data.data.attributes.urls.customer_portal;
    } catch (error) {
        console.error(error);
        return null;
    }
};
`}</CodeBlock>
                <li className="list-none">
                  Create an API route for creating a Checkout session
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/lemonsqueezy/create-checkout/route.js"
                >{`import { createLemonSqueezyCheckout } from "@/libs/lemonsqueezy";
import { NextResponse } from "next/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function POST(req) {
    try {
        const cookieStore = cookies();
        const supabase = createRouteHandlerClient({ cookies: () => cookieStore });

        const {
            data: { session },
        } = await supabase.auth.getSession();

        // User who are not logged in can't make a purchase
        if (!session) {
            return NextResponse.json(
                { error: "You must be logged in to make a purchase." },
                { status: 401 }
            );
        }

        const body = await req.json();

        const { variantId, redirectUrl } = body;

        if (!variantId) {
            return NextResponse.json(
                { error: "Variant ID is required" },
                { status: 400 }
            );
        } else if (!redirectUrl) {
            return NextResponse.json(
                { error: "Redirect URL is required" },
                { status: 400 }
            );
        }

        // Search for a profile with unique ID equals to the user session ID (in table called 'profiles')
        const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", session?.user?.id)
            .single();

        // If no profile found, create one. This is used to store the Stripe customer ID
        if (!data) {
            await supabase.from("profiles").insert([
                {
                    id: session.user.id,
                    variant_id: body.variantId,
                    email: session?.user?.email,
                },
            ]);
        }

        const checkoutURL = await createLemonSqueezyCheckout({
            variantId,
            redirectUrl,
            // If user is logged in, this will automatically prefill Checkout data like email and/or credit card for faster checkout
            user: data
            // If you send coupons from the frontend, you can pass it here
            // discountCode: body.discountCode,
        });

        return NextResponse.json({ url: checkoutURL });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: e?.message }, { status: 500 });
    }
}
`}</CodeBlock>
                <li className="list-item">
                  Create an API route for creating a Customer Portal session
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/lemonsqueezy/create-portal/route.js"
                >{`import { NextResponse } from "next/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { createCustomerPortal } from "@/libs/lemonsqueezy";

export async function POST() {
    try {
        const cookieStore = cookies();
        const supabase = createRouteHandlerClient({ cookies: () => cookieStore });

        const {
            data: { session },
        } = await supabase.auth.getSession();

        // User who are not logged in can't make a purchase
        if (!session) {
            return NextResponse.json(
                { error: "You must be logged in to view billing information." },
                { status: 401 }
            );
        }

        const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", session?.user?.id)
            .single();

        if (!data?.customer_id) {
            return NextResponse.json(
                {
                    error: "You don't have a billing account yet. Make a purchase first.",
                },
                { status: 400 }
            );
        }

        const url = await createCustomerPortal({
            customerId: data.customer_id,
        });

        return NextResponse.json({
            url,
        });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: e?.message }, { status: 500 });
    }
}
`}</CodeBlock>
                <li className="list-item">
                  Add your webhook URL on{" "}
                  <Link
                    className="link link-primary"
                    href="https://app.lemonsqueezy.com/settings/webhooks"
                  >
                    Settings &gt; Webhooks
                  </Link>
                </li>
                <li className="list-item">
                  Create an API route for your Lemon Sqeeuzy webhook
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/api/webhook/lemonsqueezy/route.js"
                >{`import { NextResponse } from "next/server";
import { headers } from "next/headers";
import crypto from "crypto";
import { SupabaseClient } from "@supabase/supabase-js";
import configFile from "@/config";

// This is where we receive LemonSqueezy webhook events
// It used to update the user data, send emails, etc...
// By default, it'll store the user in the database
// See more: https://shipfa.st/docs/features/payments
export async function POST(req) {
    const secret = process.env.LEMONSQUEEZY_SIGNING_SECRET;
    if (!secret) {
        return new Response("LEMONSQUEEZY_SIGNING_SECRET is required.", {
            status: 400,
        });
    }

    // Verify the signature
    const text = await req.text();

    const hmac = crypto.createHmac("sha256", secret);
    const digest = Buffer.from(hmac.update(text).digest("hex"), "utf8");
    const signature = Buffer.from(headers().get("x-signature"), "utf8");

    if (!crypto.timingSafeEqual(digest, signature)) {
        return new Response("Invalid signature.", {
            status: 400,
        });
    }

    // Get the payload
    const payload = JSON.parse(text);

    const eventName = payload.meta.event_name;
    const customerId = payload.data.attributes.customer_id.toString();

    // Create a private supabase client using the secret service_role API key
    const supabase = new SupabaseClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    try {
        switch (eventName) {
            case "order_created": {
                // First payment is successful and a subscription is created (if mode was set to "subscription" in ButtonCheckout)
                // ✅ Grant access to the product
                const userId = payload.meta?.custom_data?.userId;

                const email = payload.data.attributes.user_email;
                const name = payload.data.attributes.user_name;
                const variantId =
                    payload.data.attributes.first_order_item.variant_id.toString();

                const plan = configFile.lemonsqueezy.plans.find(
                    (p) => p.variantId === variantId
                );
                if (!plan) {
                    throw new Error("Plan not found for variantId:", variantId);
                }

                // Update the profile where id equals the userId (in table called 'profiles') and update the customer_id, price_id, and has_access (provisioning)
                await supabase
                    .from("profiles")
                    .update({
                        name: name,
                        email: email,
                        customer_id: customerId,
                        variant_id: variantId,
                        has_access: true,
                    })
                    .eq("id", userId);

                // Extra: send email with user link, product page, etc...
                // try {
                //   await sendEmail({to: ...});
                // } catch (e) {
                //   console.error("Email issue:" + e?.message);
                // }

                break;
            }

            case "subscription_cancelled": {
                // The customer subscription stopped
                // ❌ Revoke access to the product


                await supabase
                    .from("profiles")
                    .update({ has_access: false })
                    .eq("customer_id", customerId);

                break;
            }

            default:
            // Unhandled event type
        }
    } catch (e) {
        console.error("lemonsqueezy error: ", e.message);
    }

    return NextResponse.json({});
}
`}</CodeBlock>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "customer-support",
        title: "Customer Support",
        href: "/js/guides/customer-support",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "guides",
          "customer support",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                ShipFast uses Crisp for the support button if it has been setup
                else it defaults to using the support email in{" "}
                <CodeInline>/config.js</CodeInline>.
              </p>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a{" "}
                  <Link
                    className="link link-primary"
                    href="https://crisp.chat/en/"
                  >
                    Crisp account
                  </Link>
                </li>
                <li className="list-item">
                  Create a new website and copy the website ID. You can find it
                  in the Integrations menu, in the HTML option. It’s called{" "}
                  <CodeInline>CRISP_WEBSITE_ID</CodeInline>.
                </li>
                <li className="list-item">
                  Paste your Crisp website ID in{" "}
                  <CodeInline>crisp.id</CodeInline> in the{" "}
                  <CodeInline>/config.js</CodeInline> file.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "error-handling",
        title: "Error Handling",
        href: "/js/guides/error-handling",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "error handling", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                JavaScript errors are handled gracefully in the{" "}
                <CodeInline>/app/error.js</CodeInline> high-level component.
                Error 404 (not found) is handled gracefully in the{" "}
                <CodeInline>/app/not-found.js</CodeInline> high-level component.
              </p>
              <p className="font-medium text-base-content">
                When an error occurs, a beautiful page is shown and users can
                reach out to support through the{" "}
                <CodeInline>{`<ButtonSupport />`}</CodeInline> component.
              </p>
              <p className="font-medium text-base-content">
                By default, it will open the Crisp customer chat (if{" "}
                <CodeInline>crisp.id</CodeInline> is present in{" "}
                <CodeInline>/config.js</CodeInline>). Here&apos;s the{" "}
                <Link
                  className="link link-primary"
                  href="https://shipfast.guide/js/guides/customer-support"
                >
                  tutorial to set up Crisp
                </Link>
                .
              </p>
              <p className="font-medium text-base-content">
                If <CodeInline>crisp.id</CodeInline> is not setup in the{" "}
                <CodeInline>/config.js</CodeInline> file, it will open the
                user&apos;s mail client (<CodeInline>mailto:</CodeInline>) and
                let the them send an email to your support email (
                <CodeInline>mailgun.supportEmail</CodeInline> in{" "}
                <CodeInline>/config.js</CodeInline>)
              </p>
            </div>
          </>
        ),
      },
      {
        slug: "analytics",
        title: "Analytics",
        href: "/js/guides/analytics",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "analytics", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#plausible">Plausible</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#simple-analytics">Simple Analytics</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#fathom-analytics">Fathom Analytics</Link>
                  </li>
                </ul>
              </div>
              <h2 id="plausible" className={styles.h2}>
                Plausible
              </h2>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new site on{" "}
                  <Link
                    className="link link-primary"
                    href="https://plausible.io/"
                  >
                    Plausible
                  </Link>
                </li>
                <li className="list-item">
                  Plausible script is already added in the main{" "}
                  <CodeInline>/app/layout.js</CodeInline> file.
                </li>
                <CodeBlock lang="javascript" title="/app/layout.js">{`<head>
  <PlausibleProvider domain={config.domainName} />
</head>`}</CodeBlock>
                <li className="list-item">
                  You have to set <CodeInline>domainName</CodeInline> in the{" "}
                  <CodeInline>/config.js</CodeInline> file.
                </li>
              </ul>
              <p className="font-medium text-base-content">
                Props:{" "}
                <Link
                  className="link link-primary"
                  href="https://www.npmjs.com/package/next-plausible#plausibleprovider-props"
                >
                  https://www.npmjs.com/package/next-plausible#plausibleprovider-props
                </Link>
              </p>
              <h2 id="simple-analytics" className={styles.h2}>
                Simple Analytics
              </h2>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new site on{" "}
                  <Link
                    className="link link-primary"
                    href="https://www.simpleanalytics.com/?referral=soyab"
                  >
                    Simple Analytics
                  </Link>{" "}
                  (You can get 1 month free if you accept it)
                </li>
                <li className="list-item">
                  Remove the Plausible script and add this after the{" "}
                  <CodeInline>&lt;body&gt;</CodeInline> tag in the{" "}
                  <CodeInline>/app/layout.js</CodeInline> file.
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/layout.js"
                >{`<Script src="https://scripts.simpleanalyticscdn.com/latest.js" />`}</CodeBlock>
              </ul>
              <p className="font-medium text-base-content">
                Docs:{" "}
                <Link
                  className="link link-primary"
                  href="https://docs.simpleanalytics.com/"
                >
                  https://docs.simpleanalytics.com/
                </Link>
              </p>
              <h2 id="fathom-analytics" className={styles.h2}>
                Fathom Analytics
              </h2>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Create a new site on{" "}
                  <Link
                    className="link link-primary"
                    href="https://usefathom.com/ref/DKBOJB"
                  >
                    Fathom Analytics
                  </Link>{" "}
                  (Get $10 when you sign up with this link)
                </li>
                <li className="list-item">Install fathom-client</li>
                <CodeBlock
                  lang="shell"
                  title="Terminal"
                >{`npm i fathom-client`}</CodeBlock>
                <li className="list-item">
                  Create a Fathom component{" "}
                  <CodeInline>/components/Fathom.js</CodeInline>
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/components/Fathom.js"
                >{`"use client";

import { load, trackPageview } from "fathom-client";
import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

function TrackPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Load the Fathom script on mount
  useEffect(() => {
    load("MY_FATHOM_ID", {
      auto: false,
    });
  }, []);

  // Record a pageview when route changes
  useEffect(() => {
    if (!pathname) return;

    trackPageview({
      url: pathname + searchParams.toString(),
      referrer: document.referrer,
    });
  }, [pathname, searchParams]);

  return null;
}

export default function Fathom() {
  return (
    <Suspense fallback={null}>
      <TrackPageView />
    </Suspense>
  );
}`}</CodeBlock>
                <li className="list-item">
                  Then use the component in the main{" "}
                  <CodeInline>/app/layout.js</CodeInline> file replacing the
                  Plausible script:
                </li>
                <CodeBlock
                  lang="javascript"
                  title="/app/layout.js"
                >{`<Fathom />`}</CodeBlock>
              </ul>
              <p className="font-medium text-base-content">
                Docs:{" "}
                <Link
                  className="link link-primary"
                  href="https://usefathom.com/docs"
                >
                  https://usefathom.com/docs
                </Link>
              </p>
            </div>
          </>
        ),
      },
    ],
  },
  {
    slug: "components",
    title: "Components",
    href: "/js/components",
    icon: "Blocks",
    edited: "2024-05-27",
    keywords: ["shipfast guide", "components", "javascript"],
    content: (
      <>
        <div className="space-y-8 leading-relaxed">
          <p className="font-medium text-base-content">
            Components are the building blocks of your website. They help you
            create a consistent and user-friendly experience for your visitors.
          </p>
        </div>
      </>
    ),
    sub: [
      {
        slug: "header",
        title: "Header",
        href: "/js/components/header",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "header", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A responsive header with your logo (left), links (center) and a
                CTA (right). Links and CTA are hidden on mobile and accessible
                with a burger menu. Add your own logo in the{" "}
                <CodeInline>/app</CodeInline> folder. Make sure to match the
                file name in the <CodeInline>{`<Header />`}</CodeInline>{" "}
                component (currently <CodeInline>icon.png</CodeInline>).
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/header-component-desktop.png"
                alt="Header Component Desktop"
                width={1000}
                height={500}
              />
              <Image
                className="my-8 rounded-lg"
                src="/header-component-mobile-closed.png"
                alt="Header Component Mobile Closed"
                width={1000}
                height={500}
              />
              <Image
                className="my-8 rounded-lg"
                src="/header-component-mobile-open.png"
                alt="Header Component Mobile Open"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import { Suspense } from "react";
import Header from "@/components/Header";

export default function Home() {
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      <main>
        ...
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Unless you&apos;re Nike or Apple, visitors have no idea who
                  you are. Keep your brand name small.
                </li>
                <li className="list-item">
                  Try to always have a Pricing link in your header. No matter
                  what you sell, people will look for it.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "hero",
        title: "Hero",
        href: "/js/components/hero",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "hero", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A beautiful hero section with a title, a supporting headline,
                image, social proof and CTA.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/hero-component.png"
                alt="Hero Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  {`Your <h1> should answer this question in less than 10 words: "Why should a random visitor stay on your site for more than 10 seconds?". Write about the pain it's relieving, the problem it's solving, or the pleasure it's giving.`}
                </li>
                <li className="list-item">
                  The supporting headline explain how you deliver what your
                  promise in the title.
                </li>
                <li className="list-item">
                  Your CTA should start with a verb (i.e. Get, Discover, Learn,
                  etc.)
                </li>
                <li className="list-item">
                  Social proof = trust = more conversions. Offer the product to
                  a few people for free in exchange for a genuine testimonial.
                </li>
                <li className="list-item">
                  The image is a like YouTube thumbnail. It should be super easy
                  to understand what your product does just by looking at it.
                </li>
                <li className="list-item">
                  The <CodeInline>{`<Problem />`}</CodeInline> section should
                  follow this Hero section.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "problem",
        title: "Problem",
        href: "/js/components/problem",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "problem", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                Your startup fixes a problem for customers. But what happens if
                they don&apos;t buy your product?
              </p>
              <p className="font-medium text-base-content">
                This section explains the consequences of not taking care of the
                problem your startup promises to fix.
              </p>
              <p className="font-medium text-base-content">
                It goes under your Hero section, and above your Features
                section. A crucial, yet overlooked, component for a landing page
                that sells.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/problem-component.png"
                alt="Problem Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Problem from "@/components/Problem";

export default function Home() {
  return (
    <>
      <main>
        <Problem />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Your <CodeInline>{`<Hero />`}</CodeInline> section should make
                  a promise to the customer: &quot;Our product helps you solve
                  problem XYZ&quot;.
                </li>
                <li className="list-item">
                  This Problem section explains what happens to the customer if
                  the problem isn&apos;t solved.
                </li>
                <li className="list-item">
                  The copy should NEVER mention your product. Instead, it should
                  dig the emotional outcome of not fixing a problem.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "withwithout",
        title: "WithWithout",
        href: "/js/components/withwithout",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "withwithout", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                This section explains how your product is better than
                competitors.
              </p>
              <p className="font-medium text-base-content">
                It is useful if you are in a competitive market and challenge
                the status quo. Make sure to mention the name of your
                competitors for customers to understand the context.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/withwithout-component.png"
                alt="WithWithout Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import WithWithout from "@/components/WithWithout";

export default function Home() {
  return (
    <>
      <main>
        <WithWithout />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Match each line of the &apos;With&apos; column with the
                  &apos;Without&apos; column.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "features-listicle",
        title: "Features Listicle",
        href: "/js/components/features-listicle",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "features listicle",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A list of features with icon, title, description. Click on a
                feature to display its description. Features are automatically
                being swapped every 5 seconds (optional). Good to use when
                multiples features are available in your app.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/features-listicle-component.png"
                alt="Features Listicle Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import FeaturesListicle from "@/components/FeaturesListicle";

export default function Home() {
  return (
    <>
      <main>
        <FeaturesListicle />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  {`Your <h2> should remind visitors about the value of your product. Why do they need it?`}
                </li>
                <li className="list-item">
                  The supporting headline should explain how your product
                  delivers what you promise in the headline
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "features-accordion",
        title: "Features Accordion",
        href: "/js/components/features-accordion",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "features accordion",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A component to display 2 to 5 features in an accordion. By
                default, the first feature is selected. When a feature is
                clicked, the others are closed.
              </p>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  The text is clickable and displays the feature description
                  when clicked.
                </li>
                <li className="list-item">
                  The media could be a video or an image (or nothing). Videos
                  are set to auto play for the best UX.
                </li>
              </ul>
              <Image
                className="my-8 rounded-lg"
                src="/features-accordion-component.png"
                alt="Features Accordion Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import FeaturesAccordion from "@/components/FeaturesAccordion";

export default function Home() {
  return (
    <>
      <main>
        <FeaturesAccordion />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Keep the title short and simple (less than 5 words).
                </li>
                <li className="list-item">
                  You can create a video feature using{" "}
                  <Link href="http://screen.studio/@m7pRK" target="_blank">
                    Screen Studio
                  </Link>{" "}
                  (Mac only).
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "features-grid",
        title: "Features Grid",
        href: "/js/components/features-grid",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "features grid",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A component to display features with interactive demos in a
                responsive grids layout. Each feature has a title, a short
                description, and an interactive demo.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/features-grid-component.png"
                alt="Features Grid Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import FeaturesGrid from "@/components/FeaturesGrid";

export default function Home() {
  return (
    <>
      <main>
        <FeaturesGrid />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Keep the title short and simple (less than 5 words).
                </li>
                <li className="list-item">
                  Each feature card can take up to 3 columns of width.
                </li>
                <li className="list-item">
                  The interactive demo should be a simple, yet powerful example
                  of the feature.
                </li>
                <li className="list-item">
                  You can also display a video or an image instead of an
                  interactive demo.
                </li>
                <li className="list-item">
                  You can create a video feature using{" "}
                  <Link href="http://screen.studio/@m7pRK" target="_blank">
                    Screen Studio
                  </Link>{" "}
                  (Mac only).
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "cta",
        title: "CTA",
        href: "/js/components/cta",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "cta", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A screen-size CTA section with a title, a supporting headline,
                background image, and CTA.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/cta-component.png"
                alt="CTA Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <main>
        <CTA />
      </main>
    </>
  );
}
`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  The headline should highlight the value your product/service
                  provides. Why should a random user signup? What pain are you
                  relieving?
                </li>
                <li className="list-item">
                  Your CTA should start with a verb (i.e. Get, Discover, Learn,
                  etc.)
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "pricing",
        title: "Pricing",
        href: "/js/components/pricing",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "pricing", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A pricing section with ability to feature a plan. Just add a
                plan to your <CodeInline>/config.js</CodeInline> file to show
                more.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/pricing-component.png"
                alt="Pricing Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <>
      <main>
        <Pricing />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Good, Better, Best is a good pricing strategy. Read more{" "}
                  <Link
                    className="link link-primary"
                    href="https://hbr.org/2018/09/the-good-better-best-approach-to-pricing"
                  >
                    here
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "blog",
        title: "Blog",
        href: "/js/components/blog",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "blog", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                Create an entire blog with a few clicks.
              </p>
              <h3 id="examples" className={styles.h3}>
                Examples
              </h3>
              <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
                  href="https://byedispute.com/blog?via=shipfast_guide&ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      ByeDispute Blog
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/byedispute.png"
                    alt="ByeDispute"
                    fill={true}
                  />
                </Link>
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-purple-500/50 duration-100 hover:border-purple-500"
                  href="https://www.saylo.io/blog?aff=m7pRK&ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Saylo Blog
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/saylo.png"
                    alt="Saylo"
                    fill={true}
                  />
                </Link>
              </div>
              <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
                <li className="list-item">
                  <span className="font-bold">Pre-generated pages:</span> The{" "}
                  <CodeInline>/blog</CodeInline> folder contains all the pages
                  to make a professional blog. Authors, categories, articles,
                  etc. are all pre-generated and linking are done automatically.
                </li>
                <li className="list-item">
                  <span className="font-bold">Centralized content:</span> The{" "}
                  <CodeInline>/blog/_assets/content.js</CodeInline> file
                  contains all the blog content (articles, authors, etc.).
                  It&apos;s super easy to add/edit content.
                </li>
                <li className="list-item">
                  <span className="font-bold">Beautiful components:</span> The
                  blog comes with 5 handy components like{" "}
                  <CodeInline>{`<Avatar />`}</CodeInline> &{" "}
                  <CodeInline>{`<CardArticle />`}</CodeInline> to make your life
                  easier.
                </li>
                <li className="list-item">
                  <span className="font-bold">SEO-optimized:</span> The blog
                  gets the best SEO practices out of the box. itemProp, schema
                  markup, meta tags, etc. are all set up for you. Google
                  Lighthouse score is close to 100/100.
                </li>
                <li className="list-item">
                  <span className="font-bold">Custom design:</span> The blog has
                  pre-made classes to customize the design to your liking.
                  It&apos;s also fully responsive and comes with 20+ themes.
                </li>
              </ul>
              <Image
                className="my-8 rounded-lg"
                src="/blog-component.png"
                alt="Blog Component"
                width={1000}
                height={500}
              />
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Submit your new articles to{" "}
                  <Link
                    className="link link-primary"
                    href="https://search.google.com/search-console"
                  >
                    Google Search Console
                  </Link>{" "}
                  to get indexed faster.
                </li>
                <li className="list-item">
                  Run a Google Lighthouse test on your articles to see how well
                  they&apos;re optimized for SEO.
                </li>
                <li className="list-item">
                  All the blog content lies in the{" "}
                  <CodeInline>/app/blog</CodeInline> folder to avoid cluttering
                  your project. Remove it if you don&apos;t need it.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "faq",
        title: "FAQ",
        href: "/js/components/faq",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "faq", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A list of questions/answers to answer the most commonly asked
                questions.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/faq-component.png"
                alt="FAQ Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <main>
        <FAQ />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Try to cover potential objections your visitors might have.
                  For instance, if you&apos;re selling a course, you might want
                  to add a question about the refund policy.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "testimonial-small",
        title: "Testimonial Small",
        href: "/js/components/testimonial-small",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "testimonial small",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A beautiful & detailed testimonial to show love from your
                customer.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/testimonial-small-component.png"
                alt="Testimonial Small Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Testimonial1Small from "@/components/Testimonial1Small";

export default function Home() {
  return (
    <>
      <main>
        <Testimonial1Small />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask
                  how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid
                  clutter.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "testimonial-single",
        title: "Testimonial Single",
        href: "/js/components/testimonial-single",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "testimonial single",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A beautiful & detailed testimonial to show love from your
                customer.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/testimonial-single-component.png"
                alt="Testimonial Single Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Testimonial from "@/components/Testimonials1";

export default function Home() {
  return (
    <>
      <main>
        <Testimonial />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask
                  how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid
                  clutter.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "testimonial-triple",
        title: "Testimonial Triple",
        href: "/js/components/testimonial-triple",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "testimonial triple",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                3 simple testimonials to show love from your customers.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/testimonial-triple-component.png"
                alt="Testimonial Triple Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Testimonials3 from "@/components/Testimonials3";

export default function Home() {
  return (
    <>
      <main>
        <Testimonials3 />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask
                  how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid
                  clutter.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "testimonial-grid",
        title: "Testimonial Grid",
        href: "/js/components/testimonial-grid",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "testimonial grid",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                11 simple testimonials to show a lot of love from your
                customers. It supports videos to build even more trust with your
                users.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/testimonial-grid-component.png"
                alt="Testimonial Grid Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Testimonials11 from "@/components/Testimonials11";

export default function Home() {
  return (
    <>
      <main>
        <Testimonials11 />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask
                  how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid
                  clutter.
                </li>
                <li className="list-item">
                  2 or 3 video testimonials work like a charm.
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "testimonial-avatar",
        title: "Testimonial Avatar",
        href: "/js/components/testimonial-avatar",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "testimonial avatar",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A small testimonial showcase 5 pictures of your customers and a
                rating.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/testimonial-avatar-component.png"
                alt="Testimonial Avatar Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Hero.js"
              >{`import TestimonialsAvatars from "./TestimonialsAvatars";

const Hero = () => {
  return (
    <>
      <section>
	      ...
        <TestimonialsAvatars />
        ...
      </section>
    </>
  );
};

export default Hero;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "footer",
        title: "Footer",
        href: "/js/components/footer",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "footer", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A simpler Footer with a logo, slogan and links.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/footer-component.png"
                alt="Footer Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
	    <main>
		    ...
      </main>
      <Footer />
    </>
  );
}`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "button-lead",
        title: "Button Lead",
        href: "/js/components/button-lead",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "button lead", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                Collect emails and automatically save them in the database.
                Perfect for a waitlist (if your product isn&apos;t ready yet) or
                a lead generation popup.
              </p>
              <p className="font-medium text-base-content">
                It calls the <CodeInline>/api/lead/route.js</CodeInline> API
                route to store the lead in the database.
              </p>
              <Callout type="warning">
                A{" "}
                <Link className="link link-primary" href="/js/guides/database">
                  database
                </Link>{" "}
                is required to use this component.
              </Callout>
              <Image
                className="my-8 rounded-lg"
                src="/button-lead-component.png"
                alt="Button Lead Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Hero.js"
              >{`import ButtonLead from "./ButtonLead";

const Hero = () => {
  return (
    <>
      <section>
        ...
        <ButtonLead />
        ...
      </section>
    </>
  );
};

export default Hero;`}</CodeBlock>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  You can export the leads automatically using{" "}
                  <Link
                    className="link link-primary"
                    href="http://pipedream.com/?via=soyab"
                  >
                    Pipedream
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        slug: "button-checkout",
        title: "Button Checkout",
        href: "/js/components/button-checkout",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "button checkout",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                Opens a Stripe Checkout session. Perfect for a one-time payment
                or a subscription.
              </p>
              <p className="font-medium text-base-content">
                Set <CodeInline>mode=&quot;payment&quot;</CodeInline> for
                one-time payments or{" "}
                <CodeInline>mode=&quot;subscription&quot;</CodeInline> for
                recurring payments like a monthly/yearly membership.
              </p>
              <p className="font-medium text-base-content">
                By default the user must be logged in to checkout to prevent
                potential disputes like a fraudulent payment with a fake email.
                You can change that in the{" "}
                <CodeInline>/api/stripe/create-checkout/route.js</CodeInline>{" "}
                API route
              </p>
              <p className="font-medium text-base-content">
                This component is used to create{" "}
                <Link
                  className="link link-primary"
                  href="/js/guides/stripe-payments"
                >
                  Stripe
                </Link>{" "}
                or{" "}
                <Link
                  className="link link-primary"
                  href="/js/guides/lemon-squeezy-payments"
                >
                  Lemon Squeezy
                </Link>{" "}
                subscriptions and one-time payments.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/button-checkout-component.png"
                alt="Button Checkout Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Pricing.js"
              >{`import ButtonCheckout from "./ButtonCheckout";

const Pricing = () => {
  return (
    <>
      <section>
	      ...
        <ButtonCheckout priceId={plan.priceId} />
        ...
      </section>
    </>
  );
};

export default Pricing;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "button-sign-in",
        title: "Button Sign In",
        href: "/js/components/button-sign-in",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "button sign in",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A simple button to sign-in/sign-up users with our providers
                (Google & Magic Links).
              </p>
              <p className="font-medium text-base-content">
                It automatically redirects user to{" "}
                <CodeInline>callbackUrl</CodeInline> (
                <CodeInline>config.auth.callbackUrl</CodeInline>) after login,
                which is normally a private page for users to manage their
                accounts.
              </p>
              <p className="font-medium text-base-content">
                If the user is already logged in, it will show their profile
                picture & redirect them to <CodeInline>callbackUrl</CodeInline>{" "}
                immediately.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/button-sign-in-component.png"
                alt="Button Sign In Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Hero.js"
              >{`import ButtonSignin from "./ButtonSignin";

const Hero = () => {
  return (
    <>
      <section>
	      ...
        <ButtonSignin />
        ...
      </section>
    </>
  );
};

export default Hero;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "button-account",
        title: "Button Account",
        href: "/js/components/button-account",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "button account",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A button with a dropdown menu to manage user account:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  <span className="font-bold">Billing:</span> Open a Stripe
                  Customer Portal to manage their billing (cancel subscription,
                  update payment method, etc.). You have to manually activate
                  the Customer Portal in your{" "}
                  <Link href="https://dashboard.stripe.com/test/settings/billing/portal">
                    Stripe Dashboard
                  </Link>
                  . This is only available if the customer has a{" "}
                  <CodeInline>customerId</CodeInline> (they made a purchase
                  previously).
                </li>
                <li className="list-item">
                  <span className="font-bold">Logout:</span> sign out the user
                  and go back to the homepage
                </li>
              </ul>
              <p className="font-medium text-base-content">
                It&apos;s automatically hidden if the user is not logged in.
                This component is used to handle{" "}
                <Link
                  className="link link-primary"
                  href="/js/guides/stripe-payments"
                >
                  Stripe
                </Link>{" "}
                or{" "}
                <Link
                  className="link link-primary"
                  href="/js/guides/lemon-squeezy-payments"
                >
                  Lemon Squeezy
                </Link>{" "}
                subscriptions and one-time payments.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/button-account-component.png"
                alt="Button Account Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/dashboard/page.js"
              >{`import ButtonAccount from "@/components/ButtonAccount";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  return (
    <main>
      <section>
	      ...
        <ButtonAccount />
        ...
      </section>
    </main>
  );
}`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "button-gradient",
        title: "Button Gradient",
        href: "/js/components/button-gradient",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "button gradient",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A beautiful button with an animated gradient background. Perfect
                for AI tools!
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/button-gradient-component.png"
                alt="Button Gradient Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Hero.js"
              >{`import ButtonGradient from "./ButtonGradient";

const Hero = () => {
  return (
    <>
      <section>
        ...
        <ButtonGradient />
        ...
      </section>
    </>
  );
};

export default Hero;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "button-popover",
        title: "Button Popover",
        href: "/js/components/button-popover",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "button popover",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                An animated button that pops over a menu. Use it when the user
                interface is getting crowded.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/button-popover-component.png"
                alt="Button Popover Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/app/dashboard/page.js"
              >{`import ButtonPopover from "@/components/ButtonPopover";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  return (
    <main>
      <section>
	      ...
        <ButtonPopover />
        ...
      </section>
    </main>
  );
}`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "better-icon",
        title: "Better Icon",
        href: "/js/components/better-icon",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "better icon", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                A better way to display simple SVG icons!
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/better-icon-component.png"
                alt="Better Icon Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Hero.js"
              >{`import BetterIcon from "./BetterIcon";

const Hero = () => {
  return (
    <>
      <section>
        ...
        <BetterIcon>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46"
            />
          </svg>
        </BetterIcon>
        ...
      </section>
    </>
  );
};

export default Hero;`}</CodeBlock>
              <div className="divider"></div>
              <div className="flex max-w-3xl flex-col space-y-12 text-base-content/80">
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-purple-500/50 duration-100 hover:border-purple-500"
                  href="https://heroicons.com/?ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Hero Icons
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/hero-icons.jpg"
                    alt="Hero Icons"
                    fill={true}
                  />
                </Link>
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-red-500/50 duration-100 hover:border-red-500"
                  href="https://lucide.dev/icons/?ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Lucide Icons
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-red-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/lucide-icons.png"
                    alt="Lucide Icons"
                    fill={true}
                  />
                </Link>
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-yellow-500/50 duration-100 hover:border-yellow-500"
                  href="https://overflow-design.lemonsqueezy.com/?aff=m7pRK&ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Overflow Design
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-yellow-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/overflow-design.jpg"
                    alt="Overflow Design"
                    fill={true}
                  />
                </Link>
                <Link
                  className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-pink-500/50 duration-100 hover:border-pink-500"
                  href="https://www.figma.com/community/file/1019353050314527791?ref=shipfast_guide"
                  target="_blank"
                >
                  <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Doodle Icons
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-pink-950/70"></div>
                  <Image
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    src="/doodle-icons.png"
                    alt="Doodle Icons"
                    fill={true}
                  />
                </Link>
              </div>
            </div>
          </>
        ),
      },
      {
        slug: "rating",
        title: "Rating",
        href: "/js/components/rating",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "rating", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="font-medium text-base-content">
                Showing your app rating. Looks good above a headline.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/rating-component.png"
                alt="Rating Component"
                width={1000}
                height={500}
              />
              <CodeBlock
                lang="javascript"
                title="/components/Hero.js"
              >{`import TestimonialRating from "./TestimonialRating";

const Hero = () => {
  return (
    <>
      <section>
        ...
        <TestimonialRating />
        ...
      </section>
    </>
  );
};

export default Hero;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "docs",
        title: "Docs",
        href: "/js/components/docs",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "docs", "javascript"],
        content: (
          <>
            <div className="space-y-4 leading-relaxed">
              <Callout type="info">
                <p>
                  Purchase the template{" "}
                  <Link
                    className="link"
                    href="https://shipfast.guide/js/templates"
                  >
                    here
                  </Link>{" "}
                  if you want all the components and the starter guide.
                </p>
              </Callout>
              <p className="font-medium text-base-content">
                Get some of the same components used on this site in your own
                project.
              </p>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#sidebar">Sidebar</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#sidebar-code">Code</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#sidebar-usage">Usage</Link>
                    </li>
                  </ul>
                  <li className="list-item">
                    <Link href="#codeblock">Code Block</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#codeblock-install">Install</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#codeblock-code">Code</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#codeblock-usage">Usage</Link>
                    </li>
                  </ul>
                  <li className="list-item">
                    <Link href="#icons">Icons</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#icons-install">Install</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#icons-code">Code</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#icons-usage">Usage</Link>
                    </li>
                  </ul>
                  <li className="list-item">
                    <Link href="#search">Search</Link>
                  </li>
                  <ul className="ml-6 space-y-2 leading-relaxed">
                    <li className="list-item">
                      <Link href="#search-code-1-7">Headless UI 1.7</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#search-code-2-0">Headless UI 2.0</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#search-usage">Usage</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="sidebar" className={styles.h2}>
                Sidebar
              </h2>
              <h3 id="sidebar-code" className={styles.h3}>
                Code
              </h3>
              <CodeBlock lang="javascript" title="/Sidebar.js">{`"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import config from "@/config";
import Icons from "@/components/Icons";
import logo from "@/app/icon.png";

const docs = [
  {
    title: "Getting Started",
    href: "/docs/getting-started",
    icon: "Play",
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/docs/tutorials",
    icon: "Book",
    sub: [
      {
        title: "Ship in 5 minutes",
        href: "/docs/tutorials/ship-in-5-minutes",
      },
    ],
  },
];

const external = [
  {
    href: "https://shipfa.st/?via=shipfast_guide",
    text: "Buy ShipFast",
    icon: "ShoppingCart",
    target: "_blank",
  },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname() ?? "/";

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    setIsOpen(true);
  }, [pathname]);

  return (
    <>
      <div
        className={\`fixed z-50 sm:hidden \${isOpen ? "left-5 top-5" : "right-5 top-5"}\`}
      >
        <button
          onClick={toggleSidebar}
          className="btn btn-square btn-ghost btn-sm bg-base-100"
        >
          <Icons name="Menu" width="20" />
        </button>
      </div>
      <div
        className={\`transform overflow-y-auto overflow-x-visible pb-12 \${
          isOpen ? "-translate-x-full" : "w-full translate-x-0"
        } fixed z-40 flex h-full flex-col border-r border-base-content/10 bg-base-100 p-4 transition-all sm:w-64 sm:translate-x-0\`}
      >
        <div className="grid gap-2 py-4">
          <div className="flex items-center space-x-2 rounded-lg">
            <Link
              href="/"
              className="hover:bg-hover cursor-pointer rounded-lg p-2"
            >
              <Image
                src={logo}
                alt={\`\${config.appName} logo\`}
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="scale-110"
                style={{ color: "transparent" }}
              />
            </Link>
          </div>
          {docs.map((item, index) => (
            <div key={index}>
              <NavLink href={item.href} isActive={pathname === item.href}>
                <Icons name={item.icon} />
                <span className="text-sm font-semibold">{item.title}</span>
              </NavLink>
              {item.sub && (
                <div className="my-1">
                  {item.sub.map((subItem, subIndex) => (
                    <SubLink
                      key={subIndex}
                      href={subItem.href}
                      isActive={pathname === subItem.href}
                    >
                      <span>{subItem.title}</span>
                    </SubLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mb-4 border-t border-base-content/10"></div>
        <ExternalLinks />
      </div>
    </>
  );
};

const NavLink = ({ href, isActive, children }) => {
  return (
    <Link
      className={\`flex items-center space-x-3 \${
        isActive ? "text-base-content" : "text-base-content/50"
      } rounded-lg px-2 py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content\`}
      href={href}
    >
      {children}
    </Link>
  );
};

const SubLink = ({ href, isActive, children }) => {
  return (
    <Link
      className={\`ml-[17px] flex items-center border-l pl-[21px] text-sm \${
        isActive
          ? "border-base-content text-base-content"
          : "border-l-base-content/10 text-base-content/50 hover:border-l-base-content/50"
      } space-x-3 py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:border-l-base-content active:text-base-content\`}
      href={href}
    >
      {children}
    </Link>
  );
};

const ExternalLinks = () => {
  return (
    <div className="grid gap-1">
      {external.map((link, index) => (
        <Link
          key={index}
          href={link.href}
          target={link.target}
          className="hover:bg-hover active:bg-active flex items-center justify-between rounded-lg px-2 py-1.5 text-base-content/60 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content"
        >
          <div className="flex items-center space-x-3">
            <Icons name={link.icon} />
            <span className="text-sm font-medium">{link.text}</span>
          </div>
          <p>↗</p>
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;`}</CodeBlock>
              <h3 id="sidebar-usage" className={styles.h3}>
                Usage
              </h3>
              <CodeBlock lang="javascript" title="/layout.js">{`<Suspense>
  <Sidebar />
</Suspense>`}</CodeBlock>
              <h2 id="codeblock" className={styles.h2}>
                Code Block
              </h2>
              <h3 id="codeblock-install" className={styles.h3}>
                Install
              </h3>
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`npm i @stianlarsen/copy-to-clipboard`}</CodeBlock>
              <h3 id="codeblock-code" className={styles.h3}>
                Code
              </h3>
              <CodeBlock lang="javascript" title="/CodeBlock.js">{`"use client";

import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { copy } from "@stianlarsen/copy-to-clipboard";
import Icons from "./Icons";
import toast from "react-hot-toast";

const CodeBlock = ({ children, lang, title }) => {
  return (
    <div className="overflow-hidden rounded-lg border border-base-content/20 bg-base-100 text-sm">
      <div className="flex items-center justify-between border-b border-base-content/20 px-4 py-2">
        <p className="text-base-content/60">{title}</p>
        <button
          className="btn btn-square btn-ghost btn-sm text-base-content"
          onClick={() => copy(children, toast.success("Copied to clipboard!"))}
        >
          <Icons name="Copy" />
        </button>
      </div>
      <SyntaxHighlighter
        style={a11yDark}
        language={lang}
        showLineNumbers={true}
        useInlineStyles={true}
        wrapLines={true}
        lineNumberStyle={{ color: "#7d7d7d" }}
        PreTag={({ children }) => (
          <pre
            style={{
              display: "block",
              overflowX: "auto",
              background: "#2b2b2b",
              color: "#f8f8f2",
              padding: "1.25rem",
            }}
          >
            {children}
          </pre>
        )}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;`}</CodeBlock>
              <h3 id="codeblock-usage" className={styles.h3}>
                Usage
              </h3>
              <CodeBlock
                lang="javascript"
                title="/page.js"
              >{`<CodeBlock lang="shell" title="Terminal">{\`npm i next\`}</CodeBlock>`}</CodeBlock>
              <h2 id="icons" className={styles.h2}>
                Icons
              </h2>
              <h3 id="icons-install" className={styles.h3}>
                Install
              </h3>
              <CodeBlock
                lang="shell"
                title="Terminal"
              >{`npm i lucide-react`}</CodeBlock>
              <h3 id="icons-code" className={styles.h3}>
                Code
              </h3>
              <CodeBlock
                lang="javascript"
                title="/components/Icons.js"
              >{`import { icons } from "lucide-react";

const Icons = ({ name, width = 18, className = "" }) => {
  const LucideIcon = icons[name];

  return <LucideIcon width={width} height={24} className={className} />;
};

export default Icons;`}</CodeBlock>
              <h3 id="icons-usage" className={styles.h3}>
                Usage
              </h3>
              <CodeBlock
                lang="javascript"
                title="/page.js"
              >{`<Icon name="Menu" width="20" /> // The menu button icon for open and close the sidebar
<Icon name={item.icon} /> // The sidebar icons for each category
<Icon name="Copy" /> // The copy icon for the code block`}</CodeBlock>
              <h2 id="search" className={styles.h2}>
                Search
              </h2>
              <h3 id="search-code-1-7" className={styles.h3}>
                Headless UI 1.7
              </h3>
              <CodeBlock lang="javascript" title="/Search.js">{`"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Combobox } from "@headlessui/react";

const docs = [
  {
    slug: "get-started",
    title: "Get Started",
    href: "/docs/get-started",
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/docs/tutorials",
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        href: "/docs/tutorials/ship-in-5-minutes",
      },
    ],
  },
];

const Search = () => {
  const { push } = useRouter();
  const [options, setOptions] = useState([]);

  const handleInputChange = (e) => {
    filterOptions(e.target.value);
  };

  const filterOptions = (query) => {
    if (query == undefined || query == "") {
      setOptions([]); // Clear options if query is empty or undefined
      return;
    }

    const filteredOptions = [];

    const filterRecursively = (docsArray, isSubOption = false) => {
      docsArray.forEach((option) => {
        if (
          option.title.toLowerCase().includes(query.toLowerCase()) ||
          option.slug.toLowerCase().includes(query.toLowerCase())
        ) {
          filteredOptions.push({ ...option, isSubOption });
        }
        if (option.sub) {
          filterRecursively(option.sub, true);
        }
      });
    };

    filterRecursively(docs);

    setOptions(filteredOptions);
  };

  const handleSelectionChange = (change) => {
    if (change == undefined || change == "") return;
    const selected = options.find((option) => option.slug == change);
    push(selected.href);
  };

  return (
    <div className="fixed right-6 top-6 z-50 max-md:hidden">
      <div className="items-center justify-start gap-4 lg:gap-12">
        <div className="z-10 w-72">
          <div className="relative">
            <div className="group relative w-full cursor-default rounded-lg bg-base-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-base-100/20 focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:text-sm">
              <Combobox onChange={handleSelectionChange}>
                <Combobox.Input
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-base-content/20 bg-base-100 py-3 pl-10 pr-3 text-sm leading-5 text-base-content focus:outline-primary focus:ring-0"
                  placeholder="Search"
                />
                <Combobox.Button
                  data-headlessui-state=""
                  className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-base-content/80"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </svg>
                </Combobox.Button>
                <Combobox.Options
                  as="ul"
                  className="absolute z-50 mt-1 max-h-96 w-full overflow-auto rounded-lg bg-base-100 py-1 text-base shadow-lg ring-1 ring-base-content ring-opacity-20 focus:outline-none sm:text-sm"
                >
                  {options.map((option) => (
                    <Combobox.Option
                      as="li"
                      key={option.slug}
                      value={option.slug}
                      className="text-base-content-secondary relative cursor-pointer select-none px-4 py-2 data-[focus]:bg-[#4a4949]"
                    >
                      <p
                        className={
                          option.isSubOption
                            ? "ml-3 truncate border-l border-base-content/20 pl-3 font-normal"
                            : "truncate font-normal"
                        }
                      >
                        {option.title}
                      </p>
                    </Combobox.Option>
                  ))}
                </Combobox.Options>
              </Combobox>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;`}</CodeBlock>
              <h3 id="search-code-2-0" className={styles.h3}>
                Headless UI 2.0
              </h3>
              <CodeBlock lang="javascript" title="/Search.js">{`"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";

const docs = [
  {
    slug: "get-started",
    title: "Get Started",
    href: "/docs/get-started",
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    href: "/docs/tutorials",
    sub: [
      {
        slug: "ship-in-5-minutes",
        title: "Ship In 5 Minutes",
        href: "/docs/tutorials/ship-in-5-minutes",
      },
    ],
  },
];

const Search = () => {
  const { push } = useRouter();
  const [options, setOptions] = useState([]);

  const handleInputChange = (e) => {
    filterOptions(e.target.value);
  };

  const filterOptions = (query) => {
    if (query == undefined || query == "") {
      setOptions([]); // Clear options if query is empty or undefined
      return;
    }

    const filteredOptions = [];

    const filterRecursively = (docsArray, isSubOption = false) => {
      docsArray.forEach((option) => {
        if (
          option.title.toLowerCase().includes(query.toLowerCase()) ||
          option.slug.toLowerCase().includes(query.toLowerCase())
        ) {
          filteredOptions.push({ ...option, isSubOption });
        }
        if (option.sub) {
          filterRecursively(option.sub, true);
        }
      });
    };

    filterRecursively(docs);

    setOptions(filteredOptions);
  };

  const handleSelectionChange = (change) => {
    if (change == undefined || change == "") return;
    const selected = options.find((option) => option.slug == change);
    push(selected.href);
  };

  return (
    <div className="fixed right-6 top-6 z-50 max-md:hidden">
      <div className="items-center justify-start gap-4 lg:gap-12">
        <div className="z-10 w-72">
          <div className="relative">
            <div className="group relative w-full cursor-default rounded-lg bg-base-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-base-100/20 focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:text-sm">
              <Combobox onChange={handleSelectionChange}>
                <ComboboxInput
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-base-content/20 bg-base-100 py-3 pl-10 pr-3 text-sm leading-5 text-base-content focus:outline-primary focus:ring-0"
                  placeholder="Search"
                />
                <ComboboxButton
                  data-headlessui-state=""
                  className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-base-content/80"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </svg>
                </ComboboxButton>
                <ComboboxOptions
                  as="ul"
                  className="absolute z-50 mt-1 max-h-96 w-full overflow-auto rounded-lg bg-base-100 py-1 text-base shadow-lg ring-1 ring-base-content ring-opacity-20 focus:outline-none sm:text-sm"
                >
                  {options.map((option) => (
                    <ComboboxOption
                      as="li"
                      key={option.slug}
                      value={option.slug}
                      className="text-base-content-secondary relative cursor-pointer select-none px-4 py-2 data-[focus]:bg-[#4a4949]"
                    >
                      <p
                        className={
                          option.isSubOption
                            ? "ml-3 truncate border-l border-base-content/20 pl-3 font-normal"
                            : "truncate font-normal"
                        }
                      >
                        {option.title}
                      </p>
                    </ComboboxOption>
                  ))}
                </ComboboxOptions>
              </Combobox>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;`}</CodeBlock>
              <h3 id="search-usage" className={styles.h3}>
                Usage
              </h3>
              <CodeBlock lang="javascript" title="/page.js">{`<Suspense>
  <Sidebar />
  <Search />
</Suspense>`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "demo",
        title: "Demo",
        href: "/js/components/demo",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "demo", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                A demo video with Story Telling and Testimonial Card.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/demo-component.png"
                alt="Demo Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Demo.js"
              >{`import TestimonialCard from "./TestimonialCard";
import Storytelling from "./Storytelling";

function Demo() {
  return (
    <section className="bg-base-100" id="demo">
      <div className="mx-auto max-w-3xl py-24 max-md:px-8">
        {/* Storytelling */}
        <Storytelling />

        {/* Video */}
        <div className="relative mb-16 max-sm:-mx-8">
          {/* Left arrow */}
          <div className="absolute -left-4 top-1/4 flex -translate-x-full flex-col items-center gap-1 text-sm max-lg:hidden">
            <p className="text-base-content/80">The code in 3 minutes</p>
            <svg
              className="h-12 w-12 fill-base-content/80"
              viewBox="0 0 130 130"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M60.9866 102.011C75.5791 112.188 92.2457 119.614 108.76 118.142C114.825 117.601 120.44 115.34 126.202 113.089C126.708 112.891 126.959 112.318 126.761 111.813C126.564 111.307 125.991 111.055 125.486 111.253C119.899 113.436 114.463 115.655 108.587 116.178C92.3221 117.629 75.9409 110.146 61.6177 100.05C61.6659 99.904 61.7161 99.7581 61.7664 99.6122C62.8717 96.4058 62.1703 91.7303 60.3636 86.8178C57.7429 79.686 52.8573 72.0229 48.4641 67.7902C46.4383 65.8366 44.4768 64.6098 42.8751 64.3519C41.5406 64.1357 40.3951 64.5004 39.5108 65.5345C38.7833 66.3888 38.3673 67.4776 38.2447 68.7539C38.0819 70.4574 38.4477 72.5256 39.2174 74.7761C42.0652 83.1034 50.4316 94.0615 54.9675 97.5779C56.3884 98.6797 57.8334 99.7607 59.3045 100.818C59.0111 101.74 58.7277 102.621 58.38 103.433C57.8696 104.626 57.2244 105.663 56.1352 106.411C54.1255 107.791 51.7158 108.026 49.2519 107.666C45.3068 107.093 41.2271 105.009 38.2186 103.222C21.2968 93.1733 12.9424 75.7346 8.44871 58.2386C3.90274 40.5446 3.30786 22.7699 1.96336 12.2859C1.89302 11.7467 1.39863 11.3638 0.860028 11.4341C0.321425 11.5018 -0.0604183 11.9968 0.00791197 12.5359C1.36045 23.0773 1.9714 40.9432 6.53948 58.7283C11.1598 76.7114 19.8197 94.5877 37.2137 104.918C40.4152 106.817 44.7703 109.005 48.9685 109.617C51.9369 110.047 54.8289 109.698 57.2486 108.036C58.6594 107.067 59.5316 105.749 60.1908 104.21C60.4862 103.519 60.7394 102.78 60.9866 102.011ZM59.9436 98.8516C60.8761 95.976 60.1144 91.8475 58.5147 87.4976C55.9965 80.6445 51.3179 73.2757 47.0975 69.2071C45.6827 67.8449 44.3382 66.8577 43.1504 66.4487C42.2923 66.1518 41.5426 66.1883 41.0101 66.8134C40.3971 67.5323 40.166 68.5143 40.176 69.6604C40.1861 70.981 40.5217 72.5048 41.0824 74.1405C43.8136 82.1266 51.8243 92.6498 56.1734 96.0203C57.4113 96.9788 58.6694 97.9244 59.9436 98.8516Z"
              ></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M127.814 110.052C127.747 110.502 127.522 111.075 127.263 111.677C126.678 113.039 125.846 114.493 125.476 115.196C125.225 115.678 125.41 116.274 125.892 116.527C126.375 116.78 126.97 116.592 127.223 116.11C127.673 115.251 128.774 113.323 129.365 111.727C129.669 110.906 129.832 110.151 129.799 109.606C129.765 109.072 129.548 108.713 129.239 108.458C128.913 108.189 128.409 108.03 127.735 108.051C126.996 108.075 125.941 108.309 124.781 108.395C123.808 108.468 122.745 108.437 121.779 107.952C121.292 107.707 120.699 107.903 120.456 108.39C120.213 108.874 120.408 109.468 120.894 109.71C122.707 110.622 124.765 110.424 126.391 110.19C126.875 110.119 127.476 110.073 127.814 110.052Z"
              ></path>
            </svg>
          </div>
          {/* Video */}
          <div className="relative aspect-video w-full overflow-hidden sm:rounded">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/W3Pb3v_GpoE"
              title="ShipFast tutorial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen={true}
            ></iframe>
          </div>
        </div>

        {/* TestimonialCard */}
        <TestimonialCard
          testimonialText="I was able to launch many projects using this boilerplate!"
          imageName="/marc.png"
          altText="Marc Lou"
          personName="Marc Lou"
          company="ShipFast"
        />
      </div>
    </section>
  );
}

export default Demo;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import Demo from "@/components/Demo";

export default function Home() {
  return (
    <>
	    <main>
		    <Demo />
      </main>
    </>
  );
}`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "story-telling",
        title: "Story Telling",
        href: "/js/components/story-telling",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "story telling",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                A way to tell your story and how you got the idea for your
                product.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/storytelling-component.png"
                alt="Story Telling Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Storytelling.js"
              >{`import Image from "next/image";
import Link from "next/link";

const Storytelling = () => {
  return (
    <div
      className="mb-8 leading-relaxed text-base-content/80"
      id="storytelling"
    >
      <Image
        alt="Marc"
        loading="lazy"
        width={240}
        height={240}
        className="float-left mb-8 mr-8 h-24 w-24 rounded-full"
        style={{ color: "transparent" }}
        src="/marc.png"
        quality={75}
      />
      <p className="mb-5 text-lg font-medium text-base-content">
        Hey, it&apos;s Marc 👋
      </p>
      <p className="mb-5">
        In 2018, I believed I was Mark Zuckerberg, built a startup for 1 year,
        and got 0 users...
      </p>
      <p className="mb-5">
        A few years after my burnout, I restarted the journey differently: I
        shipped like a madman —
        <Link
          href="https://marclou.com?ref=shipfast_intro"
          className="link whitespace-nowrap font-medium text-base-content hover:link-success"
          target="_blank"
          rel="noopener noreferrer"
        >
          {" "}
          16 startups in 2 years.
        </Link>{" "}
        Now I&apos;m happy and earn $20,000 a month.
      </p>
      <p className="mb-5">
        I realized I was doing the same thing over and over: set up DNS records,
        listen to Stripe webhooks, design pricing section... So I built ShipFast
        for 3 reasons:
      </p>
      <ul className="mb-5 ml-5 list-inside list-decimal space-y-1.5">
        <li>
          <span className="font-medium text-base-content">Save time</span> and
          focus on what matters: building a business
        </li>
        <li>
          <span className="font-medium text-base-content">Avoid headaches</span>{" "}
          like emails ending in spam or waiting 3 days for Google to approve
        </li>
        <li>
          <span className="font-medium text-base-content">
            Get profitable fast
          </span>
          —the more you ship, the more you learn, the more you earn
        </li>
      </ul>
      <p>
        50,000+ people trust me on{" "}
        <Link
          href="https://x.com/marc_louvion"
          className="group link whitespace-nowrap font-medium text-base-content hover:link-success"
          target="_blank"
          rel="noopener noreferrer"
        >
          Twitter
        </Link>{" "}
        and
        <span className="whitespace-nowrap font-medium text-base-content">
          {" "}
          1423 indie makers
        </span>{" "}
        are using ShipFast to launch startups quickly, scroll to see what they
        say.
      </p>
    </div>
  );
};

export default Storytelling;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Demo.js"
              >{`import Storytelling from "./Storytelling";

function Demo() {
  return (
    <>
      <section>
        ...
        <Storytelling />
        ...
      </section>
    </>
  );
};

export default Demo;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "testimonial-card",
        title: "Testimonial Card",
        href: "/js/components/testimonial-card",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "testimonial card",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                You can show your testimonial in card layout.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/testimonial-card-component.png"
                alt="Testimonial Card Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/TestimonialCard.js"
              >{`import Image from "next/image";

function TestimonialCard({
  testimonialText,
  imageName,
  altText,
  personName,
  company,
}) {
  return (
    <div className="mx-auto max-w-md space-y-4">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 fill-success"
        viewBox="0 0 35 30"
        fill="none"
      >
        <path d="M22.3838 27.6777C23.5264 28.9961 25.3721 29.6992 27.4814 29.6992C31.6123 29.6992 34.249 26.9746 34.249 22.7559C34.249 18.625 31.5244 15.6367 27.6572 15.6367C26.8662 15.6367 25.9873 15.8125 25.1084 16.0762C24.5811 9.48438 27.833 4.03516 32.2275 2.36523L31.7881 0.871094C24.2295 3.77148 19.4834 11.1543 19.4834 19.8555C19.4834 22.668 20.5381 25.7441 22.3838 27.6777ZM0.499023 19.8555C0.499023 24.6895 3.22363 29.6992 8.49707 29.6992C12.54 29.6992 15.1768 26.9746 15.1768 22.7559C15.1768 18.625 12.4521 15.6367 8.67285 15.6367C7.88184 15.6367 7.00293 15.8125 6.12402 16.0762C5.59668 9.48438 8.84863 4.03516 13.2432 2.36523L12.7158 0.871094C5.24512 3.77148 0.499023 11.1543 0.499023 19.8555Z"></path>
      </svg>
      <p className="leading-relaxed md:text-lg">{testimonialText}</p>
      <div className="flex items-center gap-2">
        <Image
          src={imageName}
          alt={altText}
          loading="lazy"
          width="48"
          height="48"
          decoding="async"
          data-nimg="1"
          className="h-10 w-10 rounded-full object-cover"
          style={{ color: "transparent" }}
        />
        <p>
          {personName}, <span className="font-bold">{company}</span>
        </p>
      </div>
    </div>
  );
}

export default TestimonialCard;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Demo.js"
              >{`import TestimonialCard from "./TestimonialCard";

function Demo() {
  return (
    <>
      <section>
        ...
        <TestimonialCard
          testimonialText="I was able to launch many projects using this boilerplate!"
          imageName="/marc.png"
          altText="Marc Lou"
          personName="Marc Lou"
          company="ShipFast"
        />
        ...
      </section>
    </>
  );
}

export default Demo;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "discount-banner",
        title: "Discount Banner",
        href: "/js/components/discount-banner",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "discount banner",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                Provide people with discounts by showing the discount amount,
                the total amount of customers that can redeem it and how many
                are left.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/discount-banner-component.png"
                alt="Discount Banner Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/DiscountBanner.js"
              >{`const DiscountBanner = ({ discountAmount, totalCustomers, customersLeft }) => {
  return (
    <p className="flex items-center justify-center gap-2 text-sm md:text-base">
      <svg
        className="h-5 w-5 animate-pulse fill-success"
        viewBox="0 0 161 154"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_8_2399)">
          <path d="M13.9653 26.3929C13.3454 26.4007 12.7254 26.3891 12.1055 26.3781C10.9378 26.3371 9.76879 26.3561 8.60306 26.4349C4.24676 26.7979 2.47252 28.6135 2.27301 32.9093C1.97374 39.3929 1.71523 45.9857 1.46519 52.3619L1.1867 59.4195C1.16791 59.8841 1.17111 60.3506 1.19508 60.8093C1.5086 66.7514 3.74024 69.1992 9.72176 70.1639C10.2316 70.2455 10.7491 70.3031 11.2692 70.3581C13.0383 70.5522 14.7127 70.7392 16.2382 71.9142C16.2777 72.7101 16.3245 73.5092 16.3679 74.3083C16.4787 76.2165 16.594 78.1907 16.6115 80.1286C16.6931 89.1674 16.7656 98.2062 16.8291 107.245C16.9042 117.237 16.9858 127.229 17.0739 137.221C17.0748 140.34 17.2411 143.457 17.5721 146.559C18.0754 150.852 19.3133 152.078 23.5912 152.525L25.146 152.69C29.2657 153.198 33.4084 153.499 37.5585 153.589C41.9111 153.609 46.2512 153.619 50.5788 153.62C61.9284 153.62 73.155 153.55 84.092 153.41C89.9673 153.335 95.9359 153.127 101.708 152.925C105.951 152.777 110.339 152.623 114.654 152.525C118.836 152.428 123.092 152.404 127.209 152.38C130.275 152.362 133.446 152.344 136.565 152.296C140.119 152.242 142.072 150.598 142.703 147.119C142.868 146.065 142.953 145 142.954 143.934C142.969 143.427 142.982 142.921 143.015 142.416C143.274 138.382 143.541 134.348 143.817 130.316C144.41 121.479 145.023 112.341 145.517 103.346C145.675 100.462 145.978 97.5183 146.271 94.6752C147.139 86.244 148.036 77.5339 145.415 68.7281C145.632 68.6809 145.841 68.6336 146.042 68.5884C146.744 68.4156 147.456 68.2855 148.174 68.2001C149.057 68.1166 149.968 68.0707 150.848 68.0286C152.152 67.9639 153.501 67.8992 154.825 67.7051C158.372 67.1875 160.401 64.9635 160.693 61.2785C160.74 60.4115 160.722 59.5422 160.639 58.6779L160.629 58.5291C160.051 50.3348 159.463 42.1416 158.874 33.8521L158.372 26.8148C158.361 26.6623 158.298 26.5183 158.193 26.4068C158.089 26.2954 157.949 26.2233 157.798 26.2028C157.404 26.1497 157.025 26.0913 156.657 26.0337C155.871 25.912 155.129 25.7975 154.369 25.7509C151.924 25.6016 149.478 25.4588 147.032 25.3225C142.701 25.0747 138.222 24.8192 133.824 24.5118C133.078 24.4103 132.351 24.2007 131.666 23.8894C131.51 23.8286 131.352 23.7672 131.194 23.7071C131.392 23.2748 131.587 22.8627 131.777 22.4661C132.341 21.3419 132.83 20.1817 133.24 18.9932C133.855 17.1872 134.099 15.2759 133.958 13.3737C133.816 11.4715 133.292 9.61755 132.418 7.92206C131.488 6.22992 130.227 4.742 128.709 3.54746C127.192 2.35292 125.448 1.47617 123.584 0.969338C120.508 0.0439655 117.257 -0.145334 114.094 0.416744C105.064 2.00139 96.9276 6.12259 89.2191 13.0176C88.2474 13.8873 87.2758 14.7957 86.2549 15.7572C85.931 16.0633 85.5942 16.3783 85.2463 16.7032C85.0053 16.3149 84.7767 15.9475 84.5564 15.5936C83.8562 14.4638 83.2512 13.4886 82.6079 12.5232C80.6044 9.44497 77.8584 6.91879 74.6228 5.17648C65.7671 0.465246 56.2985 0.0518385 46.4808 3.94713C43.6793 5.10813 41.2785 7.0614 39.5731 9.56688C35.9624 14.6256 36.1081 18.8347 40.0615 23.6404C40.6022 24.2666 41.1769 24.8624 41.7832 25.4255C41.9724 25.6099 42.1791 25.8137 42.4078 26.035L37.0124 26.1035C28.8563 26.2057 21.4108 26.3036 13.9653 26.3929ZM27.2699 78.0781C27.1857 76.5834 27.051 75.1016 26.9091 73.5403C26.8625 73.0324 26.816 72.516 26.7698 71.9912C26.9453 71.9589 27.1138 71.9265 27.2764 71.8948C27.8156 71.768 28.3657 71.6936 28.9192 71.6703C42.4641 71.6515 56.0103 71.6515 70.0489 71.6528H78.1409C78.1376 75.3741 78.1046 79.0539 78.0729 82.6192C77.9964 91.2594 77.9239 99.4194 78.2432 107.673C78.5626 115.945 79.2622 124.015 80.0026 132.56C80.3025 136.023 80.6121 139.599 80.892 143.165C80.5474 143.265 80.2196 143.368 79.9054 143.467C79.1566 143.75 78.3715 143.924 77.5734 143.984C62.42 144.096 47.4888 144.144 29.7327 144.178H29.7249C29.1714 144.153 28.6218 144.074 28.0841 143.94C27.8801 143.896 27.667 143.852 27.4416 143.81C27.4086 143.469 27.3735 143.133 27.3385 142.8C27.2166 141.822 27.1487 140.838 27.1351 139.852C27.1917 130.616 27.2565 121.38 27.3295 112.144C27.3951 103.234 27.4571 94.3245 27.5154 85.4145C27.5297 82.9278 27.4 80.4295 27.2705 78.0781H27.2699ZM66.5289 35.6309C67.713 35.6212 68.8984 35.5831 70.0806 35.5449C72.3653 35.4725 74.7213 35.3968 76.9801 35.5449C77.7237 40.2083 78.0586 53.6179 77.5838 60.0975C74.2886 60.9096 70.81 60.8552 67.4403 60.7983C65.6408 60.7705 63.7784 60.7394 61.9452 60.8391C56.9515 61.1089 51.8535 61.1465 46.9233 61.1834L42.9532 61.2169C38.3294 61.2602 33.5475 61.3056 28.8661 61.0915C27.5919 61.0332 26.2912 61.0117 25.0338 60.9916C20.9833 60.9269 16.7993 60.8579 12.4618 59.5541L11.3768 36.0255C13.7352 35.7968 16.112 35.8364 18.4615 36.1433C19.6534 36.2559 20.886 36.3732 22.1019 36.4062C25.6594 36.502 29.3512 36.5523 33.3887 36.5588C36.9645 36.5633 40.811 36.5531 44.6821 36.4334C46.5775 36.3745 48.4988 36.26 50.3559 36.15C51.9708 36.0536 53.6407 35.9556 55.2789 35.8909C59.0691 35.7479 62.8533 35.6613 66.5289 35.6315V35.6309ZM50.6169 25.2539L46.5095 19.5205C46.8333 15.9849 48.548 13.9338 52.0512 12.8856C57.2333 11.3326 62.0133 11.3053 66.6533 12.7962C71.9171 14.4882 75.2771 18.0373 77.7684 24.5933L50.6169 25.2539ZM90.3637 23.7886C96.2908 16.8719 104.393 12.1696 113.343 10.4519C116.571 9.78863 120.24 9.57186 123.072 12.9443C123.694 19.2603 123.692 19.4647 121.892 23.5289C121.708 23.5599 121.52 23.5938 121.329 23.6293C120.645 23.7755 119.95 23.8646 119.251 23.8954C110.16 24.0248 100.595 24.1242 90.8139 24.1902C90.7161 24.1163 90.6235 24.0361 90.5367 23.9497C90.4803 23.896 90.422 23.8416 90.3637 23.7892V23.7886ZM87.3438 107.324C87.5692 99.0609 87.5174 90.9682 87.463 82.3998C87.4397 78.8721 87.4176 75.321 87.415 71.7369C94.0223 70.9456 133.713 69.1293 140.326 69.3066C140.197 69.9155 140.063 70.5237 139.929 71.13C139.514 73.0026 139.087 74.9379 138.839 76.8772C137.936 83.9948 137.235 89.9736 136.742 96.0211C136.172 103.036 135.727 110.175 135.297 117.08C135.171 119.109 135.043 121.139 134.914 123.169C134.731 126.049 134.557 128.93 134.392 131.811C134.198 135.111 134.004 138.407 133.789 141.703C133.73 142.066 133.616 142.418 133.448 142.746C133.398 142.864 133.346 142.983 133.295 143.109H85.4814C85.6758 139.563 85.8882 136.042 86.0994 132.539C86.5988 124.263 87.1151 115.705 87.3438 107.325V107.324ZM149.252 32.2648C149.299 32.3329 149.33 32.4108 149.343 32.4926C149.165 40.0276 148.979 47.5629 148.786 55.3179L148.738 57.2726C148.391 57.3412 148.051 57.4128 147.715 57.484C146.745 57.7143 145.759 57.8765 144.766 57.9693C125.98 59.2433 107.1 59.9189 88.638 59.9752C87.6975 54.7748 87.4105 41.4195 88.1198 35.5488C91.9676 34.6914 96.0227 34.602 99.954 34.5134C101.02 34.4901 102.086 34.4669 103.149 34.4281C105.584 34.3421 108.067 34.3276 110.469 34.314C113.07 34.2992 115.76 34.2837 118.406 34.1763C123.742 33.9608 128.973 33.5647 134.308 33.1409C137.82 32.864 141.33 32.5249 144.723 32.1969C146.094 32.0649 147.445 31.9357 148.777 31.8089C148.861 31.8872 148.933 31.9532 148.998 32.0108C149.089 32.0883 149.174 32.1725 149.252 32.2629V32.2648Z"></path>
        </g>
      </svg>
      <span>
        <span className="text-success">\${discountAmount} off</span> for the
        first {totalCustomers} early birds ({customersLeft} left)
      </span>
    </p>
  );
};

export default DiscountBanner;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Pricing.js"
              >{`import DiscountBanner from "./DiscountBanner";

const Pricing = () => {
  return (
    <>
      <section>
        ...
        <DiscountBanner
          discountAmount={100}
          totalCustomers={2000}
          customersLeft={500}
        />
        ...
      </section>
    </>
  );
};

export default Pricing;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "featured-on",
        title: "Featured On",
        href: "/js/components/featured-on",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "featured on", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                Show what websites the product was featured on like Hacker News,
                Product Hunt, X (Twitter) and Reddit.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/featured-on-component.png"
                alt="Featured On Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/FeaturedOn.js"
              >{`function FeaturedOn() {
  return (
    <section className="flex flex-wrap items-center justify-center gap-4 p-8 md:gap-8 md:p-12">
      <span className="text-[10px] text-xs opacity-50">Featured on</span>
      {/* Hacker News Link */}
      <a
        href="#"
        target="_blank"
        rel="noreferrer"
        title="Featured on Hackers New"
      >
        <svg
          className="w-28 cursor-pointer fill-base-content opacity-80 saturate-0 duration-100 hover:opacity-100 hover:saturate-100 md:w-32"
          viewBox="0 0 1126 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_176_19)">
            <g clipPath="url(#clip1_176_19)">
              <path
                d="M210 0.458344H0.458252V210H210V0.458344Z"
                fill="#FF6600"
                stroke="white"
                strokeWidth="0.09375"
              ></path>
              <path
                d="M77.6457 46.1674L103 98.9889L128.354 46.1674H150.162L111.906 118.043V164.291H94.0946V118.043L55.8381 46.1674H77.6457Z"
                fill="white"
              ></path>
            </g>
            <path d="M333.355 151H310.855V112.562H277.633V151H255.133V63.7539H277.633V95.6875H310.855V63.7539H333.355V151ZM394.352 133.832V120.121C391.5 120.355 388.414 120.688 385.094 121.117C381.773 121.508 379.254 121.977 377.535 122.523C375.426 123.188 373.805 124.164 372.672 125.453C371.578 126.703 371.031 128.363 371.031 130.434C371.031 131.801 371.148 132.914 371.383 133.773C371.617 134.633 372.203 135.453 373.141 136.234C374.039 137.016 375.113 137.602 376.363 137.992C377.613 138.344 379.566 138.52 382.223 138.52C384.332 138.52 386.461 138.09 388.609 137.23C390.797 136.371 392.711 135.238 394.352 133.832ZM394.352 144.027C393.219 144.887 391.812 145.922 390.133 147.133C388.453 148.344 386.871 149.301 385.387 150.004C383.316 150.941 381.168 151.625 378.941 152.055C376.715 152.523 374.273 152.758 371.617 152.758C365.367 152.758 360.133 150.824 355.914 146.957C351.695 143.09 349.586 138.148 349.586 132.133C349.586 127.328 350.66 123.402 352.809 120.355C354.957 117.309 358.004 114.906 361.949 113.148C365.855 111.391 370.699 110.141 376.48 109.398C382.262 108.656 388.258 108.109 394.469 107.758V107.406C394.469 103.773 392.984 101.273 390.016 99.9062C387.047 98.5 382.672 97.7969 376.891 97.7969C373.414 97.7969 369.703 98.4219 365.758 99.6719C361.812 100.883 358.98 101.82 357.262 102.484H355.328V86.6055C357.555 86.0195 361.168 85.3359 366.168 84.5547C371.207 83.7344 376.246 83.3242 381.285 83.3242C393.277 83.3242 401.93 85.1797 407.242 88.8906C412.594 92.5625 415.27 98.3438 415.27 106.234V151H394.352V144.027ZM468.941 152.758C463.199 152.758 457.945 152.074 453.18 150.707C448.453 149.34 444.332 147.23 440.816 144.379C437.34 141.527 434.645 137.934 432.73 133.598C430.816 129.262 429.859 124.184 429.859 118.363C429.859 112.23 430.875 106.938 432.906 102.484C434.977 98.0312 437.848 94.3398 441.52 91.4102C445.074 88.6367 449.176 86.6055 453.824 85.3164C458.473 84.0273 463.297 83.3828 468.297 83.3828C472.789 83.3828 476.93 83.8711 480.719 84.8477C484.508 85.8242 488.043 87.0938 491.324 88.6562V106.645H488.336C487.516 105.941 486.52 105.121 485.348 104.184C484.215 103.246 482.809 102.328 481.129 101.43C479.527 100.57 477.77 99.8672 475.855 99.3203C473.941 98.7344 471.715 98.4414 469.176 98.4414C463.551 98.4414 459.215 100.238 456.168 103.832C453.16 107.387 451.656 112.23 451.656 118.363C451.656 124.691 453.199 129.496 456.285 132.777C459.41 136.059 463.824 137.699 469.527 137.699C472.184 137.699 474.566 137.406 476.676 136.82C478.824 136.195 480.602 135.473 482.008 134.652C483.336 133.871 484.508 133.051 485.523 132.191C486.539 131.332 487.477 130.492 488.336 129.672H491.324V147.66C488.004 149.223 484.527 150.453 480.895 151.352C477.301 152.289 473.316 152.758 468.941 152.758ZM575.172 151H550.621L532.164 122.348L526.422 129.32V151H505.328V59.8281H526.422V114.262L549.156 85.1992H573.473L549.801 113.559L575.172 151ZM650.641 121.996H602.359C602.672 127.152 604.625 131.098 608.219 133.832C611.852 136.566 617.184 137.934 624.215 137.934C628.668 137.934 632.984 137.133 637.164 135.531C641.344 133.93 644.645 132.211 647.066 130.375H649.41V147.309C644.645 149.223 640.152 150.609 635.934 151.469C631.715 152.328 627.047 152.758 621.93 152.758C608.727 152.758 598.609 149.789 591.578 143.852C584.547 137.914 581.031 129.457 581.031 118.48C581.031 107.621 584.352 99.0273 590.992 92.6992C597.672 86.332 606.812 83.1484 618.414 83.1484C629.117 83.1484 637.164 85.8633 642.555 91.293C647.945 96.6836 650.641 104.457 650.641 114.613V121.996ZM629.664 109.633C629.547 105.219 628.453 101.898 626.383 99.6719C624.312 97.4453 621.09 96.332 616.715 96.332C612.652 96.332 609.312 97.3867 606.695 99.4961C604.078 101.605 602.613 104.984 602.301 109.633H629.664ZM713.219 105.297H711.344C710.445 104.984 709 104.75 707.008 104.594C705.016 104.438 703.355 104.359 702.027 104.359C699.02 104.359 696.363 104.555 694.059 104.945C691.754 105.336 689.273 106 686.617 106.938V151H665.523V85.1992H686.617V94.8672C691.266 90.8828 695.309 88.2461 698.746 86.957C702.184 85.6289 705.348 84.9648 708.238 84.9648C708.98 84.9648 709.82 84.9844 710.758 85.0234C711.695 85.0625 712.516 85.1211 713.219 85.1992V105.297ZM846.695 151H825.016L787.984 91.1172V151H767.359V63.7539H794.254L826.07 113.734V63.7539H846.695V151ZM932.594 121.996H884.312C884.625 127.152 886.578 131.098 890.172 133.832C893.805 136.566 899.137 137.934 906.168 137.934C910.621 137.934 914.938 137.133 919.117 135.531C923.297 133.93 926.598 132.211 929.02 130.375H931.363V147.309C926.598 149.223 922.105 150.609 917.887 151.469C913.668 152.328 909 152.758 903.883 152.758C890.68 152.758 880.562 149.789 873.531 143.852C866.5 137.914 862.984 129.457 862.984 118.48C862.984 107.621 866.305 99.0273 872.945 92.6992C879.625 86.332 888.766 83.1484 900.367 83.1484C911.07 83.1484 919.117 85.8633 924.508 91.293C929.898 96.6836 932.594 104.457 932.594 114.613V121.996ZM911.617 109.633C911.5 105.219 910.406 101.898 908.336 99.6719C906.266 97.4453 903.043 96.332 898.668 96.332C894.605 96.332 891.266 97.3867 888.648 99.4961C886.031 101.605 884.566 104.984 884.254 109.633H911.617ZM1052.42 85.1992L1032.03 151H1009.64L996.227 106.645L983.043 151H960.367L940.152 85.1992H962.301L973.551 130.551L987.613 85.1992H1006.3L1019.66 130.551L1030.74 85.1992H1052.42ZM1122.2 130.141C1122.2 136.938 1119.16 142.426 1113.06 146.605C1106.97 150.746 1098.63 152.816 1088.04 152.816C1082.18 152.816 1076.87 152.27 1072.11 151.176C1067.34 150.082 1063.51 148.871 1060.62 147.543V130.199H1062.55C1063.61 130.941 1064.82 131.762 1066.19 132.66C1067.59 133.52 1069.57 134.457 1072.11 135.473C1074.29 136.371 1076.77 137.152 1079.55 137.816C1082.32 138.441 1085.29 138.754 1088.45 138.754C1092.59 138.754 1095.66 138.305 1097.65 137.406C1099.64 136.469 1100.64 135.102 1100.64 133.305C1100.64 131.703 1100.05 130.551 1098.88 129.848C1097.71 129.105 1095.48 128.402 1092.2 127.738C1090.64 127.387 1088.51 127.016 1085.82 126.625C1083.16 126.195 1080.74 125.688 1078.55 125.102C1072.57 123.539 1068.14 121.117 1065.25 117.836C1062.36 114.516 1060.91 110.395 1060.91 105.473C1060.91 99.1445 1063.9 93.8906 1069.88 89.7109C1075.89 85.4922 1084.1 83.3828 1094.49 83.3828C1099.41 83.3828 1104.12 83.8906 1108.61 84.9062C1113.14 85.8828 1116.68 86.9375 1119.21 88.0703V104.711H1117.4C1114.27 102.562 1110.7 100.824 1106.68 99.4961C1102.69 98.1289 1098.65 97.4453 1094.55 97.4453C1091.15 97.4453 1088.28 97.9141 1085.93 98.8516C1083.63 99.7891 1082.48 101.117 1082.48 102.836C1082.48 104.398 1083 105.59 1084.06 106.41C1085.11 107.23 1087.59 108.051 1091.5 108.871C1093.65 109.301 1095.95 109.73 1098.41 110.16C1100.91 110.551 1103.41 111.059 1105.91 111.684C1111.46 113.129 1115.56 115.414 1118.22 118.539C1120.88 121.625 1122.2 125.492 1122.2 130.141Z"></path>
          </g>
          <defs>
            <clipPath id="clip0_176_19">
              <rect width="1126" height="210" fill="white"></rect>
            </clipPath>
            <clipPath id="clip1_176_19">
              <rect
                width="214"
                height="214"
                fill="white"
                transform="translate(-4 -4)"
              ></rect>
            </clipPath>
          </defs>
        </svg>
      </a>
      {/* Product Hunt Link */}
      <a
        href=""
        target="_blank"
        rel="noreferrer"
        title="Featured on Product Hunt"
      >
        <svg
          className="w-28 cursor-pointer fill-base-content opacity-80 saturate-0 duration-100 hover:opacity-100 hover:saturate-100 md:w-32"
          viewBox="0 0 935 219"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_176_3)">
            <path
              d="M218.991 109.5C218.991 169.999 170.037 219 109.596 219C49.1552 219 0.200928 169.999 0.200928 109.5C0.200928 49.0012 49.1552 0 109.596 0C170.037 0 218.991 49.0012 218.991 109.5Z"
              fill="#DA552F"
            ></path>
            <path
              d="M124.182 109.5H93.1866V76.65H124.182C133.207 76.65 140.591 84.0413 140.591 93.075C140.591 102.109 133.207 109.5 124.182 109.5ZM124.182 54.75H71.3076V164.25H93.1866V131.4H124.182C145.332 131.4 162.47 114.245 162.47 93.075C162.47 71.905 145.332 54.75 124.182 54.75Z"
              fill="white"
            ></path>
            <path d="M333.947 96.0863C333.947 90.0638 329.298 86.4137 323.281 86.4137H307.145V105.668H323.281C329.298 105.668 333.947 102.018 333.947 96.0863ZM291.921 146V73H325.469C341.057 73 349.536 83.4938 349.536 96.0863C349.536 108.588 340.966 119.081 325.469 119.081H307.236V146H291.921Z"></path>
            <path d="M358.743 146V92.8013H372.418V99.8275C376.155 95.3563 382.537 91.5238 389.009 91.5238V104.846C388.006 104.664 386.821 104.573 385.271 104.573C380.713 104.573 374.697 107.128 372.509 110.504V146.091H358.743V146Z"></path>
            <path d="M434.864 118.716C434.864 110.686 430.123 103.66 421.554 103.66C413.076 103.66 408.336 110.686 408.336 118.716C408.336 126.929 413.076 133.864 421.554 133.864C430.123 133.864 434.864 126.838 434.864 118.716ZM394.114 118.716C394.114 104.025 404.416 91.5238 421.463 91.5238C438.693 91.5238 448.994 104.025 448.994 118.716C448.994 133.408 438.693 146 421.463 146C404.416 146 394.114 133.408 394.114 118.716Z"></path>
            <path d="M494.94 127.932V109.591C492.661 106.124 487.738 103.66 483.271 103.66C475.431 103.66 470.053 109.774 470.053 118.716C470.053 127.75 475.431 133.864 483.271 133.864C487.738 133.864 492.661 131.4 494.94 127.932ZM494.94 146V138.061C490.838 143.263 485.277 146 478.895 146C465.859 146 455.922 136.145 455.922 118.716C455.922 101.835 465.677 91.5238 478.895 91.5238C485.003 91.5238 490.838 94.0788 494.94 99.4625V73H508.705V146H494.94Z"></path>
            <path d="M557.204 146V138.152C553.648 141.985 547.449 146 538.971 146C527.576 146 522.197 139.795 522.197 129.666V92.8012H535.872V124.282C535.872 131.491 539.609 133.864 545.444 133.864C550.731 133.864 554.925 130.944 557.295 127.932V92.8012H570.969V146H557.204Z"></path>
            <path d="M581.088 118.716C581.088 102.839 592.666 91.5238 608.619 91.5238C619.285 91.5238 625.667 96.1775 629.131 100.923L620.197 109.318C617.736 105.668 613.998 103.751 609.258 103.751C600.962 103.751 595.219 109.774 595.219 118.808C595.219 127.841 601.053 133.955 609.258 133.955C613.998 133.955 617.736 131.765 620.197 128.298L629.131 136.693C625.667 141.438 619.285 146.183 608.619 146.183C592.666 146 581.088 134.685 581.088 118.716Z"></path>
            <path d="M640.891 131.674V104.664H632.322V92.71H640.891V78.5663H654.565V92.8013H665.049V104.755H654.565V128.115C654.565 131.491 656.297 133.955 659.306 133.955C661.311 133.955 663.317 133.225 664.046 132.313L666.964 142.715C664.958 144.54 661.311 146.091 655.568 146.091C645.905 146 640.891 141.073 640.891 131.674Z"></path>
            <path d="M752.383 146V114.519H718.562V146H703.337V73H718.562V101.196H752.383V73H767.789V146H752.383Z"></path>
            <path d="M816.561 146V138.152C813.006 141.985 806.807 146 798.329 146C786.933 146 781.555 139.795 781.555 129.666V92.8012H795.229V124.282C795.229 131.491 798.967 133.864 804.801 133.864C810.089 133.864 814.282 130.944 816.652 127.932V92.8012H830.327V146H816.561Z"></path>
            <path d="M878.734 146V113.333C878.734 106.124 874.996 103.66 869.162 103.66C863.783 103.66 859.681 106.671 857.311 109.683V146H843.636V92.8013H857.311V99.4625C860.684 95.63 867.065 91.5238 875.452 91.5238C886.938 91.5238 892.408 98.0025 892.408 108.04V146H878.734Z"></path>
            <path d="M908.817 131.674V104.664H900.248V92.71H908.817V78.5663H922.492V92.8013H932.975V104.755H922.492V128.115C922.492 131.491 924.224 133.955 927.232 133.955C929.238 133.955 931.243 133.225 931.973 132.313L934.89 142.715C932.884 144.54 929.238 146.091 923.494 146.091C913.831 146 908.817 141.073 908.817 131.674Z"></path>
          </g>
          <defs>
            <clipPath id="clip0_176_3">
              <rect width="935" height="219" fill="white"></rect>
            </clipPath>
          </defs>
        </svg>
      </a>
      {/* Twitter Link */}
      <a
        href="https://x.com/alberduris"
        target="_blank"
        rel="noreferrer"
        title="Featured on X.com"
      >
        <svg
          className="w-8 cursor-pointer fill-base-content opacity-80 contrast-50 saturate-0 duration-100 hover:opacity-100 hover:contrast-100 hover:saturate-100 md:w-9"
          viewBox="0 0 252 252"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_177_29)">
            <path
              d="M126 250.793C195.036 250.793 251 194.875 251 125.897C251 56.9181 195.036 1 126 1C56.9644 1 1 56.9181 1 125.897C1 194.875 56.9644 250.793 126 250.793Z"
              fill="black"
              stroke="white"
              strokeMiterlimit="10"
            ></path>
            <path
              d="M48.9999 53.5352L108.748 133.357L48.6233 198.256H62.1561L114.797 141.435L157.327 198.256H203.377L140.265 113.945L196.23 53.5352H182.697L134.219 105.865L95.0494 53.5352H48.9999ZM68.9004 63.4941H90.0554L183.474 188.297H162.319L68.9004 63.4941Z"
              fill="white"
            ></path>
          </g>
          <defs>
            <clipPath id="clip0_177_29">
              <rect width="252" height="252" fill="white"></rect>
            </clipPath>
          </defs>
        </svg>
      </a>
      {/* Reddit Link */}
      <a href="" target="_blank" rel="noreferrer" title="Featured on Reddit">
        <svg
          className="w-[5.5rem] cursor-pointer fill-base-content opacity-80 saturate-0 duration-100 hover:opacity-100 hover:saturate-100 md:w-24"
          viewBox="0 0 644 214"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_180_2)">
            <path
              d="M627.075 157.051V97.6266H633.795C634.727 97.7109 635.666 97.5995 636.552 97.2996C637.439 96.9997 638.253 96.518 638.942 95.8851C639.631 95.2523 640.181 94.4824 640.556 93.6247C640.931 92.767 641.123 91.8405 641.119 90.9044V90.7028C641.231 89.7931 641.155 88.8701 640.897 87.9906C640.639 87.1111 640.204 86.2937 639.619 85.5886C639.034 84.8834 638.311 84.3055 637.494 83.8902C636.677 83.475 635.784 83.2312 634.87 83.1739H627.075V72.0822C627.084 70.0116 626.315 68.0133 624.922 66.4822C623.528 64.9512 621.611 63.999 619.55 63.8139C617.432 63.6844 615.349 64.395 613.752 65.7918C612.154 67.1885 611.172 69.1588 611.016 71.2755V83.3083H604.297C603.365 83.2241 602.426 83.3354 601.54 83.6353C600.653 83.9352 599.839 84.417 599.15 85.0498C598.46 85.6826 597.911 86.4525 597.536 87.3102C597.161 88.1679 596.969 89.0945 596.973 90.0305V90.5011C596.861 91.4108 596.937 92.3337 597.195 93.2132C597.452 94.0927 597.887 94.9101 598.473 95.6153C599.058 96.3204 599.781 96.8984 600.598 97.3136C601.415 97.7289 602.308 97.9727 603.222 98.03H610.815V157.253C610.815 159.374 611.657 161.409 613.157 162.909C614.656 164.409 616.69 165.252 618.811 165.252C620.921 165.362 622.989 164.632 624.563 163.221C626.137 161.811 627.088 159.834 627.21 157.723C627.235 157.491 627.188 157.256 627.075 157.051Z"
              fill="#D7DADC"
            ></path>
            <path
              d="M577.554 83.3755C585.422 83.3755 591.799 76.9951 591.799 69.1244C591.799 61.2537 585.422 54.8733 577.554 54.8733C569.687 54.8733 563.31 61.2537 563.31 69.1244C563.31 76.9951 569.687 83.3755 577.554 83.3755Z"
              fill="#FF4500"
            ></path>
            <path
              d="M585.483 98.5005C585.483 96.379 584.641 94.3443 583.141 92.8441C581.642 91.3439 579.608 90.5011 577.487 90.5011C575.367 90.5011 573.333 91.3439 571.833 92.8441C570.334 94.3443 569.491 96.379 569.491 98.5005V157.051C569.491 159.173 570.334 161.207 571.833 162.708C573.333 164.208 575.367 165.051 577.487 165.051C579.608 165.051 581.642 164.208 583.141 162.708C584.641 161.207 585.483 159.173 585.483 157.051V98.5005Z"
              fill="#D7DADC"
            ></path>
            <path
              d="M467.223 53.9994C467.223 51.8779 466.381 49.8432 464.881 48.343C463.382 46.8428 461.348 46 459.227 46C457.107 46 455.073 46.8428 453.573 48.343C452.074 49.8432 451.232 51.8779 451.232 53.9994V89.7617C448.596 87.1123 445.451 85.0254 441.986 83.6273C438.521 82.2292 434.809 81.5489 431.074 81.6278C410.244 81.6278 392.841 100.786 392.841 124.314C392.841 147.842 409.706 167 430.805 167C434.654 167.094 438.483 166.411 442.062 164.99C445.641 163.569 448.897 161.441 451.635 158.732C451.92 159.74 452.403 160.682 453.057 161.501C453.711 162.32 454.522 163 455.442 163.501C456.362 164.002 457.373 164.314 458.416 164.418C459.458 164.523 460.511 164.418 461.512 164.109C463.062 163.643 464.436 162.72 465.455 161.461C466.474 160.202 467.09 158.665 467.223 157.051V53.9994ZM430.738 151.136C418.441 151.136 408.43 139.237 408.43 124.247C408.43 109.256 418.374 97.3578 430.738 97.3578C443.101 97.3578 452.979 109.323 452.979 124.247C452.979 139.17 443.101 150.799 430.805 150.799L430.738 151.136Z"
              fill="#D7DADC"
            ></path>
            <path
              d="M550.812 53.9994C550.812 51.8779 549.969 49.8432 548.47 48.343C546.97 46.8428 544.936 46 542.816 46C541.769 46 540.732 46.2073 539.766 46.6102C538.799 47.013 537.922 47.6033 537.185 48.347C536.448 49.0907 535.865 49.9731 535.471 50.9433C535.076 51.9134 534.878 52.9521 534.887 53.9994V89.7617C532.242 87.1248 529.095 85.0461 525.633 83.6489C522.17 82.2517 518.462 81.5644 514.729 81.6278C493.899 81.6278 476.496 100.786 476.496 124.314C476.496 147.842 493.294 167 514.393 167C518.287 167.131 522.167 166.465 525.795 165.043C529.423 163.622 532.722 161.474 535.492 158.732C535.776 159.74 536.26 160.682 536.914 161.501C537.568 162.32 538.379 163 539.299 163.501C540.219 164.002 541.23 164.314 542.272 164.418C543.315 164.523 544.368 164.418 545.369 164.109C546.924 163.651 548.303 162.73 549.323 161.47C550.343 160.209 550.956 158.668 551.08 157.051L550.812 53.9994ZM514.326 151.136C502.029 151.136 492.085 139.237 492.085 124.247C492.085 109.256 501.962 97.3578 514.326 97.3578C526.689 97.3578 536.567 109.323 536.567 124.247C536.567 139.17 526.689 150.799 514.393 150.799L514.326 151.136Z"
              fill="#D7DADC"
            ></path>
            <path
              d="M376.043 129.624C378.689 129.809 381.3 128.936 383.303 127.197C385.306 125.458 386.537 122.994 386.726 120.348V119.339C386.673 117.419 386.448 115.506 386.054 113.626C384.429 104.88 379.878 96.9483 373.15 91.1333C366.422 85.3183 357.916 81.9662 349.031 81.6278C328.201 81.6278 310.798 100.786 310.798 124.314C310.798 147.842 327.933 167 349.031 167C354.551 167.205 360.049 166.205 365.143 164.069C370.237 161.933 374.805 158.712 378.529 154.631C379.263 153.828 379.831 152.889 380.201 151.866C380.571 150.843 380.736 149.758 380.686 148.671C380.636 147.585 380.372 146.519 379.91 145.534C379.448 144.55 378.796 143.666 377.991 142.934L377.252 142.329C375.609 141.307 373.671 140.864 371.747 141.071C369.823 141.278 368.024 142.124 366.636 143.472C361.923 148.108 355.637 150.796 349.031 151.001C343.462 150.571 338.221 148.193 334.228 144.284C330.235 140.376 327.745 135.186 327.193 129.624H376.043ZM349.166 97.6267C354.072 97.964 358.739 99.8715 362.478 103.067C366.217 106.263 368.829 110.578 369.928 115.373H328.134C329.236 110.567 331.858 106.245 335.611 103.048C339.363 99.8513 344.046 97.95 348.964 97.6267H349.166Z"
              fill="#D7DADC"
            ></path>
            <path
              d="M311.604 89.8962C311.613 87.9899 310.94 86.1433 309.709 84.689C308.477 83.2347 306.766 82.2683 304.885 81.9639C299.583 81.0237 294.127 81.4979 289.066 83.3389C284.005 85.18 279.519 88.3227 276.059 92.4506V91.3751C275.876 89.3714 274.951 87.5086 273.465 86.1523C271.979 84.796 270.041 84.044 268.03 84.044C266.018 84.044 264.08 84.796 262.594 86.1523C261.109 87.5086 260.184 89.3714 260 91.3751V157.051C259.975 159.133 260.736 161.148 262.131 162.694C263.526 164.239 265.453 165.201 267.526 165.387C269.625 165.516 271.692 164.813 273.276 163.429C274.861 162.044 275.837 160.091 275.992 157.992C276.025 157.679 276.025 157.364 275.992 157.051V123.44C275.811 120.238 276.264 117.032 277.326 114.005C278.387 110.979 280.037 108.193 282.178 105.806C284.32 103.42 286.912 101.48 289.806 100.1C292.7 98.7192 295.838 97.9244 299.039 97.7612C300.248 97.694 301.459 97.694 302.668 97.7612H304.28C306.265 97.6093 308.12 96.7161 309.477 95.259C310.834 93.802 311.593 91.8876 311.604 89.8962Z"
              fill="#D7DADC"
            ></path>
          </g>
          <path
            d="M105.5 211C163.766 211 211 163.766 211 105.5C211 47.234 163.766 0 105.5 0C47.234 0 0 47.234 0 105.5C0 163.766 47.234 211 105.5 211Z"
            fill="#FF4500"
          ></path>
          <path
            d="M175.869 105.5C175.761 102.53 174.796 99.6555 173.09 97.2221C171.384 94.7887 169.011 92.9006 166.257 91.7855C163.503 90.6703 160.484 90.3757 157.566 90.9372C154.648 91.4987 151.955 92.8923 149.811 94.95C137.809 86.7918 123.702 82.2847 109.193 81.9735L116.051 49.0575L138.628 53.805C138.896 56.2999 140.045 58.6174 141.868 60.3416C143.691 62.0658 146.069 63.0837 148.575 63.2126C151.081 63.3416 153.551 62.5731 155.542 61.0451C157.532 59.5171 158.913 57.3297 159.436 54.8755C159.959 52.4214 159.59 49.8611 158.395 47.6544C157.201 45.4477 155.259 43.7389 152.918 42.835C150.577 41.931 147.991 41.8909 145.623 42.722C143.256 43.553 141.262 45.2008 139.999 47.3695L114.152 42.2C113.729 42.1073 113.292 42.0993 112.866 42.1767C112.441 42.2541 112.034 42.4152 111.671 42.6507C111.308 42.8862 110.995 43.1915 110.751 43.5487C110.507 43.906 110.336 44.3082 110.248 44.732L102.441 81.3405C87.7545 81.5619 73.4529 86.0724 61.2964 94.317C59.67 92.7867 57.7303 91.6284 55.6118 90.9223C53.4933 90.2162 51.2465 89.9792 49.0273 90.2277C46.8081 90.4762 44.6694 91.2043 42.7595 92.3615C40.8496 93.5187 39.2142 95.0773 37.9666 96.9294C36.7189 98.7815 35.8889 100.883 35.5341 103.087C35.1792 105.292 35.308 107.548 35.9115 109.698C36.515 111.848 37.5788 113.841 39.0291 115.539C40.4795 117.237 42.2817 118.599 44.3109 119.531C44.1921 121.077 44.1921 122.628 44.3109 124.173C44.3109 147.805 71.8464 167.006 105.817 167.006C139.788 167.006 167.324 147.805 167.324 124.173C167.443 122.628 167.443 121.077 167.324 119.531C169.927 118.238 172.111 116.233 173.624 113.75C175.136 111.267 175.914 108.407 175.869 105.5ZM70.3694 116.05C70.3694 113.963 70.9881 111.924 72.1474 110.189C73.3066 108.454 74.9543 107.102 76.8821 106.303C78.8098 105.505 80.9311 105.296 82.9776 105.703C85.0241 106.11 86.9039 107.115 88.3794 108.59C89.8548 110.065 90.8596 111.945 91.2667 113.992C91.6737 116.038 91.4648 118.16 90.6663 120.087C89.8678 122.015 88.5156 123.663 86.7807 124.822C85.0457 125.981 83.006 126.6 80.9194 126.6C79.5339 126.6 78.1621 126.327 76.8821 125.797C75.6021 125.267 74.4391 124.49 73.4594 123.51C72.4798 122.53 71.7026 121.367 71.1725 120.087C70.6423 118.807 70.3694 117.435 70.3694 116.05ZM131.665 145.062C124.18 150.703 114.971 153.574 105.606 153.186C96.2421 153.574 87.0329 150.703 79.5479 145.062C79.0993 144.516 78.87 143.822 78.9047 143.116C78.9394 142.409 79.2355 141.741 79.7356 141.241C80.2356 140.741 80.9037 140.445 81.61 140.41C82.3163 140.376 83.0103 140.605 83.5569 141.053C89.8999 145.706 97.6424 148.051 105.501 147.7C113.369 148.128 121.148 145.858 127.55 141.265C128.11 140.719 128.863 140.418 129.645 140.428C130.032 140.433 130.414 140.514 130.77 140.666C131.125 140.819 131.447 141.04 131.718 141.317C131.988 141.594 132.201 141.922 132.344 142.281C132.488 142.641 132.559 143.025 132.554 143.412C132.549 143.799 132.468 144.181 132.316 144.537C132.163 144.892 131.942 145.214 131.665 145.484V145.062ZM129.766 127.022C127.679 127.022 125.64 126.403 123.905 125.244C122.17 124.085 120.817 122.437 120.019 120.509C119.22 118.582 119.012 116.46 119.419 114.414C119.826 112.367 120.83 110.487 122.306 109.012C123.781 107.537 125.661 106.532 127.708 106.125C129.754 105.718 131.875 105.927 133.803 106.725C135.731 107.524 137.379 108.876 138.538 110.611C139.697 112.346 140.316 114.385 140.316 116.472C140.373 117.901 140.139 119.328 139.628 120.664C139.117 122 138.339 123.218 137.343 124.245C136.346 125.271 135.151 126.084 133.83 126.634C132.51 127.184 131.091 127.459 129.66 127.444L129.766 127.022Z"
            fill="white"
          ></path>
          <defs>
            <clipPath id="clip0_180_2">
              <rect
                width="383"
                height="121"
                fill="white"
                transform="translate(260 46)"
              ></rect>
            </clipPath>
          </defs>
        </svg>
      </a>
    </section>
  );
}

export default FeaturedOn;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import FeaturedOn from "@/components/FeaturedOn";

export default function Home() {
  return (
    <>
      <main>
        <FeaturedOn />
      </main>
    </>
  );
}`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "pain-points",
        title: "Pain Points",
        href: "/js/components/pain-points",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "pain points", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                Show the pain points when not having your product.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/pain-points-component.png"
                alt="Pain Points Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/PainPoints.js"
              >{`function PainPoints() {
  return (
    <section className="relative px-8 py-24" id="painpoints">
      <div className="relative mx-auto max-w-lg rounded-lg bg-base-300 p-8 text-center text-lg text-base-content md:p-16">
        <div className="space-y-4 leading-relaxed md:space-y-6">
          <div className="space-y-1 text-base-content/80">
            <p>
              <span className="font-medium text-red-400">4 hrs</span> to set up
              emails
            </p>
            <p>
              + <span className="font-medium text-red-400">6 hrs</span>{" "}
              designing a landing page
            </p>
            <p>
              + <span className="font-medium text-red-400">4 hrs</span> to
              handle Stripe webhooks
            </p>
            <p>
              + <span className="font-medium text-red-400">2 hrs</span> for SEO
              tags
            </p>
            <p>
              + <span className="font-medium text-red-400">1 hr</span> applying
              for Google Oauth
            </p>
            <p>
              + <span className="font-medium text-red-400">3 hrs</span> for DNS
              records
            </p>
            <p>
              + <span className="font-medium text-red-400">2 hrs</span> for
              protected API routes
            </p>
            <p>
              + <span className="font-medium text-red-400">∞ hrs</span>{" "}
              overthinking...
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 text-xl font-semibold md:flex-row">
            <p>
              = <span className="font-medium text-red-400">22+ hours</span> of
              headaches
            </p>
            <svg
              className="h-8 w-8 shrink-0 fill-neutral-content"
              viewBox="0 0 154 150"
            >
              <g clipPath="url(#clip0_8_2918)">
                <path d="M106.196 29.7328C107.476 28.8795 108.577 28.1164 109.707 27.3977C117.858 22.2126 126.71 21.138 135.917 23.4732C151.578 27.446 157.044 43.7028 152.161 56.1824C150.637 60.081 148.164 63.6849 145.705 67.1253C142.997 70.9156 138.859 72.8301 134.427 74.0109C132.051 74.6436 129.63 75.1096 126.995 75.7036C126.724 76.7242 126.426 77.7789 126.162 78.8429C124.755 84.5333 121.634 89.278 117.877 93.6518C115.055 96.9335 111.257 98.7338 107.151 99.5818C101.558 100.736 95.8973 101.66 90.2233 102.32C75.247 104.063 60.1757 103.771 45.1331 104.057C38.1644 104.292 31.1994 103.488 24.4674 101.672C12.2924 98.2193 4.94677 90.2106 1.95517 78.1373C-0.00242049 70.4929 0.21227 62.4541 2.5753 54.9255C6.52383 42.3022 15.3503 34.1364 27.0489 28.7374C28.9725 27.9224 30.5254 26.4225 31.4064 24.5282C37.939 11.6548 48.2539 3.0142 62.5575 0.785936C76.8419 -1.43971 89.1154 3.46842 98.3993 14.8684C101.369 18.5366 103.66 22.705 105.165 27.1779C105.446 28.0029 105.815 28.7975 106.196 29.7328ZM50.3463 95.8144C53.2637 95.8144 56.1877 95.9542 59.0966 95.7901C71.1993 95.1056 83.2924 94.2281 95.3998 93.6452C99.3293 93.5245 103.191 92.5853 106.737 90.8886C114.986 86.8456 118.859 80.1522 118.157 71.041C117.612 63.9775 113.2 58.5378 106.284 56.8753C97.6425 54.7973 89.7724 56.4289 83.0797 62.483C81.2551 64.133 79.6503 66.0239 77.9347 67.7941C76.1547 69.6318 74.5158 70.0643 72.8723 69.1579C71.2847 68.2824 70.5968 66.4998 71.2971 64.1917C72.3355 60.7788 71.7841 57.5625 70.541 54.3576C69.1004 50.7 67.0533 47.3117 64.4864 44.3343C56.5966 35.0412 42.4592 30.9744 31.459 35.3706C16.8332 41.212 6.45622 53.5513 8.26376 71.5706C9.84947 87.3838 17.5254 92.4907 28.8676 94.9842C29.1958 95.0564 29.5319 95.0984 29.862 95.164C36.642 96.5029 43.4941 96.3231 50.3463 95.8144ZM79.1233 55.1344C79.2959 55.1002 79.4659 55.0502 79.63 54.9857C80.0133 54.7566 80.4071 54.5388 80.7642 54.2736C87.4641 49.2933 95.027 47.3526 103.286 48.0384C114.415 48.9573 122.532 54.5832 125.952 65.5204C126.172 66.2234 126.496 66.8942 126.94 68.0021C129.405 67.0209 131.731 66.2576 133.915 65.1968C141.922 61.3067 145.669 54.7899 145.144 45.9162C144.707 38.5147 140.214 32.9471 132.996 31.2794C124.328 29.2742 116.489 31.012 109.85 37.114C108.04 38.7785 106.449 40.6801 104.721 42.4378C103.084 44.1035 101.481 44.4843 99.9076 43.6665C98.2884 42.8244 97.5356 41.0018 98.2332 38.7401C99.3228 35.2096 98.7636 31.8865 97.3938 28.6008C96.9632 27.5678 96.5136 26.5398 96.0096 25.5415C87.1733 8.04421 66.4593 4.0915 53.303 12.152C48.4799 15.0372 44.2502 18.8141 40.8393 23.2809C40.3847 24.0111 39.984 24.7733 39.6408 25.5621C59.8809 26.3871 72.8756 36.4281 79.1233 55.1344Z"></path>
                <path d="M95.939 122.676C96.3426 121.375 96.827 120.103 97.3895 118.863C99.0303 115.827 100.762 112.839 102.5 109.857C102.943 109.096 103.4 108.15 104.107 107.783C105.057 107.296 106.133 107.111 107.192 107.252C108.466 107.469 108.758 108.706 108.73 109.889C108.74 110.446 108.645 111 108.452 111.522C106.786 115.407 105.105 119.284 103.358 123.132C102.995 123.824 102.505 124.441 101.914 124.95C100.767 126.033 99.2581 126.597 97.9552 125.672C97.0114 124.998 96.5553 123.637 95.939 122.676Z"></path>
                <path d="M36.9705 111.129C36.5688 112.319 36.3142 113.164 35.9991 113.99C34.7619 117.206 33.4806 120.409 32.2579 123.634C31.0515 126.822 29.0616 128.163 26.8549 127.204C24.9857 126.389 24.4717 124.242 25.7528 121.358C27.2434 118.004 28.9216 114.729 30.5814 111.453C30.913 110.622 31.4692 109.9 32.1877 109.367C33.0744 108.879 34.3875 108.448 35.2172 108.769C36.0231 109.078 36.4474 110.369 36.9705 111.129Z"></path>
                <path d="M59.2449 124.396C59.8402 122.81 60.2143 121.526 60.7899 120.338C62.1977 117.433 63.6962 114.57 65.1657 111.694C65.4003 111.19 65.6774 110.707 65.9945 110.25C66.7381 109.261 67.8782 108.694 68.9185 109.288C69.7921 109.892 70.457 110.751 70.8219 111.748C70.9991 112.512 70.919 113.314 70.5941 114.028C69.3957 117.376 68.1841 120.73 66.8169 124.013C66.4087 125.054 65.6837 125.939 64.7443 126.543C63.7814 127.068 62.3001 127.4 61.3661 127.024C60.4321 126.648 59.9189 125.29 59.2449 124.396Z"></path>
                <path d="M127.026 127.614C126.877 128.401 126.679 129.176 126.432 129.937C125.325 132.618 124.301 135.347 122.977 137.92C122.268 139.304 121.251 140.506 120.005 141.435C117.998 142.879 115.898 141.737 115.794 139.248C115.726 138.133 115.937 137.02 116.408 136.008C117.998 132.936 119.765 129.953 121.504 126.959C121.745 126.45 122.154 126.039 122.662 125.794C123.581 125.54 124.722 125.221 125.49 125.561C126.228 125.888 126.608 127.015 127.026 127.614Z"></path>
                <path d="M48.1399 135.399C46.5706 140.064 45.038 144.239 42.4008 147.869C41.1695 149.563 39.3664 149.823 37.992 148.911C36.7181 148.066 36.3466 146.574 36.9767 144.759C37.1048 144.334 37.2812 143.923 37.502 143.538C39.4618 140.441 41.4162 137.34 43.4305 134.277C44.1426 133.196 45.2297 132.308 46.5023 133.121C47.2938 133.62 47.6897 134.738 48.1399 135.399Z"></path>
                <path d="M84.6108 136.308C82.773 139.941 81.1079 143.462 79.2183 146.861C78.8639 147.523 78.2633 148.018 77.5459 148.239C76.8286 148.46 76.0534 148.389 75.3879 148.043C73.8783 147.373 73.8698 145.913 74.1225 144.564C74.3089 143.463 74.6646 142.398 75.1772 141.406C76.461 139.051 77.8249 136.733 79.2872 134.485C80.1017 133.233 81.524 132.693 82.8085 133.484C83.5954 133.969 83.9301 135.185 84.6108 136.308Z"></path>
                <path d="M141.948 87.6658C140.242 91.7351 138.791 95.6075 136.982 99.3092C136.817 99.6735 136.576 99.9984 136.275 100.262C135.974 100.525 135.619 100.72 135.235 100.834C134.852 100.948 134.448 100.978 134.053 100.922C133.656 100.865 133.277 100.725 132.94 100.509C132.606 100.348 132.309 100.12 132.067 99.8408C131.824 99.5612 131.64 99.235 131.528 98.8819C131.415 98.5295 131.376 98.1573 131.412 97.7885C131.448 97.4203 131.559 97.0632 131.738 96.739C133.51 93.1344 135.504 89.6309 137.543 86.1654C138.122 85.1809 139.343 84.5337 140.443 85.3122C141.142 85.8077 141.452 86.85 141.948 87.6658Z"></path>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-1 text-center text-sm opacity-80">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path
            fillRule="evenodd"
            d="M10 5a.75.75 0 01.75.75v6.638l1.96-2.158a.75.75 0 111.08 1.04l-3.25 3.5a.75.75 0 01-1.08 0l-3.25-3.5a.75.75 0 111.08-1.04l1.96 2.158V5.75A.75.75 0 0110 5z"
            clipRule="evenodd"
          ></path>
        </svg>
        <p>There&apos;s an easier way</p>
      </div>
    </section>
  );
}

export default PainPoints;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/app/page.js"
              >{`import PainPoints from "@/components/PainPoints";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <PainPoints />
      </main>
    </>
  );
}
`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "countdown-timer",
        title: "Countdown Timer",
        href: "/js/components/countdown-timer",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "countdown timer",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/alberduris"
                  >
                    alberduris
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                A countdown timer showing days, hours, minutes, and seconds
                left. Can be used for counting down till Product Hunt launch.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/countdown-timer-component.png"
                alt="Countdown Timer Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/CountdownTimer.js"
              >{`"use client";

import { useState, useEffect } from "react";

const CountdownTimer = ({ initialTimeLeft }) => {
  const [timeLeft, setTimeLeft] = useState(initialTimeLeft);

  const calculateTimeLeft = () => {
    const difference = +new Date("2024-12-08") - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60), // Calculate seconds
      };
    }

    return timeLeft;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000); // Update every second
    return () => clearTimeout(timer); // Clear the timer on component unmount
  }, [timeLeft]);

  return (
    <div className="flex items-center justify-center gap-4 text-center">
      <div>
        <p className="mb-2 text-base text-gray-600 dark:text-gray-400">
          The Starter Kit is launching soon...
        </p>
        <div className="flex gap-4 rounded-lg bg-white p-3 text-center shadow-lg md:p-4 dark:bg-primary">
          <div>
            <p className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
              {timeLeft.days}
            </p>
            <p className="text-gray-900 dark:text-gray-100">Days</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
              {timeLeft.hours}
            </p>
            <p className="text-gray-900 dark:text-gray-100">Hours</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
              {timeLeft.minutes}
            </p>
            <p className="text-gray-900 dark:text-gray-100">Minutes</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
              {timeLeft.seconds}
            </p>
            <p className="text-gray-900 dark:text-gray-100">Seconds</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Pricing.js"
              >{`import CountdownTimer from "./CountdownTimer";

const Pricing = () => {
  return (
    <>
      <section>
        ...
        <CountdownTimer initialTimeLeft={10} />
        ...
      </section>
    </>
  );
};

export default Pricing;`}</CodeBlock>
            </div>
          </>
        ),
      },
      {
        slug: "built-with-shipfast",
        title: "Built With ShipFast",
        href: "/js/components/built-with-shipfast",
        edited: "2024-05-27",
        keywords: [
          "shipfast guide",
          "components",
          "built with shipfast",
          "javascript",
        ],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>
                  Credit goes to{" "}
                  <Link
                    className="link link-primary"
                    href="https://x.com/juanjovn"
                  >
                    Juanjo Valiño
                  </Link>{" "}
                  for re-creating this ShipFast component.
                </p>
              </Callout>
              <div className="mb-10 rounded-lg border border-base-content/20 p-4">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#code">Code</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#usage">Usage</Link>
                  </li>
                </ul>
              </div>
              <p className="font-medium text-base-content">
                Built with ShipFast badge with affiliate link.
              </p>
              <Image
                className="my-8 rounded-lg"
                src="/built-with-shipfast-component.png"
                alt="Built With ShipFast Component"
                width={1000}
                height={500}
              />
              <h2 id="code" className={styles.h2}>
                Code
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/BuiltWithShipFast.js"
              >{`import Image from "next/image";

const BuiltWithShipFast = () => {
  return (
    <a
      className="mt-4 inline-block cursor-pointer rounded border border-base-content/20 px-2 py-1 text-sm text-base-content/80 duration-200 hover:border-base-content/40 hover:bg-base-300 hover:text-base-content/90"
      href="https://shipfa.st/?via=YOUR_AFFILIATE_HERE"
      target="_blank"
    >
      <div className="flex items-center gap-1">
        <span>Built with</span>
        <span className="flex items-center gap-0.5 font-bold tracking-tight text-base-content">
          <Image
            alt="ShipFast logo"
            fetchPriority="high"
            width="20"
            height="20"
            decoding="async"
            className="h-5 w-5"
            style={{
              color: "transparent",
            }}
            src="/logo_transparent.png"
          />
          ShipFast
        </span>
      </div>
    </a>
  );
};

export default BuiltWithShipFast;`}</CodeBlock>
              <h2 id="usage" className={styles.h2}>
                Usage
              </h2>
              <CodeBlock
                lang="javascript"
                title="/components/Footer.js"
              >{`<p className="mt-3 text-sm text-base-content/60">
  Copyright © {new Date().getFullYear()} - All rights reserved
</p>
<BuiltWithShipFast />`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>
                Tips
              </h3>
              <ul className="mb-4 list-inside list-disc space-y-6 leading-relaxed">
                <li className="list-item">
                  Download the ShipFast logo{" "}
                  <CodeInline>logo_transparent.png</CodeInline> from the Footer
                  on{" "}
                  <Link className="link link-primary" href="https://shipfa.st">
                    shipfa.st
                  </Link>{" "}
                  and paste it in your <CodeInline>/public</CodeInline> folder.
                </li>
              </ul>
            </div>
          </>
        ),
      },
    ],
  },
  {
    slug: "templates",
    title: "Templates",
    href: "/js/templates",
    icon: "LayoutTemplate",
    edited: "2024-05-27",
    keywords: ["shipfast guide", "templates", "javascript"],
    content: (
      <>
        <div className="flex max-w-xl flex-col space-y-8 text-base-content/80">
          <h2 id="templates" className={styles.h2}>
            JS Templates
          </h2>
          <div className="space-y-4 leading-relaxed">
            <h3 id="shipfast-guide-template" className={styles.h3}>
              ShipFast Guide Template
            </h3>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://shipfast.guide/?msopen=/content/shipfast-guide-js-zip"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Download ShipFast Guide Template
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/shipfast-guide-template.png"
                alt="ShipFast Guide Template"
                fill={true}
              />
            </Link>
            <ul className="mb-4 list-inside list-disc space-y-4 leading-relaxed">
              <li className="list-item">Docs Folders and Files</li>
              <li className="list-item">Free & Exlusive Components</li>
              <li className="list-item">Getting Started in Content File</li>
              <li className="list-item">
                Pre-configured sitemap.js & robots.js files
              </li>
            </ul>
          </div>
          <div className="space-y-4 leading-relaxed">
            <h3 id="dashboard-template" className={styles.h3}>
              Dashboard Template (Coming Soon)
            </h3>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://shipfast.guide/?msopen=/content/dashboard-js-zip"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Download Dashboard Template
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/coming-soon.png"
                alt="Dashboard Template"
                fill={true}
              />
            </Link>
          </div>
        </div>
      </>
    ),
  },
  {
    slug: "deployment",
    title: "Deployment",
    href: "/js/deployment",
    icon: "Rocket",
    edited: "2024-05-27",
    keywords: ["shipfast guide", "deployment", "javascript"],
    content: (
      <>
        <div className="space-y-8 leading-relaxed">
          <div className="mb-10 rounded-lg border border-base-content/20 p-4">
            <h3 className={styles.toc}>Table of Contents:</h3>
            <ul className="space-y-2 leading-relaxed">
              <li className="list-item">
                <Link href="#setup">Setup</Link>
              </li>
              <ul className="ml-6 space-y-2 leading-relaxed">
                <li className="list-item">
                  <Link href="#mongodb">MongoDB</Link>
                </li>
                <li className="list-item">
                  <Link href="#supabase">Supabase</Link>
                </li>
              </ul>
              <li className="list-item">
                <Link href="#cache-issues">Cache Issues</Link>
              </li>
            </ul>
          </div>
          <h2 id="setup" className={styles.h2}>
            Setup
          </h2>
          <h3 id="nextauth-mongodb" className={styles.h3}>
            NextAuth & MongoDB
          </h3>
          <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
            <li className="list-item">
              Commit your code and push to a private repo on GitHub.
            </li>
            <li className="list-item">
              Use Vercel to create a new project based on the GitHub repo.
            </li>
            <li className="list-item">
              Set the right environment variables before deploying as the{" "}
              <CodeInline>.env.local</CodeInline> is not committed.
            </li>
            <Callout type="warning">
              <p>
                Make sure <CodeInline>NEXTAUTH_URL</CodeInline> matches your
                domain name for auth features to work. Change{" "}
                <CodeInline>NEXTAUTH_SECRET</CodeInline> to anything else.
              </p>
            </Callout>
            <li className="list-item">
              Using Stripe? Follow the{" "}
              <Link
                className="link link-primary"
                href="/js/guides/stripe-payments#production-checklist"
              >
                Stripe Production Checklist
              </Link>
              .
            </li>
          </ul>
          <h3 id="supabase" className={styles.h3}>
            Supabase
          </h3>
          <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
            <li className="list-item">
              Commit your code and push to a private repo on GitHub.
            </li>
            <li className="list-item">
              Use Vercel to create a new project based on the GitHub repo.
            </li>
            <li className="list-item">
              Set the right environment variables before deploying as the{" "}
              <CodeInline>.env.local</CodeInline> is not committed.
            </li>
            <li className="list-item">
              Using Google Oauth? Follow the{" "}
              <Link
                className="link link-primary"
                href="/js/guides/user-auth#supabase-production-checklist"
              >
                Stripe Production Checklist
              </Link>
              .
            </li>
            <li className="list-item">
              Using Stripe? Follow the{" "}
              <Link
                className="link link-primary"
                href="/js/guides/stripe-payments#production-checklist"
              >
                Stripe Production Checklist
              </Link>
              .
            </li>
          </ul>
          <h2 id="cache-issues" className={styles.h2}>
            Cache Issues
          </h2>
          <p className="font-medium text-base-content">
            If you are having issues with the cache, for example opengraph
            images not showing up, you need to redeploy the project without
            build cache.
          </p>
          <div className="divider"></div>
          <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-yellow-500/50 duration-100 hover:border-yellow-500"
              href="https://indiepa.ge/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Indie Page
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-yellow-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/indie-page.png"
                alt="Indie Page"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-pink-500/50 duration-100 hover:border-pink-500"
              href="https://launchvir.al/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Launch Viral
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-pink-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/launch-viral.png"
                alt="Launch Viral"
                fill={true}
              />
            </Link>
          </div>
        </div>
      </>
    ),
  },
  {
    slug: "extras",
    title: "Extras",
    href: "/js/extras",
    icon: "Cherry",
    edited: "2024-05-27",
    keywords: ["shipfast guide", "extras", "javascript"],
    content: (
      <>
        <div className="space-y-8 leading-relaxed">
          <div className="mb-10 rounded-lg border border-base-content/20 p-4">
            <h3 className={styles.toc}>Table of Contents:</h3>
            <ul className="space-y-2 leading-relaxed">
              <li className="list-item">
                <Link href="#templates">Templates</Link>
              </li>
              <li className="list-item">
                <Link href="#themes">Themes</Link>
              </li>
              <li className="list-item">
                <Link href="#fonts">Fonts</Link>
              </li>
              <li className="list-item">
                <Link href="#logo-and-social-images">Logo & Social Images</Link>
              </li>
              <li className="list-item">
                <Link href="#useful-resources">Useful Resources</Link>
              </li>
            </ul>
          </div>
          <h2 id="templates" className={styles.h2}>
            Templates
          </h2>
          <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
              href="https://tailwindui.com/templates?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Tailwind UI
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/tailwindui.png"
                alt="Tailwind UI"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-yellow-500/50 duration-100 hover:border-yellow-500"
              href="https://daisyui.com/store/?aff=m7pRK&ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Daisy UI
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-yellow-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/daisyui.jpg"
                alt="Daisy UI"
                fill={true}
              />
            </Link>
          </div>
          <div className="divider"></div>
          <h2 id="themes" className={styles.h2}>
            Themes
          </h2>
          <p className="font-medium text-base-content">
            ShipFast uses DaisyUI for it’s themes.
          </p>
          <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-yellow-500/50 duration-100 hover:border-yellow-500"
              href="https://daisyui.com/docs/themes/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Daisy UI Themes
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-yellow-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/daisyui.jpg"
                alt="Daisy UI"
                fill={true}
              />
            </Link>
          </div>
          <p className="font-medium text-base-content">
            To edit the theme in ShipFast you have have to first add the theme
            in the <CodeInline>tailwind.config.js</CodeInline> file:
          </p>
          <CodeBlock
            language="javascript"
            title="tailwind.config.js"
          >{`daisyui: {
  themes: ["light", "dark", "halloween"],
},`}</CodeBlock>
          <p className="font-medium text-base-content">
            And to then use theme you have to edit the colors section of the{" "}
            <CodeInline>config.js</CodeInline> file:
          </p>
          <CodeBlock language="javascript" title="config.js">{`colors: {
    theme: "halloween",
    main: themes["halloween"]["primary"],
  },`}</CodeBlock>
          <p className="font-medium text-base-content">
            To override the colors used in the theme edit the theme in the{" "}
            <CodeInline>tailwind.config.js</CodeInline> file like this:
          </p>
          <CodeBlock
            language="javascript"
            title="tailwind.config.js"
          >{`daisyui: {
  themes: [
    "light",
    "dark",
    {
      "halloween": {
        primary: "#ffbe1a",
        "base-100": "#212121",
        "base-200": "#0f0f0f",
        "text-base-content": "#cfcfcf",
        "bg-hover": "4a4949"
      }
    }
  ],
},`}</CodeBlock>
          <div className="divider"></div>
          <h2 id="fonts" className={styles.h2}>
            Fonts
          </h2>
          <p className="font-medium text-base-content">
            ShipFast by default uses Google Fonts which is free.
          </p>
          <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
              href="https://fonts.google.com/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Google Fonts
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/googlefonts.png"
                alt="Google Fonts"
                fill={true}
              />
            </Link>
          </div>
          <p className="font-medium text-base-content">
            ShipFast website and documentation uses{" "}
            <CodeInline>Bricolage_Grotesque</CodeInline> for the font.
          </p>
          <p className="font-medium text-base-content">
            You can use the same font or use another by editing the{" "}
            <CodeInline>/app/layout.js</CodeInline> file:
          </p>
          <CodeBlock
            language="javascript"
            title="/app/layout.js"
          >{`import { Bricolage_Grotesque } from "next/font/google";

const font = Bricolage_Grotesque({ subsets: ["latin"] });`}</CodeBlock>
          <div className="divider"></div>
          <h2 id="logo-and-social-images" className={styles.h2}>
            Logo & Social Images
          </h2>
          <ul className="mb-4 list-inside list-decimal space-y-6 leading-relaxed">
            <li className="list-item">
              Add your own logo in the <CodeInline>/app</CodeInline> folder and
              name it <CodeInline>icon.png</CodeInline>.
            </li>
            <Callout type="info">
              <p>
                Not using .png extension? Update components that use icon.png
                like the <CodeInline>Header</CodeInline> component.
              </p>
            </Callout>
            <li className="list-item">
              Create your site favicon with this free{" "}
              <Link
                className="link link-primary"
                href="https://realfavicongenerator.net/"
                target="_blank"
              >
                Favicon Generator
              </Link>
              . Download the zip file and put this 2 files in the{" "}
              <CodeInline>/app</CodeInline> folder:
            </li>
            <ul className="mb-4 ml-6 list-inside list-disc space-y-6 leading-relaxed">
              <li className="list-item">
                <CodeInline>apple-touch-icon.png</CodeInline> (rename it{" "}
                <CodeInline>apple-icon.png</CodeInline>)
              </li>
              <li className="list-item">
                <CodeInline>favicon.ico</CodeInline>
              </li>
            </ul>
            <li className="list-item">
              Create a 200x50 logo with your name like the one below. Name it{" "}
              <CodeInline>logoAndName.png</CodeInline> and add it to the{" "}
              <CodeInline>/public</CodeInline> folder. Next-Auth will
              automatically add it to your login pages.
            </li>
            <Image
              className="my-8 rounded-lg"
              src="/shipfast-logo.png"
              alt="ShipFast Logo"
              width={1000}
              height={500}
            />
            <CodeBlock
              language="javascript"
              title="/libs/next-auth.js"
            >{`theme: {
  brandColor: config.colors.main,
  logo: \`https://\${config.domainName}/logoAndName.png\`,
},`}</CodeBlock>
            <li className="list-item">
              Create two 1200x660 images for social media sharing. Name the
              first <CodeInline>opengraph-image.png</CodeInline> and the second{" "}
              <CodeInline>twitter-image.png</CodeInline> and add them to the{" "}
              <CodeInline>/app</CodeInline> folder.
            </li>
          </ul>
          <p className="font-medium text-base-content">
            NextJS will automatically reference them in the{" "}
            <CodeInline>{`<head />`}</CodeInline> of your HTML page. Read more
            about{" "}
            <Link
              className="link link-primary"
              href="https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons#icon"
              target="_blank"
            >
              metadata file convention
            </Link>
            .
          </p>
          <div className="divider"></div>
          <h2 id="useful-resources" className={styles.h2}>
            Useful Resources
          </h2>
          <div className="flex max-w-xl flex-col space-y-12 text-base-content/80">
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://logofa.st/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  LogoFast
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/logofast.png"
                alt="LogoFast"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
              href="https://undraw.co/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Undraw
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/undraw.png"
                alt="Undraw"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-purple-500/50 duration-100 hover:border-purple-500"
              href="https://heropatterns.com/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Hero Patterns
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/hero-patterns.png"
                alt="Hero Patterns"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-purple-500/50 duration-100 hover:border-purple-500"
              href="https://heroicons.com/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Hero Icons
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/hero-icons.jpg"
                alt="Hero Icons"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-red-500/50 duration-100 hover:border-red-500"
              href="https://lucide.dev/icons/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Lucide Icons
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-red-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/lucide-icons.png"
                alt="Lucide Icons"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-pink-500/50 duration-100 hover:border-pink-500"
              href="https://www.figma.com/community/file/1019353050314527791?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Doodle Icons
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-pink-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/doodle-icons.png"
                alt="Doodle Icons"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-blue-500/50 duration-100 hover:border-blue-500"
              href="https://app.haikei.app/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Haikei
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/haikei.png"
                alt="Haikei"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://snippets.alexandru.so/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Tailwind Snippets
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/tailwind-snippets.png"
                alt="Tailwind Snippets"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-yellow-500/50 duration-100 hover:border-yellow-500"
              href="https://overflow-design.lemonsqueezy.com/?aff=m7pRK&ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Overflow Design
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-yellow-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/overflow-design.jpg"
                alt="Overflow Design"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-green-500/50 duration-100 hover:border-green-500"
              href="https://www.nichetools.net/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Niche Tools
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-green-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/niche-tools.png"
                alt="Niche Tools"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-purple-500/50 duration-100 hover:border-purple-500"
              href="http://screen.studio/@m7pRK?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Screen Studio
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/screen-studio.png"
                alt="Screen Studio"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://shipfast.beehiiv.com/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  ShipFast Newsletter
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/shipfast-newsletter.png"
                alt="ShipFast Newsletter"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://marclou.beehiiv.com/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Marc Lou Newsletter
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/marc-lou-newsletter.png"
                alt="Marc Lou Newsletter"
                fill={true}
              />
            </Link>
            <Link
              className="relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500"
              href="https://billnalen.beehiiv.com/?ref=shipfast_guide"
              target="_blank"
            >
              <div className="relative z-20 space-y-6 px-16 py-16 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Bill Nalen Newsletter
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image
                className="absolute inset-0 h-full w-full object-cover object-center"
                src="/bill-nalen-newsletter.png"
                alt="Bill Nalen Newsletter"
                fill={true}
              />
            </Link>
          </div>
        </div>
      </>
    ),
  },
];
