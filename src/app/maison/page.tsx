import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { SITE_CONFIG } from "@/lib/constants";
import { EditorialImage } from "@/components/ui/EditorialImage";

export const metadata: Metadata = {
  title: "Notre Maison",
  description:
    "L'histoire, l'éthique botanique et les coulisses de l'atelier Roseraie Das à Lomé, Togo.",
};

export default function MaisonPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:px-12">
        {/* Introduction */}
        <header className="max-w-3xl space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Patrimoine &amp; Artisanat · Lomé
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Une maison dédiée à la{" "}
            <span className="italic text-burgundy">justesse du geste floral</span>
          </h1>
          <p className="font-editorial text-base leading-relaxed text-ink-muted sm:text-lg">
            Fondée à Lomé, Roseraie Das unit la générosité botanique
            d&apos;Afrique de l&apos;Ouest à la rigueur d&apos;une maison de
            haute fleuristerie.
          </p>
        </header>

        {/* Visuel atmosphérique central + Philosophie */}
        <section
          aria-label="L'atelier Roseraie Das"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-atelier">
              <EditorialImage
                src={SITE_CONFIG.maisonPhotoPath}
                alt="Devanture chaleureuse et paniers fleuris de la Maison Roseraie Das"
                aspectClass="aspect-[3/4]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                I · Philosophie de la Maison
              </p>
              <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                Fraîcheur vivante et luxe togolais contemporain
              </h2>
              <p className="font-editorial text-base leading-relaxed text-ink-muted">
                Chez Roseraie Das, la fleur n&apos;est jamais traitée comme un
                simple ornement figé. Chaque tige est observée pour sa courbe,
                la densité de ses pétales et l&apos;accord de ses nuances afin de
                composer des œuvres sincères, adaptées au climat et à
                l&apos;art de recevoir à Lomé.
              </p>
            </div>

            <div className="space-y-3 border-t border-atelier pt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                II · Exigence d&apos;Approvisionnement
              </p>
              <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                Chaîne du froid, préservation et emballage durable
              </h2>
              <p className="font-editorial text-base leading-relaxed text-ink-muted">
                Nos arrivages suivent une chaîne thermique maîtrisée dès la
                récolte. À leur entrée dans l&apos;atelier, les tiges sont
                effeuillées, retaillées en biseau et plongées dans une eau pure
                avant d&apos;être enveloppées dans nos papiers parchemins et
                rubans textiles durables.
              </p>
            </div>

            <div className="space-y-3 border-t border-atelier pt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                III · Le Quotidien à l&apos;Atelier
              </p>
              <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                Les arrivages de l&apos;aube au cœur de Lomé
              </h2>
              <p className="font-editorial text-base leading-relaxed text-ink-muted">
                Dès les premières heures de la matinée, nos fleuristes
                réceptionnent les lots de roses, orchidées, lys et feuillages
                tropicaux. Ce conditionnement patient garantit à chaque bouquet
                une tenue exemplaire chez vous ou au cœur de vos réceptions.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/fleurs-bouquets"
                className="inline-flex items-center gap-2.5 border border-burgundy bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-burgundy-dark"
              >
                <span>Voir nos bouquets</span>
                <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 border border-burgundy/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:border-burgundy"
              >
                <span>Visiter l&apos;atelier</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
