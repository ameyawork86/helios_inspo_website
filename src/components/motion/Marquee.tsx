import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite CSS marquee. Content is rendered twice and the track slides by 50%,
 * so the loop is seamless. Pauses on hover; stops under reduced motion.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
  pauseOnHover = true,
}: {
  children: ReactNode;
  speed?: number; // seconds per loop
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      className={cn("marquee", pauseOnHover && "marquee--pausable", reverse && "marquee--reverse", className)}
      style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
    >
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
