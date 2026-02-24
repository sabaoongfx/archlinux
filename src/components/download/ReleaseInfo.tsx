import { currentRelease } from "@/data/release";

export function ReleaseInfo() {
  return (
    <section>
      <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
        Download
      </p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-heading mb-10">
        Arch Linux {currentRelease.version}
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 border border-border p-8 bg-surface">
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            Version
          </p>
          <p className="text-lg font-semibold">{currentRelease.version}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            Kernel
          </p>
          <p className="text-lg font-semibold">{currentRelease.kernel}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            ISO Size
          </p>
          <p className="text-lg font-semibold">{currentRelease.isoSize}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
            Release Date
          </p>
          <p className="text-lg font-semibold">{currentRelease.date}</p>
        </div>
      </div>
    </section>
  );
}
