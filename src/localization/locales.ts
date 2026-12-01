export const SUPPORTED_LOCALES = ['en', 'cs', 'de', 'es'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

/** localStorage key holding the language the visitor picked manually. */
export const LANGUAGE_STORAGE_KEY = 'website-language'

export const toLocale = (value: string | undefined): Locale =>
	SUPPORTED_LOCALES.find((locale) => locale === value) ?? DEFAULT_LOCALE
