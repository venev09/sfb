import type { BusinessHour } from "../types";

export const SITE_CONFIG = {
  name: "Street Fade Barbershop",
  shortName: "Street Fade",
  tagline: "Style starts here.",
  description:
    "Premium fades, hot towel shaves and beard grooming in Pernik. Book your chair at Street Fade Barbershop.",
  phoneDisplay: "089 782 2217",
  phoneTel: "+359897822217",
  email: "info@streetfadebarbershop.com",
  address: {
    line1: "ul. Stara Planina 27",
    line2: "Pernik, Bulgaria",
    full: "ul. Stara Planina 27, Pernik, Bulgaria",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=ul.+Stara+Planina+27,+Pernik,+Bulgaria&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=ul.+Stara+Planina+27,+Pernik,+Bulgaria",
  social: {
    instagram: "https://instagram.com/street.fade.barbershop",
    facebook: "https://facebook.com/street.fade.barbershop",
    tiktok: "https://tiktok.com/@street.fade.barbershop",
  },
} as const;

export const BUSINESS_HOURS: BusinessHour[] = [
  { day: "Monday", hours: "09:00 - 19:00" },
  { day: "Tuesday", hours: "09:00 - 19:00" },
  { day: "Wednesday", hours: "09:00 - 19:00" },
  { day: "Thursday", hours: "09:00 - 19:00" },
  { day: "Friday", hours: "09:00 - 19:00" },
  { day: "Saturday", hours: "10:00 - 17:00" },
  { day: "Sunday", hours: "Closed", closed: true },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book", href: "#booking" },
] as const;
