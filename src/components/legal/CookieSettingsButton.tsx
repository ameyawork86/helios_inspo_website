"use client";

import { Icon } from "../ui/Icon";

export function CookieSettingsButton() {
  return (
    <button type="button" className="btn btn--primary" onClick={() => window.dispatchEvent(new Event("helios:cookie-settings"))}>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label" data-text="Cookie settings">
        <span>Cookie settings</span>
      </span>
      <span className="btn__icon" aria-hidden="true">
        <Icon name="shield" size={16} />
      </span>
    </button>
  );
}
