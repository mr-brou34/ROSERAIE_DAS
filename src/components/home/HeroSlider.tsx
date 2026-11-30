"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/lib/constants";
import { IVORY_BLUR_DATA_URL } from "@/lib/utils";

const AUTOPLAY_MS = 5200;

/**
 * Hero vertical multi-images.
 *
 * Chaque planche est composée en trois couches pour donner de la profondeur :
 * 1. un halo flou de la même image, très dilué, qui sert de fond ;
 * 2. le bouquet détouré, multiplié sur l'ivoire ;
 * 3. le titre ROSERAIE DAS, dont la seconde ligne passe devant les fleurs.
 * Les vues glissent verticalement, sans flèche, sans point, sans compteur.
 */
export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [paused, reducedMotion]);

  useEffect(() => {
    const onVisibilityChange = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  /** Décalage vertical signé, le plus court, pour un défilement continu. */
  function offsetFor(index: number) {
    const total = HERO_SLIDES.length;
    const raw = (index - activeIndex + total) % total;
    return raw > total / 2 ? raw - total : raw;
  }

  return (
    <section
      aria-label="Présentation florale de la Maison Roseraie Das"
      className="relative overflow-hidden bg-ivory"
    >
      {/* Anneaux fins en rose poudré, écho au sceau circulaire de la maison */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute left-1/2 top-[52%] hidden h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose-botanical/40 sm:block" />
        <span className="absolute left-1/2 top-[52%] hidden h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-burgundy/10 lg:block" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-burgundy">
            Maison florale &amp; scénographie végétale · Lomé, Togo
          </p>
          <span aria-hidden="true" className="h-px w-16 bg-burgundy/25" />
        </div>

        <div
          className="relative mt-1 sm:mt-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Scène photographique : les planches glissent verticalement */}
          <div className="relative mx-auto h-[400px] w-full max-w-5xl overflow-hidden sm:h-[500px] lg:h-[600px]">
            <h1 className="sr-only">
              Roseraie Das, maison florale et scénographie végétale à Lomé
            </h1>

            {HERO_SLIDES.map((slide, index) => {
              const offset = offsetFor(index);
              const isActive = offset === 0;

              return (
                <div
                  key={slide.src}
                  aria-hidden={!isActive}
                  className="pointer-events-none absolute inset-0 font-serif leading-none text-burgundy"
                  style={{
                    top: `${offset * 104}%`,
                    opacity: isActive ? 1 : 0,
                    transition: reducedMotion
                      ? "none"
                      : "top 1400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 900ms ease-out",
                  }}
                >
                  {/* Couche 1 : mot derrière les fleurs */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[16%] text-center text-[clamp(2.4rem,9.5vw,7rem)] tracking-[0.14em]"
                  >
                    ROSERAIE
                  </span>

                  {/* Couche 2 : bouquet détouré, multiplié sur l'ivoire */}
                  <div className="absolute inset-x-0 top-0 h-[80%]">
                    <Image
                      src={slide.src}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="(max-width: 1024px) 100vw, 70vw"
                      className="scale-110 object-contain opacity-20 blur-2xl mix-blend-multiply"
                    />
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 1024px) 100vw, 70vw"
                      placeholder="blur"
                      blurDataURL={IVORY_BLUR_DATA_URL}
                      className="object-contain p-2 mix-blend-multiply sm:p-5 lg:p-6"
                    />
                  </div>

                  {/* Couche 3 : mot devant les fleurs */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[4%] text-center text-[clamp(2.4rem,9.5vw,7rem)] tracking-[0.14em] [text-shadow:0_2px_18px_rgba(245,240,232,0.9)] sm:bottom-[6%]"
                  >
                    DAS
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ligne éditoriale et repères concrets */}
        <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-12">
          <p className="font-serif text-2xl font-normal leading-snug text-ink sm:text-3xl">
            L&apos;art du végétal,{" "}
            <span className="italic text-burgundy">composé à la main</span>{" "}
            chaque matin à Lomé.
          </p>
          <p className="mx-auto mt-4 max-w-xl font-editorial text-sm leading-relaxed text-ink-muted sm:text-base">
            Vingt-trois créations au catalogue, des tiges choisies une à une et
            des décors pensés pour les mariages, les réceptions et les hommages.
            Chaque demande est confirmée avec l&apos;atelier avant la livraison.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-atelier py-5 text-center sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                Collection
              </dt>
              <dd className="mt-1 font-editorial text-sm text-ink">
                23 créations, de 20 000 à 75 000 FCFA
              </dd>
            </div>
            <div className="sm:border-x sm:border-atelier sm:px-4">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                Livraison
              </dt>
              <dd className="mt-1 font-editorial text-sm text-ink">
                Grand Lomé, créneau confirmé avec l&apos;atelier
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                Commande
              </dt>
              <dd className="mt-1 font-editorial text-sm text-ink">
                WhatsApp ou e-mail, réponse de la maison
              </dd>
            </div>
          </dl>

          <Link
            href="/fleurs-bouquets"
            className="mt-7 inline-flex items-center gap-2.5 border-b border-burgundy/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy transition-colors hover:border-burgundy"
          >
            Parcourir les 23 créations
          </Link>
        </div>
      </div>
    </section>
  );
}
