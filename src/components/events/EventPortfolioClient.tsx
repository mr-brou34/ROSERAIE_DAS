"use client";

import React, { useMemo, useState } from "react";
import {
  EVENT_GALLERY,
  EVENT_SERIES,
  type EventSeriesKey,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { EmptyStateNotice, SkeletonLoader } from "@/components/ui/SkeletonLoader";

export function EventPortfolioClient() {
  const [activeSeries, setActiveSeries] = useState<EventSeriesKey>(
    "Mariages & Romances"
  );
  const [isSwitching, setIsSwitching] = useState(false);

  const activeMeta = useMemo(
    () => EVENT_SERIES.find((s) => s.key === activeSeries) ?? EVENT_SERIES[0],
    [activeSeries]
  );

  const photos = useMemo(
    () => EVENT_GALLERY.filter((item) => item.series === activeSeries),
    [activeSeries]
  );

  function handleTabSelect(series: EventSeriesKey) {
    if (series === activeSeries) return;
    setIsSwitching(true);
    setActiveSeries(series);
    setTimeout(() => {
      setIsSwitching(false);
    }, 180);
  }

  return (
    <div className="space-y-10">
      {/* Onglets narratifs des séries */}
      <div
        role="tablist"
        aria-label="Séries photographiques événementielles"
        className="flex flex-wrap gap-3 border-b border-atelier pb-5"
      >
        {EVENT_SERIES.map((series) => {
          const isActive = series.key === activeSeries;
          const count = EVENT_GALLERY.filter(
            (item) => item.series === series.key
          ).length;

          return (
            <button
              key={series.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabSelect(series.key)}
              className={cn(
                "border px-5 py-2.5 text-left transition-colors duration-300",
                isActive
                  ? "border-burgundy bg-burgundy text-ivory"
                  : "border-atelier-strong bg-transparent text-ink hover:border-burgundy hover:text-burgundy"
              )}
            >
              <span className="block text-xs font-semibold uppercase tracking-[0.18em]">
                {series.label}
              </span>
              <span
                className={cn(
                  "mt-0.5 block text-[11px]",
                  isActive ? "text-ivory/80" : "text-ink-muted"
                )}
              >
                {count} réalisations
              </span>
            </button>
          );
        })}
      </div>

      {/* Note éditoriale de la série active */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <p className="max-w-2xl font-editorial text-base leading-relaxed text-ink-muted">
          {activeMeta.description}
        </p>
        {activeSeries === "Célébrations de Saison" && (
          <p className="text-xs uppercase tracking-[0.18em] text-burgundy">
            Noël · Nouvel An · Saint-Valentin
          </p>
        )}
      </div>

      {/* Grille des photographies */}
      {isSwitching ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <SkeletonLoader key={idx} aspectClass="aspect-[4/5]" />
          ))}
        </div>
      ) : photos.length === 0 ? (
        <EmptyStateNotice
          title="Aucune réalisation dans cette série"
          description="Explorez nos autres thématiques événementielles ou décrivez-nous votre projet sur mesure."
          actionLabel="Voir les mariages"
          onAction={() => handleTabSelect("Mariages & Romances")}
        />
      ) : (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="group border border-atelier bg-ivory transition-colors duration-300 hover:border-burgundy/35"
            >
              <div className="overflow-hidden">
                <EditorialImage
                  src={photo.image}
                  alt={photo.alt}
                  aspectClass="aspect-[4/5]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  imgClassName="group-hover:scale-105"
                />
              </div>
              <figcaption className="space-y-1.5 p-5">
                <h3 className="font-serif text-xl font-normal text-ink">
                  {photo.title}
                </h3>
                <p className="font-editorial text-xs leading-relaxed text-ink-muted">
                  {photo.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
