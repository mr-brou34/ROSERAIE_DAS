import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { EVENT_TYPOLOGIES, SCENOGRAPHY_SERVICES } from "@/lib/constants";
import { EventPortfolioClient } from "@/components/events/EventPortfolioClient";

export const metadata: Metadata = {
  title: "Événementiel & Scénographie",
  description:
    "Scénographie florale d'exception à Lomé : mariages de prestige, fiançailles, galas d'entreprise, réceptions privées et hommages cérémoniels.",
};

export default function EvenementielPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:space-y-24 lg:px-12">
        {/* En-tête éditorial */}
        <header className="max-w-3xl space-y-4 border-b border-atelier pb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Scénographie Végétale · Lomé &amp; Togo
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Architecture florale des{" "}
            <span className="italic text-burgundy">grands instants</span>
          </h1>
          <p className="font-editorial text-base leading-relaxed text-ink-muted sm:text-lg">
            De la cérémonie intime aux galas protocolaires, notre atelier
            conçoit et installe des décors botaniques immersifs pensés selon les
            volumes, la lumière et l&apos;esprit de chaque lieu.
          </p>
        </header>

        {/* Section 1 : Typologies d'événements */}
        <section aria-labelledby="typologies-heading" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Section I · Répertoire
            </p>
            <h2
              id="typologies-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Typologies d&apos;événements
            </h2>
          </div>

          <div className="divide-y divide-atelier border-y border-atelier">
            {EVENT_TYPOLOGIES.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-serif text-xl italic text-burgundy md:col-span-1">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-normal text-ink md:col-span-4">
                  {item.title}
                </h3>
                <p className="font-editorial text-sm leading-relaxed text-ink-muted md:col-span-7 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2 : Déroulé d'un projet */}
        <section aria-labelledby="deroule-heading" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Section II · Déroulé
            </p>
            <h2
              id="deroule-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Un projet floral en cinq étapes
            </h2>
            <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
              Chaque événement est chiffré sur mesure : il n&apos;existe pas de
              forfait standard, car le lieu, les volumes et la saison changent
              tout. Voici le chemin suivi, du premier message au démontage.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-px border border-atelier bg-burgundy/10 md:grid-cols-5">
            {[
              {
                title: "Premier échange",
                detail:
                  "Date, lieu, nombre d'invités et ambiance recherchée. Cette prise de contact permet de dire tout de suite ce qui est réalisable.",
              },
              {
                title: "Repérage",
                detail:
                  "Visite du lieu ou étude du plan de salle : volumes, lumière, accès et points d'ancrage pour les structures.",
              },
              {
                title: "Proposition",
                detail:
                  "Palette, essences, structures et quantités réunies dans un devis écrit, avec le budget détaillé poste par poste.",
              },
              {
                title: "Validation",
                detail:
                  "Accord sur la proposition, réservation des fleurs et planification du montage avec les équipes du lieu.",
              },
              {
                title: "Installation",
                detail:
                  "Montage sur site le jour prévu, ajustements à la lumière réelle, puis démontage après l'événement.",
              },
            ].map((step, index) => (
              <li key={step.title} className="space-y-2 bg-ivory p-5 sm:p-6">
                <span className="font-serif text-lg italic text-burgundy">
                  0{index + 1}
                </span>
                <h3 className="font-serif text-xl text-ink">{step.title}</h3>
                <p className="font-editorial text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          <p className="max-w-3xl font-editorial text-sm leading-relaxed text-ink-muted">
            Pour engager l&apos;étude, le formulaire de demande doit préciser la
            date, le lieu et le nombre d&apos;invités. L&apos;atelier vous
            rappelle ensuite pour convenir du rendez-vous de repérage.
          </p>
        </section>

        {/* Section 3 : Scénographie & Savoir-faire */}
        <section
          aria-labelledby="scenographie-heading"
          className="border border-atelier bg-ivory-warm/70 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Section III · Savoir-Faire
              </p>
              <h2
                id="scenographie-heading"
                className="font-serif text-3xl font-normal text-ink sm:text-4xl"
              >
                Scénographie &amp; Services
              </h2>
              <p className="font-editorial text-sm leading-relaxed text-ink-muted">
                Chaque installation est préparée dans nos chambres fraîches puis
                assemblée sur site par nos équipes techniques.
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {SCENOGRAPHY_SERVICES.map((service) => (
                <div
                  key={service.name}
                  className="border-l border-burgundy/30 pl-4 space-y-1.5"
                >
                  <dt className="font-serif text-xl font-medium text-burgundy">
                    {service.name}
                  </dt>
                  <dd className="font-editorial text-sm leading-relaxed text-ink-muted">
                    {service.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Section 4 : Portfolio photographique thématique (31 images authentiques) */}
        <section aria-labelledby="portfolio-heading" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Section IV · Archives Visuelles
            </p>
            <h2
              id="portfolio-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Portfolio thématique de nos réalisations
            </h2>
          </div>

          <EventPortfolioClient />
        </section>

        {/* Section 5 : Appel à la scénographie */}
        <section
          aria-label="Planifier votre scénographie"
          className="border border-burgundy/25 bg-ivory-warm px-7 py-12 text-center sm:px-12 sm:py-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Étude Personnalisée &amp; Repérage
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-normal text-ink sm:text-4xl">
            Confiez la mise en scène florale de votre prochain événement à{" "}
            <span className="italic text-burgundy">Lomé</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
            Partagez votre lieu de réception, votre plan de salle ou la date de
            votre cérémonie afin de convenir d&apos;un entretien à l&apos;atelier.
          </p>
          <div className="mt-8">
            <Link
              href="/commander?type=D%C3%A9coration%20d%27%C3%A9v%C3%A9nement"
              className="inline-flex items-center gap-3 border border-burgundy bg-burgundy px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-burgundy-dark"
            >
              <span>Soumettre votre projet événementiel</span>
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
