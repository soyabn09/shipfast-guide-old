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
        edited: "2024-05-06",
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
        edited: "2024-05-06",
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
        edited: "2024-05-06",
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
        edited: "2024-05-06",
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
        edited: "2024-05-06",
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
        edited: "2024-05-06",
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
        title: "Stripe Payments",
        href: "/js/guides/stripe-payments",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "stripe payments", "javascript"],
        content: (
          <></>
        )
      },
      {
        slug: "lemonsqueezy-payments",
        title: "Lemon Squeezy Payments",
        href: "/js/guides/lemonsqueezy-payments",
        edited: "2024-05-06",
        keywords: ["shipfast guide", "guides", "lemonsqueezy payments", "javascript"],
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
        title: "Testimonial Triple",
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
          <>
            <div className="space-y-4 leading-relaxed">
              <Callout type="info">
                <p>Purchase the <Link className="link" href="https://shipfast.guide?msopen=/content/shipfast-guide-js-zip">ShipFast Guide - JS</Link> template.</p>
              </Callout>
            </div>
          </>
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
