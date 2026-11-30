"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IVORY_BLUR_DATA_URL, cn } from "@/lib/utils";
import { SkeletonLoader } from "@/components/ui/SkeletonLoader";

interface EditorialImageProps {
  src: string;
  alt: string;
  sizes: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  sizes,
  aspectClass = "aspect-[4/5]",
  className,
  imgClassName,
  priority = false,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-ivory-warm",
        aspectClass,
        className
      )}
    >
      {!loaded && !failed && (
        <div className="absolute inset-0 z-10">
          <SkeletonLoader aspectClass="h-full w-full" className="border-0" />
        </div>
      )}

      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center border border-atelier bg-ivory-warm p-6 text-center font-serif text-sm italic text-burgundy"
        >
          Photographie de l&apos;atelier momentanément indisponible
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={IVORY_BLUR_DATA_URL}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover transition-all duration-700",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
}
