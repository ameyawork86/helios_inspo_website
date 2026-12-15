"use client";

import { Icon } from "./Icon";

/** "Download as PDF": opens the browser's print dialog with a print stylesheet (no gated form). */
export function PrintButton({ label = "Download as PDF" }: { label?: string }) {
  return (
    <button type="button" className="print-btn" onClick={() => window.print()}>
      <Icon name="download" size={18} /> {label}
    </button>
  );
}
