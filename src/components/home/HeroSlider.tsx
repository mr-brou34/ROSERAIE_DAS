"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/lib/constants";

/** Rythme du timelapse : une planche toutes les 2 secondes. */
const AUTOPLAY_MS = 2000;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const FACTS = [
  { label: "Collection", value: "23 créations, de 20 000 à 75 000 FCFA" },
  { label: "Livraison", value: "Grand Lomé, créneau confirmé avec l'atelier" },
  { label: "Commande", value: "WhatsApp ou e-mail, réponse de la maison" },
] as const;

/**
 * Hero éditorial « Text Behind Object » en trois plans :
 * 1. la géométrie de fond (anneaux fins, disque bordeaux, cercles satellites) ;
 * 2. le titre ROSERAIE DAS en Didone, posé dans le disque ;
 * 3. le bouquet détouré, devant le titre, qui crée le relief.
 * Le bouquet défile en fondu-échelle toutes les 2 s, avec pause au survol,
 * points de pagination et légende synchronisée dans la colonne de gauche.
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
  }, [paused, reducedMotion, activeIndex]);

  useEffect(() => {
    const onVisibilityChange = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const active = HERO_SLIDES[activeIndex];
  const transition = reducedMotion
    ? "none"
    : `opacity 600ms ${EASE}, transform 600ms ${EASE}`;

  return (
    <section
      aria-label="Présentation florale de la Maison Roseraie Das"
      className="relative overflow-hidden bg-ivory"
    >
      <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-12">
        <div className="relative flex flex-col gap-8 lg:block">
          {/* Colonne de légende, synchronisée avec la planche affichée */}
          <div className="order-2 mx-auto max-w-md text-center lg:absolute lg:left-0 lg:top-1/2 lg:z-20 lg:mx-0 lg:w-[250px] lg:-translate-y-1/2 lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy">
              Maison florale &amp; scénographie végétale
            </p>
            <span aria-hidden="true" className="mt-4 hidden h-px w-14 bg-burgundy/30 lg:block" />

            <div
              key={activeIndex}
              className="mt-6 animate-[fade-up_600ms_cubic-bezier(0.22,1,0.36,1)]"
            >
              <p className="font-serif text-2xl font-normal leading-tight text-burgundy sm:text-[28px]">
                {active.name}
              </p>
              <p className="mt-3 font-editorial text-sm leading-relaxed text-ink-muted">
                {active.detail}
              </p>
            </div>

            <p className="mt-6 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-light lg:justify-start">
              <span className="tabular-nums text-burgundy">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-burgundy/25" />
              <span className="tabular-nums">
                {String(HERO_SLIDES.length).padStart(2, "0")}
              </span>
            </p>

            <Link
              href="/fleurs-bouquets"
              className="mt-7 inline-flex items-center gap-2.5 border-b border-burgundy/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy transition-colors hover:border-burgundy"
            >
              Parcourir les 23 créations
            </Link>
          </div>

          {/* Scène : anneaux, satellites, disque, titre, bouquet */}
          <div
            className="order-1 relative mx-auto w-full max-w-[900px] lg:mt-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="relative mx-auto aspect-square w-full">
              {/* Couche 0 : anneaux concentriques et cercles satellites */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(139,0,20,0.18)]" />
                <span className="absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(139,0,20,0.18)]" />
                <span className="absolute right-[1%] top-[19%] aspect-square w-[3.2%] rounded-full bg-wine" />
                <span className="absolute bottom-[15%] left-[4%] aspect-square w-[2.4%] rounded-full bg-wine" />
                <span className="absolute bottom-[6%] right-[13%] aspect-square w-[1.6%] rounded-full bg-wine" />
              </div>

              {/* Le disque bordeaux porte les deux couches avant */}
              <div className="absolute left-1/2 top-1/2 aspect-square w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine sm:w-[66%]">
                {/* Couche 1 : typographie Didone, entièrement contenue dans le disque */}
                <div className="absolute inset-0 z-10 flex flex-col items-center px-[5%] pt-[11%] text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-rose-botanical sm:text-[11px]">
                    Maison florale · Lomé
                  </p>
                  <h1
                    aria-label="Roseraie Das, maison florale et scénographie végétale à Lomé"
                    className="mt-[5%] font-didone text-[clamp(2.6rem,9.5vw,5.6rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-ivory"
                  >
                    <span aria-hidden="true" className="block">
                      ROSERAIE
                    </span>
                    <span aria-hidden="true" className="block">
                      DAS
                    </span>
                  </h1>
                </div>

                {/* Couche 2 : bouquet détouré, devant les lettres.
                    Il remonte sur la moitié basse de « DAS » pour que
                    l'occlusion soit franche, sans rendre le nom illisible.
                    Sur mobile le titre est plus court : le bouquet descend
                    d'un cran pour laisser respirer la seconde ligne. */}
                <div className="pointer-events-none absolute inset-x-0 bottom-[-18%] z-20 h-[76%] sm:bottom-[-17%] sm:h-[76%]">
                  {HERO_SLIDES.map((slide, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <Image
                        key={slide.src}
                        src={slide.src}
                        alt={isActive ? slide.alt : ""}
                        width={slide.width}
                        height={slide.height}
                        priority={index === 0}
                        sizes="(max-width: 640px) 66vw, 44vw"
                        className="absolute inset-0 mx-auto h-full w-auto max-w-full origin-bottom object-contain object-bottom"
                        style={{
                          opacity: isActive ? 1 : 0,
                          transform: isActive ? "scale(1)" : "scale(0.94)",
                          filter: "drop-shadow(0 18px 28px rgba(60, 0, 8, 0.35))",
                          transition,
                        }}
                      />
                    );
                  })}
                </div>

                {/* Filet intérieur, très discret, pour border le disque */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[4%] z-0 rounded-full border border-ivory/10"
                />
              </div>
            </div>

            {/* Points de pagination */}
            <div className="mt-8 flex items-center justify-center gap-1.5">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Afficher ${slide.name}`}
                    aria-current={isActive ? "true" : undefined}
                    className="group flex h-8 items-center justify-center px-1.5"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        isActive
                          ? "w-7 bg-wine"
                          : "w-1.5 bg-burgundy/25 group-hover:bg-burgundy/50"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Repères concrets, sur une seule ligne éditoriale */}
        <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 border-t border-atelier pt-6 text-center sm:mt-12 sm:grid-cols-3 sm:gap-6">
          {FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={
                index === 1
                  ? "sm:border-x sm:border-atelier sm:px-4"
                  : undefined
              }
            >
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                {fact.label}
              </dt>
              <dd className="mt-1 font-editorial text-sm text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
