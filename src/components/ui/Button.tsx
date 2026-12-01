import React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "quiet";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  className?: string;
}

/**
 * Three-variant button system: primary (accent fill), secondary (1px border),
 * and ghost (text). Enforces 44px height on mobile, 40px on desktop, and 10px radius.
 */
export function buttonClasses({
  variant = "primary",
  className = "",
}: ButtonStyleOptions = {}): string {
  const base =
    "inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-control text-[15px] font-medium transition-colors duration-150 ease-out focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none select-none";

  const normalized = variant === "quiet" ? "secondary" : variant;

  const styles =
    normalized === "primary"
      ? "bg-accent text-accent-ink hover:bg-accent-hover"
      : normalized === "secondary"
      ? "border border-hairline-strong bg-surface text-ink hover:bg-surface-muted"
      : "bg-transparent text-ink-secondary hover:text-ink hover:bg-surface-muted";

  return `${base} ${styles} ${className}`.trim();
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, className })}
      {...props}
    />
  );
}
