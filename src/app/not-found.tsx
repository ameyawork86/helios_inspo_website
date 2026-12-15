import type { Metadata } from "next";
import { ErrorPage } from "@/components/sections/ErrorPage";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return <ErrorPage code="404" title="We can't find that page" text="The link may be old or mistyped. Try a search, or start from one of these." />;
}
