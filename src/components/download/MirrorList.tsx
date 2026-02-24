import { mirrors } from "@/data/mirrors";

export function MirrorList() {
  const grouped = mirrors.reduce<Record<string, typeof mirrors>>(
    (acc, mirror) => {
      if (!acc[mirror.country]) acc[mirror.country] = [];
      acc[mirror.country].push(mirror);
      return acc;
    },
    {}
  );

  const countries = Object.keys(grouped).sort();

  return (
    <section>
      <h2 className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
        HTTP Direct Downloads
      </h2>
      <p className="text-sm text-text-dim mb-8">
        If you do not have a BitTorrent client, you can download the ISO via any
        of the mirrors listed below.
      </p>
      <div className="space-y-6">
        {countries.map((country) => (
          <div key={country}>
            <h3 className="text-xs font-semibold uppercase tracking-upper text-text-muted mb-2">
              {country}
            </h3>
            <div className="space-y-1">
              {grouped[country].map((mirror) => (
                <a
                  key={mirror.url}
                  href={mirror.url}
                  className="block text-sm text-arch hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {mirror.name}{" "}
                  <span className="text-text-muted">({mirror.protocol})</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
