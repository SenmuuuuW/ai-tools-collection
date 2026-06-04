import type { Tool } from "../data/tools";

type ToolCardProps = {
  tool: Tool;
};

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-panel/80 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-mint/70">
            {tool.category}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-paper">{tool.name}</h3>
        </div>
        <span className="shrink-0 rounded border border-line px-3 py-1 text-xs font-medium text-paper/65">
          {tool.status}
        </span>
      </div>

      <div className="mt-5 space-y-4 border-t border-line pt-5 text-sm leading-6 text-paper/65">
        <p>
          <span className="font-medium text-paper/85">Best for:</span> {tool.bestFor}
        </p>
        <p>
          <span className="font-medium text-paper/85">How I use it:</span>{" "}
          {tool.howIUseIt}
        </p>
        <p>
          <span className="font-medium text-paper/85">Lesson learned:</span>{" "}
          {tool.lesson}
        </p>
      </div>

      <a
        className="mt-6 inline-flex w-fit rounded border border-mint/35 px-4 py-2 text-sm font-medium text-mint transition hover:border-mint hover:bg-mint/10"
        href={tool.link}
        rel="noreferrer"
        target="_blank"
      >
        Visit link
      </a>
    </article>
  );
}
