"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { localeCookie, localizedPath, locales, stripLocale, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { ru: "Русский", en: "English" };

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const path = stripLocale(usePathname());

  function remember(event: MouseEvent<HTMLAnchorElement>, next: Locale) {
    document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
    // Сохраняем фильтр и якорь текущей страницы.
    event.currentTarget.href = localizedPath(next, path) + window.location.search + window.location.hash;
  }

  return (
    <div role="group" aria-label={label} className="flex text-sm">
      {locales.map((item) => (
        // Обычная ссылка: при смене языка документ загружается заново с верным lang.
        <a
          key={item}
          href={localizedPath(item, path)}
          hrefLang={item}
          lang={item}
          aria-label={`${item.toUpperCase()}, ${names[item]}`}
          aria-current={item === locale ? "true" : undefined}
          onClick={(event) => remember(event, item)}
          className="flex min-h-11 min-w-10 items-center justify-center text-muted hover:text-ink aria-[current]:text-ink aria-[current]:underline aria-[current]:underline-offset-[0.4em]"
        >
          {item.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
