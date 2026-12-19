/** Main navigation, shared by the header (client) and footer (server). */
export const navItems = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/invites", key: "invites" },
  { href: "/cinematic-videos", key: "videos" },
  { href: "/pricing", key: "pricing" },
  { href: "/contact", key: "contact" },
] as const;

/** Footer-only links. */
export const moreItems = [
  { href: "/real-weddings", key: "realWeddings" },
  { href: "/dashboard-demo", key: "dashboardDemo" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
] as const;
