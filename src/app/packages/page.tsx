import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { SearchForm } from "@/components/packages/SearchForm";
import { PackageTable } from "@/components/packages/PackageTable";

export default function PackagesPage() {
  return (
    <Container className="pt-28 pb-20">
      <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
        Packages
      </p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-heading mb-12">
        Package Search
      </h1>
      <Suspense>
        <SearchForm />
        <PackageTable />
      </Suspense>
    </Container>
  );
}
