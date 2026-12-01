import type {Locale} from '../localization/locales'

export const SITE_URL = 'https://www.lenkasilna.cz'

export const AUTHOR_NAME = 'Lenka Silná'

export const PROFILE_LINKS = {
	github: 'https://github.com/LenkaSilna',
	linkedin: 'https://www.linkedin.com/in/lenka-silna/',
	swTester: 'https://sw-tester.cz',
} as const

/**
 * Public booking page of a Google Calendar appointment schedule
 * (https://calendar.app.google/…). The call button is hidden while empty.
 */
export const BOOKING_URL: string =
	'https://calendar.app.google/fWNxY8jnBL4UnN6h8'

/**
 * Shows the contact form below the call-to-action buttons. The form and
 * `/api/contact` stay in the code so it can be switched back on.
 */
export const CONTACT_FORM_ENABLED: boolean = false

export const CV_PATH = '/cv/LS-CZ-QA-2026.pdf'

/** Canonical URL of the homepage in the given language. */
export const localeUrl = (locale: Locale): string =>
	locale === 'en' ? `${SITE_URL}/` : `${SITE_URL}/${locale}/`

export const swTesterUrl = (locale: Locale, path = ''): string => {
	const prefix = locale === 'en' ? '' : `/${locale}`
	return `${PROFILE_LINKS.swTester}${prefix}/${path}`
}
