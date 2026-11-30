import React from "react";
import { TICKER_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type EditorialTickerProps = {
  /** `dark` : ruban bordeaux, texte rose poudré. */
  tone?: "light" | "dark";
  className?: string;
};

export function EditorialTicker({
  tone = "light",
  className,
}: EditorialTickerProps) {
  const ribbonText = TICKER_ITEMS.join(" · ");

  return (
    <div
      aria-label="Savoir-faire de la Maison"
      className={cn(
        "w-full overflow-hidden py-4",
        tone === "dark"
          ? "bg-burgundy-dark text-rose-botanical"
          : "border-y border-atelier bg-ivory-warm text-burgundy",
        className
      )}
    >
      <div className="flex w-max animate-ticker items-center whitespace-nowrap">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            aria-hidden={idx > 0}
            className={cn(
              "mx-6 font-serif text-lg italic tracking-[0.08em] sm:text-xl",
              tone === "dark" ? "text-rose-botanical" : "text-burgundy"
            )}
          >
            {ribbonText} ·
          </span>
        ))}
      </div>
    </div>
  );
}
