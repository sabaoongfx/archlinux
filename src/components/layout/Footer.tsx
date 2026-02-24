import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-10">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>&copy; 2002–2025 Arch Linux & contributors.</p>
          <p>
            The Arch Linux name and logo are recognized trademarks. Some rights
            reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
