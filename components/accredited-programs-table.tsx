"use client";

import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

interface ColumnDefinition {
    label: string;
    field: string;
    sort: "asc" | "desc" | string;
}

interface DataRow {
    [key: string]: string;
}

interface DataSet {
    columns: ColumnDefinition[];
    rows: DataRow[];
}

export interface AccreditedProgramsTableProps {
    utprasData: DataSet;
    assessmentData: DataSet;
    programsData: DataSet;
    title?: string;
}

interface SingleTableDisplayProps {
    dataset: DataSet;
    caption: string;
}

function SingleTableDisplay({ dataset, caption }: SingleTableDisplayProps) {
    const [query, setQuery] = useState("");
    const searchId = useId();
    const searchTerm = query.trim().toLowerCase();
    const filteredRows = useMemo(() => {
        const rowsWithIndex = dataset.rows.map((row, index) => ({ row, index }));
        if (!searchTerm) return rowsWithIndex;

        return rowsWithIndex
            .filter(({ row }) =>
                Object.values(row).some((value) =>
                    value.toLowerCase().includes(searchTerm),
                ),
            );
    }, [dataset.rows, searchTerm]);

    if (!dataset || !dataset.columns || dataset.columns.length === 0 || !dataset.rows) {
        return (
            <p className="rounded-2xl border border-border/70 bg-white/85 px-5 py-8 text-center text-muted-foreground shadow-sm">
                No data available for this table.
            </p>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        {caption}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Search any value in this table.
                    </p>
                </div>
                <p
                    className="text-sm text-muted-foreground"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {filteredRows.length}{" "}
                    {filteredRows.length === 1 ? "entry" : "entries"}
                    {searchTerm && " found"}
                </p>
            </div>

            <div className="relative max-w-xl">
                <label htmlFor={searchId} className="sr-only">
                    Search {caption.toLowerCase()}
                </label>
                <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                />
                <Input
                    id={searchId}
                    type="text"
                    role="searchbox"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search program, code, date, fee, or other value"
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

            <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white/85 shadow-sm backdrop-blur-sm">
                <Table>
                    <TableHeader className="bg-primary/5">
                        <TableRow className="border-primary/10 hover:bg-transparent">
                            {dataset.columns.map((column) => (
                                <TableHead
                                    key={column.field}
                                    className="h-12 px-4 font-semibold text-slate-700"
                                >
                                    {column.label}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredRows.length > 0 ? (
                            filteredRows.map(({ row, index: rowIndex }) => {
                                return (
                                    <TableRow
                                        key={`row-${rowIndex}`}
                                        className="border-border/60 hover:bg-primary/[0.03]"
                                    >
                                        {dataset.columns.map((column, columnIndex) => (
                                            <TableCell
                                                key={`${column.field}-${rowIndex}`}
                                                className={
                                                    columnIndex === 0
                                                        ? "max-w-[24rem] whitespace-normal px-4 py-3.5 font-medium text-slate-900"
                                                        : "whitespace-nowrap px-4 py-3.5 text-slate-600"
                                                }
                                            >
                                                {row[`row${columnIndex + 1}`] || ""}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={dataset.columns.length}
                                    className="h-24 whitespace-normal px-4 text-center text-muted-foreground"
                                >
                                    {dataset.rows.length === 0
                                        ? "No entries found in this table."
                                        : "No entries match your search."}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

export function AccreditedProgramsTable({
    utprasData,
    assessmentData,
    programsData,
}: AccreditedProgramsTableProps) {
    if (!utprasData || !assessmentData || !programsData) {
        return (
            <p className="py-8 text-center text-muted-foreground">
                One or more required data sets are missing.
            </p>
        );
    }

    return (
        <section className="wrapper__wide bg-slate-50 px-4 py-12 md:px-8 md:py-16">
            <div className="wrapper">
                <div className="mb-8 max-w-2xl">
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                        Accreditation &amp; assessment
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                        Programs and assessment records
                    </h2>
                    <p className="mt-3 text-muted-foreground">
                        Explore accredited programs and assessment information.
                        Search by qualification, accreditation number, date, fee,
                        or another table value.
                    </p>
                </div>

                <Tabs defaultValue="programs" className="w-full">
                    <TabsList className="grid h-auto w-full max-w-2xl grid-cols-2 gap-1 rounded-xl border border-primary/10 bg-white/70 p-1.5 shadow-sm">
                        <TabsTrigger
                            value="programs"
                            className="h-auto min-h-10 rounded-lg px-3 py-2.5 text-center text-xs leading-5 sm:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-[#2d7da8] data-[state=active]:text-white data-[state=active]:shadow-sm"
                        >
                            Accredited Programs
                        </TabsTrigger>
                        <TabsTrigger
                            value="assessment"
                            className="h-auto min-h-10 rounded-lg px-3 py-2.5 text-center text-xs leading-5 sm:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-[#2d7da8] data-[state=active]:text-white data-[state=active]:shadow-sm"
                        >
                            Accredited Assessment Center
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="programs" className="mt-6 focus-visible:outline-none">
                        <SingleTableDisplay
                            dataset={programsData}
                            caption="List of Accredited Programs"
                        />
                    </TabsContent>
                    <TabsContent value="assessment" className="mt-6 focus-visible:outline-none">
                        <SingleTableDisplay
                            dataset={assessmentData}
                            caption="Assessment Information"
                        />
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
}
