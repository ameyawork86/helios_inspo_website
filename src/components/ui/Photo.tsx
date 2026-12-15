"use client";

import { useState } from "react";
import { img, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * Hot-linked Unsplash photo with a lazy load fade-in and a brand-gradient fallback
 * if the image fails, so a broken link never shows a broken-image icon.
 */
export function Photo({
  image,
  alt,
  w = 1200,
  h,
  className,
  priority = false,
  sizes,
}: {
  image: ImageKey;
  alt: string;
  w?: number;
  h?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  const src = img(image, w, h);
  const srcSet = [Math.round(w / 2), w, Math.min(w * 2, 2400)]
    .map((width) => `${img(image, width, h ? Math.round((h * width) / w) : undefined)} ${width}w`)
    .join(", ");
  return (
    <span className={cn("photo", `photo--${state}`, className)}>
      {state !== "error" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
          ref={(el) => {
            // Cached images can finish before hydration attaches onLoad.
            if (el && el.complete && el.naturalWidth > 0 && state === "loading") setState("loaded");
          }}
        />
      )}
    </span>
  );
}
