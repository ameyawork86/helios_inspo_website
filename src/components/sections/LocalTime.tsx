"use client";

import { useEffect, useState } from "react";

/** Live "14:05 local time" label; renders nothing on the server to avoid hydration drift. */
export function LocalTime({ tz }: { tz: string }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <span className="local-time" aria-label={t ? `Local time ${t}` : undefined}>
      <span className="local-time__dot" aria-hidden="true" />
      {t || "--:--"}
    </span>
  );
}
