import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRightIcon, MapPinIcon, PhoneIcon, ClockIcon } from "@heroicons/react/24/outline";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Atelier",
  description:
    "Joignez l'atelier Roseraie Das à Lomé, Togo : lignes directes, adresse, horaires d'ouverture et zones de livraison dans le Grand Lomé.",
};

export default function ContactPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl space-y-4 border-b border-atelier pb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Accueil Atelier · Lomé, Togo
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Entrer en contact avec la{" "}
            <span className="italic text-burgundy">Maison</span>
          </h1>
          <p className="font-editorial text-base leading-relaxed text-ink-muted sm:text-lg">
            Notre équipe vous reçoit à l&apos;atelier et vous conseille par
            téléphone pour toute commande urgente, abonnement floral ou projet
            événementiel.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Lignes directes & Adresse */}
          <div className="space-y-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <section className="border border-atelier bg-ivory-warm/60 p-7 space-y-4">
                <div className="flex items-center gap-2.5 text-burgundy">
                  <PhoneIcon className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.22em]">
                    Lignes Directes
                  </h2>
                </div>
                <div className="space-y-2">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block font-serif text-2xl text-ink transition-colors hover:text-burgundy"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
                <p className="font-editorial text-xs leading-relaxed text-ink-muted">
                  Réponse directe aux horaires d&apos;ouverture pour commandes
                  du jour même et suivi de livraison.
                </p>
              </section>

              <section className="border border-atelier bg-ivory-warm/60 p-7 space-y-4">
                <div className="flex items-center gap-2.5 text-burgundy">
                  <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.22em]">
                    Atelier à Lomé
                  </h2>
                </div>
                <p className="font-serif text-2xl leading-snug text-ink">
                  {SITE_CONFIG.address}
                </p>
                <p className="font-editorial text-xs leading-relaxed text-ink-muted">
                  Retrait de commandes sur place ou entretien privé sur
                  rendez-vous pour vos réceptions.
                </p>
              </section>
            </div>

            {/* Horaires d'ouverture */}
            <section className="border border-atelier p-7 space-y-5">
              <div className="flex items-center gap-2.5 text-burgundy">
                <ClockIcon className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-xs font-semibold uppercase tracking-[0.22em]">
                  Disponibilité &amp; Horaires
                </h2>
              </div>
              <dl className="divide-y divide-atelier">
                {SITE_CONFIG.hours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  >
                    <dt className="font-serif text-xl text-ink">{slot.days}</dt>
                    <dd className="text-sm font-medium tracking-wide text-burgundy">
                      {slot.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Zones de livraison & Portail de commande */}
          <div className="space-y-8 lg:col-span-5">
            <section className="border border-atelier bg-ivory-warm/60 p-7 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-burgundy">
                Zones de Livraison · Grand Lomé
              </h2>
              <p className="font-editorial text-sm leading-relaxed text-ink-muted">
                Livraison protégée par nos coursiers formés au transport floral
                dans l&apos;ensemble du Grand Lomé :
              </p>
              <ul className="space-y-2.5 border-t border-atelier pt-4 font-editorial text-sm text-ink">
                {SITE_CONFIG.deliveryZones.map((zone) => (
                  <li key={zone} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy"
                    />
                    <span>{zone}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-burgundy/25 bg-ivory-warm p-7 space-y-4">
              <h2 className="font-serif text-2xl text-ink">
                Passer une commande ou demander un devis
              </h2>
              <p className="font-editorial text-sm leading-relaxed text-ink-muted">
                Transmettez-nous vos précisions florales en ligne et choisissez
                l&apos;envoi direct par WhatsApp ou par courrier électronique.
              </p>
              <Link
                href="/commander"
                className="inline-flex w-full items-center justify-center gap-2.5 border border-burgundy bg-burgundy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-burgundy-dark"
              >
                <span>Accéder au portail de commande</span>
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
