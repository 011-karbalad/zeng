import { i18n, type Locale } from "./i18n-config"

export type { Locale }

export const locales = i18n.locales
export const defaultLocale = i18n.defaultLocale

export const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  fa: () => import("./dictionaries/fa.json").then((module) => module.default),
}

export const getDictionary = async (locale: Locale) => {
  return dictionaries[locale]()
}

export const getDirection = (locale: Locale) => {
  return locale === "fa" ? "rtl" : "ltr"
}
