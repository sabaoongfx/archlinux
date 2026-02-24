import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="mx-auto w-full max-w-[1280px] px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-upper text-text-dim mb-8">
            A simple, lightweight distribution
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-heading leading-[0.9] mb-8">
            Arch Linux
          </h1>
          <p className="text-base md:text-lg text-text-dim max-w-md mb-12 leading-relaxed">
            A lightweight and flexible Linux distribution that tries to Keep It Simple.
          </p>
          <Link href="/download">
            <Button>Download</Button>
          </Link>
        </div>

        <div className="hidden lg:flex items-center justify-center">
          <svg
            viewBox="0 0 226 226"
            className="fill-arch w-72 xl:w-96"
          >
            <path d="M113.5 18.7c-7.4 18.1-11.9 30-20.1 47.6 5 5.4 11.2 11.6 21.3 18.6-10.8-4.5-18.2-9-23.7-13.6C80.5 93.3 64 124.6 30.5 184.8c26.3-15.2 46.8-24.6 65.8-28.2-.8-3.5-1.3-7.3-1.2-11.3l0-.8c.4-16.9 9.2-29.9 19.6-29 10.4.9 18.5 15.3 18.1 32.2-.1 3.2-.4 6.2-1.1 9.1 18.8 3.7 39 13 65 28-5.1-9.4-9.7-17.9-14.1-26-6.9-5.3-14-12.3-28.7-19.8 10.1 2.6 17.3 5.6 22.9 9C132.4 65.3 128.8 54.4 113.5 18.7z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
