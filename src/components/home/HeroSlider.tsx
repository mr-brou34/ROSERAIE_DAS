"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { HERO_SLIDES } from "@/lib/constants";
import { IVORY_BLUR_DATA_URL, cn } from "@/lib/utils";

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="Présentation florale de la Maison Roseraie Das"
      className="relative overflow-hidden bg-ivory pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Titre éditorial sobre à gauche (zéro bouton CTA dans le hero) */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-burgundy">
              Maison Florale · Lomé, Togo
            </p>
            <h1 className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-ink sm:text-5xl xl:text-6xl">
              L&apos;art du végétal,{" "}
              <span className="italic text-burgundy">composé à la main</span>{" "}
              chaque matin.
            </h1>
            <p className="mx-auto max-w-md font-editorial text-base leading-relaxed text-ink-muted lg:mx-0 sm:text-lg">
              Bouquets de haute fleuristerie et architectures florales conçus
              dans notre atelier de Lomé pour célébrer les moments rares.
            </p>
          </div>

          {/* Scène photographique continue : 7 visuels maîtres, zéro flèche, zéro point, zéro compteur */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden bg-ivory sm:aspect-[5/4] lg:max-w-none">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.src}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0 flex items-center justify-center transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "z-0 scale-[1.04] opacity-0 pointer-events-none"
                    )}
                  >
                    <div className="hero-plate-mask relative h-full w-full">
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        placeholder="blur"
                        blurDataURL={IVORY_BLUR_DATA_URL}
                        className="object-contain mix-blend-multiply p-2 sm:p-4"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
