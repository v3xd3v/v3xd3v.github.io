"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/content/dictionaries";
import { localizedPath, stripLocale, type Locale } from "@/lib/i18n";
import type { NavItem } from "@/lib/nav";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = { locale: Locale; items: NavItem[]; text: Dictionary["nav"] };

export function Header({ locale, items, text }: Props) {
  const path = stripLocale(usePathname());
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path; // переход на другую страницу сам закрывает меню
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenAt(null);
      toggle.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (className: string) =>
    items.map((item) => (
      <li key={item.path}>
        <Link
          href={item.href}
          onClick={() => setOpenAt(null)}
          aria-current={path === item.path ? "page" : path.startsWith(`${item.path}/`) ? "true" : undefined}
          className={className}
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <header className="border-b border-line">
      <div className="container-page flex min-h-[4.5rem] items-center justify-between gap-4">
        <Link
          href={localizedPath(locale, "/")}
          onClick={() => setOpenAt(null)}
          aria-label={`${siteConfig.name}, ${text.home}`}
          className="flex min-h-11 min-w-0 items-center text-lg font-semibold tracking-[-0.025em]"
        >
          <span className="truncate">{siteConfig.name}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-3 md:gap-10">
          <nav aria-label={text.main} className="hidden md:block">
            <ul className="flex gap-8">
              {links(
                "flex min-h-11 items-center text-base text-muted hover:text-ink aria-[current]:text-ink aria-[current]:underline aria-[current]:underline-offset-[0.4em]",
              )}
            </ul>
          </nav>
          <LanguageSwitcher locale={locale} label={text.language} />
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenAt(open ? null : path)}
            className="min-h-11 min-w-16 cursor-pointer text-right text-base md:hidden"
          >
            {open ? text.close : text.menu}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label={text.main} hidden={!open} className="border-t border-line md:hidden">
        <ul className="container-page py-2">
          {links(
            "flex min-h-13 items-center text-2xl tracking-[-0.02em] aria-[current]:underline aria-[current]:underline-offset-[0.3em]",
          )}
        </ul>
      </nav>
      {/* Без JavaScript кнопка меню не работает, поэтому показываем ссылки сразу. */}
      <noscript>
        <nav aria-label={text.main} className="md:hidden">
          <ul className="container-page flex flex-wrap gap-x-6">{links("flex min-h-11 items-center")}</ul>
        </nav>
      </noscript>
    </header>
  );
}
