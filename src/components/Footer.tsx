import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/content/dictionaries";
import { getContacts } from "@/lib/contacts";
import { localizedPath, type Locale } from "@/lib/i18n";
import { navItems } from "@/lib/nav";
import { ExternalLink } from "./ExternalLink";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { telegram, email, socials } = getContacts();
  const external = [...(telegram ? [{ label: "Telegram", url: telegram.url }] : []), ...socials];

  return (
    <footer className="border-t border-line">
      <div className="container-page py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <Link href={localizedPath(locale, "/")} className="link-block font-semibold tracking-[-0.025em]">
            {siteConfig.name}
          </Link>
          <div className="flex flex-wrap gap-x-16 gap-y-4">
            <nav aria-label={t.nav.footer}>
              <ul className="flex flex-wrap gap-x-7">
                {navItems(locale, t).map((item) => (
                  <li key={item.path}>
                    <Link href={item.href} className="link-block text-base text-muted hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {(external.length > 0 || email) && (
              <ul className="flex flex-wrap gap-x-7">
                {email && (
                  <li>
                    <a href={email.url} className="link link-block text-base">
                      {t.contact.email}
                    </a>
                  </li>
                )}
                {external.map((social) => (
                  <li key={social.url}>
                    <ExternalLink href={social.url} hint={t.project.newTab} className="link link-block text-base">
                      {social.label}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <p className="mt-8 text-sm text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
