"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getDictionary } from "@/content/dictionaries";
import { localeFromPathname } from "@/lib/i18n";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const t = getDictionary(localeFromPathname(usePathname()));

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-24">
      <h1 className="text-title">{t.error.title}</h1>
      <p className="text-lead mt-5 text-muted">{t.error.text}</p>
      <button type="button" onClick={reset} className="button mt-8">
        {t.error.retry}
      </button>
    </div>
  );
}
