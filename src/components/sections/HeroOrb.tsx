"use client";

import dynamic from "next/dynamic";

// three.js is heavy and the orb is decorative: load it in its own chunk, in the browser only,
// so it never holds up the hero copy.
const GeometricOrb = dynamic(() => import("@/components/ui/geometric-orb").then((m) => m.GeometricOrb), {
  ssr: false,
  loading: () => null,
});

/** The home hero's orb: brand red at the bottom pole to amber at the top, on the hero's dawn ground. */
export function HeroOrb() {
  return (
    <GeometricOrb
      className="hero-orb"
      config={{
        color: "#C8372A",
        colorEnd: "#F5A623",
        background: "transparent",
        fadeColor: "#fdeee4",
        fadeStrength: 0.7,
        radius: 2.25,
        numLines: 22,
        lineWidth: 2.2,
        autoRotate: true,
      }}
    />
  );
}
