import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FloralPreloader } from "@/components/ui/FloralPreloader";
import { HeroSlider } from "@/components/home/HeroSlider";
import { EditorialTicker } from "@/components/ui/EditorialTicker";
import { EditorialImage } from "@/components/ui/EditorialImage";

export default function HomePage() {
  return (
    <>
      <FloralPreloader />

      {/* 1. Présentation Hero Autoplay */}
      <HeroSlider />

      {/* 2. Ancrage de preuve sociale et autorité à Lomé */}
      <section
        aria-label="Autorité florale à Lomé"
        className="border-y border-atelier bg-ivory py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="font-serif text-2xl font-normal leading-snug tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]">
            &laquo;&nbsp;Fleuriste d&apos;art et scénographe végétal de
            référence au Togo, créateur d&apos;émotions florales pour
            réceptions privées, mariages d&apos;exception et grandes
            institutions à Lomé.&nbsp;&raquo;
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-atelier pt-8 text-center sm:grid-cols-3 sm:gap-8">
            <div className="space-y-1">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Ancrage local
              </dt>
              <dd className="font-editorial text-base text-ink-muted">
                Atelier basé à Lomé
              </dd>
            </div>
            <div className="space-y-1 sm:border-x sm:border-atelier sm:px-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Réactivité
              </dt>
              <dd className="font-editorial text-base text-ink-muted">
                Livraison soignée le jour même
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Exigence botanique
              </dt>
              <dd className="font-editorial text-base text-ink-muted">
                Créations 100% fleurs fraîches sélectionnées
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Double portail commercial asymétrique (Modèle Flocal Co.) */}
      <section
        aria-label="Nos deux pôles d'expertise"
        className="bg-ivory py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Panneau A : Commander des fleurs (7 colonnes) */}
            <article className="group lg:col-span-7">
              <Link href="/fleurs-bouquets" className="block overflow-hidden border border-atelier">
                <EditorialImage
                  src="/images/boutique/boutique-01.jpg"
                  alt="Bouquet signature de roses carmin présenté sur le comptoir en marbre de Roseraie Das"
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </Link>
              <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div className="max-w-lg space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                    Boutique &amp; Abonnements
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                    Commander des fleurs
                  </h2>
                  <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
                    Bouquets signatures noués à la main, tiges rares choisies au
                    lever du jour, compositions sur mesure et abonnements
                    floraux hebdomadaires pour intérieurs privés et bureaux.
                  </p>
                </div>
                <Link
                  href="/fleurs-bouquets"
                  className="inline-flex shrink-0 items-center gap-2.5 border border-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
                >
                  <span>Découvrir la collection</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Panneau B : Organiser un événement (5 colonnes, léger décalage éditorial) */}
            <article className="group lg:col-span-5 lg:mt-16">
              <Link href="/evenementiel" className="block overflow-hidden border border-atelier">
                <EditorialImage
                  src="/images/evenements/mariage1.jpg"
                  alt="Scénographie florale monumentale de mariage face à l'océan réalisée par Roseraie Das"
                  aspectClass="aspect-[4/5]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </Link>
              <div className="mt-6 space-y-4">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                    Scénographie &amp; Grands Décors
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                    Organiser un événement
                  </h2>
                  <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
                    Mariages d&apos;exception, fiançailles traditionnelles, galas
                    d&apos;entreprise et hommages cérémoniels mis en scène avec
                    rigueur et sensibilité.
                  </p>
                </div>
                <Link
                  href="/evenementiel"
                  className="inline-flex items-center gap-2.5 border border-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
                >
                  <span>Explorer l&apos;événementiel</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Ruban éditorial au-dessus du pied de page */}
      <EditorialTicker />
    </>
  );
}
