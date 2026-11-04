/** The 7-tab primary navigation (see project.md §2). Order is fixed. */
export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Academies", href: "/academies" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Deals In", href: "/deals" },
  { label: "Contact us", href: "/contact" },
];
