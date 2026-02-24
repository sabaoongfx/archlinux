export interface Package {
  name: string;
  version: string;
  description: string;
  repo: "core" | "extra" | "multilib";
  arch: "x86_64" | "any";
  lastUpdated: string;
  flagged?: boolean;
}

export interface PackageUpdate {
  name: string;
  version: string;
  repo: string;
  date: string;
}

export interface Release {
  version: string;
  kernel: string;
  isoSize: string;
  date: string;
  magnetLink: string;
  torrentLink: string;
  checksums: {
    sha256: string;
    md5: string;
    b2: string;
  };
}

export interface Mirror {
  name: string;
  url: string;
  protocol: string;
  country: string;
}
