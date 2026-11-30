"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#F5F0E8]/80 border-b border-[#76283B]/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Marque éditoriale */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-burgundy"
          aria-label="Accueil Roseraie Das"
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-full border border-burgundy/20 bg-ivory-warm transition-transform duration-500 group-hover:scale-105 sm:h-11 sm:w-11">
            <Image
              src={SITE_CONFIG.logoPath}
              alt="Sceau Roseraie Das"
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.18em] text-burgundy sm:text-2xl">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.26em] text-ink-muted sm:block">
              Atelier Floral · Lomé
            </span>
          </span>
        </Link>

        {/* Navigation centrale desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-300",
                  "after:absolute after:bottom-0 after:left-0 after:h-px after:bg-burgundy after:transition-all after:duration-300",
                  isActive
                    ? "text-burgundy after:w-full"
                    : "text-ink/80 hover:text-burgundy after:w-0 hover:after:w-full"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA unique à droite (desktop) & bouton menu mobile */}
        <div className="flex items-center gap-4">
          <Link
            href="/commander"
            className={cn(
              "hidden lg:inline-flex items-center justify-center border border-burgundy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300",
              pathname === "/commander"
                ? "bg-burgundy text-ivory"
                : "bg-transparent text-burgundy hover:bg-burgundy hover:text-ivory"
            )}
          >
            Commander
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu de navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-sheet"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-burgundy/20 text-burgundy transition-colors hover:border-burgundy lg:hidden"
          >
            <span className="block h-px w-5 bg-burgundy" />
            <span className="block h-px w-5 bg-burgundy" />
          </button>
        </div>
      </div>

      {/* Panneau mobile */}
      {mobileOpen && (
        <div
          id="mobile-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ivory px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-atelier pb-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-xl font-semibold tracking-[0.18em] text-burgundy"
            >
              {SITE_CONFIG.name}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-burgundy/20 text-burgundy"
            >
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Navigation mobile"
            className="flex flex-col gap-5 py-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-serif text-3xl tracking-wide transition-colors",
                    isActive
                      ? "italic text-burgundy"
                      : "text-ink hover:text-burgundy"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4 border-t border-atelier pt-6">
            <Link
              href="/commander"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center border border-burgundy bg-burgundy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-burgundy-dark"
            >
              Commander
            </Link>
            <p className="text-center text-xs tracking-wider text-ink-muted">
              {SITE_CONFIG.city} · {SITE_CONFIG.phones[0]}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
