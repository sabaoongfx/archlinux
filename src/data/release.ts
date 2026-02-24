import { Release } from "@/types";

export const currentRelease: Release = {
  version: "2025.02.01",
  kernel: "6.13.2",
  isoSize: "1.1 GB",
  date: "2025-02-01",
  magnetLink:
    "magnet:?xt=urn:btih:example-hash-here&dn=archlinux-2025.02.01-x86_64.iso",
  torrentLink: "#",
  checksums: {
    sha256:
      "a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2",
    md5: "d4c3b2a1e5f6d7c8b9a0e1d2c3b4a5f6",
    b2: "f0e1d2c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f8e9d0c1b2a3f4e5d6c7b8a9f0e1d2c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f8e9d0c1b2a3",
  },
};
