import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import fr, { type Translations } from './fr';
import en from './en';
import ru from './ru';

/** Must stay in sync with `i18n.locales` in astro.config.mjs. */
export const locales = ['fr', 'en', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

const translations: Record<Locale, Translations> = { fr, en, ru };

/** How each language is shown in the language switcher. */
export const localeNames: Record<Locale, { short: string; full: string }> = {
  fr: { short: 'FR', full: 'Français' },
  en: { short: 'EN', full: 'English' },
  ru: { short: 'RU', full: 'Русский' },
};

/** Open Graph locale codes. */
export const ogLocales: Record<Locale, string> = {
  fr: 'fr_FR',
  en: 'en_GB',
  ru: 'ru_RU',
};

/**
 * Every page of the site and its slug in each language. A page file must
 * exist at the matching path in src/pages (e.g. src/pages/en/teachers.astro).
 */
export const routes = {
  home: { fr: '', en: '', ru: '' },
  teachers: { fr: 'professeurs', en: 'teachers', ru: 'teachers' },
} as const satisfies Record<string, Record<Locale, string>>;
export type RouteKey = keyof typeof routes;

export function toLocale(value: string | undefined): Locale {
  return (locales as readonly string[]).includes(value ?? '') ? (value as Locale) : defaultLocale;
}

export function useTranslations(locale: Locale): Translations {
  return translations[locale];
}

/** Relative URL of a page in a given language, e.g. localizedPath('en', 'teachers') → /en/teachers/ */
export function localizedPath(locale: Locale, route: RouteKey, hash = ''): string {
  return getRelativeLocaleUrl(locale, routes[route][locale]) + hash;
}

/** Absolute URL of a page in a given language (needs `site` in astro.config.mjs). */
export function localizedUrl(locale: Locale, route: RouteKey): string {
  return getAbsoluteLocaleUrl(locale, routes[route][locale]);
}
