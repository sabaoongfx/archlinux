"use client";

import { useSearchParams } from "next/navigation";
import { packages } from "@/data/packages";
import { Badge } from "@/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { Pagination } from "./Pagination";
import { useState } from "react";

const PAGE_SIZE = 15;

export function PackageTable() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q")?.toLowerCase() ?? "";
  const repo = searchParams.get("repo") ?? "";
  const arch = searchParams.get("arch") ?? "";

  const [sortKey, setSortKey] = useState<"name" | "lastUpdated">("lastUpdated");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const filtered = packages.filter((pkg) => {
    if (q && !pkg.name.toLowerCase().includes(q) && !pkg.description.toLowerCase().includes(q)) return false;
    if (repo && pkg.repo !== repo) return false;
    if (arch && pkg.arch !== arch) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortDir === "asc" ? cmp : -cmp;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safeP = Math.min(page, totalPages);
  const paged = sorted.slice((safeP - 1) * PAGE_SIZE, safeP * PAGE_SIZE);

  function toggleSort(key: "name" | "lastUpdated") {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const arrow = (key: string) =>
    sortKey === key ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  return (
    <div>
      <p className="text-xs text-text-muted mb-4">
        {filtered.length} package{filtered.length !== 1 ? "s" : ""} found
      </p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Repo</TableHead>
            <TableHead>Arch</TableHead>
            <TableHead
              className="cursor-pointer hover:text-arch"
              onClick={() => toggleSort("name")}
            >
              Name{arrow("name")}
            </TableHead>
            <TableHead className="hidden md:table-cell">Version</TableHead>
            <TableHead className="hidden lg:table-cell">Description</TableHead>
            <TableHead
              className="cursor-pointer hover:text-arch"
              onClick={() => toggleSort("lastUpdated")}
            >
              Updated{arrow("lastUpdated")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paged.map((pkg) => (
            <TableRow key={pkg.name}>
              <TableCell>
                <Badge variant="arch">{pkg.repo}</Badge>
              </TableCell>
              <TableCell>
                <Badge>{pkg.arch}</Badge>
              </TableCell>
              <TableCell
                className={pkg.flagged ? "text-danger font-semibold" : "text-arch font-medium"}
              >
                {pkg.name}
                {pkg.flagged && (
                  <span className="ml-2 text-[10px] text-danger">(flagged)</span>
                )}
              </TableCell>
              <TableCell className="hidden md:table-cell font-mono text-xs text-text-dim">
                {pkg.version}
              </TableCell>
              <TableCell className="hidden lg:table-cell text-text-dim text-xs max-w-xs truncate">
                {pkg.description}
              </TableCell>
              <TableCell className="text-xs text-text-muted whitespace-nowrap">
                {pkg.lastUpdated}
              </TableCell>
            </TableRow>
          ))}
          {paged.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-text-muted py-10">
                No packages found matching your criteria.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <Pagination page={safeP} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
}
