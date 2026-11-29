import type { Dictionary } from "@/content/dictionaries";
import { localizedPath, type Locale } from "./i18n";

export function navItems(locale: Locale, t: Dictionary) {
  return [
    { path: "/projects", label: t.nav.work },
    { path: "/about", label: t.nav.about },
    { path: "/contact", label: t.nav.contact },
  ].map((item) => ({ ...item, href: localizedPath(locale, item.path) }));
}

export type NavItem = ReturnType<typeof navItems>[number];
