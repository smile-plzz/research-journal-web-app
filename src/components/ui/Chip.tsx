import React from "react";

export type ChipTone = "neutral" | "selected" | "success" | "warning";

interface ChipProps {
  children: React.ReactNode;
  selected?: boolean;
  tone?: ChipTone;
  className?: string;
}

/**
 * 28px-tall pill chip with 12px horizontal padding and 13px text.
 * Neutral by default; uses --accent-soft when selected.
 */
export function Chip({
  children,
  selected = false,
  tone,
  className = "",
}: ChipProps) {
  const resolvedTone: ChipTone = tone ?? (selected ? "selected" : "neutral");

  const toneClasses =
    resolvedTone === "selected"
      ? "bg-accent-soft text-accent"
      : resolvedTone === "success"
      ? "bg-success-soft text-success"
      : resolvedTone === "warning"
      ? "bg-warning-soft text-warning"
      : "bg-surface-muted text-ink-secondary";

  return (
    <span
      className={`inline-flex items-center gap-1 min-h-[28px] px-3 rounded-full text-[13px] leading-5 font-medium ${toneClasses} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

interface ChipListProps {
  items: string[];
  maxVisible?: number;
  className?: string;
}

/**
 * Renders at most `maxVisible` (default 3) pill chips with "+N" overflow.
 */
export function ChipList({
  items,
  maxVisible = 3,
  className = "",
}: ChipListProps) {
  if (!items || items.length === 0) return null;
  const visible = items.slice(0, maxVisible);
  const overflow = items.length - visible.length;

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`.trim()}>
      {visible.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
      {overflow > 0 && <Chip>+{overflow}</Chip>}
    </div>
  );
}
