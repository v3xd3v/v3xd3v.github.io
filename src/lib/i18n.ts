export const locales = ["ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";
export const localeCookie = "NEXT_LOCALE";

export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Русская версия живёт без префикса (/about), английская с префиксом (/en/about). */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Убирает префикс языка: /en/about и /ru/about превращаются в /about. */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(ru|en)(?=\/|$)/, "") || "/";
}

export function localeFromPathname(pathname: string): Locale {
  return /^\/en(\/|$)/.test(pathname) ? "en" : defaultLocale;
}
