"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const SESSION_KEY = "roseraie_das_preloader_seen";

const SPRITE_FILES = [
  "/images/preloader/sprite-1.png",
  "/images/preloader/sprite-2.png",
  "/images/preloader/sprite-3.png",
  "/images/preloader/sprite-4.png",
  "/images/preloader/sprite-5.png",
  "/images/preloader/sprite-6.png",
];

interface FlowerParticle {
  cx: number;
  cy: number;
  angle: number;
  targetR: number;
  startR: number;
  size: number;
  sprite: HTMLImageElement;
  rotation: number;
  spin: number;
  appearTime: number;
  localDuration: number;
}

function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function FloralPreloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [envelopePhase, setEnvelopePhase] = useState<"idle" | "opening" | "gone">("idle");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const rafRef = useRef<number | null>(null);
  const finishedRef = useRef(false);

  const clearAllAnimations = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const markSessionSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignorer si sessionStorage indisponible
    }
  }, []);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllAnimations();
    markSessionSeen();
    setFading(true);
    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 350);
    timersRef.current.push(hideTimer);
  }, [clearAllAnimations, markSessionSeen]);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Continuer l'animation si sessionStorage est restreint
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFlower = (
      f: FlowerParticle,
      x: number,
      y: number,
      scale: number,
      rot: number
    ) => {
      if (!f.sprite || scale <= 0.01) return;
      const s = f.size * scale;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.shadowColor = "rgba(42, 25, 29, 0.18)";
      ctx.shadowBlur = 12 * scale;
      ctx.shadowOffsetY = 4 * scale;
      ctx.drawImage(f.sprite, -s / 2, -s / 2, s, s);
      ctx.restore();
    };

    const startFinish = () => {
      if (finishedRef.current || cancelled) return;
      finishedRef.current = true;
      markSessionSeen();
      setFading(true);
      timersRef.current.push(
        setTimeout(() => {
          if (!cancelled) {
            clearAllAnimations();
            setVisible(false);
          }
        }, 1100)
      );
    };

    Promise.all(
      SPRITE_FILES.map(
        (src) =>
          new Promise<HTMLImageElement | null>((resolve) => {
            const img = new window.Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
          })
      )
    ).then((imgs) => {
      if (cancelled || finishedRef.current) return;
      const loadedSprites = imgs.filter((im): im is HTMLImageElement => Boolean(im));
      if (loadedSprites.length === 0) {
        startFinish();
        return;
      }

      resizeCanvas();

      const flowers: FlowerParticle[] = [];
      const cx = width / 2;
      const cy = height / 2;
      const maxDist = Math.hypot(cx, cy) + 120;
      const area = width * height;
      const count = Math.max(220, Math.min(420, Math.floor(area / 3000)));
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < count; i++) {
        const t = i / count;
        const targetR = Math.pow(t, 0.52) * maxDist + (Math.random() - 0.5) * 18;
        const angle = i * goldenAngle + (Math.random() - 0.5) * 0.28;
        const normDist = Math.min(1, Math.max(0, targetR / maxDist));
        const sprite = loadedSprites[Math.floor(Math.random() * loadedSprites.length)];
        const size = 92 + Math.random() * 100;
        const burstDuration = 3700;
        const appearTime = normDist * (burstDuration - 650);
        const localDuration = 580 + Math.random() * 240;

        flowers.push({
          cx,
          cy,
          angle,
          targetR,
          startR: targetR * 0.25,
          size,
          sprite,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.45,
          appearTime,
          localDuration,
        });
      }
      flowers.sort((a, b) => a.appearTime - b.appearTime);

      timersRef.current.push(
        setTimeout(() => {
          if (!cancelled) setEnvelopePhase("opening");
        }, 250)
      );

      timersRef.current.push(
        setTimeout(() => {
          if (cancelled || finishedRef.current) return;
          const startTime = performance.now();

          timersRef.current.push(
            setTimeout(() => {
              if (!cancelled) setEnvelopePhase("gone");
            }, 450)
          );

          const frame = (now: number) => {
            if (cancelled || finishedRef.current) return;
            const elapsed = now - startTime;
            ctx.clearRect(0, 0, width, height);

            let allDone = true;
            for (let i = 0; i < flowers.length; i++) {
              const f = flowers[i];
              const local = (elapsed - f.appearTime) / f.localDuration;
              if (local <= 0) {
                allDone = false;
                continue;
              }
              const clamped = Math.min(1, local);
              if (clamped < 1) allDone = false;

              const moveT = easeOutCubic(clamped);
              const scaleT = easeOutBack(clamped);
              const currR = f.startR + (f.targetR - f.startR) * moveT;
              const x = f.cx + Math.cos(f.angle) * currR;
              const y = f.cy + Math.sin(f.angle) * currR;
              const rot = f.rotation + (1 - moveT) * f.spin;

              drawFlower(f, x, y, scaleT, rot);
            }

            if (!allDone && elapsed < 3900) {
              rafRef.current = requestAnimationFrame(frame);
            } else {
              ctx.clearRect(0, 0, width, height);
              for (let i = 0; i < flowers.length; i++) {
                const f = flowers[i];
                const x = f.cx + Math.cos(f.angle) * f.targetR;
                const y = f.cy + Math.sin(f.angle) * f.targetR;
                drawFlower(f, x, y, 1, f.rotation);
              }
            }
          };

          rafRef.current = requestAnimationFrame(frame);
        }, 650)
      );

      // 4.9s -> 6.0s : fondu de sortie
      timersRef.current.push(setTimeout(startFinish, 4900));
    });

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resizeCanvas);
      clearAllAnimations();
    };
  }, [clearAllAnimations, markSessionSeen]);

  if (!visible) return null;

  return (
    <div
      id="flower-preloader"
      data-testid="floral-preloader"
      aria-label="Animation d'ouverture florale Roseraie Das"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#F5F0E8] transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fading ? "pointer-events-none scale-[1.03] opacity-0" : "scale-100 opacity-100"
      }`}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20 block h-full w-full"
      />

      {/* Bouton Passer en haut à droite */}
      <button
        type="button"
        onClick={handleSkip}
        data-testid="skip-preloader"
        className="absolute right-6 top-6 z-30 border border-burgundy/40 bg-[#F5F0E8]/90 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-burgundy backdrop-blur-sm transition-colors hover:bg-burgundy hover:text-ivory sm:right-10 sm:top-8"
      >
        Passer
      </button>

      {/* Enveloppe florale centrale */}
      <div
        className={`relative z-10 w-44 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-48 ${
          envelopePhase === "opening"
            ? "scale-[1.07]"
            : envelopePhase === "gone"
              ? "scale-[0.86] opacity-0"
              : "scale-100 opacity-100"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/preloader/envelope.png"
          alt="Enveloppe florale de la Maison Roseraie Das"
          className="block h-auto w-full select-none drop-shadow-[0_12px_26px_rgba(42,25,29,0.16)]"
        />
      </div>

      {/* Libellé éditorial sobre */}
      <p className="relative z-30 mt-8 font-serif text-lg italic tracking-[0.12em] text-burgundy sm:text-xl">
        Maison Roseraie Das · Lomé
      </p>
    </div>
  );
}
