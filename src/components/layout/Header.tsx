"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "Forums", href: "https://bbs.archlinux.org/" },
  { label: "Wiki", href: "https://wiki.archlinux.org/" },
  { label: "GitLab", href: "https://gitlab.archlinux.org/archlinux" },
  { label: "Security", href: "https://security.archlinux.org/" },
  { label: "AUR", href: "https://aur.archlinux.org/" },
  { label: "Download", href: "/download" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-[#333] border-b-[5px] border-[#08c]">
      <div className="px-[15px] py-[10px] flex items-center justify-between">
        <Link href="/" title="Return to the main page" className="block shrink-0">
          <Image
            src="/archlogo.svg"
            alt="Arch Linux"
            width={190}
            height={40}
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center">
          <ul className="list-none m-0 p-0 flex items-center">
            {navLinks.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <li key={link.label} className="text-[14px] font-bold font-sans leading-[1.4] px-[15px]">
                  <Link
                    href={link.href}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-[#999] no-underline hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          className="lg:hidden p-2 text-[#999] hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-white/10 bg-[#333] px-[15px] py-4">
          {navLinks.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <Link
                key={link.label}
                href={link.href}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block py-3 text-[14px] font-bold font-sans text-[#999] no-underline hover:text-white hover:underline"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
