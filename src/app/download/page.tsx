import { Container } from "@/components/layout/Container";
import { ReleaseInfo } from "@/components/download/ReleaseInfo";
import { TorrentSection } from "@/components/download/TorrentSection";
import { ChecksumSection } from "@/components/download/ChecksumSection";
import { VerificationGuide } from "@/components/download/VerificationGuide";
import { MirrorList } from "@/components/download/MirrorList";
import { Button } from "@/components/ui/Button";

export default function DownloadPage() {
  return (
    <Container className="pt-28 pb-20 max-w-4xl">
      <div className="space-y-16 divide-y divide-border [&>*:not(:first-child)]:pt-16">
        <ReleaseInfo />
        <TorrentSection />

        <section>
          <h2 className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-8">
            Alternative Methods
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 border border-border [&>*]:p-8 [&>*]:bg-surface [&>*:nth-child(-n+2)]:border-b [&>*:nth-child(odd)]:sm:border-r [&>*]:border-border">
            {[
              { title: "Netboot", desc: "Boot over the network using iPXE.", cta: "Netboot" },
              { title: "Docker", desc: "Official Docker image.", cta: "Docker Hub" },
              { title: "VM Images", desc: "VirtualBox, VMware, and QEMU.", cta: "VM Images" },
              { title: "WSL", desc: "Windows Subsystem for Linux.", cta: "Microsoft Store" },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-semibold uppercase tracking-upper mb-2">{item.title}</h3>
                <p className="text-xs text-text-dim mb-4">{item.desc}</p>
                <a href="#">
                  <Button variant="outline" className="text-xs">{item.cta}</Button>
                </a>
              </div>
            ))}
          </div>
        </section>

        <ChecksumSection />
        <VerificationGuide />
        <MirrorList />
      </div>
    </Container>
  );
}
