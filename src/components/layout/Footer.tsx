"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { SITE_CONFIG } from "@/lib/constants";

type LegalModalType = "mentions" | "confidentialite" | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <footer className="border-t border-atelier bg-ivory pb-[env(safe-area-inset-bottom)] text-ink">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Identité de la Maison */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-burgundy/20">
                <Image
                  src={SITE_CONFIG.logoPath}
                  alt="Logo Roseraie Das"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.16em] text-burgundy">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-ink-muted">
                  Lomé, Togo
                </p>
              </div>
            </div>
            <p className="max-w-md font-editorial text-sm leading-relaxed text-ink-muted">
              Maison florale artisanale et atelier de scénographie végétale.
              Créations sur mesure en fleurs fraîches pour vos instants précieux
              et grandes réceptions à Lomé.
            </p>
          </div>

          {/* Atelier & Contacts directs */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-burgundy">
              Atelier &amp; Lignes Directes
            </h2>
            <p className="font-editorial text-sm leading-relaxed text-ink">
              {SITE_CONFIG.address}
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-sm">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="w-fit font-medium tracking-wide text-ink transition-colors hover:text-burgundy"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>

          {/* Horaires d'ouverture */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-burgundy">
              Horaires d&apos;ouverture
            </h2>
            <ul className="space-y-2 text-sm text-ink-muted">
              {SITE_CONFIG.hours.map((slot) => (
                <li key={slot.days} className="flex flex-col">
                  <span className="font-medium text-ink">{slot.days}</span>
                  <span>{slot.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bas de pied de page sobre */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-atelier pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · Tous droits
            réservés.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal("mentions")}
              className="underline-offset-4 transition-colors hover:text-burgundy hover:underline"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("confidentialite")}
              className="underline-offset-4 transition-colors hover:text-burgundy hover:underline"
            >
              Confidentialité
            </button>
            <Link
              href="/contact"
              className="underline-offset-4 transition-colors hover:text-burgundy hover:underline"
            >
              Accès atelier
            </Link>
          </div>
        </div>
      </div>

      {/* Fenêtre légale sobre */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            legalModal === "mentions"
              ? "Mentions légales"
              : "Politique de confidentialité"
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg border border-atelier-strong bg-ivory p-7 text-ink shadow-xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-atelier pb-4">
              <h3 className="font-serif text-2xl text-burgundy">
                {legalModal === "mentions"
                  ? "Mentions légales"
                  : "Confidentialité & Données"}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fermer la fenêtre"
                className="p-1 text-ink-muted transition-colors hover:text-burgundy"
              >
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-5 space-y-3 font-editorial text-sm leading-relaxed text-ink-muted">
              {legalModal === "mentions" ? (
                <>
                  <p>
                    <strong className="text-ink">Éditeur :</strong> Maison{" "}
                    {SITE_CONFIG.name}, atelier floral et scénographie végétale
                    établi à {SITE_CONFIG.address}.
                  </p>
                  <p>
                    <strong className="text-ink">Contacts :</strong>{" "}
                    {SITE_CONFIG.phones.join(" / ")}.
                  </p>
                  <p>
                    L&apos;ensemble des photographies de bouquets, décors
                    événementiels et éléments graphiques présentés sur ce site
                    appartient à la Maison Roseraie Das.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Les informations saisies via le portail de commande sont
                    exclusivement destinées au traitement de votre projet floral
                    et à la coordination de la livraison à Lomé et ses environs.
                  </p>
                  <p>
                    Aucune donnée personnelle n&apos;est cédée à des tiers. Vous
                    pouvez ajuster vos préférences de cookies à tout moment via
                    l&apos;icône dédiée en bas à gauche de l&apos;écran.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
