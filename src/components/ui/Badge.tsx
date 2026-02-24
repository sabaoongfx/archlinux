import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "arch" | "danger";
  className?: string;
}

const variantStyles = {
  default: "bg-surface text-text-dim border-border",
  arch: "bg-arch/15 text-arch border-arch/30",
  danger: "bg-danger/15 text-danger border-danger/30",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-upper",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
