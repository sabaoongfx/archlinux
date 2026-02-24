import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-arch text-white border-2 border-arch hover:bg-arch-dark hover:border-arch-dark",
  outline:
    "bg-transparent text-white border-2 border-white hover:bg-white hover:text-bg",
  ghost:
    "bg-transparent text-text-dim border-none hover:text-white",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold uppercase tracking-upper transition-colors duration-200 disabled:opacity-50",
          variantStyles[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
