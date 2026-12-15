import type { TransparencyDocument } from "@/data/transparency-documents";

interface DocumentListProps {
  documents: TransparencyDocument[];
  emptyMessage: string;
  showDate?: boolean;
}

export function DocumentList({
  documents,
  emptyMessage,
  showDate = false,
}: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <p className="rounded-2xl border border-border/70 bg-white/90 px-5 py-6 text-muted-foreground shadow-sm">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border/70 bg-white/90 shadow-sm">
      {showDate && (
        <div className="hidden grid-cols-[12rem_minmax(0,1fr)] gap-6 border-b border-border bg-muted px-5 py-3 text-sm font-semibold text-foreground sm:grid">
          <span>Date</span>
          <span>Title</span>
        </div>
      )}
      <ul className="divide-y divide-border">
        {documents.map((document) => (
          <li
            key={document.href}
            className="grid gap-2 px-5 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
          >
            {showDate && (
              <span className="text-sm text-muted-foreground">
                {document.date}
              </span>
            )}
            <div className="min-w-0">
              <span className="break-words">{document.title}</span>
              {" "}
              <a
                href={document.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex whitespace-nowrap font-medium text-primary underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                View File
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
