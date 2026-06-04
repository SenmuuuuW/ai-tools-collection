const tools = [
  "ChatGPT",
  "Codex",
  "Claude",
  "Cursor",
  "Vercel",
  "GitHub",
  "Perplexity",
  "Canva",
  "Linear",
  "Notion"
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-10 sm:px-8 lg:px-10">
      <section className="flex flex-1 flex-col justify-center gap-12">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-mint/80">
            Personal AI stack
          </p>
          <h1 className="text-5xl font-semibold leading-tight text-paper sm:text-6xl">
            AI Tools Collection
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/70">
            A focused place to track the AI tools I use, test, and want to understand better while practicing Next.js basics.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[0.95fr_1.4fr]">
          <section className="rounded-lg border border-line bg-panel/80 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-mint/75">
              Current Goal
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-paper">
              Build the first simple version.
            </h2>
            <p className="mt-4 leading-7 text-paper/65">
              Start with a clean homepage, then grow into static tool cards, search, categories, and a Vercel deployment.
            </p>
          </section>

          <section className="rounded-lg border border-line bg-panel/80 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-mint/75">
                  First Tools
                </p>
                <h2 className="mt-4 text-2xl font-semibold text-paper">
                  Tools to track first
                </h2>
              </div>
              <span className="rounded border border-line px-3 py-1 text-sm text-paper/60">
                {tools.length}
              </span>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {tools.map((tool) => (
                <li
                  className="rounded-lg border border-line bg-ink px-4 py-3 text-sm font-medium text-paper/85"
                  key={tool}
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
