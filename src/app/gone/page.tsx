import type { Metadata } from "next";
import { ErrorPage } from "@/components/sections/ErrorPage";

export const metadata: Metadata = { title: "Page removed", robots: { index: false, follow: true } };

/** Served with HTTP 410 by the host for retired URLs (see README). */
export default function Gone() {
  return (
    <ErrorPage
      code="410"
      title="This page has been removed"
      text="We retired this page because the technology or offer it described is no longer current. Here is where to go instead."
    />
  );
}
