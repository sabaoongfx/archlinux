import { currentRelease } from "@/data/release";
import { Button } from "@/components/ui/Button";

export function TorrentSection() {
  return (
    <section>
      <h2 className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-6">
        BitTorrent Download
      </h2>
      <p className="text-sm text-text-dim mb-8">
        If you can spare the bytes, please leave the client open after your
        download is finished, so you can seed it back to others.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href={currentRelease.magnetLink}>
          <Button>Magnet Link</Button>
        </a>
        <a href={currentRelease.torrentLink}>
          <Button variant="outline">Torrent File</Button>
        </a>
      </div>
    </section>
  );
}
