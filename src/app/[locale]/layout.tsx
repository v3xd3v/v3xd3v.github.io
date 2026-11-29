import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { locales } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-param";
import { navItems } from "@/lib/nav";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteConfig.url) };
export const viewport: Viewport = { themeColor: "#f8f8f6", colorScheme: "light" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export default async function LocaleLayout({ children, params }: Props) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);

  return (
    <html lang={locale} className={GeistSans.variable}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#content"
          className="button sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:px-6 focus:py-3"
        >
          {t.nav.skip}
        </a>
        <Header locale={locale} items={navItems(locale, t)} text={t.nav} />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
