import { siteConfig } from "@/config/site";

export function getContacts() {
  const handle = siteConfig.contacts.telegram.trim().replace(/^(https?:\/\/)?(t\.me\/)?@?/, "");
  const email = siteConfig.contacts.email.trim();
  return {
    telegram: handle ? { label: `@${handle}`, url: `https://t.me/${handle}` } : null,
    email: email ? { label: email, url: `mailto:${email}` } : null,
    socials: siteConfig.socials.filter((social) => social.label && social.url),
  };
}
