"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export function SearchForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [repo, setRepo] = useState(searchParams.get("repo") ?? "");
  const [arch, setArch] = useState(searchParams.get("arch") ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (repo) params.set("repo", repo);
    if (arch) params.set("arch", arch);
    router.push(`/packages?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_150px_150px_auto] gap-3">
        <Input
          placeholder="Search packages..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select value={repo} onChange={(e) => setRepo(e.target.value)}>
          <option value="">All repos</option>
          <option value="core">core</option>
          <option value="extra">extra</option>
          <option value="multilib">multilib</option>
        </Select>
        <Select value={arch} onChange={(e) => setArch(e.target.value)}>
          <option value="">All architectures</option>
          <option value="x86_64">x86_64</option>
          <option value="any">any</option>
        </Select>
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
}
