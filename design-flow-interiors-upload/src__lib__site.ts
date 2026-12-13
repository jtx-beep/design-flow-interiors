/**
 * Studio details used across the site. Design Flow is a demonstration brand:
 * every contact detail below is a placeholder.
 */
export const site = {
  name: "Design Flow",
  fullName: "Design Flow Interiors",
  tagline: "Interiors that flow with the way you live.",
  // Placeholders: replace with real details before using this site for a real studio.
  phoneDisplay: "+234 800 000 0000",
  phoneDial: "+2348000000000",
  email: "studio@designflow.example",
  address: { line1: "14 Admiralty Way", line2: "Lekki Phase 1", city: "Lagos" },
  hours: [
    { days: "Monday to Friday", time: "9:00 am – 6:00 pm" },
    { days: "Saturday", time: "By appointment" },
  ],
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}`;

export const nav = [
  { href: "/about", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
] as const;
