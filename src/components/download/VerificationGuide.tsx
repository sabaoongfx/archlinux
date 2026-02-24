export function VerificationGuide() {
  return (
    <section>
      <h2 className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
        Verify Your Download
      </h2>
      <p className="text-sm text-text-dim mb-6">
        It is recommended to verify the image signature before use, especially
        when downloading from an HTTP mirror.
      </p>
      <div className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            Download the PGP signature
          </p>
          <pre className="bg-surface border border-border p-4 text-xs font-mono text-text-dim overflow-x-auto">
{`$ wget https://archlinux.org/iso/2025.02.01/archlinux-2025.02.01-x86_64.iso.sig`}
          </pre>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            Verify with GnuPG
          </p>
          <pre className="bg-surface border border-border p-4 text-xs font-mono text-text-dim overflow-x-auto">
{`$ gpg --keyserver-options auto-key-retrieve \\
    --verify archlinux-2025.02.01-x86_64.iso.sig`}
          </pre>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            Or verify the SHA-256 checksum
          </p>
          <pre className="bg-surface border border-border p-4 text-xs font-mono text-text-dim overflow-x-auto">
{`$ sha256sum archlinux-2025.02.01-x86_64.iso`}
          </pre>
        </div>
      </div>
    </section>
  );
}
