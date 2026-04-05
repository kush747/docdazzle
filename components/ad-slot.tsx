"use client";

import { adsenseClientId, type AdPlacement } from "@/lib/ads";

export function AdSlot({ placement }: { placement: AdPlacement }) {
  const slotId =
    placement.slotEnv === "NEXT_PUBLIC_ADSENSE_SLOT_HOME_HERO"
      ? process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_HERO
      : placement.slotEnv === "NEXT_PUBLIC_ADSENSE_SLOT_TOOL_SIDEBAR"
        ? process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_SIDEBAR
        : process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST_RESULT;

  return (
    <aside className="card ad-card" aria-label={placement.label}>
      {adsenseClientId && slotId ? (
        <div>
          <div className="kicker">AdSense connected</div>
          <p style={{ marginBottom: 0 }}>
            Render your ad slot here with client <strong>{adsenseClientId}</strong> and slot <strong>{slotId}</strong>.
          </p>
        </div>
      ) : (
        <div>
          <div className="kicker">{placement.label}</div>
          <p style={{ maxWidth: "28ch", marginBottom: 0 }}>{placement.fallbackCopy}</p>
        </div>
      )}
    </aside>
  );
}
