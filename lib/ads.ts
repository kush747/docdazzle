export type AdPlacement = {
  id: string;
  label: string;
  slotEnv: string;
  fallbackCopy: string;
};

export const adsConfig: Record<string, AdPlacement> = {
  homeHero: {
    id: "home-hero",
    label: "Homepage sponsorship slot",
    slotEnv: "NEXT_PUBLIC_ADSENSE_SLOT_HOME_HERO",
    fallbackCopy: "Google AdSense slot ready. Add your client + slot ids when you connect monetization."
  },
  toolSidebar: {
    id: "tool-sidebar",
    label: "Tool page companion ad",
    slotEnv: "NEXT_PUBLIC_ADSENSE_SLOT_TOOL_SIDEBAR",
    fallbackCopy: "Reserved ad space for SEO traffic pages. Keep it visible, but outside the upload flow."
  },
  postResult: {
    id: "post-result",
    label: "Post-download recommendation slot",
    slotEnv: "NEXT_PUBLIC_ADSENSE_SLOT_POST_RESULT",
    fallbackCopy: "Best location for ads after the user finishes a task and before they choose the next tool."
  }
};

export const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "";
