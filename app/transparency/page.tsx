import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  FileText,
  ShieldCheck,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  annualProcurementPlans,
  philgepsPostings,
} from "@/data/transparency-documents";

export const metadata: Metadata = {
  title: "Transparency",
  description:
    "Browse RNIT's PhilGEPS procurement postings and Annual Procurement Plans.",
};

const directories = [
  {
    title: "PhilGEPS Posting",
    description:
      "Review procurement notices, requests for quotation, and related purchasing documents published by RNIT.",
    href: "/transparency/philgeps-posting",
    count: philgepsPostings.reduce(
      (total, posting) => total + posting.documents.length,
      0,
    ),
    latest: philgepsPostings[0]?.date,
    icon: FileText,
  },
  {
    title: "Annual Procurement Plan",
    description:
      "Access RNIT's annual procurement plans and supporting planning documents.",
    href: "/transparency/annual-procurement-plan",
    count: annualProcurementPlans.length,
    icon: ClipboardList,
  },
];

export default function TransparencyPage() {
  return (
    <section>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl"
        />
        <div className="wrapper relative py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Public records
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Transparency &amp; Procurement
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 md:text-lg">
              Find RNIT procurement notices and plans in one place. Browse the
              directory below to view available documents.
            </p>
          </div>
        </div>
      </section>

      <section className="wrapper__wide bg-slate-50 px-4 py-12 md:px-8 md:py-16">
        <div className="wrapper">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Procurement directory
            </p>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Browse documents
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              Select a collection to see its published documents and details.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {directories.map((directory) => {
              const Icon = directory.icon;
              return (
                <Link
                  key={directory.href}
                  href={directory.href}
                  className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                >
                  <Card className="h-full justify-between rounded-xl border-border bg-white shadow-sm transition-all duration-200 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-lg">
                    <CardHeader className="gap-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                          {directory.count}{" "}
                          {directory.count === 1 ? "document" : "documents"}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <CardTitle className="text-xl">
                          {directory.title}
                        </CardTitle>
                        <CardDescription className="leading-6 text-muted-foreground">
                          {directory.description}
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {directory.latest && (
                        <p className="text-sm text-muted-foreground">
                          Latest posting{" "}
                          <span className="font-medium text-foreground">
                            {directory.latest}
                          </span>
                        </p>
                      )}
                    </CardContent>
                    <CardFooter className="justify-between border-t border-border pt-5 text-sm font-semibold text-primary">
                      Browse documents
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </CardFooter>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-primary/10 bg-white p-5 md:mt-10 md:p-6">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <p className="text-sm leading-6 text-muted-foreground">
              RNIT shares these records to support public access to its
              procurement information. Documents open in a new tab from their
              respective directory.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
