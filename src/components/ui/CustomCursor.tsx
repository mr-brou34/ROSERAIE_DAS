"use client";

import React, { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, select, textarea, label")
      );
      setIsInteractive(interactive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        opacity: visible ? 1 : 0,
        transition: "opacity 200ms ease",
      }}
    >
      <div
        className="-translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-out"
        style={{
          transform: `translate(-50%, -50%) scale(${isInteractive ? 1.38 : 1}) rotate(${isInteractive ? "14deg" : "0deg"})`,
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={isInteractive ? "mix-blend-multiply opacity-95" : "opacity-85"}
        >
          {/* Silhouette délicate de bouton floral / tige */}
          <path
            d="M16 4C12.8 7.6 11.4 11.8 12.2 15.8C13.1 19.2 14.8 20.6 16 20.8C17.2 20.6 18.9 19.2 19.8 15.8C20.6 11.8 19.2 7.6 16 4Z"
            fill={isInteractive ? "#D9A8B0" : "#F5F0E8"}
            fillOpacity={isInteractive ? "0.45" : "0.75"}
            stroke="#76283B"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M16 7.5C14.7 10.6 14.5 14.2 16 18.6C17.5 14.2 17.3 10.6 16 7.5Z"
            stroke="#76283B"
            strokeWidth="1"
          />
          <path
            d="M16 20.8V27.5"
            stroke="#76283B"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M16 24.5C13.6 24.2 11.8 22.8 11.2 21.2C13.1 21.1 14.9 22.1 16 24.5Z"
            fill="#76283B"
            fillOpacity="0.22"
            stroke="#76283B"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
