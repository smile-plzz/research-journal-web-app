import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  message: string;
  actionLabel: string;
  onAction: () => void;
}

/**
 * Quiet empty/error state: one line saying what happened, one button saying what to do next.
 */
export function EmptyState({ message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-card border border-hairline bg-surface p-6 text-center space-y-4">
      <p className="text-[15px] leading-6 text-ink-secondary">{message}</p>
      <Button variant="secondary" onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  );
}
