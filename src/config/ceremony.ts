export const CEREMONY_CONFIG = {
  destinationUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cosmosdefence.in",
  adminPin: process.env.NEXT_PUBLIC_ADMIN_PIN || "COSMOS2026",
  copy: {
    companyName: "COSMOS DEFENCE EQUIPMENTS",
    ceremonyTitle: "OFFICIAL WEBSITE INAUGURATION",
    tagline: "A New Beginning. A Legacy of Excellence.",
    dedication:
      "With the blessings of my mother, we proudly mark the beginning of a new digital journey.",
    launchCta: "Cut the Ribbon & Launch Website",
    postCutEyebrow: "THE WAIT IS OVER",
    postCutTitle: "Successfully Inaugurated",
    postCutSubtitle:
      "Welcome to the official digital presence of Cosmos Defence Equipments.",
    enterCta: "Enter Website",
  },
} as const;

export type CeremonyMode = "live" | "rehearsal";

export type CeremonyStage = "ready" | "cutting" | "inaugurated" | "entering";
