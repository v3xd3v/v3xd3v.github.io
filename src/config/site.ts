/**
 * Центральные настройки сайта. Всё личное меняется только здесь.
 * Пустая строка означает «ещё не указано»: сайт не покажет выдуманную ссылку.
 */
export const siteConfig = {
  /** Ник или имя. Используется в логотипе, подвале и метаданных. */
  name: "nickname",

  /** Адрес сайта задаётся переменной окружения NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://v3xd3v.github.io").replace(/\/+$/, ""),

  contacts: {
    /** Имя пользователя в Telegram, без @ и без https://t.me/ */
    telegram: "",
    /** Адрес почты, например то, что вы используете для работы. */
    email: "",
  },

  /** Другие площадки. Пример: { label: "YouTube", url: "https://..." } */
  socials: [] as { label: string; url: string }[],
};
