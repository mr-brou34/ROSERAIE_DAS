import type { Metadata } from "next";
import React from "react";
import { BouquetCatalogClient } from "@/components/catalog/BouquetCatalogClient";

export const metadata: Metadata = {
  title: "Fleurs & Bouquets",
  description:
    "Découvrez la collection de 23 bouquets signatures, fleurs à la tige et créations sur mesure de la Maison Roseraie Das à Lomé.",
};

export default function FleursBouquetsPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl space-y-4 pb-10 sm:pb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Collection &amp; Savoir-Faire
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Fleurs &amp; Bouquets{" "}
            <span className="italic text-burgundy">d&apos;Atelier</span>
          </h1>
          <p className="font-editorial text-base leading-relaxed text-ink-muted sm:text-lg">
            Chaque bouquet est composé à la main dans notre atelier de Lomé à
            partir d&apos;arrivages sélectionnés chaque matin. Choisissez parmi
            nos fleurs à la tige, nos bouquets signatures ou commandez une
            création sur mesure.
          </p>
        </header>

        <BouquetCatalogClient />
      </div>
    </div>
  );
}
