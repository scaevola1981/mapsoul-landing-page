export const SITE = {
  brand: "SoulChart",
  tagline: "Astrologie Integrativă",
  fullTitle: "SoulChart – Astrologie Integrativă | Ședințe Online & Față în Față",
  description:
    "Descoperă cine ești cu adevărat prin astrologie natală, relațională, karmică și previzională. Ședințe personalizate cu Marilena, astrolog acreditat, online sau față în față.",
  /**
   * Configurează NEXT_PUBLIC_SITE_URL în .env.local / panoul de hosting
   * când conectezi domeniul propriu (ex: https://soulchart.ro).
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://soulchart.ro",
  locale: "ro_RO",
  author: {
    name: "Marilena",
    role: "Astrolog acreditat & student la psihologie",
    email: "ghermac_marilena@yahoo.com",
    bio: "Sunt astrolog acreditat și student la psihologie. SoulChart este harta sufletului tău, iar experiența mea te poate ghida spre răspunsurile care aduc sens și direcție vieții tale.",
    motto:
      "Fiecare hartă este o poveste care merită ascultată cu răbdare și respect.",
  },
  contact: {
    phone: "40752102281",
    whatsappMessage:
      "Bună, aș dori o programare (SoulChart) pentru o ședință de astrologie.",
    facebook: "https://www.facebook.com/profile.php?id=61576429971094",
    email: "ghermac_marilena@yahoo.com",
    sessionDuration: "60–90 minute",
    sessionFormat: "Online (Zoom) sau față în față",
  },
  navLinks: [
    { label: "Acasă", href: "/" },
    { label: "Servicii", href: "/servicii" },
    { label: "Despre", href: "/despre" },
    { label: "Zodii", href: "/zodii" },
    { label: "Atlas Planetar", href: "/atlas" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? SITE.contact.whatsappMessage);
  return `https://wa.me/${SITE.contact.phone}?text=${text}`;
}
