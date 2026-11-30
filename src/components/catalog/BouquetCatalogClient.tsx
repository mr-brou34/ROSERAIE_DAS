"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import {
  BOUQUET_CATALOG,
  BOUQUET_CATEGORIES,
  BOUQUET_OCCASIONS,
  BOUTIQUE_REALIZATIONS,
  type BouquetCategory,
  type BouquetOccasion,
} from "@/lib/constants";
import { cn, formatFcfa } from "@/lib/utils";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { EmptyStateNotice, SkeletonLoader } from "@/components/ui/SkeletonLoader";

export function BouquetCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Toutes" | BouquetCategory
  >("Toutes");
  const [selectedOccasion, setSelectedOccasion] = useState<
    "Toutes" | BouquetOccasion
  >("Toutes");
  const [isFiltering, setIsFiltering] = useState(false);

  const filteredBouquets = useMemo(() => {
    return BOUQUET_CATALOG.filter((item) => {
      const catMatch =
        selectedCategory === "Toutes" || item.category === selectedCategory;
      const occMatch =
        selectedOccasion === "Toutes" ||
        item.occasions.includes(selectedOccasion);
      return catMatch && occMatch;
    });
  }, [selectedCategory, selectedOccasion]);

  function triggerFilterChange(
    category: "Toutes" | BouquetCategory,
    occasion: "Toutes" | BouquetOccasion
  ) {
    setIsFiltering(true);
    setSelectedCategory(category);
    setSelectedOccasion(occasion);
    setTimeout(() => {
      setIsFiltering(false);
    }, 180);
  }

  function resetFilters() {
    triggerFilterChange("Toutes", "Toutes");
  }

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Filtres éditoriaux */}
      <section
        aria-label="Filtrer les créations florales"
        className="border-y border-atelier py-6 space-y-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Catégorie :
            </span>
            {BOUQUET_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => triggerFilterChange(category, selectedOccasion)}
                  aria-pressed={active}
                  className={cn(
                    "border px-4 py-1.5 text-xs font-medium tracking-wider transition-colors",
                    active
                      ? "border-burgundy bg-burgundy text-ivory"
                      : "border-atelier-strong bg-transparent text-ink hover:border-burgundy hover:text-burgundy"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs tracking-wider text-ink-muted">
            {filteredBouquets.length}{" "}
            {filteredBouquets.length > 1
              ? "créations affichées"
              : "création affichée"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Occasion :
          </span>
          {BOUQUET_OCCASIONS.map((occasion) => {
            const active = selectedOccasion === occasion;
            return (
              <button
                key={occasion}
                type="button"
                onClick={() => triggerFilterChange(selectedCategory, occasion)}
                aria-pressed={active}
                className={cn(
                  "border px-3.5 py-1 text-xs transition-colors",
                  active
                    ? "border-burgundy bg-rose-mist text-burgundy font-semibold"
                    : "border-atelier bg-transparent text-ink-muted hover:border-burgundy/40 hover:text-burgundy"
                )}
              >
                {occasion}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grille maçonnerie des 23 bouquets uniques */}
      <section aria-label="Catalogue des bouquets Roseraie Das">
        {isFiltering ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <SkeletonLoader key={idx} aspectClass="aspect-[4/5]" />
            ))}
          </div>
        ) : filteredBouquets.length === 0 ? (
          <EmptyStateNotice
            title="Aucune composition ne correspond à cette sélection"
            description="Nos fleuristes composent également à la demande selon vos préférences de fleurs et de couleurs."
            actionLabel="Afficher toute la collection"
            onAction={resetFilters}
          />
        ) : (
          <div className="columns-1 gap-7 space-y-7 sm:columns-2 lg:columns-3">
            {filteredBouquets.map((item) => {
              const aspectClass =
                item.aspect === "tall"
                  ? "aspect-[3/4]"
                  : item.aspect === "square"
                    ? "aspect-square"
                    : "aspect-[4/5]";

              const orderHref = `/commander?creation=${encodeURIComponent(
                item.name
              )}&type=${encodeURIComponent(
                "Bouquet particulier"
              )}&occasion=${encodeURIComponent(item.occasions[0] || "")}`;

              return (
                <article
                  key={item.id}
                  className="group break-inside-avoid border border-atelier bg-ivory transition-colors duration-300 hover:border-burgundy/35"
                >
                  <div className="overflow-hidden">
                    <EditorialImage
                      src={item.image}
                      alt={item.alt}
                      aspectClass={aspectClass}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      imgClassName="group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-3 p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                        {item.category}
                      </span>
                      <span className="font-serif text-lg font-medium text-ink">
                        Dès {formatFcfa(item.priceFcfa)}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-normal text-ink">
                      {item.name}
                    </h2>

                    <p className="font-editorial text-sm leading-relaxed text-ink-muted">
                      {item.composition}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.occasions.map((occ) => (
                        <span
                          key={occ}
                          className="border border-atelier px-2.5 py-0.5 text-[11px] text-ink-muted"
                        >
                          {occ}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-atelier pt-4">
                      <Link
                        href={orderHref}
                        className="inline-flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors hover:text-burgundy-dark"
                      >
                        <span>Commander cette création</span>
                        <ArrowRightIcon
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Galerie intégrée des réalisations récentes en boutique */}
      <section
        aria-label="Réalisations récentes en boutique à Lomé"
        className="border-t border-atelier pt-14 sm:pt-20"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
            L&apos;Atelier au Quotidien
          </p>
          <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
            Réalisations livrées à travers{" "}
            <span className="italic text-burgundy">Lomé</span>
          </h2>
          <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
            Avant chaque départ, nos créations sont retouchées sur le comptoir
            de la boutique, hydratées et scellées du cachet Roseraie Das.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {BOUTIQUE_REALIZATIONS.map((photo) => (
            <figure key={photo.id} className="group space-y-3">
              <div className="overflow-hidden border border-atelier">
                <EditorialImage
                  src={photo.image}
                  alt={photo.alt}
                  aspectClass="aspect-[3/4]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  imgClassName="group-hover:scale-105"
                />
              </div>
              <figcaption className="space-y-1">
                <p className="font-serif text-lg text-ink">{photo.title}</p>
                <p className="font-editorial text-xs leading-relaxed text-ink-muted">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
