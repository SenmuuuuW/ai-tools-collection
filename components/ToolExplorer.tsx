"use client";

import { useMemo, useState } from "react";
import type { Tool } from "../data/tools";
import { ToolCard } from "./ToolCard";

type ToolExplorerProps = {
  tools: Tool[];
};

const allCategories = "All categories";
const allStatuses = "All statuses";

function getSearchText(tool: Tool) {
  return [
    tool.name,
    tool.category,
    tool.bestFor,
    tool.howIUseIt,
    tool.lesson
  ]
    .join(" ")
    .toLowerCase();
}

export function ToolExplorer({ tools }: ToolExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allCategories);
  const [status, setStatus] = useState(allStatuses);

  const categories = useMemo(
    () => Array.from(new Set(tools.map((tool) => tool.category))),
    [tools]
  );
  const statuses = useMemo(
    () => Array.from(new Set(tools.map((tool) => tool.status))),
    [tools]
  );

  const filteredTools = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesSearch = !searchTerm || getSearchText(tool).includes(searchTerm);
      const matchesCategory =
        category === allCategories || tool.category === category;
      const matchesStatus = status === allStatuses || tool.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [category, query, status, tools]);

  const hasActiveFilters =
    query.trim() !== "" || category !== allCategories || status !== allStatuses;

  function clearFilters() {
    setQuery("");
    setCategory(allCategories);
    setStatus(allStatuses);
  }

  return (
    <section className="space-y-6">
      <div className="rounded-lg border border-line bg-panel/80 p-5">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.9fr_0.9fr]">
          <label className="block">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-mint/70">
              Search
            </span>
            <input
              className="mt-3 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper outline-none transition placeholder:text-paper/35 focus:border-mint/70 focus:ring-2 focus:ring-mint/20"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tools, use cases, or lessons"
              type="search"
              value={query}
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-mint/70">
              Category
            </span>
            <select
              className="mt-3 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper outline-none transition focus:border-mint/70 focus:ring-2 focus:ring-mint/20"
              onChange={(event) => setCategory(event.target.value)}
              value={category}
            >
              <option>{allCategories}</option>
              {categories.map((categoryName) => (
                <option key={categoryName}>{categoryName}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-mint/70">
              Status
            </span>
            <select
              className="mt-3 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper outline-none transition focus:border-mint/70 focus:ring-2 focus:ring-mint/20"
              onChange={(event) => setStatus(event.target.value)}
              value={status}
            >
              <option>{allStatuses}</option>
              {statuses.map((statusName) => (
                <option key={statusName}>{statusName}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-3 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Showing {filteredTools.length} of {tools.length} tools
          </p>
          {hasActiveFilters ? (
            <button
              className="w-fit rounded border border-line px-3 py-2 text-sm font-medium text-paper/70 transition hover:border-mint/60 hover:text-mint"
              onClick={clearFilters}
              type="button"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-line bg-panel/80 p-8 text-center">
          <h3 className="text-xl font-semibold text-paper">No tools found</h3>
          <p className="mx-auto mt-3 max-w-md leading-7 text-paper/60">
            No current stack tools match this search. Try a different word or clear the filters.
          </p>
          <button
            className="mt-5 rounded border border-mint/35 px-4 py-2 text-sm font-medium text-mint transition hover:border-mint hover:bg-mint/10"
            onClick={clearFilters}
            type="button"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
