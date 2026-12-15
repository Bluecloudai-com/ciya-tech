import { services } from "./services";
import { siteConfig } from "@/src/config/site";

export type NavItem = { label: string; href: string };

/** Drops links to sections that are switched off in siteConfig.features. */
const enabled = (items: NavItem[]) =>
  items.filter((item) => item.href !== "/portfolio" || siteConfig.features.portfolio);

export const mainNav: NavItem[] = enabled([
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
]);

export const serviceNav: NavItem[] = services.map((s) => ({
  label: s.name,
  href: `/services/${s.slug}`,
}));

export const companyNav: NavItem[] = enabled([
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
]);

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];
