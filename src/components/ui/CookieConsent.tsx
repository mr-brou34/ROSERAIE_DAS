"use client";

import React, { useEffect, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const STORAGE_KEY = "roseraie_das_cookie_consent_v1";

interface ConsentPreferences {
  essential: true;
  experience: boolean;
  analytics: boolean;
  updatedAt: string;
}

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [hasSavedChoice, setHasSavedChoice] = useState(false);
  const [experienceEnabled, setExperienceEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
        setExperienceEnabled(Boolean(parsed.experience ?? true));
        setAnalyticsEnabled(Boolean(parsed.analytics ?? false));
        setHasSavedChoice(true);
        setDrawerOpen(false);
      } else {
        setHasSavedChoice(false);
        setDrawerOpen(true);
      }
    } catch {
      setHasSavedChoice(false);
      setDrawerOpen(true);
    }
  }, []);

  function savePreferences(experience: boolean, analytics: boolean) {
    const payload: ConsentPreferences = {
      essential: true,
      experience,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignorer silencieusement si le stockage local est restreint
    }
    setExperienceEnabled(experience);
    setAnalyticsEnabled(analytics);
    setHasSavedChoice(true);
    setCustomizing(false);
    setDrawerOpen(false);
  }

  if (!mounted) return null;

  return (
    <>
      {/* Tiroir de consentement discret en bas à gauche */}
      {drawerOpen && (
        <aside
          aria-label="Préférences de confidentialité et cookies"
          data-testid="cookie-consent-drawer"
          className="fixed bottom-4 left-4 z-50 w-[calc(100vw-2rem)] max-w-sm border border-atelier-strong bg-ivory p-5 text-burgundy shadow-lg sm:bottom-6 sm:left-6 sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-serif text-lg font-semibold tracking-wide text-burgundy">
              Confidentialité &amp; Cookies
            </p>
            {hasSavedChoice && (
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fermer le panneau de confidentialité"
                className="p-0.5 text-burgundy/70 transition-colors hover:text-burgundy"
              >
                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="mt-2 font-editorial text-xs leading-relaxed text-ink-muted">
            La Maison Roseraie Das utilise des témoins essentiels afin
            d&apos;optimiser la fluidité de votre session et mémoriser vos
            préférences florales.
          </p>

          {customizing && (
            <div className="mt-4 space-y-2.5 border-y border-atelier py-3 text-xs text-ink">
              <div className="flex items-center justify-between gap-3">
                <span>Cookies essentiels (session)</span>
                <span className="font-medium uppercase tracking-wider text-burgundy">
                  Actif
                </span>
              </div>
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span>Confort de navigation</span>
                <input
                  type="checkbox"
                  checked={experienceEnabled}
                  onChange={(e) => setExperienceEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#76283B]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span>Mesure de fréquentation</span>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#76283B]"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {customizing ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    savePreferences(experienceEnabled, analyticsEnabled)
                  }
                  className="flex-1 border border-burgundy bg-burgundy px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-dark"
                >
                  Enregistrer
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences(true, true)}
                  className="flex-1 border border-burgundy/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors hover:border-burgundy"
                >
                  Tout accepter
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => savePreferences(true, true)}
                  className="flex-1 border border-burgundy bg-burgundy px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-dark"
                >
                  Accepter
                </button>
                <button
                  type="button"
                  onClick={() => setCustomizing(true)}
                  className="flex-1 border border-burgundy/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors hover:border-burgundy"
                >
                  Personnaliser
                </button>
              </>
            )}
          </div>
        </aside>
      )}

      {/* Badge feuille discrète persistante pour rouvrir les préférences */}
      {!drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Modifier les préférences de cookies"
          data-testid="cookie-reopen-badge"
          title="Préférences de confidentialité"
          className="fixed bottom-4 left-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-atelier-strong bg-ivory/95 text-burgundy shadow-sm backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-burgundy sm:bottom-6 sm:left-6"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M19.5 4.5C12.5 4.5 6.5 8.8 5.5 16.5C5.2 18.2 4.5 19.5 4.5 19.5C4.5 19.5 5.8 18.8 7.5 18.5C15.2 17.5 19.5 11.5 19.5 4.5Z"
              stroke="#76283B"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 17.5C10.5 13.5 14 10 17.5 6.5"
              stroke="#76283B"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </>
  );
}
