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
      <>
        <h2 className={styles.h2}>Prerequisites</h2>
        <p className={styles.p}>
          To use ShipFast you will first need to have the following installed on your machine.
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <span className="text-sm font-medium">Node.js 20+</span>
            <p className={styles.p}>
              To run ShipFast you will need to have Node.js installed on your machine. You can download it from the <a href="https://nodejs.org/en/download/" target="_blank" rel="noreferrer">Node.js website</a>.
            </p>
          </li>
          <li className={styles.li}>
            <span className="text-sm font-medium">Git</span>
            <p className={styles.p}>
              Git is a version control system that allows you to track changes to your code and collaborate with others and you will need it to get the code from the repository. You can download it from the <a href="https://git-scm.com/downloads" target="_blank" rel="noreferrer">Git website</a>.
            </p>
          </li>
          <li className={styles.li}>
            <span className="text-sm font-medium">Stripe CLI</span>
            <p className={styles.p}>
              Stripe CLI is a command-line tool that allows you to manage your Stripe account and subscriptions and test the webhook process. You can download it from the <a href="https://stripe.com/docs/stripe-cli" target="_blank" rel="noreferrer">Stripe CLI documentation</a>.
            </p>
          </li>
        </ul>
      </>
    ),
  },
];
