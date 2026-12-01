import csMessages from '../../messages/cs.json'
import enMessages from '../../messages/en.json'
import deMessages from '../../messages/de.json'
import esMessages from '../../messages/es.json'
import type {Locale} from './locales'

const messages: Record<Locale, Record<string, string>> = {
	cs: csMessages,
	en: enMessages,
	de: deMessages,
	es: esMessages,
}

/** Falls back to the key, so a missing translation is visible in tests. */
export const translator =
	(locale: Locale) =>
	(key: string): string =>
		messages[locale][key] ?? key
