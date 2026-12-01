import {useEffect, ReactNode} from 'react'
import {useRouter} from 'next/router'
import {LocalizationLanguages} from '../types/enums'
import {LANGUAGE_STORAGE_KEY, toLocale} from '../localization/locales'
import {LanguageContext} from './language-context'

export const LanguageProvider = ({children}: {children: ReactNode}) => {
	const router = useRouter()
	// The URL locale is the single source of truth. Detection for the neutral
	// URL happens before hydration, see localization/languageDetection.ts.
	const lang = toLocale(router.locale) as LocalizationLanguages

	const setLang = (newLang: LocalizationLanguages) => {
		try {
			localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang)
		} catch {
			/* storage unavailable: the choice applies to this visit only */
		}
		router.push(router.asPath, router.asPath, {locale: newLang})
	}

	useEffect(() => {
		document.documentElement.lang = lang
	}, [lang])

	return (
		<LanguageContext.Provider value={{lang, setLang}}>
			{children}
		</LanguageContext.Provider>
	)
}
