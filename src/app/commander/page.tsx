import type { Metadata } from "next";
import React, { Suspense } from "react";
import { OrderFormClient } from "@/components/order/OrderFormClient";
import { SkeletonLoader } from "@/components/ui/SkeletonLoader";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Passons commande",
  description:
    "Commandez un bouquet signature ou demandez un devis de scénographie florale auprès de Roseraie Das à Lomé via WhatsApp ou e-mail.",
};

export default function CommanderPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl space-y-12 px-5 sm:px-8">
        <header className="space-y-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Atelier Roseraie Das · Lomé
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Passons <span className="italic text-burgundy">commande</span>
          </h1>
          <p className="mx-auto max-w-xl font-editorial text-base leading-relaxed text-ink-muted sm:text-lg">
            Décrivez-nous votre projet floral. Notre atelier prendra
            immédiatement contact avec vous.
          </p>
        </header>

        <Suspense fallback={<SkeletonLoader aspectClass="h-[520px]" />}>
          <OrderFormClient />
        </Suspense>

        <p className="text-center font-editorial text-xs text-ink-muted">
          Pour toute urgence immédiate, nos fleuristes répondent également par
          téléphone au {SITE_CONFIG.phones[0]} et au {SITE_CONFIG.phones[1]}.
        </p>
      </div>
    </div>
  );
}
