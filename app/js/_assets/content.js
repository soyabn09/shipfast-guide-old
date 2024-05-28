import CodeBlock from "@/components/CodeBlock";
import DiffBlock from "@/components/DiffBlock";
import Callout from "@/components/Callout";
import Link from "next/link";
import CodeInline from "@/components/CodeInline";
import Image from "next/image";
import Icons from "@/components/Icons";

export const styles = {
  h2: "font-bold text-3xl mb-6 text-base-content",
  h3: "text-2xl font-bold mb-4 text-base-content",
  toc: "text-xl font-medium mb-4 text-base-content",
  p: "text-base-content font-medium",
  ul: "list-inside list-decimal space-y-6 leading-relaxed mb-4",
  li: "list-item"
};

export const external = [
  { href: "https://shipfa.st/?via=shipfast-guide&ref=shipfast_guide", text: "Buy ShipFast", icon: "ShoppingCart", target: "_blank" },
  { href: "https://soyabnandhla.beehiiv.com/subscribe?ref=shipfast_guide", text: "Newsletter", icon: "Newspaper", target: "_blank" },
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
          <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
            <h3 className={styles.toc}>Table of Contents:</h3>
            <ul className="space-y-2 leading-relaxed">
              <li className="list-item">
                <Link href="#prerequisites">Prerequisites</Link>
              </li>
              <li className="list-item">
                <Link href="#installation">Installation</Link>
              </li>
              <ul className="space-y-2 leading-relaxed ml-6">
                <li className="list-item">
                  <Link href="#nextauth-mongo">NextAuth &amp; Mongo</Link>
                </li>
                <li className="list-item">
                  <Link href="#supabase">Supabase</Link>
                </li>
              </ul>
            </ul>
          </div>
          <h2 id="prerequisites" className={styles.h2}>Prerequisites</h2>
          <p className="text-base-content my-8">
            To use ShipFast you will first need to have the following installed:
          </p>
          <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
            <li className="list-item">
              Node.js 18.17+
            </li>
            <Callout type="info">
              <p>To run ShipFast you will need to have Node.js and NPM installed on your machine. You can download it from the <Link className="link link-primary" href="https://nodejs.org/en/download/" target="_blank">Node.js website</Link>.</p>
            </Callout>
            <li className="list-item">
              Git
            </li>
            <Callout type="info">
              <p>Git is a version control system and you will need it to get the code from the repository. You can download it from the <Link className="link link-primary" href="https://git-scm.com/downloads" target="_blank">Git website</Link>.</p>
            </Callout>
            <li className="list-item">
              Stripe CLI
            </li>
            <Callout type="info">
              <p>Stripe CLI is a command-line tool that will allow you to test the webhook process. You can download it from the <Link className="link link-primary" href="https://stripe.com/docs/stripe-cli" target="_blank">Stripe CLI documentation</Link>.</p>
            </Callout>
          </ul>
        </div>
        <div>
          <h2 id="installation" className={styles.h2}>Installation</h2>
          <div>
            <h3 id="nextauth-mongo" className={styles.h3}>JS with Next Auth & Mongo</h3>
            <div className="space-y-6">
              <CodeBlock lang="shell" title="Terminal">{`git clone https://github.com/Marc-Lou-Org/ship-fast.git [YOUR_APP_NAME]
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
              <p className="text-base-content font-semibold">config.js file</p>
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
            <h3 id="supabase" className={styles.h3}>JS with Supabase</h3>
            <div className="space-y-6">
              <CodeBlock lang="shell" title="Terminal">{`git clone https://github.com/Marc-Lou-Org/ship-fast.git [YOUR_APP_NAME]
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
              <p className="text-base-content font-semibold">config.js file</p>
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
        <div className="flex flex-col space-y-12 text-base-content/80 max-w-xl">
          <Link className="block relative border-2 rounded-xl border-dashed border-blue-500/50 hover:border-blue-500 duration-100 cursor-pointer overflow-hidden" href="https://billnalen.beehiiv.com?ref=shipfast_guide" target="_blank">
            <div className="relative z-20 px-16 py-16  space-y-6 text-center">
              <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                Bill Nalen&apos;s Newsletter
              </p>
              <p className="text-gray-300 drop-shadow">Detailed ShipFast Tutorials & Guides</p>
            </div>
            <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
            <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/bill-nalen-newsletter.png" alt="Bill Nalen's Newsletter" fill={true} />
          </Link>
          <Link className="block relative border-2 rounded-xl border-dashed border-pink-500/50 hover:border-pink-500 duration-100 cursor-pointer overflow-hidden" href="https://www.youtube.com/@marc-lou/streams?ref=shipfast_guide" target="_blank">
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
    href: "/js/guides",
    icon: "Book",
    edited: "2024-05-22",
    keywords: ["shipfast guide", "guides", "javascript"],
    content: (
      <>
        <div className="space-y-8 leading-relaxed">
          <p className="text-base-content font-medium">
            This is a collection of guides to help you with certain parts of ShipFast. If you&apos;re looking for a tutorial, check out the <Link className="link link-primary" href="/js/tutorials">Tutorials</Link> page.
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
              <p className="text-base-content font-medium">
                Now that you have setup ShipFast, you can follow this simple tutorial to create a landing page and add forms to collect emails for a waitlist.
              </p>
              <div className="space-y-4">
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                  <li className="list-item">
                    Delete everything in <CodeInline>/app/page.js</CodeInline>, and paste this:
                  </li>
                  <CodeBlock lang="javascript" title="/app/page.js">{`import { Suspense } from "react";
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
                          To collect emails for a waitlist, set up a <Link className="link link-primary" href="/js/guides/database">database</Link>.
                        </li>
                        <li className="list-item">
                          Replace the main call-to-action button in <CodeInline>Hero</CodeInline>, <CodeInline>Pricing</CodeInline>, and <CodeInline>CTA</CodeInline> with this:
                        </li>
                        <CodeBlock lang="javascript" title="/componets/Hero.js">{`import ButtonLead from "@/components/ButtonLead";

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
                    It&apos;s time to deploy! If you require help here&apos;s a <Link className="link link-primary" href="/js/deployment">simple tutorial</Link>.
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
        href: "/js/guides/page-types",
        edited: "2024-05-22",
        keywords: ["shipfast guide", "guides", "page types", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#static-page">Static Page</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#private-page">Private Page</Link>
                  </li>
                  <ul className="space-y-2 leading-relaxed ml-6">
                    <li className="list-item">
                      <Link href="#nextauth-mongo">NextAuth &amp; Mongo</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#supabase">Supabase</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="static-page" className={styles.h2}>Static Page</h2>
              <p className="text-base-content font-medium">
                ShipFast comes with many components to help you build SEO-optimized pages (like a landing page) in no time.
              </p>
              <div className="space-y-4">
                <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                  <li className="list-item">
                    The <CodeInline>/components</CodeInline> folder contains all you need (hero, pricing, FAQ sections). Checkout each component docs.
                  </li>
                  <li className="list-item">
                    The <CodeInline>/libs/seo.js</CodeInline> file helps you set SEO tags to better rank on Google. Make sure to <Link className="link link-primary" href="/js/guides/seo">customize SEO tags</Link>.
                  </li>
                </ul>
                <p className="text-base-content font-medium">
                  A simple landing page can done like this in the <CodeInline>pages.js</CodeInline> file:
                </p>
                <CodeBlock lang="javascript" title="/app/page.js">{`import { getSEOTags } from "@/libs/seo";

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
              <h2 id="private-page" className={styles.h2}>Private Page</h2>
              <p className="text-base-content font-medium">
                Once <Link className="link link-primary" href="/js/guides/user-auth">user is authenticated</Link>, you can build private routes like a user dashboard, account, etc.
              </p>
              <Callout type="info">
                <p>If you want to make protected API calls, follow <Link className="link link-primary" href="/js/guides/api-call">this tutorial</Link>.</p>
              </Callout>
              <div className="space-y-4">
                <p className="text-base-content font-medium">
                  The <CodeInline>layout.js</CodeInline> in <CodeInline>/dashboard</CodeInline> ensures any pages & subpages are private. If the user is not authenticated, he&apos;ll be redirected to the login page (see <CodeInline>auth</CodeInline> in <CodeInline>config.js</CodeInline>).
                </p>
                <h3 id="nextauth-mongo" className={styles.h3}>NextAuth &amp; Mongo</h3>
                <p className="text-base-content font-medium">
                  Here&apos;s an example of a simple user dashboard showing private user data in a server component:
                </p>
                <CodeBlock lang="javascript" title="/app/dashboard/page.js">{`import { getServerSession } from "next-auth";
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
                <h3 id="supabase" className={styles.h3}>Supabase</h3>
                <p className="text-base-content font-medium">
                  Here&apos;s an example of a simple user dashboard showing private user data in a server component:
                </p>
                <CodeBlock lang="javascript" title="/app/dashboard/page.js">{`import { cookies } from "next/headers";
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
        )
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
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#google-oauth">Google Oauth</Link>
                  </li>
                  <ul className="space-y-2 leading-relaxed ml-6">
                    <li className="list-item">
                      <Link href="#google-nextauth-mongo">NextAuth &amp; Mongo</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#google-supabase">Supabase</Link>
                    </li>
                  </ul>
                  <li className="list-item">
                    <Link href="#magic-links">Magic Links</Link>
                  </li>
                  <ul className="space-y-2 leading-relaxed ml-6">
                    <li className="list-item">
                      <Link href="#magic-links-nextauth-mongo">NextAuth &amp; Mongo</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#magic-links-supabase">Supabase</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="google-oauth" className={styles.h2}>Google Oauth</h2>
              <h3 id="google-nextauth-mongo" className={styles.h3}>NextAuth &amp; Mongo</h3>
              <p className="text-base-content font-medium">
                ShipFast uses <Link className="link link-primary" href="https://next-auth.js.org/">NextAuth</Link> by default to authenticate users. You can configure it in the <CodeInline>/libs/next-auth.js</CodeInline> file.
              </p>
              <div className="space-y-4">
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                  <li className="list-item">
                    If you haven&apos;t done it yet, add this to your <CodeInline>.env.local</CodeInline>:
                  </li>
                  <CodeBlock lang="plaintext" title=".env.local">{`NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=4348yhu34h3ui4ofjndfsdfeirh4b637u5sfd3`}</CodeBlock>
                  <Callout type="warning"><CodeInline>NEXTAUTH_SECRET</CodeInline> is a random string that you&apos;ll need to generate. You can use <Link className="link" href="https://generate-secret.now.sh/">this tool</Link> to generate one.</Callout>
                  <li className="list-item">
                    Create a new project on <Link className="link link-primary" href="https://console.cloud.google.com/">Google Cloud</Link>.
                  </li>
                  <li className="list-item">
                    Go to APIs & Services then Credentials
                  </li>
                  <li className="list-item">
                    Click [Configure Consent Screen]
                  </li>
                  <li className="list-item">
                    Fill info. Use the ChatGPT prompts in <CodeInline>/tos/page.js</CodeInline>& <CodeInline>/privacy-policy/page.js</CodeInline>to generate yours automatically.
                  </li>
                  <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                    <li className="list-item">
                      Add <CodeInline>userinfo.email</CodeInline> & <CodeInline>userinfo.profile</CodeInline> to scope
                    </li>
                    <li className="list-item">
                      Add yourself as a test user
                    </li>
                    <li className="list-item">
                      Submit
                    </li>
                  </ul>
                  <li className="list-item">
                    Go to Credentials and click [+ Create Credentials] then [Oauth Client ID]
                  </li>
                  <li className="list-item">
                    Choose [Web Application].
                  </li>
                  <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                    <li className="list-item">
                      Add <CodeInline>http://localhost:3000</CodeInline> & <CodeInline>https://your-site.com</CodeInline> to Authorized JavaScript origins
                    </li>
                    <li className="list-item">
                      Add <CodeInline>http://localhost:3000/api/auth/callback/google</CodeInline> & <CodeInline>https://your-site.com/api/auth/callback/google</CodeInline> to Authorized redirect URIs (if you&apos;re using a subdomain like www, make sure to add it too).
                    </li>
                    <li className="list-item">
                      Click [Create]
                    </li>
                  </ul>
                  <li className="list-item">
                    Copy paste the Client ID in <CodeInline>GOOGLE_ID</CodeInline> and Client Secret in <CodeInline>GOOGLE_SECRET</CodeInline> to <CodeInline>.env.local</CodeInline>.
                  </li>
                  <li className="list-item">
                    Go to [Oauth Consent Screen] and click [Publish App] then submit for verification.
                  </li>
                  <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                    <li className="list-item">
                      Click [Prepare for verification] and fill the missing information.
                    </li>
                    <li className="list-item">
                      Google will email you and you will have to reply to start the process. You&apos;ll need to have your domain verified with <Link className="link link-primary" href="https://search.google.com/search-console">Google Search Console</Link>. You can go ahead and do that now.
                    </li>
                    <li className="list-item">
                      You can already login with Google on localhost. On production, it will work too but show a warning until you&apos;re verified (takes a few days).
                    </li>
                  </ul>
                </ul>
                <Callout type="info">
                  <p>The mongoDB adapter saves new users in the database when they successfully log in with Google. You have to <Link className="link link-primary" href="/js/guides/database">configure the database</Link> first.</p>
                </Callout>
              </div>
              <h3 id="google-supabase" className={styles.h3}>Supabase</h3>
              <div className="space-y-4">
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                  <li className="list-item">
                    Create a new project on <Link className="link link-primary" href="https://console.cloud.google.com/">Google Cloud</Link>.
                  </li>
                  <li className="list-item">
                    Go to APIs & Services then Credentials
                  </li>
                  <li className="list-item">
                    Click [Configure Consent Screen]
                  </li>
                  <li className="list-item">
                    Fill info. Use the ChatGPT prompts in <CodeInline>/tos/page.js</CodeInline>& <CodeInline>/privacy-policy/page.js</CodeInline>to generate yours automatically.
                  </li>
                  <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                    <li className="list-item">
                      Add <CodeInline>userinfo.email</CodeInline> & <CodeInline>userinfo.profile</CodeInline> to scope
                    </li>
                    <li className="list-item">
                      Add yourself as a test user
                    </li>
                    <li className="list-item">
                      Submit
                    </li>
                  </ul>
                  <li className="list-item">
                    Go to Credentials and click [+ Create Credentials] then [Oauth Client ID]
                  </li>
                  <li className="list-item">
                    Choose [Web Application].
                  </li>
                  <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                    <li className="list-item">
                      Add <CodeInline>http://localhost:3000</CodeInline> & <CodeInline>https://your-project.supabase.co</CodeInline> to Authorized JavaScript origins
                    </li>
                    <li className="list-item">
                      Add <CodeInline>https://your-project.supabase.co/auth/v1/callback</CodeInline> to Authorized redirect URIs (if you&apos;re using a subdomain like www, make sure to add it too).
                    </li>
                    <li className="list-item">
                      Click [Create]
                    </li>
                  </ul>
                  <li className="list-item">
                    Copy paste the Client ID in <CodeInline>GOOGLE_ID</CodeInline> and Client Secret in <CodeInline>GOOGLE_SECRET</CodeInline> to your Supabase dashboard (Authentication &gt; Providers &gt; Google).
                  </li>
                  <li className="list-item">
                    In Supabase, go to [Authentication] then [URL Configuration] and add <CodeInline>http://localhost:3000</CodeInline> to [Site URL]. Then add <CodeInline>http://localhost:3000/*</CodeInline> to [Redirect URLs].
                  </li>
                  <li className="list-item">
                    Go to [Oauth Consent Screen] and click [Publish App] then submit for verification.
                  </li>
                  <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                    <li className="list-item">
                      Click [Prepare for verification] and fill the missing information.
                    </li>
                    <li className="list-item">
                      Google will email you and you will have to reply to start the process. You&apos;ll need to have your domain verified with <Link className="link link-primary" href="https://search.google.com/search-console">Google Search Console</Link>. You can go ahead and do that now.
                    </li>
                    <li className="list-item">
                      You can already login with Google on localhost. On production, it will work too but show a warning until you&apos;re verified (takes a few days).
                    </li>
                  </ul>
                </ul>
                <Callout type="info">
                  <p>Going to production? In Supabase dashboard, go to [Authentication] then [URL Configuration] and add <CodeInline>https://your-domain.com</CodeInline> to [Site URL]. Then add <CodeInline>https://your-domain.com/*</CodeInline> to [Redirect URLs].</p>
                </Callout>
              </div>
              <div className="divider"></div>
              <h2 id="magic-links" className={styles.h2}>Magic Links</h2>
              <h3 id="magic-links-nextauth-mongo" className={styles.h3}>NextAuth &amp; Mongo</h3>
              <p className="text-base-content font-medium">
                ShipFast uses <Link className="link link-primary" href="https://next-auth.js.org/">NextAuth</Link> by default to authenticate users. You can configure it in the <CodeInline>/libs/next-auth.js</CodeInline> file.
              </p>
              <div className="space-y-4">
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                  <li className="list-item">
                    If you haven&apos;t done it yet, add this to your <CodeInline>.env.local</CodeInline>:
                  </li>
                  <CodeBlock lang="plaintext" title=".env.local">{`NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=4348yhu34h3ui4ofjndfsdfeirh4b637u5sfd3`}</CodeBlock>
                  <Callout type="warning"><CodeInline>NEXTAUTH_SECRET</CodeInline> is a random string that you&apos;ll need to generate. You can use <Link className="link" href="https://generate-secret.now.sh/">this tool</Link> to generate one.</Callout>
                  <li className="list-item">
                    If you haven&apos;t set up sending/receiving emails, <Link className="link link-primary" href="/js/guides/emails">do it first</Link>.
                  </li>
                  <li className="list-item">
                    In config.js file, add an <CodeInline>from</CodeInline> field to <CodeInline>mailgun.fromNoReply</CodeInline> (usually noreply@mail.yourdomain.com).
                  </li>
                </ul>
                <Callout type="info">
                  <p>The mongoDB adapter saves new users in the database when they click the login link they receive by email. You have to <Link className="link link-primary" href="/js/guides/database">configure the database</Link> first.</p>
                </Callout>
              </div>
              <h3 id="magic-links-supabase" className={styles.h3}>Supabase</h3>
              <p className="text-base-content font-medium">
                Supabase handles Magic Links automatically for you.
              </p>
              <div className="divider"></div>
              <p className="text-base-content font-medium">
                Once you&apos;ve setup either Magic Links or Google Oauth, you can login users with the <Link className="link link-primary" href="/js/components/button-sign-in">Button Sign In</Link> component.
              </p>
              <Callout type="info">
                <p>The <CodeInline>callbackUrl</CodeInline> variable in the <CodeInline>config.js</CodeInline> file is used across the app to redirect the user at the right place after a successful sign-up/login. It&apos;s usually a private page like <CodeInline>/dashboard</CodeInline>.</p>
              </Callout>
            </div>
          </>
        )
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
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#protected-api-calls">Protected API Calls</Link>
                  </li>
                  <ul className="space-y-2 leading-relaxed ml-6">
                    <li className="list-item">
                      <Link href="#nextauth-mongo">NextAuth &amp; Mongo</Link>
                    </li>
                    <li className="list-item">
                      <Link href="#supabase">Supabase</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <p className="text-base-content font-medium">
                Any file named <CodeInline>route.js</CodeInline> in the <CodeInline>/app/api</CodeInline> folder is an API endpoint. Use the helper <CodeInline>/libs/api.js</CodeInline> (axios instance with interceptors) to simplify API calls:
              </p>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Automatically display error messages
                </li>
                <li className="list-item">
                  Redirect to login page upon error 401
                </li>
                <li className="list-item">
                  Add <CodeInline>/api</CodeInline> as a base URL: /api/user/posts → /user/posts
                </li>
              </ul>
              <h2 id="protected-api-calls" className={styles.h2}>Protected API Calls</h2>
              <h3 id="nextauth-mongo" className={styles.h3}>NextAuth &amp; Mongo</h3>
              <div className="space-y-4">
                <p className="text-base-content font-medium">
                  NextAuth automatically handles the authentication with cookies. Just make a normal API call on the front-end like this:
                </p>
                <CodeBlock lang="javascript" title="/components/UserProfile.js">{`"use client";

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
                <p className="text-base-content font-medium">
                  In the backend, we get the session and we can use it to retrieve the user from the database. You have to <Link className="link link-primary" href="/js/guides/database">configure the database</Link> first.
                </p>
                <p className="text-base-content font-medium">
                  The API file should look like this:
                </p>
                <CodeBlock lang="javascript" title="/app/api/user/route.js">{`import { NextResponse } from "next/server";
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
              <h3 id="supabase" className={styles.h3}>Supabase</h3>
              <div className="space-y-4">
                <p className="text-base-content font-medium">
                  Supabase automatically handles the authentication with cookies. Just make a normal API call on the front-end like this:
                </p>
                <CodeBlock lang="javascript" title="/components/UserProfile.js">{`"use client";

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
                <p className="text-base-content font-medium">
                  In the backend, we get the session and we can use it to retrieve the user from the database. You have to <Link className="link link-primary" href="/js/guides/database">configure the database</Link> first.
                </p>
                <p className="text-base-content font-medium">
                  The API file should look like this:
                </p>
                <CodeBlock lang="javascript" title="/app/api/user/route.js">{`import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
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
        )
      },
      {
        slug: "privacy-policy-gpt",
        title: "Privacy Policy with GPT",
        href: "/js/guides/privacy-policy-gpt",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "privacy policy with gpt", "javascript"],
        content: (
          <>
            <div className="space-y-4 leading-relaxed">
              <p className="text-base-content font-medium">
                Privacy policy & terms of service are mandatory when you set a Stripe account or apply for Google Oauth consent screen.
              </p>
              <p className="text-base-content font-medium">
                ShipFast boilerplate includes ChatGPT prompts to help you generate these boring documents in minutes.
              </p>
              <p className="text-base-content font-medium">
                Go the the <CodeInline>/app/tos/page.js</CodeInline> & <CodeInline>/app/privacy-policy/page.js</CodeInline> files in the repo to get the prompts. Add your business details, prompt ChatGPT, and you&apos;re up & running!
              </p>
            </div>
          </>
        )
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
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#setup">Setup</Link>
                  </li>
                  <li className="list-item">
                    <Link href="#make-a-blog-in-minutes">Make a Blog in minutes</Link>
                  </li>
                </ul>
              </div>
              <h2 id="setup" className={styles.h2}>Setup</h2>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Open <CodeInline>config.js</CodeInline> file and add values for <CodeInline>appName</CodeInline>, <CodeInline>appDescription</CodeInline>, and <CodeInline>domainName</CodeInline>. These values will be used as default SEO tags. The helper <CodeInline>/libs/seo.js</CodeInline> adds all the important SEO tags (with your default values) to all pages thanks to the main <CodeInline>/app/layout.js</CodeInline> file.
                </li>
                <li className="list-item">
                  To add custom SEO tags to a page without rewriting all the tags, do this:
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
                  <p>Marc Lou recommends setting <CodeInline>title</CodeInline> & <CodeInline>andcanonicalUrlRelative</CodeInline>for each pages.</p>
                </Callout>
                <li className="list-item">
                  When relevant, add Structured Data to a page using the <CodeInline>renderSchemaTags()</CodeInline> function in <CodeInline>/libs/seo.js</CodeInline>. It helps Google understand better your website and can get you a rich snippet. Open the component for more documentation. Here&apos;s an example:
                </li>
                <CodeBlock lang="javascript" title="/app/page.js">{`import { renderSchemaTags } from "@/libs/seo";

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
                  There are 2 way to get a <CodeInline>sitemap.xml</CodeInline> & <CodeInline>robotx.txt</CodeInline> file.
                </li>
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                  <li className="list-item">
                    Add your root URL to siteUrl (i.e. https://yourdomain.com) in the <CodeInline>next-sitemap.config.js</CodeInline> file, in the root folder. It will generate a <CodeInline>sitemap.xml</CodeInline> & <CodeInline>robotx.txt</CodeInline> file for all your pages (at build time).
                  </li>
                  <li className="list-item">
                    Create a <CodeInline>robots.js</CodeInline> & <CodeInline>sitemap.js</CodeInline> file in the root folder and it will generate when people visit <CodeInline>/robots.txt</CodeInline> & <CodeInline>/sitemap.xml</CodeInline>.
                  </li>
                </ul>
              </ul>
              <CodeBlock lang="javascript" title="/app/robots.js">{`export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: 'https://example.com/sitemap.xml',
    }
}`}</CodeBlock>
              <CodeBlock lang="javascript" title="/app/sitemap.js">{`import { articles } from "./blog/_assets/content";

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
                <p>Claim your domain ownership on <Link className="link link-primary" href="https://search.google.com/search-console" target="_blank">Google Search Console</Link> to help indexing.</p>
              </Callout>
              <div className="divider"></div>
              <h2 id="make-a-blog-in-minutes" className={styles.h2}>Make a Blog in minutes</h2>
              <p className="text-base-content font-medium">
                In the <CodeInline>/app/blog/_assets</CodeInline> folder, you have a <CodeInline>content.js</CodeInline> file that contains all your blog posts, authors, categories and style. Simply add your content there and ShipFast will generate a blog for you. See the <Link className="link link-primary" href="/js/components/blog">blog section</Link> for more details.
              </p>
            </div>
          </>
        )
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
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#mongodb">MongoDB</Link>
                  </li>
                  <ul className="space-y-2 leading-relaxed ml-6">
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
                  <ul className="space-y-2 leading-relaxed ml-6">
                    <li className="list-item">
                      <Link href="#supabase-setup">Setup</Link>
                    </li>
                  </ul>
                </ul>
              </div>
              <h2 id="mongodb" className={styles.h2}>MongoDB</h2>
              <h3 id="mongodb-setup" className={styles.h3}>Setup</h3>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new project and deploy a cluster on <Link className="link link-primary" href="https://cloud.mongodb.com/" target="_blank">MongoDB Atlas</Link>
                </li>
                <Callout type="info">
                  <p>Run a local database for your dev setup so you can work offline and it&apos;s faster. You can read more <Link className="link link-primary" href="https://www.mongodb.com/docs/compass/current/">here</Link>.</p>
                </Callout>
                <li className="list-item">
                  In your project on MongoDB Altas, click [Network Access] then [+ Add IP Address]. Enter <CodeInline>0.0.0.0/0</CodeInline> in [Access List Entry]. This allows connections from your computer and your production deployment(s) (Vercel for instance).
                </li>
                <li className="list-item">
                  If you haven&apos;t done it yet, rename <CodeInline>.env.example</CodeInline> to <CodeInline>.env.local</CodeInline>. Then add your connection string to <CodeInline>MONGODB_URI</CodeInline> in <CodeInline>.env.local</CodeInline>.
                </li>
              </ul>
              <h3 id="mongoose" className={styles.h3}>Mongoose (Optional)</h3>
              <p className="text-base-content font-medium">
                Mongoose makes it easier to deal with MongoDB and has some cool features.
              </p>
              <p className="text-base-content font-medium">
                Models are defined in the folder <CodeInline>/models</CodeInline>. Add any new models there.
              </p>
              <p className="text-base-content font-medium">
                The plugin toJSON is added to all models to remove the <CodeInline>_id</CodeInline> and <CodeInline>__v</CodeInline> (easier on front-end). Also if you add <CodeInline>private: true</CodeInline> to any field it will be removed from the response. I.e. make email private so it&apos;s not sent to the front-end.
              </p>
              <div className="divider"></div>
              <h2 id="supabase" className={styles.h2}>Supabase</h2>
              <h3 id="supabase-setup" className={styles.h3}>Setup</h3>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  In Supabase SQL Editor, run this query to add a <CodeInline>profiles</CodeInline> table (an extension of the authenticated user to store data like Stripe <CodeInline>customer_id</CodeInline>, subscription access, etc...):
                </li>
                <CodeBlock lang="sql" title="Supabase SQL Editor">{`create table public.profiles (
  id uuid not null references auth.users on delete cascade,
  customer_id text,
  price_id text,
  has_access boolean,
  email text,

  primary key (id)
);

alter table public.profiles enable row level security;`}</CodeBlock>
                <li className="list-item">
                  Go to the new <CodeInline>profiles</CodeInline> table and add 2 RLS policies:
                </li>
                <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4 ml-6">
                  <li className="list-item">
                    Enable read access for authenticated users only
                  </li>
                  <li className="list-item">
                    Enable insert access for authenticated users only
                  </li>
                </ul>
                <Image className="rounded-lg my-8" src="/supabase-rls1.png" alt="Supabase RLS - Enable read access for authenticated users only" width={1000} height={500} />
                <Image className="rounded-lg my-8" src="/supabase-rls2.png" alt="Supabase RLS - Enable insert access for authenticated users only" width={1000} height={500} />
                <li className="list-item">
                  (Optional) If you want to collect leads with <Link className="link link-primary" href="/js/guides/button-lead">ButtonLead</Link>, create a new table called <CodeInline>leads</CodeInline> and add a RLS policy with insert access for anyone:
                </li>
                <CodeBlock lang="sql" title="Supabase SQL Editor">{`create table public.leads (
  id uuid default gen_random_uuid(),
  email text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,

  primary key (id)
);

alter table public.leads enable row level security;`}</CodeBlock>
              </ul>
            </div>
          </>
        )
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
                  <p>Mailgun silently removed their &quot;pay-as-you-go&quot; flex tier from their pricing page, but it&apos;s still there.</p>
                  <p>Start a free trial for the $35 tier, then cancel it. You&apos;ll be downgraded to the &quot;pay-as-you-go&quot; free tier. If you send &lt;1000 emails/mo you&apos;ll pay $1/mo.</p>
                  <p>Prefer to use Resend? Here&apos;s a <Link className="link link-primary" href="https://billnalen.beehiiv.com/p/replacing-mailgun-with-resend?ref=shipfast_guide">tutorial</Link> made by <Link className="link link-primary" href="https://x.com/nalenb">Bill Nalen</Link>.</p>
                </div>
              </Callout>
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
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
                    <Link href="#avoid-spam-folder-checklist">Avoid Spam Folder Checklist</Link>
                  </li>
                </ul>
              </div>
              <h2 id="setup" className={styles.h2}>Setup</h2>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new account on <Link className="link link-primary" href="https://www.mailgun.com/">Mailgun</Link>
                </li>
                <li className="list-item">
                  In [Sending] click [Domains] then [Add New Domain]. It&apos;s recommended to add a subdomain like <CodeInline>mail.yourdomain.com</CodeInline>
                </li>
                <Callout type="info">
                  <div className="space-y-4">
                    <p>If you pick the EU region, add the URL below to the Mailgun client setup in <CodeInline>/libs/mailgun.js</CodeInline> right under <CodeInline>username: &quot;api&quot;:</CodeInline> like this:</p>
                    <CodeBlock lang="javascript" title="/libs/mailgun.js" >{`url: "https://api.eu.mailgun.net/"`}</CodeBlock>
                  </div>
                </Callout>
                <li className="list-item">
                  Do all the DNS verification steps. If you use a subdomain, make sure it&apos;s reflected in your DNS records.
                </li>
                <li className="list-item">
                  Add extra DMARC for better deliverability: <CodeInline>TXT</CodeInline> | <CodeInline>_dmarc.mail.yourdomain.com</CodeInline> | <CodeInline>v=DMARC1; p=none</CodeInline>
                </li>
                <li className="list-item">
                  Go to [Domain Settings] then [SMTP Credentials] then [Reset Password], choose [Automatic] and then [Create Password]
                </li>
                <li className="list-item">
                  Click [Copy] at the bottom right of the modal. In <CodeInline>.env.local</CodeInline>, set <CodeInline>EMAIL_SERVER</CodeInline> without the brackets to:
                </li>
                <CodeBlock lang="plaintext" title=".env.local">{`EMAIL_SERVER=smtp://postmaster@[mail.yourdomain.com]:[copied_password]@smtp.mailgun.org:587`}</CodeBlock>
                <p>
                  or if you picked EU region then set <CodeInline>EMAIL_SERVER</CodeInline> without the brackets to:
                </p>
                <CodeBlock lang="plaintext" title=".env.local">{`EMAIL_SERVER=smtp://postmaster@[mail.yourdomain.com]:[copied_password]@smtp.eu.mailgun.org:587`}</CodeBlock>
                <li className="list-item">
                  In [Sending API Keys] click [Create sending key] and add it to <CodeInline>.env.local</CodeInline> as <CodeInline>MAILGUN_API_KEY</CodeInline>
                </li>
                <li className="list-item">
                  (skip if do not need to receive emails)
                </li>
                <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4 ml-6">
                  <li className="list-item">
                    In [Receiving] click [Create Route].
                  </li>
                  <li className="list-item">
                    Select [Match Recipient] and add the email you want to send from. (i.e. name@mail.yourdomain.com). Make sure to match the email you set up at <CodeInline>mailgun.supportEmail</CodeInline> in the <CodeInline>config.js</CodeInline> file.
                  </li>
                  <li className="list-item">
                    Forward to <CodeInline>https://[your-domain].com/api/webhook/mailgun</CodeInline>.
                  </li>
                  <li className="list-item">
                    Click [Create Route].
                  </li>
                  <li className="list-item">
                    Then add your receiving email (I use my Gmail for instance) in <CodeInline>mailgun.forwardREpliesTo</CodeInline> in the <CodeInline>config.js</CodeInline> file.
                  </li>
                </ul>
              </ul>
              <Callout type="info">
                <p>Check your records are valid on <Link className="link" href="https://mxtoolbox.com/SuperTool.aspx">MxToolbox</Link> (enter your subdomain if you used one)</p>
              </Callout>
              <h2 id="sending-emails" className={styles.h2}>Sending Emails</h2>
              <p className="text-base-content font-medium">
                There are 2 ways to send emails:
              </p>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  SMTP - Emails sent for magic login links will be sent using SMTP, for instance.
                </li>
                <li className="list-item">
                  Mailgun API - To send any other emails, use the <CodeInline>sendEmail()</CodeInline> function in <CodeInline>/libs/mailgun.js</CodeInline>.
                </li>
              </ul>
              <h2 id="receiving-emails" className={styles.h2}>Receiving Emails</h2>
              <p className="text-base-content font-medium">
                Mailgun doesn&apos;t forward emails automatically, nor store them.
              </p>
              <p className="text-base-content font-medium">
                So we created a route that match emails sent to our support email (<CodeInline>mailgun.supportEmail</CodeInline> in <CodeInline>config.js</CodeInline>) and forward them to our API (your-domain.com/api/webhook/mailgun) which forwards them to our <CodeInline>forwardRepliesTo</CodeInline> email in <CodeInline>config.js</CodeInline> file.
              </p>
              <p className="text-base-content font-medium">
                It automatically adds the sender in reply-to so you can reply directly from your inbox.
              </p>
              <div className="divider"></div>
              <h2 id="avoid-spam-folder-checklist" className={styles.h2}>Avoid Spam Folder Checklist</h2>
              <ul className="space-y-6 leading-relaxed mb-4">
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
                    <p>Avoid uncommon fonts, weird layout or extreme punctuation</p>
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
        )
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
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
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
                    <Link href="#production-checklist">Production Checklist</Link>
                  </li>
                </ul>
              </div>
              <h2 id="setup" className={styles.h2}>Setup</h2>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new account on <Link className="link link-primary" href="https://stripe.com/">Stripe</Link> and activate payments
                </li>
                <li className="list-item">
                  In your Settings → Business → Public Details, add your website URL
                </li>
                <li className="list-item">
                  In your Settings → Business → Branding, add your logo & colours
                </li>
                <li className="list-item">
                  In your Settings → Business→ Customer Emails, turn on emails for successful payments & refunds
                </li>
                <li className="list-item">
                  In your Settings → Billing → Customer Portal, activate link to customer portal (in case you need later)
                </li>
                <li className="list-item">
                  In the search box, type &apos;rules&apos; and click [Radar &gt; Rules] , make sure the first 3DS rule is enabled. I also turn on the second one (recommended). Make sure to block payments if CVC fails.
                </li>
                <li className="list-item">
                  Turn ON Test Mode
                </li>
              </ul>
              <h2 id="one-time-payments" className={styles.h2}>One Time Payments</h2>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new product and copy the price ID <CodeInline>price_1ju5GD464564</CodeInline> in <CodeInline>config.stripe.plans[0].priceId</CodeInline> in to the <CodeInline>config.js</CodeInline> file.
                </li>
                <li className="list-item">
                  In your Developers → API keys, copy your public & private keys and add them to the <CodeInline>STRIPE_SECRET_KEY</CodeInline> & <CodeInline>STRIPE_PUBLIC_KEY</CodeInline> in <CodeInline>.env.local</CodeInline> file.
                </li>
                <li className="list-item">
                  To set up the webhook locally, follow the steps in Developers → Webhooks → Test in local environment. After login to Stripe CLI, use this command to forward webhook events to our API:
                </li>
              </ul>
              <CodeBlock lang="shell" title="Terminal">{`stripe listen --forward-to localhost:3000/api/webhook/stripe`}</CodeBlock>
              <p className="text-base-content font-medium">
                Copy the signing secret and add it to <CodeInline>STRIPE_WEBHOOK_SECRET</CodeInline> in <CodeInline>.env.local</CodeInline> file.
              </p>
              <h2 id="subscriptions" className={styles.h2}>Subscriptions</h2>
              <Callout type="info">
                <p>The flow is the same for one-time payments.</p>
              </Callout>
              <p className="text-base-content font-medium">
                Let&apos;s create a Stripe Checkout to set up a subscription and let our webhook handle the logic to provision access to the user.
              </p>
              <p className="text-base-content font-medium">
                You need to have both <Link className="link link-primary" href="#setup">Stripe</Link> & <Link className="link link-primary" href="/js/guides/database">Database</Link> to complete this.
              </p>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">

                  In your <Link className="link link-primary" href="https://dashboard.stripe.com/">Stripe dashboard</Link>, Click [More +] → [Product Catalogue] → [+ Add Product]. Set a name and a monthly price (or anything according to your business model). Then click [Save Product].
                </li>
                <li className="list-item">
                  In the [Pricing] section, copy the product price ID (starts with <CodeInline>price_</CodeInline>) and add it to the first plan in the <CodeInline>stripe.plans</CodeInline> array in the <CodeInline>config.js</CodeInline> file.
                </li>
                <li className="list-item">
                  In <CodeInline>/app/dashboard/page.js</CodeInline>, paste this:
                </li>
                <CodeBlock lang="javascript" title="/app/dashboard/page.js">{`import ButtonAccount from "@/components/ButtonAccount";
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
                  Open <CodeInline>http://localhost:3000/dashboard</CodeInline> in your browser, log-in and click the button to make a payment with the credit card number <CodeInline>4242 4242 4242 4242</CodeInline> expiry date set to a future date and a random CVV number.
                </li>
                <li className="list-item">
                  Our webhook <CodeInline>/app/api/webhook/stripe/route.js</CodeInline> listens to Stripe events and will handle the logic to provision access (or not) to the user—See the Boolean <CodeInline>hasAccess</CodeInline> in the <CodeInline>User.js</CodeInline> schema (NextAuth) or <CodeInline>has_access</CodeInline> in your Supabase <CodeInline>profiles</CodeInline> table.
                </li>
                <Callout type="info">
                  <p>You need to have a <Link className="link link-primary" href="https://dashboard.stripe.com/test/webhooks/create?endpoint_location=local">Stripe local endpoint</Link> running on your computer for this to work in dev mode.</p>
                </Callout>
                <li className="list-item">
                  You can add your own logic in <CodeInline>/app/api/webhook/stripe/route.js</CodeInline> like sending abandoned cart emails, remove credits, etc.
                </li>
                <li className="list-item">
                  Users can manage their account with:
                </li>
                <CodeBlock lang="javascript" title="/app/dashboard/page.js">{`<ButtonAccount /> // (cancel subscription, update credit card, etc.)`}</CodeBlock>
              </ul>
              <p className="text-base-content font-medium">
                That&apos;s it. You can build your SaaS on top of this flow!
              </p>
              <h2 id="create-checkout" className={styles.h2}>Create Checkout</h2>
              <p className="text-base-content font-medium">
                From the front-end, use the<CodeInline>ButtonCheckout</CodeInline> component to automatically create a checkout session (one-time payment or subscription).
              </p>
              <h2 id="stripe-webhooks" className={styles.h2}>Stripe Webhooks</h2>
              <p className="text-base-content font-medium">
                Our API listens to Stripe selected webhooks events & update the user accordingly. It turns boolean <CodeInline>hasAccess</CodeInline> (or <CodeInline>has_access </CodeInline> in Supabase) to true/false based on whether the user should have access to a paid resource or not.
              </p>
              <p className="text-base-content font-medium">
                You can add your own business logic to the <CodeInline>/app/api/webhook/stripe/route.js</CodeInline> API endpoint (add credits to a user, send email with a paid e-book etc.)
              </p>
              <h2 id="production-checklist" className={styles.h2}>Production Checklist</h2>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Turn OFF Test Mode in your Stripe Dashboard
                </li>
                <li className="list-item">
                  In your Developers → API keys copy your public & private keys and add them to <CodeInline>STRIPE_SECRET_KEY</CodeInline> & <CodeInline>STRIPE_PUBLIC_KEY</CodeInline> in your production environment variables.
                </li>
                <li className="list-item">
                  In your Developers → Webhook → Add Endpoint. Set your domain + /api/webhook/stripe (i.e <CodeInline>example.com/api/webhook/stripe</CodeInline>). Select  <CodeInline>checkout.session.completed</CodeInline> event (or more if needed). Copy the signing secret and add it to <CodeInline>STRIPE_WEBHOOK_SECRET</CodeInline> in your production environment variables.
                </li>
                <li className="list-item">
                  Optional: In Settings → Business → Bank accounts and currencies, set a specific date of the month to receive your payouts (I use the 10th of each month)
                </li>
                <li className="list-item">
                  Optional: In Settings → Business → Customer Emails, activate emails for successful payments & refunds
                </li>
              </ul>
              <div className="divider"></div>
              <div className="flex flex-col space-y-12 text-base-content/80 max-w-xl">
                <Link className="block relative border-2 rounded-xl border-dashed border-blue-500/50 hover:border-blue-500 duration-100 cursor-pointer overflow-hidden" href="https://byedispute.com/?via=shipfast_guide&ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      ByeDispute
                    </p>
                    <p className="text-gray-300 drop-shadow">Don&apos;t get banned from Stripe for 1 dispute.</p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/byedispute.png" alt="ByeDispute" fill={true} />
                </Link>
                <Link className="block relative border-2 rounded-xl border-dashed border-green-500/50 hover:border-green-500 duration-100 cursor-pointer overflow-hidden" href="https://zenvoice.io/?ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      ZenVoice
                    </p>
                    <p className="text-gray-300 drop-shadow">Save money by not giving Stripe 0.4% per invoice.</p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-green-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/zenvoice.png" alt="ZenVoice" fill={true} />
                </Link>
                <Link className="block relative border-2 rounded-xl border-dashed border-red-500/50 hover:border-red-500 duration-100 cursor-pointer overflow-hidden" href="https://www.marvinbot.com/?ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Marvin
                    </p>
                    <p className="text-gray-300 drop-shadow">Tired of filling in Stripe test cards?</p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-red-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/marvin.png" alt="Marvin" fill={true} />
                </Link>
              </div>
            </div>
          </>
        )
      },
      {
        slug: "lemonsqueezy-payments",
        title: "Lemon Squeezy",
        href: "/js/guides/lemonsqueezy-payments",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "lemonsqueezy payments", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>Credit goes to <Link className="link link-primary" href="https://twitter.com/iwahabshaikh">Wahab Shaikh</Link> for <Link className="link link-primary" href="https://wahabshaikh.notion.site/Payments-with-Lemon-Squeezy-in-ShipFast-96fbf8e9e621469eba26058e8ddd151b">this guide</Link>.</p>
              </Callout>
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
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
              <h2 id="mongodb-setup" className={styles.h2}>MongoDB Setup</h2>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Install the package
                </li>
                <CodeBlock lang="shell" title="Terminal">{`npm install @lemonsqueezy/lemonsqueezy.js`}</CodeBlock>
                <li className="list-item">
                  Add the environment variables
                </li>
                <CodeBlock lang="plaintext" title=".env.local">{`LEMONSQUEEZY_API_KEY=
LEMONSQUEEZY_STORE_ID=
LEMONSQUEEZY_SIGNING_SECRET=`}</CodeBlock>
                <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4 ml-6">
                  <li className="list-item">
                    Create a new API key from <Link className="link link-primary" href="https://app.lemonsqueezy.com/settings/api">Settings &gt; API</Link>
                  </li>
                  <li className="list-item">
                    Find your store ID from <Link className="link link-primary" href="https://app.lemonsqueezy.com/settings/stores">Settings &gt; Stores</Link>
                  </li>
                  <Callout type="info">
                    <p>Just copy the number, without the #</p>
                  </Callout>
                  <li className="list-item">
                    Generate a random string for the signing secret
                  </li>
                </ul>
                <li className="list-item">
                  Create a new product from <Link className="link link-primary" href="https://app.lemonsqueezy.com/products">Settings &gt; Products</Link>. Make sure to add a variant, even if you plan to have a single price.
                </li>
                <callout type="info">
                  You can get the <CodeInline>variantId</CodeInline> by selecting the variant and then copying the number from the URL. It follows the convention: <CodeInline>https://app.lemonsqueezy.com/product/[productId]/variants/[variantId]</CodeInline>.
                </callout>
                <li className="list-item">
                  Update your config
                </li>
                <DiffBlock lang="javascript" title="/config.js" added={[2, 6, 9, 11, 28, 31, 33]} removed={[1, 5, 8, 10, 27, 30, 32]}>{`stripe: {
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
                <DiffBlock lang="javascript" title="/models/User.js" added={[26]} removed={[20, 21, 22, 23, 25, 27, 28, 29, 30]}>{`import mongoose from "mongoose";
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
                  Update your <CodeInline>/components/Pricing.js</CodeInline> file
                </li>
                <DiffBlock lang="javascript" title="/components/Pricing.js" added={[18, 19, 89]} removed={[16, 17, 88]} start={15}>{`<div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8">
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
                  Update your <CodeInline>/components/ButtonCheckout.js</CodeInline> file
                </li>
                <DiffBlock lang="javascript" title="/components/ButtonCheckout.js" added={[8, 22, 23, 24, 25, 26, 27, 28, 29]} removed={[7, 15, 16, 17, 18, 19, 20, 21]}>{`"use client";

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
                  Update your <CodeInline>/components/ButtonAccount.js</CodeInline> file
                </li>
                <DiffBlock lang="javascript" title="/components/ButtonAccount.js" added={[23]} removed={[20, 21, 22]}>{`/* eslint-disable @next/next/no-img-element */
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
                <CodeBlock lang="javascript" title="/libs/lemonsqueezy.js">{`import {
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
                <CodeBlock lang="javascript" title="/app/api/lemonsqueezy/create-checkout/route.js">{`import { createLemonSqueezyCheckout } from "@/libs/lemonsqueezy";
import connectMongo from "@/libs/mongoose";
import { authOptions } from "@/libs/next-auth";
import User from "@/models/User";
import { getServerSession } from "next-auth/next";
import { NextRequest, NextResponse } from "next/server";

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
                <CodeBlock lang="javascript" title="/app/api/lemonsqueezy/create-portal/route.js">{`import { NextResponse } from "next/server";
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
                  Add your webhook URL on <Link className="link link-primary" href="https://app.lemonsqueezy.com/settings/webhooks">Settings &gt; Webhooks</Link>
                </li>
                <li className="list-item">
                  Create an API route for your Lemon Sqeeuzy webhook
                </li>
                <CodeBlock lang="javascript" title="/app/api/webhook/lemonsqueezy/route.js">{`import { NextResponse } from "next/server";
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
              <h2 id="supabase-setup" className={styles.h2}>Supabase Setup</h2>
              <p className="text-base-content font-medium">
                Coming Soon
              </p>
            </div>
          </>
        )
      },
      {
        slug: "customer-support",
        title: "Customer Support",
        href: "/js/guides/customer-support",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "guides", "customer support", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                ShipFast uses Crisp for the support button if it has been setup else it defaults to using the support email in <CodeInline>/config.js</CodeInline>.
              </p>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a <Link className="link link-primary" href="https://crisp.chat/en/">Crisp account</Link>
                </li>
                <li className="list-item">
                  Create a new website and copy the website ID. You can find it in the Integrations menu, in the HTML option. It’s called <CodeInline>CRISP_WEBSITE_ID</CodeInline>.
                </li>
                <li className="list-item">
                  Paste your Crisp website ID in <CodeInline>crisp.id</CodeInline> in the <CodeInline>/config.js</CodeInline> file.
                </li>
              </ul>
            </div>
          </>
        )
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
              <p className="text-base-content font-medium">
                JavaScript errors are handled gracefully in the <CodeInline>/app/error.js</CodeInline> high-level component. Error 404 (not found) is handled gracefully in the <CodeInline>/app/not-found.js</CodeInline> high-level component.
              </p>
              <p className="text-base-content font-medium">
                When an error occurs, a beautiful page is shown and users can reach out to support through the <CodeInline>{`<ButtonSupport />`}</CodeInline> component.
              </p>
              <p className="text-base-content font-medium">
                By default, it will open the Crisp customer chat (if <CodeInline>crisp.id</CodeInline> is present in <CodeInline>/config.js</CodeInline>). Here&apos;s the <Link className="link link-primary" href="https://shipfast.guide/js/guides/customer-support">tutorial to set up Crisp</Link>.
              </p>
              <p className="text-base-content font-medium">
                If <CodeInline>crisp.id</CodeInline> is not setup in the <CodeInline>/config.js</CodeInline> file, it will open the user&apos;s mail client (<CodeInline>mailto:</CodeInline>) and let the them send an email to your support email (<CodeInline>mailgun.supportEmail</CodeInline> in <CodeInline>/config.js</CodeInline>)
              </p>
            </div>
          </>
        )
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
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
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
              <h2 id="plausible" className={styles.h2}>Plausible</h2>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new site on <Link className="link link-primary" href="https://plausible.io/">Plausible</Link>
                </li>
                <li className="list-item">
                  Plausible script is already added in the main <CodeInline>/app/layout.js</CodeInline> file.
                </li>
                <CodeBlock lang="javascript" title="/app/layout.js">{`<head>
  <PlausibleProvider domain={config.domainName} />
</head>`}</CodeBlock>
                <li className="list-item">
                  You have to set <CodeInline>domainName</CodeInline> in the <CodeInline>/config.js</CodeInline> file.
                </li>
              </ul>
              <p className="text-base-content font-medium">
                Props: <Link className="link link-primary" href="https://www.npmjs.com/package/next-plausible#plausibleprovider-props">https://www.npmjs.com/package/next-plausible#plausibleprovider-props</Link>
              </p>
              <h2 id="simple-analytics" className={styles.h2}>Simple Analytics</h2>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new site on <Link className="link link-primary" href="https://www.simpleanalytics.com/?referral=soyab">Simple Analytics</Link> (You can get 1 month free if you accept it)
                </li>
                <li className="list-item">
                  Remove the Plausible script and add this after the <CodeInline>&lt;body&gt;</CodeInline> tag in the <CodeInline>/app/layout.js</CodeInline> file.
                </li>
                <CodeBlock lang="javascript" title="/app/layout.js">{`<Script src="https://scripts.simpleanalyticscdn.com/latest.js" />`}</CodeBlock>
              </ul>
              <p className="text-base-content font-medium">
                Docs: <Link className="link link-primary" href="https://docs.simpleanalytics.com/">https://docs.simpleanalytics.com/</Link>
              </p>
              <h2 id="fathom-analytics" className={styles.h2}>Fathom Analytics</h2>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Create a new site on <Link className="link link-primary" href="https://usefathom.com/ref/DKBOJB">Fathom Analytics</Link> (Get $10 when you sign up with this link)
                </li>
                <li className="list-item">
                  Install fathom-client
                </li>
                <CodeBlock lang="shell" title="Terminal">{`npm i fathom-client`}</CodeBlock>
                <li className="list-item">
                  Create a Fathom component <CodeInline>/components/Fathom.js</CodeInline>
                </li>
                <CodeBlock lang="javascript" title="/components/Fathom.js">{`"use client";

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
                  Then use the component in the main <CodeInline>/app/layout.js</CodeInline> file replacing the Plausible script:
                </li>
                <CodeBlock lang="javascript" title="/app/layout.js">{`<Fathom />`}</CodeBlock>
              </ul>
              <p className="text-base-content font-medium">
                Docs: <Link className="link link-primary" href="https://usefathom.com/docs">https://usefathom.com/docs</Link>
              </p>
            </div>
          </>
        )
      }
    ]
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
          <p className="text-base-content font-medium">Components are the building blocks of your website. They help you create a consistent and user-friendly experience for your visitors.</p>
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
              <p className="text-base-content font-medium">A responsive header with your logo (left), links (center) and a CTA (right). Links and CTA are hidden on mobile and accessible with a burger menu. Add your own logo in the <CodeInline>/app</CodeInline> folder. Make sure to match the file name in the <CodeInline>{`<Header />`}</CodeInline> component (currently <CodeInline>icon.png</CodeInline>).</p>
              <Image className="rounded-lg my-8" src="/header-component-desktop.png" alt="Header Component Desktop" width={1000} height={500} />
              <Image className="rounded-lg my-8" src="/header-component-mobile-closed.png" alt="Header Component Mobile Closed" width={1000} height={500} />
              <Image className="rounded-lg my-8" src="/header-component-mobile-open.png" alt="Header Component Mobile Open" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import { Suspense } from "react";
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
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Unless you&apos;re Nike or Apple, visitors have no idea who you are. Keep your brand name small.
                </li>
                <li className="list-item">
                  Try to always have a Pricing link in your header. No matter what you sell, people will look for it.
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
              <p className="text-base-content font-medium">A beautiful hero section with a title, a supporting headline, image, social proof and CTA.</p>
              <Image className="rounded-lg my-8" src="/hero-component.png" alt="Hero Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  {`Your <h1> should answer this question in less than 10 words: "Why should a random visitor stay on your site for more than 10 seconds?". Write about the pain it's relieving, the problem it's solving, or the pleasure it's giving.`}
                </li>
                <li className="list-item">
                  The supporting headline explain how you deliver what your promise in the title.
                </li>
                <li className="list-item">
                  Your CTA should start with a verb (i.e. Get, Discover, Learn, etc.)
                </li>
                <li className="list-item">
                  Social proof = trust = more conversions. Offer the product to a few people for free in exchange for a genuine testimonial.
                </li>
                <li className="list-item">
                  The image is a like YouTube thumbnail. It should be super easy to understand what your product does just by looking at it.
                </li>
                <li className="list-item">
                  The <CodeInline>{`<Problem />`}</CodeInline> section should follow this Hero section.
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
              <p className="text-base-content font-medium">
                Your startup fixes a problem for customers. But what happens if they don&apos;t buy your product?
              </p>
              <p className="text-base-content font-medium">
                This section explains the consequences of not taking care of the problem your startup promises to fix.
              </p>
              <p className="text-base-content font-medium">
                It goes under your Hero section, and above your Features section. A crucial, yet overlooked, component for a landing page that sells.
              </p>
              <Image className="rounded-lg my-8" src="/problem-component.png" alt="Problem Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Problem from "@/components/Problem";

export default function Home() {
  return (
    <>
      <main>
        <Problem />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Your <CodeInline>{`<Hero />`}</CodeInline> section should make a promise to the customer: &quot;Our product helps you solve problem XYZ&quot;.
                </li>
                <li className="list-item">
                  This Problem section explains what happens to the customer if the problem isn&apos;t solved.
                </li>
                <li className="list-item">
                  The copy should NEVER mention your product. Instead, it should dig the emotional outcome of not fixing a problem.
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
              <p className="text-base-content font-medium">
                This section explains how your product is better than competitors.
              </p>
              <p className="text-base-content font-medium">
                It is useful if you are in a competitive market and challenge the status quo. Make sure to mention the name of your competitors for customers to understand the context.
              </p>
              <Image className="rounded-lg my-8" src="/withwithout-component.png" alt="WithWithout Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import WithWithout from "@/components/WithWithout";

export default function Home() {
  return (
    <>
      <main>
        <WithWithout />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Match each line of the &apos;With&apos; column with the &apos;Without&apos; column.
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
        keywords: ["shipfast guide", "components", "features listicle", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A list of features with icon, title, description. Click on a feature to display its description. Features are automatically being swapped every 5 seconds (optional). Good to use when multiples features are available in your app.
              </p>
              <Image className="rounded-lg my-8" src="/features-listicle-component.png" alt="Features Listicle Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import FeaturesListicle from "@/components/FeaturesListicle";

export default function Home() {
  return (
    <>
      <main>
        <FeaturesListicle />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  {`Your <h2> should remind visitors about the value of your product. Why do they need it?`}
                </li>
                <li className="list-item">
                  The supporting headline should explain how your product delivers what you promise in the headline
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
        keywords: ["shipfast guide", "components", "features accordion", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A component to display 2 to 5 features in an accordion. By default, the first feature is selected. When a feature is clicked, the others are closed.
              </p>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  The text is clickable and displays the feature description when clicked.
                </li>
                <li className="list-item">
                  The media could be a video or an image (or nothing). Videos are set to auto play for the best UX.
                </li>
              </ul>
              <Image className="rounded-lg my-8" src="/features-accordion-component.png" alt="Features Accordion Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import FeaturesAccordion from "@/components/FeaturesAccordion";

export default function Home() {
  return (
    <>
      <main>
        <FeaturesAccordion />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Keep the title short and simple (less than 5 words).
                </li>
                <li className="list-item">
                  You can create a video feature using <Link href="http://screen.studio/@m7pRK" target="_blank">Screen Studio</Link> (Mac only).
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
        keywords: ["shipfast guide", "components", "features grid", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A component to display features with interactive demos in a responsive grids layout. Each feature has a title, a short description, and an interactive demo.
              </p>
              <Image className="rounded-lg my-8" src="/features-grid-component.png" alt="Features Grid Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import FeaturesGrid from "@/components/FeaturesGrid";

export default function Home() {
  return (
    <>
      <main>
        <FeaturesGrid />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Keep the title short and simple (less than 5 words).
                </li>
                <li className="list-item">
                  Each feature card can take up to 3 columns of width.
                </li>
                <li className="list-item">
                  The interactive demo should be a simple, yet powerful example of the feature.
                </li>
                <li className="list-item">
                  You can also display a video or an image instead of an interactive demo.
                </li>
                <li className="list-item">
                  You can create a video feature using <Link href="http://screen.studio/@m7pRK" target="_blank">Screen Studio</Link> (Mac only).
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
              <p className="text-base-content font-medium">
                A screen-size CTA section with a title, a supporting headline, background image, and CTA.
              </p>
              <Image className="rounded-lg my-8" src="/cta-component.png" alt="CTA Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import CTA from "@/components/CTA";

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
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  The headline should highlight the value your product/service provides. Why should a random user signup? What pain are you relieving?
                </li>
                <li className="list-item">
                  Your CTA should start with a verb (i.e. Get, Discover, Learn, etc.)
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
              <p className="text-base-content font-medium">
                A pricing section with ability to feature a plan. Just add a plan to your <CodeInline>/config.js</CodeInline> file to show more.
              </p>
              <Image className="rounded-lg my-8" src="/pricing-component.png" alt="Pricing Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <>
      <main>
        <Pricing />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Good, Better, Best is a good pricing strategy. Read more <Link className="link link-primary" href="https://hbr.org/2018/09/the-good-better-best-approach-to-pricing">here</Link>.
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
              <p className="text-base-content font-medium">
                Create an entire blog with a few clicks.
              </p>
              <h3 id="examples" className={styles.h3}>Examples</h3>
              <div className="flex flex-col space-y-12 text-base-content/80 max-w-xl">
                <Link className="block relative border-2 rounded-xl border-dashed border-blue-500/50 hover:border-blue-500 duration-100 cursor-pointer overflow-hidden" href="https://byedispute.com/blog?via=shipfast_guide&ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      ByeDispute Blog
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-blue-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/byedispute.png" alt="ByeDispute" fill={true} />
                </Link>
                <Link className="block relative border-2 rounded-xl border-dashed border-purple-500/50 hover:border-purple-500 duration-100 cursor-pointer overflow-hidden" href="https://www.saylo.io/blog?aff=m7pRK&ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Saylo Blog
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/saylo.png" alt="Saylo" fill={true} />
                </Link>
              </div>
              <ul className="list-inside list-decimal space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  <span className="font-bold">Pre-generated pages:</span> The <CodeInline>/blog</CodeInline> folder contains all the pages to make a professional blog. Authors, categories, articles, etc. are all pre-generated and linking are done automatically.
                </li>
                <li className="list-item">
                  <span className="font-bold">Centralized content:</span> The <CodeInline>/blog/_assets/content.js</CodeInline> file contains all the blog content (articles, authors, etc.). It&apos;s super easy to add/edit content.
                </li>
                <li className="list-item">
                  <span className="font-bold">Beautiful components:</span> The blog comes with 5 handy components like <CodeInline>{`<Avatar />`}</CodeInline> & <CodeInline>{`<CardArticle />`}</CodeInline> to make your life easier.
                </li>
                <li className="list-item">
                  <span className="font-bold">SEO-optimized:</span> The blog gets the best SEO practices out of the box. itemProp, schema markup, meta tags, etc. are all set up for you. Google Lighthouse score is close to 100/100.
                </li>
                <li className="list-item">
                  <span className="font-bold">Custom design:</span> The blog has pre-made classes to customize the design to your liking. It&apos;s also fully responsive and comes with 20+ themes.
                </li>
              </ul>
              <Image className="rounded-lg my-8" src="/blog-component.png" alt="Blog Component" width={1000} height={500} />
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Submit your new articles to <Link className="link link-primary" href="https://search.google.com/search-console">Google Search Console</Link> to get indexed faster.
                </li>
                <li className="list-item">
                  Run a Google Lighthouse test on your articles to see how well they&apos;re optimized for SEO.
                </li>
                <li className="list-item">
                  All the blog content lies in the <CodeInline>/app/blog</CodeInline> folder to avoid cluttering your project. Remove it if you don&apos;t need it.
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
              <p className="text-base-content font-medium">
                A list of questions/answers to answer the most commonly asked questions.
              </p>
              <Image className="rounded-lg my-8" src="/faq-component.png" alt="FAQ Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <main>
        <FAQ />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Try to cover potential objections your visitors might have. For instance, if you&apos;re selling a course, you might want to add a question about the refund policy.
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
        keywords: ["shipfast guide", "components", "testimonial small", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A beautiful & detailed testimonial to show love from your customer.
              </p>
              <Image className="rounded-lg my-8" src="/testimonial-small-component.png" alt="Testimonial Small Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Testimonial1Small from "@/components/Testimonial1Small";

export default function Home() {
  return (
    <>
      <main>
        <Testimonial1Small />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid clutter.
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
        keywords: ["shipfast guide", "components", "testimonial single", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A beautiful & detailed testimonial to show love from your customer.
              </p>
              <Image className="rounded-lg my-8" src="/testimonial-single-component.png" alt="Testimonial Single Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Testimonial from "@/components/Testimonials1";

export default function Home() {
  return (
    <>
      <main>
        <Testimonial />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid clutter.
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
        keywords: ["shipfast guide", "components", "testimonial triple", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                3 simple testimonials to show love from your customers.
              </p>
              <Image className="rounded-lg my-8" src="/testimonial-triple-component.png" alt="Testimonial Triple Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Testimonials3 from "@/components/Testimonials3";

export default function Home() {
  return (
    <>
      <main>
        <Testimonials3 />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid clutter.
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
        keywords: ["shipfast guide", "components", "testimonial grid", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                11 simple testimonials to show a lot of love from your customers. It supports videos to build even more trust with your users.
              </p>
              <Image className="rounded-lg my-8" src="/testimonial-grid-component.png" alt="Testimonial Grid Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Testimonials11 from "@/components/Testimonials11";

export default function Home() {
  return (
    <>
      <main>
        <Testimonials11 />
      </main>
    </>
  );
}`}</CodeBlock>
              <h3 id="tips" className={styles.h3}>Tips</h3>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  Don&apos;t ask users if they like your product. Instead ask how it changed in their lives after using it.
                </li>
                <li className="list-item">
                  Highlight the most important part of the testimonial to avoid clutter.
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
        keywords: ["shipfast guide", "components", "testimonial avatar", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A small testimonial showcase 5 pictures of your customers and a rating.
              </p>
              <Image className="rounded-lg my-8" src="/testimonial-avatar-component.png" alt="Testimonial Avatar Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Hero.js">{`import TestimonialsAvatars from "./TestimonialsAvatars";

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
              <p className="text-base-content font-medium">
                A simpler Footer with a logo, slogan and links.
              </p>
              <Image className="rounded-lg my-8" src="/footer-component.png" alt="Footer Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/page.js">{`import Footer from "@/components/Footer";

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
              <p className="text-base-content font-medium">
                Collect emails and automatically save them in the database. Perfect for a waitlist (if your product isn&apos;t ready yet) or a lead generation popup.
              </p>
              <p className="text-base-content font-medium">
                It calls the <CodeInline>/api/lead/route.js</CodeInline> API route to store the lead in the database.
              </p>
              <Callout type="warning">
                A <Link className="link link-primary" href="/js/guides/database">database</Link> is required to use this component.
              </Callout>
              <Image className="rounded-lg my-8" src="/button-lead-component.png" alt="Button Lead Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Hero.js">{`import ButtonLead from "./ButtonLead";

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
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  You can export the leads automatically using <Link className="link link-primary" href="http://pipedream.com/?via=soyab">Pipedream</Link>.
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
        keywords: ["shipfast guide", "components", "button checkout", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                Opens a Stripe Checkout session. Perfect for a one-time payment or a subscription.
              </p>
              <p className="text-base-content font-medium">
                Set <CodeInline>mode=&quot;payment&quot;</CodeInline> for one-time payments or <CodeInline>mode=&quot;subscription&quot;</CodeInline> for recurring payments like a monthly/yearly membership.
              </p>
              <p className="text-base-content font-medium">
                By default the user must be logged in to checkout to prevent potential disputes like a fraudulent payment with a fake email. You can change that in the <CodeInline>/api/stripe/create-checkout/route.js</CodeInline> API route
              </p>
              <p className="text-base-content font-medium">
                This component is used to create <Link className="link link-primary" href="/js/guide/stripe-payments">Stripe</Link> or <Link className="link link-primary" href="/js/guide/lemon-squeezy-payments">Lemon Squeezy</Link> subscriptions and one-time payments.
              </p>
              <Image className="rounded-lg my-8" src="/button-checkout-component.png" alt="Button Checkout Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Pricing.js">{`import ButtonCheckout from "./ButtonCheckout";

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
        keywords: ["shipfast guide", "components", "button sign in", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A simple button to sign-in/sign-up users with our providers (Google & Magic Links).
              </p>
              <p className="text-base-content font-medium">
                It automatically redirects user to <CodeInline>callbackUrl</CodeInline> (<CodeInline>config.auth.callbackUrl</CodeInline>) after login, which is normally a private page for users to manage their accounts.
              </p>
              <p className="text-base-content font-medium">
                If the user is already logged in, it will show their profile picture & redirect them to <CodeInline>callbackUrl</CodeInline> immediately.
              </p>
              <Image className="rounded-lg my-8" src="/button-sign-in-component.png" alt="Button Sign In Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Hero.js">{`import ButtonSignin from "./ButtonSignin";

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
        keywords: ["shipfast guide", "components", "button account", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A button with a dropdown menu to manage user account:
              </p>
              <ul className="list-inside list-disc space-y-6 leading-relaxed mb-4">
                <li className="list-item">
                  <span className="font-bold">Billing:</span> Open a Stripe Customer Portal to manage their billing (cancel subscription, update payment method, etc.). You have to manually activate the Customer Portal in your <Link href="https://dashboard.stripe.com/test/settings/billing/portal">Stripe Dashboard</Link>. This is only available if the customer has a <CodeInline>customerId</CodeInline> (they made a purchase previously).
                </li>
                <li className="list-item">
                  <span className="font-bold">Logout:</span> sign out the user and go back to the homepage
                </li>
              </ul>
              <p className="text-base-content font-medium">
                It&apos;s automatically hidden if the user is not logged in. This component is used to handle <Link className="link link-primary" href="/js/guide/stripe-payments">Stripe</Link> or <Link className="link link-primary" href="/js/guide/lemon-squeezy-payments">Lemon Squeezy</Link> subscriptions and one-time payments.
              </p>
              <Image className="rounded-lg my-8" src="/button-account-component.png" alt="Button Account Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/dashboard/page.js">{`import ButtonAccount from "@/components/ButtonAccount";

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
        keywords: ["shipfast guide", "components", "button gradient", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                A beautiful button with an animated gradient background. Perfect for AI tools!
              </p>
              <Image className="rounded-lg my-8" src="/button-gradient-component.png" alt="Button Gradient Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Hero.js">{`import ButtonGradient from "./ButtonGradient";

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
        keywords: ["shipfast guide", "components", "button popover", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <p className="text-base-content font-medium">
                An animated button that pops over a menu. Use it when the user interface is getting crowded.
              </p>
              <Image className="rounded-lg my-8" src="/button-popover-component.png" alt="Button Popover Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/app/dashboard/page.js">{`import ButtonPopover from "@/components/ButtonPopover";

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
              <p className="text-base-content font-medium">
                A better way to display simple SVG icons!
              </p>
              <Image className="rounded-lg my-8" src="/better-icon-component.png" alt="Better Icon Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Hero.js">{`import BetterIcon from "./BetterIcon";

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
            className="w-6 h-6"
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
              <div className="flex flex-col space-y-12 text-base-content/80 max-w-3xl">
                <Link className="block relative border-2 rounded-xl border-dashed border-purple-500/50 hover:border-purple-500 duration-100 cursor-pointer overflow-hidden" href="https://heroicons.com/?ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Heroicons
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-purple-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/heroicons.jpg" alt="Heroicons" fill={true} />
                </Link>
                <Link className="block relative border-2 rounded-xl border-dashed border-red-500/50 hover:border-red-500 duration-100 cursor-pointer overflow-hidden" href="https://lucide.dev/icons/?ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Lucide Icons
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-red-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/lucide-icons.png" alt="Lucide Icons" fill={true} />
                </Link>
                <Link className="block relative border-2 rounded-xl border-dashed border-yellow-500/50 hover:border-yellow-500 duration-100 cursor-pointer overflow-hidden" href="https://overflow-design.lemonsqueezy.com/?aff=m7pRK&ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Overflow Design
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-yellow-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/overflow-design.jpg" alt="Overflow Design" fill={true} />
                </Link>
                <Link className="block relative border-2 rounded-xl border-dashed border-pink-500/50 hover:border-pink-500 duration-100 cursor-pointer overflow-hidden" href="https://www.figma.com/community/file/1019353050314527791?ref=shipfast_guide" target="_blank">
                  <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                    <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                      Figma - Doodle Icons
                    </p>
                  </div>
                  <div className="absolute inset-0 z-10 bg-pink-950/70"></div>
                  <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/doodle-icons.png" alt="Doodle Icons" fill={true} />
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
              <p className="text-base-content font-medium">
                Showing your app rating. Looks good above a headline.
              </p>
              <Image className="rounded-lg my-8" src="/rating-component.png" alt="Rating Component" width={1000} height={500} />
              <CodeBlock lang="javascript" title="/components/Hero.js">{`import TestimonialRating from "./TestimonialRating";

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
                <p>Purchase the template <Link className="link" href="https://shipfast.guide/js/templates">here</Link> if you want all the components and the starter guide.</p>
              </Callout>
              <p className="text-base-content font-medium">
                Get some of the same components used on this site in your own project.
              </p>
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
                <h3 className={styles.toc}>Table of Contents:</h3>
                <ul className="space-y-2 leading-relaxed">
                  <li className="list-item">
                    <Link href="#sidebar">Sidebar</Link>
                  </li>
                  <ul className="space-y-2 leading-relaxed ml-6">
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
                  <ul className="space-y-2 leading-relaxed ml-6">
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
                  <ul className="space-y-2 leading-relaxed ml-6">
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
                  <ul className="space-y-2 leading-relaxed ml-6">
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
              <h2 id="sidebar" className={styles.h2}>Sidebar</h2>
              <h3 id="sidebar-code" className={styles.h3}>Code</h3>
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
    { href: "https://shipfa.st/?via=shipfast_guide", text: "Buy ShipFast", icon: "ShoppingCart", target: "_blank" },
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
      <div className={\`fixed z-50 sm:hidden \${isOpen ? "left-5 top-5" : "right-5 top-5"}\`}>
        <button onClick={toggleSidebar} className="btn btn-sm btn-ghost btn-square bg-base-100">
          <Icons name="Menu" width="20" />
        </button>
      </div>
      <div
        className={\`overflow-y-auto overflow-x-visible pb-12 transform \${isOpen ? "-translate-x-full" : "w-full translate-x-0"
          } fixed z-40 flex h-full flex-col  border-r border-base-content/10 bg-base-100 p-4 transition-all sm:w-64 sm:translate-x-0\`}
      >
        <div className="grid gap-2 py-4">
          <div className="flex items-center space-x-2 rounded-lg">
            <Link
              href="/"
              className="rounded-lg p-2 hover:bg-hover cursor-pointer"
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
      className={\`flex items-center space-x-3 \${isActive ? "text-base-content" : "text-base-content/50"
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
      className={\`ml-[17px] pl-[21px] flex items-center border-l text-sm \${isActive
          ? "text-base-content border-base-content"
          : "text-base-content/50 border-l-base-content/10 hover:border-l-base-content/50"
        } py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content active:border-l-base-content space-x-3\`}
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
          className="flex items-center justify-between rounded-lg px-2 py-1.5 transition-all duration-150 ease-in-out text-base-content/60 hover:bg-hover hover:text-base-content active:bg-active active:text-base-content"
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

export default Sidebar; `}</CodeBlock>
              <h3 id="sidebar-usage" className={styles.h3}>Usage</h3>
              <CodeBlock lang="javascript" title="/layout.js">{`<Suspense>
  <Sidebar />
</Suspense>`}</CodeBlock>
              <h2 id="codeblock" className={styles.h2}>Code Block</h2>
              <h3 id="codeblock-install" className={styles.h3}>Install</h3>
              <CodeBlock lang="shell" title="Terminal">{`npm i @stianlarsen/copy-to-clipboard`}</CodeBlock>
              <h3 id="codeblock-code" className={styles.h3}>Code</h3>
              <CodeBlock lang="javascript" title="/CodeBlock.js">{`"use client";

import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { copy } from "@stianlarsen/copy-to-clipboard";
import Icons from "./Icons";
import toast from "react-hot-toast";

const CodeBlock = ({ children, lang, title }) => {
    return (
        <div className="text-sm bg-base-100 rounded-lg overflow-hidden border border-base-content/20">
            <div className="px-4 py-2 flex justify-between items-center border-b border-base-content/20">
                <p className="text-base-content/60">{title}</p>
                <button
                    className="btn btn-sm btn-square text-base-content btn-ghost"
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
                PreTag={({ children }) => <pre style={{ display: "block", overflowX: "auto", background: "#2b2b2b", color: "#f8f8f2", padding: "1.25rem" }}>{children}</pre>}
            >
                {children}
            </SyntaxHighlighter>
        </div>
    );
};

export default CodeBlock;`}</CodeBlock>
              <h3 id="codeblock-usage" className={styles.h3}>Usage</h3>
              <CodeBlock lang="javascript" title="/page.js">{`<CodeBlock lang="shell" title="Terminal">{\`npm i next\`}</CodeBlock>`}</CodeBlock>
              <h2 id="icons" className={styles.h2}>Icons</h2>
              <h3 id="icons-install" className={styles.h3}>Install</h3>
              <CodeBlock lang="shell" title="Terminal">{`npm i lucide-react`}</CodeBlock>
              <h3 id="icons-code" className={styles.h3}>Code</h3>
              <CodeBlock lang="javascript" title="/components/Icons.js">{`import { icons } from 'lucide-react';

const Icons = ({ name, width = 18, className = "" }) => {
    const LucideIcon = icons[name];

    return <LucideIcon width={width} height={24} className={className} />;
};

export default Icons;`}</CodeBlock>
              <h3 id="icons-usage" className={styles.h3}>Usage</h3>
              <CodeBlock lang="javascript" title="/page.js">{`<Icon name="Menu" width="20" /> // The menu button icon for open and close the sidebar
<Icon name={item.icon} /> // The sidebar icons for each category
<Icon name="Copy" /> // The copy icon for the code block`}</CodeBlock>
              <h2 id="search" className={styles.h2}>Search</h2>
              <h3 id="search-code-1-7" className={styles.h3}>Headless UI 1.7</h3>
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
    <div className="z-50 max-md:hidden fixed top-6 right-6">
      <div className="items-center justify-start gap-4 lg:gap-12">
        <div className="w-72 z-10">
          <div className="relative">
            <div className="relative w-full cursor-default rounded-lg bg-base-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-base-100/20 focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:text-sm group">
              <Combobox onChange={handleSelectionChange}>
                <Combobox.Input
                  onChange={handleInputChange}
                  className="bg-base-100 w-full py-3 pl-10 pr-3 text-sm leading-5 text-base-content border border-base-content/20 rounded-lg focus:ring-0 focus:outline-primary"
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
                  className="z-50 absolute mt-1 max-h-96 w-full overflow-auto rounded-lg bg-base-100 py-1 text-base shadow-lg ring-1 ring-base-content ring-opacity-20 focus:outline-none sm:text-sm"
                >
                  {options.map((option) => (
                    <Combobox.Option
                      as="li"
                      key={option.slug}
                      value={option.slug}
                      className="relative cursor-pointer select-none py-2 px-4 text-base-content-secondary data-[focus]:bg-[#4a4949]"
                    >
                      <p
                        className={
                          option.isSubOption
                            ? "border-l border-base-content/20 pl-3 ml-3 truncate font-normal"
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
              <h3 id="search-code-2-0" className={styles.h3}>Headless UI 2.0</h3>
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
    <div className="z-50 max-md:hidden fixed top-6 right-6">
      <div className="items-center justify-start gap-4 lg:gap-12">
        <div className="w-72 z-10">
          <div className="relative">
            <div className="relative w-full cursor-default rounded-lg bg-base-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-base-100/20 focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:text-sm group">
              <Combobox onChange={handleSelectionChange}>
                <ComboboxInput
                  onChange={handleInputChange}
                  className="bg-base-100 w-full py-3 pl-10 pr-3 text-sm leading-5 text-base-content border border-base-content/20 rounded-lg focus:ring-0 focus:outline-primary"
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
                  className="z-50 absolute mt-1 max-h-96 w-full overflow-auto rounded-lg bg-base-100 py-1 text-base shadow-lg ring-1 ring-base-content ring-opacity-20 focus:outline-none sm:text-sm"
                >
                  {options.map((option) => (
                    <ComboboxOption
                      as="li"
                      key={option.slug}
                      value={option.slug}
                      className="relative cursor-pointer select-none py-2 px-4 text-base-content-secondary data-[focus]:bg-[#4a4949]"
                    >
                      <p
                        className={
                          option.isSubOption
                            ? "border-l border-base-content/20 pl-3 ml-3 truncate font-normal"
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
              <h3 id="search-usage" className={styles.h3}>Usage</h3>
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
                <p>Credit goes to <Link className="link link-primary" href="https://twitter.com/alberduris">alberduris</Link> for re-creating this ShipFast component.</p>
              </Callout>
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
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
              <p className="text-base-content font-medium">
                A demo video with Story Telling and Testimonial Card.
              </p>
              <Image className="rounded-lg my-8" src="/demo-component.png" alt="Demo Component" width={1000} height={500} />
              <h2 id="code" className={styles.h2}>Code</h2>
              <CodeBlock lang="javascript" title="/components/Demo.js">{`import TestimonialCard from "./TestimonialCard";
import Storytelling from "./Storytelling";

function Demo() {
  return (
    <section className="bg-base-100" id="demo">
      <div className="py-24 max-md:px-8 max-w-3xl mx-auto">
        {/* Storytelling */}
        <Storytelling />

        {/* Video */}
        <div className="relative max-sm:-mx-8 mb-16">
          {/* Left arrow */}
          <div className="max-lg:hidden absolute top-1/4 -left-4 -translate-x-full text-sm flex flex-col gap-1 items-center">
            <p className="text-base-content/80">The code in 3 minutes</p>
            <svg
              className="w-12 h-12 fill-base-content/80"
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
          <div className="relative w-full aspect-video overflow-hidden sm:rounded">
            <iframe
              className="absolute inset-0 w-full h-full"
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
              <h2 id="usage" className={styles.h2}>Usage</h2>
              <CodeBlock lang="javascript" title="/app/page.js">{`import Demo from "@/components/Demo";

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
        keywords: ["shipfast guide", "components", "story telling", "javascript"],
        content: (
          <>
            <div className="space-y-8 leading-relaxed">
              <Callout type="info">
                <p>Credit goes to <Link className="link link-primary" href="https://twitter.com/alberduris">alberduris</Link> for re-creating this ShipFast component.</p>
              </Callout>
              <div className="mb-10 border p-4 border-base-content/20 rounded-lg">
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
              <p className="text-base-content font-medium">
                A way to tell your story and how you got the idea for your product.
              </p>
              <Image className="rounded-lg my-8" src="/storytelling-component.png" alt="Story Telling Component" width={1000} height={500} />
              <h2 id="code" className={styles.h2}>Code</h2>
              <CodeBlock lang="javascript" title="/components/Storytelling.js">{`import Image from "next/image";
import Link from "next/link";

const Storytelling = () => {
  return (
    <div
      className="leading-relaxed text-base-content/80 mb-8"
      id="storytelling"
    >
      <Image
        alt="Marc"
        loading="lazy"
        width={240}
        height={240}
        className="w-24 h-24 rounded-full float-left mr-8 mb-8"
        style={{ color: "transparent" }}
        src="/marc.png"
        quality={75}
      />
      <p className="mb-5 text-base-content text-lg font-medium">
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
          className="link text-base-content font-medium hover:link-success whitespace-nowrap"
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
      <ul className="list-inside list-decimal space-y-1.5 ml-5 mb-5">
        <li>
          <span className="text-base-content font-medium">Save time</span> and
          focus on what matters: building a business
        </li>
        <li>
          <span className="text-base-content font-medium">Avoid headaches</span>{" "}
          like emails ending in spam or waiting 3 days for Google to approve
        </li>
        <li>
          <span className="text-base-content font-medium">
            Get profitable fast
          </span>
          —the more you ship, the more you learn, the more you earn
        </li>
      </ul>
      <p>
        50,000+ people trust me on{" "}
        <Link
          href="https://twitter.com/marc_louvion"
          className="link whitespace-nowrap text-base-content hover:link-success font-medium group"
          target="_blank"
          rel="noopener noreferrer"
        >
          Twitter
        </Link>{" "}
        and
        <span className="text-base-content font-medium whitespace-nowrap">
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
              <h2 id="usage" className={styles.h2}>Usage</h2>
              <CodeBlock lang="javascript" title="/components/Demo.js">{`import Storytelling from "./Storytelling";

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
        keywords: ["shipfast guide", "components", "testimonial card", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "discount-banner",
        title: "Discount Banner",
        href: "/js/components/discount-banner",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "discount banner", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "featured-on",
        title: "Featured On",
        href: "/js/components/featured-on",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "featured on", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "pain-points",
        title: "Pain Points",
        href: "/js/components/pain-points",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "pain points", "javascript"],
        content: (
          <></>
        ),
      },
      {
        slug: "countdown-timer",
        title: "Countdown Timer",
        href: "/js/components/countdown-timer",
        edited: "2024-05-27",
        keywords: ["shipfast guide", "components", "countdown timer", "javascript"],
        content: (
          <></>
        ),
      },
    ]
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
        <div className="flex flex-col space-y-8 text-base-content/80 max-w-xl">
          <h2 id="templates" className={styles.h2}>JS Templates</h2>
          <div className="space-y-4 leading-relaxed">
            <h3 id="shipfast-guide-template" className={styles.h3}>ShipFast Guide Template</h3>
            <Link className="block relative border-2 rounded-xl border-dashed border-gray-500/50 hover:border-gray-500 duration-100 cursor-pointer overflow-hidden" href="https://shipfast.guide/?msopen=/content/shipfast-guide-js-zip">
              <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Download ShipFast Guide Template
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/shipfast-guide-template.png" alt="ShipFast Guide Template" fill={true} />
            </Link>
            <ul className="list-inside list-disc space-y-4 leading-relaxed mb-4">
              <li className="list-item">
                Docs Folders and Files
              </li>
              <li className="list-item">
                Free & Exlusive Components
              </li>
              <li className="list-item">
                Getting Started in Content File
              </li>
              <li className="list-item">
                Pre-configured sitemap.js & robots.js files
              </li>
            </ul>
          </div>
          <div className="space-y-4 leading-relaxed">
            <h3 id="dashboard-template" className={styles.h3}>Dashboard Template (Coming Soon)</h3>
            <Link className="block relative border-2 rounded-xl border-dashed border-gray-500/50 hover:border-gray-500 duration-100 cursor-pointer overflow-hidden" href="https://shipfast.guide/?msopen=/content/dashboard-js-zip">
              <div className="relative z-20 px-16 py-16  space-y-6 text-center">
                <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
                  Download Dashboard Template
                </p>
              </div>
              <div className="absolute inset-0 z-10 bg-gray-950/70"></div>
              <Image className="absolute inset-0 object-center object-cover w-full h-full" src="/coming-soon.png" alt="Dashboard Template" fill={true} />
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
      <></>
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
      <></>
    ),
  }
];
