import React from "react";
import { TICKER_ITEMS } from "@/lib/constants";

export function EditorialTicker() {
  const ribbonText = TICKER_ITEMS.join(" · ");

  return (
    <section
      aria-label="Savoir-faire de la Maison"
      className="w-full overflow-hidden border-y border-atelier bg-ivory-warm py-4 text-burgundy"
    >
      <div className="flex w-max animate-ticker items-center whitespace-nowrap">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            aria-hidden={idx > 0}
            className="mx-6 font-serif text-lg italic tracking-[0.08em] text-burgundy sm:text-xl"
          >
            {ribbonText} ·
          </span>
        ))}
      </div>
    </section>
  );
}
