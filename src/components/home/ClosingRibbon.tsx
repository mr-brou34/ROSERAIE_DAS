import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { EditorialTicker } from "@/components/ui/EditorialTicker";

/**
 * Clôture éditoriale de la page d'accueil : cadre bordeaux double filet,
 * anneaux fins en rose poudré et ruban texturé qui sert de pied de page.
 */
export function ClosingRibbon() {
  return (
    <section
      aria-labelledby="closing-ribbon-heading"
      className="relative bg-ivory px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative">
          {/* Cadre bordeaux : filet extérieur, filet rose poudré, fond plein */}
          <div className="border border-burgundy/25 p-2.5 sm:p-3">
            <div className="relative overflow-hidden border border-rose-botanical/50 bg-burgundy px-6 pb-16 pt-12 text-ivory sm:px-12 sm:pb-20 sm:pt-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-rose-botanical/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-14 h-40 w-40 rounded-full border border-rose-botanical/20"
              />

              <div className="relative max-w-3xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-rose-botanical">
                  La Maison Roseraie Das
                </p>
                <h2
                  id="closing-ribbon-heading"
                  className="mt-4 font-serif text-3xl font-normal leading-tight sm:text-5xl"
                >
                  Offrir des fleurs, dire{" "}
                  <span className="italic text-rose-botanical">
                    l&apos;essentiel
                  </span>{" "}
                  sans un mot.
                </h2>
                <p className="mt-5 max-w-xl font-editorial text-sm leading-relaxed text-ivory/85 sm:text-base">
                  Vingt-trois créations, de 20 000 à 75 000 FCFA, composées à la
                  main à Tokoin Casablanca. Livraison dans le Grand Lomé et
                  confirmation de chaque commande avec l&apos;atelier, par
                  WhatsApp ou par e-mail.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/commander"
                    className="inline-flex items-center justify-center gap-2.5 border border-rose-botanical bg-rose-botanical px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy-dark transition-colors hover:bg-ivory hover:border-ivory"
                  >
                    <span>Commencer ma commande</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center border border-ivory/40 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-burgundy"
                  >
                    Écrire à l&apos;atelier
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Ruban sanglé, extrémités en biseau, posé sur le cadre */}
          <div className="relative z-10 mx-auto -mt-8 w-[94%] sm:-mt-9">
            <div className="ribbon-notch border-y border-rose-botanical/40 bg-burgundy-dark">
              <EditorialTicker tone="dark" />
            </div>
            <div
              aria-hidden="true"
              className="mx-auto h-1.5 w-[97%] bg-burgundy/15"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
