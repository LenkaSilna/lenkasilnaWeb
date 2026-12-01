import {useLanguage} from '../context/useLanguage'
import {translator} from './translate'

export function useTranslation() {
	const {lang} = useLanguage()
	return {t: translator(lang)}
}
