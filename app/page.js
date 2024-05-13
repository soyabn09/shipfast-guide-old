import Icon from "@/components/Icons";

export default function Page() {
  return (
    <>
      <main>
        <section className="flex flex-col items-center justify-center text-center gap-12 px-8 py-24">
          <h1 className="text-3xl font-extrabold">ShipFast Guide</h1>

          <p className="text-lg opacity-80">
            A guide to help you get started with ShipFast, a Saas boilerplate for Next.js.
          </p>

          <a
            className="btn btn-primary"
            href="/get-started"
            target="_blank"
          >
            {`Documentation & tutorials `}
            <Icon name="ArrowRight" />
          </a>
        </section>
      </main>
    </>
  );
}
