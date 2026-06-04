import { ToolCard } from "../components/ToolCard";
import { tools } from "../data/tools";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-8 lg:px-10">
      <section className="flex flex-col gap-12 py-8 sm:py-12">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-mint/80">
            Personal AI stack
          </p>
          <h1 className="text-5xl font-semibold leading-tight text-paper sm:text-6xl">
            AI Tools Collection
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/70">
            A personal map of the tools I actually use while learning AI, building small projects, and documenting the journey.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-lg border border-line bg-panel/80 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-mint/75">
              Current Goal
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-paper">
              Track the stack I really use.
            </h2>
            <p className="mt-4 leading-7 text-paper/65">
              This is not a ranked directory. It is a small record of the tools currently helping me learn, build, ship, and share progress.
            </p>
          </section>

          <section className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-mint/75">
                Current Stack
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-paper">
                My current builder stack
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-paper/65">
                More tools will be added later, but only after I actually start using them.
              </p>
            </div>
            <span className="rounded border border-line px-3 py-1 text-sm text-paper/60">
              {tools.length} tools
            </span>
          </section>
        </div>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </section>
      </section>
    </main>
  );
}
