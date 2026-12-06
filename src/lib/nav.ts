/** Main menu items, in order. Labels come from messages/*.json ("nav"). */
export const mainNav = [
  { href: "/about", key: "about" },
  { href: "/commissions", key: "commissions" },
  { href: "/team", key: "team" },
  { href: "/events", key: "events" },
  { href: "/news", key: "news" },
  { href: "/partners", key: "partners" },
  { href: "/resources", key: "resources" },
  { href: "/contact", key: "contact" },
] as const;

export type NavKey = (typeof mainNav)[number]["key"] | "join" | "home";

/** True when `pathname` is the item's page or one of its sub-pages. */
export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
