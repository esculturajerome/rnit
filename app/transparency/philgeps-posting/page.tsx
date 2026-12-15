import type { Metadata } from "next";
import { PhilGEPSPostingList } from "@/components/philgeps-posting-list";
import { philgepsPostings } from "@/data/transparency-documents";

export const metadata: Metadata = {
  title: "PhilGEPS Posting",
};

export default function PhilGEPSPostingPage() {
  return (
    <section className="wrapper__wide px-4 py-12 md:px-8 md:py-16">
      <div className="wrapper">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Transparency
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          PhilGEPS Posting
        </h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Browse procurement notices and supporting documents by title or date.
        </p>
        <div className="mt-8">
          <PhilGEPSPostingList
            postings={philgepsPostings}
            emptyMessage="No PhilGEPS postings are available yet."
          />
        </div>
      </div>
    </section>
  );
}
