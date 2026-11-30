import type { Metadata } from "next";
import React from "react";
import { BouquetCatalogClient } from "@/components/catalog/BouquetCatalogClient";
import { BOUQUET_CATALOG, type BouquetCategory } from "@/lib/constants";
import { formatFcfa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Fleurs & Bouquets",
  description:
    "Découvrez la collection de 23 bouquets signatures, fleurs à la tige et créations sur mesure de la Maison Roseraie Das à Lomé.",
};

const FAMILIES: ReadonlyArray<{
  category: BouquetCategory;
  detail: string;
}> = [
  {
    category: "Fleurs à la tige",
    detail:
      "Des tiges choisies une à une, vendues en botte simple. C'est la formule la plus directe et la moins chère du catalogue, idéale pour composer soi-même ou offrir un geste sobre.",
  },
  {
    category: "Bouquets signatures",
    detail:
      "Des assemblages noués à la main, avec un papier et un ruban de la maison. La composition est fixée par l'atelier : le prix correspond à la création telle qu'elle est photographiée.",
  },
  {
    category: "Créations sur mesure",
    detail:
      "Des pièces plus larges, pensées pour une occasion précise. Le tarif de départ indique l'ampleur de la composition ; les fleurs et les teintes se règlent ensuite avec l'atelier.",
  },
];

const CARE_TIPS = [
  {
    title: "Changer l'eau",
    detail:
      "Tous les deux jours, videz le vase, rincez-le et remplissez-le d'eau fraîche. À Lomé, la chaleur accélère la dégradation de l'eau.",
  },
  {
    title: "Recouper les tiges",
    detail:
      "Retirez deux à trois centimètres en biseau avec un couteau propre, jamais avec des ciseaux qui écrasent la tige.",
  },
  {
    title: "Éviter la chaleur",
    detail:
      "Éloignez le bouquet du soleil direct, d'un écran chaud et du souffle d'un climatiseur ou d'un ventilateur.",
  },
  {
    title: "Retirer les feuilles immergées",
    detail:
      "Aucune feuille ne doit tremper dans l'eau : c'est la première cause de tige qui pourrit et d'eau trouble.",
  },
];

function minPriceFor(category: BouquetCategory) {
  const prices = BOUQUET_CATALOG.filter(
    (item) => item.category === category
  ).map((item) => item.priceFcfa);
  return Math.min(...prices);
}

export default function FleursBouquetsPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Collection &amp; savoir-faire
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Fleurs &amp; Bouquets{" "}
            <span className="italic text-burgundy">d&apos;atelier</span>
          </h1>
          <p className="font-editorial text-base leading-relaxed text-ink-muted sm:text-lg">
            Chaque bouquet est composé à la main dans notre atelier de Lomé à
            partir d&apos;arrivages sélectionnés chaque matin. Choisissez parmi
            nos fleurs à la tige, nos bouquets signatures ou commandez une
            création sur mesure.
          </p>
        </header>

        {/* Les trois familles du catalogue */}
        <section
          aria-labelledby="familles-heading"
          className="mt-10 border-y border-atelier py-10 sm:mt-12 sm:py-12"
        >
          <div className="max-w-2xl space-y-2">
            <h2
              id="familles-heading"
              className="font-serif text-2xl font-normal text-ink sm:text-3xl"
            >
              Trois façons de commander
            </h2>
            <p className="font-editorial text-sm leading-relaxed text-ink-muted">
              Les 23 créations sont réparties en trois familles. Le prix affiché
              sur chaque fiche est le tarif de départ de la composition ; la
              livraison et les options sont confirmées avec l&apos;atelier.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {FAMILIES.map((family) => (
              <div
                key={family.category}
                className="space-y-2 border-l border-burgundy/25 pl-4"
              >
                <dt className="font-serif text-xl font-medium text-burgundy">
                  {family.category}
                </dt>
                <dd className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  À partir de {formatFcfa(minPriceFor(family.category))}
                </dd>
                <dd className="font-editorial text-sm leading-relaxed text-ink-muted">
                  {family.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="pt-14 sm:pt-20">
          <BouquetCatalogClient />
        </div>

        {/* Guide d'entretien */}
        <section
          aria-labelledby="entretien-heading"
          className="mt-16 border-t border-atelier pt-14 sm:mt-24 sm:pt-20"
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
              Après la livraison
            </p>
            <h2
              id="entretien-heading"
              className="font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              Faire durer un bouquet{" "}
              <span className="italic text-burgundy">sous le climat de Lomé</span>
            </h2>
            <p className="font-editorial text-sm leading-relaxed text-ink-muted">
              Quatre gestes simples suffisent à prolonger la tenue des fleurs
              fraîches. Ils ne remplacent pas le soin apporté à la composition,
              mais ils font une réelle différence au bout de quelques jours.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-px border border-atelier bg-burgundy/10 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_TIPS.map((tip, index) => (
              <div key={tip.title} className="bg-ivory p-6">
                <span className="font-serif text-lg italic text-burgundy">
                  0{index + 1}
                </span>
                <dt className="mt-2 font-serif text-xl text-ink">{tip.title}</dt>
                <dd className="mt-1.5 font-editorial text-sm leading-relaxed text-ink-muted">
                  {tip.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
