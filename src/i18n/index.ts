import { ui, type UiKey } from "./ui";

export const languages = { en: "English", tr: "Türkçe" } as const;

export type Lang = keyof typeof languages;
export type Localized = Record<Lang, string>;

export const langs = Object.keys(languages) as Lang[];
/** Served without a prefix: `/projects`. The others get one: `/tr/projects`. */
export const defaultLang: Lang = "en";
export const ogLocale: Localized = { en: "en_US", tr: "tr_TR" };

/** Returns the texts of one language: `t("nav.home")` or `t("skills.usedIn", { count: 2 })`. */
export function useTranslations(lang: Lang) {
  return (key: UiKey, values: Record<string, string | number> = {}): string =>
    ui[lang][key].replace(/\{(\w+)\}/g, (match, name: string) =>
      String(values[name] ?? match),
    );
}
