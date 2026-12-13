/**
 * Editable site settings.
 * Contact details are intentionally empty: nothing here is a real phone number,
 * email address or address. Fill them in and the matching buttons appear.
 */
export const siteConfig = {
  name: "Healthcare Digital Studio",
  shortName: "HDS",
  tagline: "Your Practice. Digitally Elevated.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://healthcare-digital-studio.vercel.app",
  contact: {
    email: "mahmoud.ghalwash93@gmail.com",
    /** International format without the plus */
    whatsapp: "201018006883",
    /** How the number is displayed on the site */
    whatsappDisplay: "+20 101 800 6883",
    /** Prefilled WhatsApp message */
    whatsappMessage: "Hello Healthcare Digital Studio, I would like to discuss a project.",
  },
  /** Joy-in is a separate technology product. Leave empty to hide the link. */
  joyInUrl: "",
  /** Language configuration. Arabic is wired but not displayed until translated. */
  locale: "en" as "en" | "ar",
} as const;
