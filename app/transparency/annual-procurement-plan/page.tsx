import type { Metadata } from "next";
import { DocumentList } from "@/components/document-list";
import { annualProcurementPlans } from "@/data/transparency-documents";

export const metadata: Metadata = {
  title: "Annual Procurement Plan",
};

export default function AnnualProcurementPlanPage() {
  return (
    <section className="wrapper__wide px-4 py-12 md:px-8 md:py-16">
      <div className="wrapper">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Transparency
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          Annual Procurement Plan
        </h1>
        {/* <p className="mt-3 max-w-3xl text-muted-foreground">
          Annual procurement plan documents published by RNIT.
        </p> */}
        <div className="mt-8">
          <DocumentList
            documents={annualProcurementPlans}
            emptyMessage="No annual procurement plans are available yet."
          />
        </div>
      </div>
    </section>
  );
}
