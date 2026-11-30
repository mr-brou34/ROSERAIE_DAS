import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonLoaderProps {
  className?: string;
  aspectClass?: string;
}

export function SkeletonLoader({
  className,
  aspectClass = "aspect-[4/5]",
}: SkeletonLoaderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-full overflow-hidden border border-atelier bg-ivory-warm animate-ivory-pulse",
        aspectClass,
        className
      )}
    >
      <div className="h-full w-full bg-gradient-to-b from-ivory-warm via-ivory-deep/60 to-ivory-warm" />
    </div>
  );
}

interface EmptyStateNoticeProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyStateNotice({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateNoticeProps) {
  return (
    <div
      role="status"
      className="border border-atelier bg-ivory-warm/70 px-6 py-14 text-center"
    >
      <p className="font-serif text-2xl italic text-burgundy">{title}</p>
      <p className="mx-auto mt-2 max-w-md font-editorial text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center border border-burgundy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
