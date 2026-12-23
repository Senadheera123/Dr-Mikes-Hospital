import enRaw from '../data/i18n/en.json';
import siRaw from '../data/i18n/si.json';
import taRaw from '../data/i18n/ta.json';
import { DictionarySchema, assertExactKeyParity, type Dictionary } from './schema';

export const LOCALES = ['en', 'si', 'ta'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_META: Record<
  Locale,
  { nativeLabel: string; englishName: string; isDraftTranslation: boolean }
> = {
  en: { nativeLabel: 'English', englishName: 'English', isDraftTranslation: false },
  si: { nativeLabel: 'සිංහල', englishName: 'Sinhala', isDraftTranslation: true },
  ta: { nativeLabel: 'தமிழ்', englishName: 'Tamil', isDraftTranslation: true },
};

const en = DictionarySchema.parse(enRaw);
const si = DictionarySchema.parse(siRaw);
const ta = DictionarySchema.parse(taRaw);
assertExactKeyParity(en, si, ta);

const DICTIONARIES: Record<Locale, Dictionary> = { en, si, ta };

export function isValidLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'si' || value === 'ta';
}

export function t(lang: Locale, key: string): string {
  const value = DICTIONARIES[lang][key];
  if (value === undefined) {
    throw new Error(`Missing required i18n key "${key}" for locale "${lang}"`);
  }
  return value;
}

export function hasKey(key: string): boolean {
  return key in en;
}

/**
 * Builds a localized internal route path while stripping any query string or transient form parameters.
 */
export function localePath(lang: Locale, slug = ''): string {
  const clean = slug.replace(/^\/+|\/+$/g, '').split('?')[0] ?? '';
  return clean ? `/${lang}/${clean}` : `/${lang}`;
}
