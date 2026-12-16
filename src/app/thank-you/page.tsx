import type { Metadata } from "next";
import { Suspense } from "react";
import { ThankYou } from "@/components/sections/ThankYou";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="hero hero--page hero--thanks hero--contact">
      <div className="container hero__inner">
        <Suspense fallback={<div className="thanks" />}>
          <ThankYou />
        </Suspense>
      </div>
    </section>
  );
}
