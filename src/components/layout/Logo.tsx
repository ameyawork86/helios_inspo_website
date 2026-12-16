import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Brand files in /public/brand, built from the 9458 × 2151 master logo (trimmed, 1176 × 200 for the lockups). */
export const LOGO = {
  /** Full lockup: mark, HELIOS SOLUTIONS, "Think Transform Thrive". Navy text, for light grounds. */
  full: "/brand/helios-solutions-logo.png",
  /** Same lockup with white text, for navy grounds such as the footer. */
  fullOnDark: "/brand/helios-solutions-logo-white.png",
  /** The round mark alone (256 × 256), for the favicon and small decorative uses. */
  mark: "/brand/helios-mark.png",
} as const;

/** The round Helios mark on its own. Decorative: the brand name is always written nearby. */
export function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return <Image src={LOGO.mark} alt="" width={size} height={size} className={cn("brand-mark", className)} aria-hidden="true" />;
}

/** The complete Helios Solutions logo, linking home. `light` picks the white-text version for dark grounds. */
export function Logo({ light = true, className, onClick }: { light?: boolean; className?: string; onClick?: () => void }) {
  return (
    <Link href="/" className={cn("logo", light ? "logo--light" : "logo--dark", className)} aria-label="Helios Solutions home" onClick={onClick}>
      <Image src={light ? LOGO.fullOnDark : LOGO.full} alt="" width={1176} height={200} priority className="logo__img" />
    </Link>
  );
}
