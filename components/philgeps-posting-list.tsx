"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import type { PhilGEPSPosting } from "@/data/transparency-documents";

interface PhilGEPSPostingListProps {
  postings: PhilGEPSPosting[];
  emptyMessage: string;
}

export function PhilGEPSPostingList({
  postings,
  emptyMessage,
}: PhilGEPSPostingListProps) {
  const [query, setQuery] = useState("");
  const filteredPostings = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return postings;

    return postings.filter((posting) =>
      `${posting.title} ${posting.date}`.toLowerCase().includes(searchTerm),
    );
  }, [postings, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-xl">
          <label
            htmlFor="philgeps-search"
            className="mb-2 block text-sm font-medium"
          >
            Search postings
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="philgeps-search"
              type="text"
              role="searchbox"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title or date (e.g. ICT equipment, March 2026)"
              className="h-11 rounded-xl border-primary/15 bg-white/90 pl-10 pr-10 shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <p
          className="text-sm text-muted-foreground"
          aria-live="polite"
          aria-atomic="true"
        >
          {filteredPostings.length}{" "}
          {filteredPostings.length === 1 ? "posting" : "postings"}
          {query.trim() && ` found`}
        </p>
      </div>

      {filteredPostings.length === 0 ? (
        <p className="rounded-xl border border-border bg-white px-5 py-8 text-center text-muted-foreground">
          {postings.length === 0 ? emptyMessage : "No postings match your search."}
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="hidden grid-cols-[10rem_minmax(0,1fr)_auto] gap-6 border-b border-border bg-muted px-5 py-3 text-sm font-semibold text-foreground md:grid">
            <span>Date</span>
            <span>Procurement</span>
            <span>Documents</span>
          </div>
          <ul className="divide-y divide-border">
            {filteredPostings.map((posting) => (
              <li
                key={`${posting.date}-${posting.title}`}
                className="grid gap-3 px-5 py-5 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:items-center md:gap-6"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <time>{posting.date}</time>
                </div>
                <p className="min-w-0 font-medium leading-6 text-foreground">
                  {posting.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {posting.documents.map((document, index) => (
                    <a
                      key={`${document.href}-${index}`}
                      href={document.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center rounded-xl border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm font-medium text-primary shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {document.type}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
