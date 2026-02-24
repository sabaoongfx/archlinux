import { currentRelease } from "@/data/release";

export function ChecksumSection() {
  const checksums = [
    { label: "SHA-256", value: currentRelease.checksums.sha256 },
    { label: "MD5", value: currentRelease.checksums.md5 },
    { label: "BLAKE2", value: currentRelease.checksums.b2 },
  ];

  return (
    <section>
      <h2 className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
        Checksums
      </h2>
      <div className="space-y-5">
        {checksums.map((cs) => (
          <div key={cs.label}>
            <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
              {cs.label}
            </p>
            <code className="block bg-surface border border-border p-4 text-xs font-mono text-text-dim break-all">
              {cs.value}
            </code>
          </div>
        ))}
      </div>
    </section>
  );
}
