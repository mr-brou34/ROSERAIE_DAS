import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FloralPreloader } from "@/components/ui/FloralPreloader";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ClosingRibbon } from "@/components/home/ClosingRibbon";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SITE_CONFIG } from "@/lib/constants";

const PILLARS = [
  {
    title: "Composé à la main",
    detail:
      "Chaque bouquet est monté dans l'atelier de Tokoin Casablanca, tige par tige, avant de partir en livraison.",
  },
  {
    title: "Grand Lomé couvert",
    detail:
      "Quatre secteurs desservis, de Tokoin à Baguida, avec un créneau confirmé avec l'atelier avant l'envoi.",
  },
  {
    title: "Deux canaux directs",
    detail:
      "La demande part par WhatsApp ou par e-mail, puis l'atelier rappelle pour valider le prix final et la date.",
  },
  {
    title: "Un seul interlocuteur",
    detail:
      "Du choix des fleurs au message de la carte, la même maison suit votre commande jusqu'à la remise.",
  },
];

const ORDER_STEPS = [
  {
    title: "Choisir la création",
    detail:
      "Parcourez les 23 bouquets du catalogue, filtrez par catégorie ou par occasion, ou décrivez votre propre idée dans le formulaire.",
  },
  {
    title: "Préciser la livraison",
    detail:
      "Indiquez la date souhaitée, l'adresse dans le Grand Lomé et le message à glisser avec le bouquet.",
  },
  {
    title: "Confirmer avec l'atelier",
    detail:
      "Envoyez votre demande par WhatsApp ou par e-mail. L'atelier confirme la disponibilité, le prix final et le créneau de livraison.",
  },
];

const OCCASIONS = [
  {
    label: "Amour & romance",
    detail: "Roses rouges, roses poudrées et compositions nouées à la main.",
    href: "/commander?occasion=Amour",
  },
  {
    label: "Anniversaire",
    detail: "Une création choisie selon les teintes et le budget indiqués.",
    href: "/commander?occasion=Anniversaire",
  },
  {
    label: "Remerciements",
    detail: "Un geste floral sobre pour remercier un proche ou un partenaire.",
    href: "/commander?occasion=Remerciement",
  },
  {
    label: "Mariage",
    detail: "Bouquet de mariée, décors de cérémonie et scénographie complète.",
    href: "/evenementiel",
  },
  {
    label: "Hommages",
    detail: "Couronnes et compositions de recueillement réalisées avec retenue.",
    href: "/commander?occasion=Hommage",
  },
  {
    label: "Entreprises",
    detail: "Abonnements floraux et décors d'accueil pour bureaux et hôtels.",
    href: "/commander?type=Commande%20professionnelle",
  },
];

const FAQ_ITEMS = [
  {
    question: "Comment passer commande aujourd'hui ?",
    answer:
      "Choisissez une création dans le catalogue, remplissez le formulaire de commande avec la date et l'adresse, puis envoyez-le par WhatsApp ou par e-mail. L'atelier confirme la disponibilité et le créneau avant toute livraison.",
  },
  {
    question: "Quels sont les délais et les zones de livraison ?",
    answer: `La livraison couvre le Grand Lomé : ${SITE_CONFIG.deliveryZones.join(" ; ")}. Le créneau exact est arrêté avec l'atelier au moment de la confirmation, par téléphone au ${SITE_CONFIG.phones[0]}.`,
  },
  {
    question: "Puis-je ajouter un message avec le bouquet ?",
    answer:
      "Oui. Le champ de description du formulaire permet d'indiquer le mot à remettre avec la création. Il est transmis tel quel à l'atelier en même temps que la commande.",
  },
  {
    question: "Comment se règle le paiement ?",
    answer:
      "Le montant final et le mode de règlement sont confirmés directement avec l'atelier lors de la validation de la commande. Le prix affiché au catalogue sert de point de départ pour la création choisie.",
  },
  {
    question: "Puis-je modifier ou annuler une demande ?",
    answer: `Tant que la commande n'est pas partie en livraison, appelez l'atelier au ${SITE_CONFIG.phones[0]} ou au ${SITE_CONFIG.phones[1]}. Plus la demande arrive tôt, plus la modification est simple.`,
  },
  {
    question: "Et pour un événement ou un décor de grande taille ?",
    answer:
      "Passez par le formulaire avec le type de demande « Décoration d'événement » en précisant la date, le lieu et le nombre d'invités. L'atelier vous propose ensuite un rendez-vous pour étudier le plan de salle et le devis.",
  },
];

