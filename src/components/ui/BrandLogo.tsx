import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logo files for Helios Group sister brands. A brand listed here shows its
 * logo instead of the accent dot + name; the rest keep the dot + name.
 * Each has a dark-lettering file for light backgrounds and a white one for navy.
 * `scale` enlarges two-line lockups so their small line stays readable.
 * The source files are small (34–72px tall): keep rendered heights at or below `h`.
 */
const BRAND_LOGOS: Record<string, { src: string; srcOnDark: string; w: number; h: number; scale?: number }> = {
  marici: { src: "/brand/marici-logo.png", srcOnDark: "/brand/marici-logo-white.png", w: 159, h: 34 },
  nordic: { src: "/brand/nordic-helios-logo.png", srcOnDark: "/brand/nordic-helios-logo-white.png", w: 273, h: 72, scale: 1.4 },
  benelux: { src: "/brand/helios-benelux-logo.png", srcOnDark: "/brand/helios-benelux-logo-white.png", w: 171, h: 46, scale: 1.4 },
  solbi: { src: "/brand/solbi-logo.png", srcOnDark: "/brand/solbi-logo-white.png", w: 100, h: 47, scale: 1.3 },
  swisshelios: { src: "/brand/swisshelios-logo.png", srcOnDark: "/brand/swisshelios-logo-white.png", w: 256, h: 56, scale: 1.4 },
  solwise: { src: "/brand/solwise-logo.png", srcOnDark: "/brand/solwise-logo-white.png", w: 158, h: 55, scale: 1.4 },
};

export function hasBrandLogo(key: string) {
  return key in BRAND_LOGOS;
}

/** Brand logo at a given height; alt is the brand name, so it stands in for the text. */
export function BrandLogo({
  brand,
  height = 18,
  onDark = false,
  className,
}: {
  brand: { key: string; name: string };
  height?: number;
  onDark?: boolean;
  className?: string;
}) {
  const logo = BRAND_LOGOS[brand.key];
  if (!logo) return null;
  const h = Math.round(height * (logo.scale ?? 1));
  return (
    <Image
      src={onDark ? logo.srcOnDark : logo.src}
      alt={brand.name}
      width={Math.round((logo.w / logo.h) * h)}
      height={h}
      className={cn("brand-logo", className)}
      style={{ height: h }}
    />
  );
}
