import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { ru, type Dictionary } from "./ru";

const dictionaries: Record<Locale, Dictionary> = { ru, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