export default function HomePage() {
  return (
    <>
      <FloralPreloader />

      {/* 1. Hero vertical multi-images */}
      <HeroSlider />

      {/* 2. Les piliers concrets de la maison */}
      <section
        aria-labelledby="piliers-heading"
        className="border-y border-atelier bg-ivory-warm/60 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
              Ce que vous trouverez ici
            </p>
            <h2
              id="piliers-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Une maison florale qui dit{" "}
              <span className="italic text-burgundy">comment elle travaille</span>
            </h2>
            <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
              Roseraie Das est un atelier floral établi à Lomé. Ici, pas de
              vitrine muette : le catalogue, les zones de livraison, les deux
              numéros directs et le déroulé d&apos;une commande sont écrits
              noir sur ivoire.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-8 border-t border-atelier pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="space-y-2">
                <dt className="font-serif text-xl text-burgundy">
                  {pillar.title}
                </dt>
                <dd className="font-editorial text-sm leading-relaxed text-ink-muted">
                  {pillar.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Double portail commercial asymétrique */}
      <section
        aria-label="Nos deux pôles d'expertise"
        className="bg-ivory py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Panneau A : Commander des fleurs (7 colonnes) */}
            <article className="group lg:col-span-7">
              <Link
                href="/fleurs-bouquets"
                className="block overflow-hidden border border-atelier"
              >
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
                    Boutique &amp; abonnements
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                    Commander des fleurs
                  </h2>
                  <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
                    Vingt-trois bouquets signatures, des fleurs à la tige
                    vendues à l&apos;unité et des créations sur mesure, de 20 000
                    à 75 000 FCFA. Chaque fiche indique la composition exacte et
                    le tarif de départ de la création.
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

            {/* Panneau B : Organiser un événement (5 colonnes, léger décalage) */}
            <article className="group lg:col-span-5 lg:mt-16">
              <Link
                href="/evenementiel"
                className="block overflow-hidden border border-atelier"
              >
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
                    Scénographie &amp; grands décors
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl">
                    Organiser un événement
                  </h2>
                  <p className="font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
                    Mariages, fiançailles traditionnelles, galas d&apos;entreprise
                    et cérémonies d&apos;hommage. Le projet avance par étapes
                    écrites, du premier échange au démontage.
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

      {/* 4. Comment commander, en trois étapes */}
      <section
        aria-labelledby="commande-heading"
        className="border-y border-atelier bg-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
              Commande en trois temps
            </p>
            <h2
              id="commande-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              De la création choisie à la{" "}
              <span className="italic text-burgundy">remise à Lomé</span>
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-px border border-atelier bg-burgundy/10 md:grid-cols-3">
            {ORDER_STEPS.map((step, index) => (
              <li key={step.title} className="bg-ivory p-6 sm:p-8">
                <span className="font-serif text-xl italic text-burgundy">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 font-editorial text-sm leading-relaxed text-ink-muted">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 max-w-3xl font-editorial text-sm leading-relaxed text-ink-muted">
            Pour une demande urgente, les deux lignes directes de l&apos;atelier
            restent le moyen le plus rapide :{" "}
            <a
              href={`tel:${SITE_CONFIG.phones[0].replace(/\s+/g, "")}`}
              className="border-b border-burgundy/40 text-burgundy transition-colors hover:border-burgundy"
            >
              {SITE_CONFIG.phones[0]}
            </a>{" "}
            et{" "}
            <a
              href={`tel:${SITE_CONFIG.phones[1].replace(/\s+/g, "")}`}
              className="border-b border-burgundy/40 text-burgundy transition-colors hover:border-burgundy"
            >
              {SITE_CONFIG.phones[1]}
            </a>
            .
          </p>
        </div>
      </section>

      {/* 5. Occasions */}
      <section
        aria-labelledby="occasions-heading"
        className="bg-ivory-warm/50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
              Selon le moment
            </p>
            <h2
              id="occasions-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Pourquoi offrir des fleurs{" "}
              <span className="italic text-burgundy">cette fois-ci</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-atelier bg-burgundy/10 sm:grid-cols-2 lg:grid-cols-3">
            {OCCASIONS.map((occasion) => (
              <Link
                key={occasion.label}
                href={occasion.href}
                className="group flex flex-col justify-between gap-6 bg-ivory p-6 transition-colors hover:bg-ivory-warm sm:p-7"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-ink group-hover:text-burgundy">
                    {occasion.label}
                  </h3>
                  <p className="font-editorial text-sm leading-relaxed text-ink-muted">
                    {occasion.detail}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Demander cette création
                  <ArrowRightIcon
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Questions fréquentes */}
      <section
        aria-labelledby="faq-heading"
        className="bg-ivory py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
              Questions fréquentes
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Les réponses{" "}
              <span className="italic text-burgundy">avant de commander</span>
            </h2>
            <p className="mt-4 font-editorial text-sm leading-relaxed text-ink-muted">
              Une question qui n&apos;est pas ici ? L&apos;atelier répond
              directement par téléphone aux horaires d&apos;ouverture.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-burgundy/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:border-burgundy"
            >
              Voir les horaires et l&apos;adresse
              <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-atelier border-y border-atelier">
              {FAQ_ITEMS.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
                    <span className="font-serif text-xl text-ink transition-colors group-open:text-burgundy sm:text-2xl">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 font-serif text-2xl leading-none text-burgundy transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl font-editorial text-sm leading-relaxed text-ink-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Ruban éditorial et cadre bordeaux avant le pied de page */}
      <ClosingRibbon />
    </>
  );
}
