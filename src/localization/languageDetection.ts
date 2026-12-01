import {
	DEFAULT_LOCALE,
	LANGUAGE_STORAGE_KEY,
	SUPPORTED_LOCALES,
} from './locales'

/**
 * Picks the language for a visitor who entered through the neutral URL `/`:
 * stored manual choice → browser preferences → fallback.
 *
 * The function is serialised into an inline script (see below), so it must stay
 * self-contained: no imports or outer variables inside its body.
 */
export function resolvePreferredLocale(
	stored: string | null,
	browserLanguages: readonly string[],
	supported: readonly string[],
	fallback: string
): string {
	if (stored && supported.indexOf(stored) !== -1) return stored
	for (let i = 0; i < browserLanguages.length; i++) {
		const primary = String(browserLanguages[i]).toLowerCase().split('-')[0]
		if (supported.indexOf(primary) !== -1) return primary
	}
	return fallback
}

/**
 * Blocking script for <head>. It runs before the first paint and before React,
 * so there is no flash of the wrong language and no hydration mismatch.
 * Only the exact path `/` is redirected; localized URLs are always respected.
 */
export function buildLanguageRedirectScript(): string {
	const args = [
		JSON.stringify(SUPPORTED_LOCALES),
		JSON.stringify(DEFAULT_LOCALE),
	].join(',')

	return `(function(supported,fallback){
if(window.location.pathname!=='/')return;
var stored=null;
try{stored=window.localStorage.getItem(${JSON.stringify(LANGUAGE_STORAGE_KEY)})}catch(e){}
var browser=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];
var target=(${resolvePreferredLocale.toString()})(stored,browser,supported,fallback);
if(target===fallback)return;
document.documentElement.style.visibility='hidden';
window.location.replace('/'+target+'/'+window.location.search+window.location.hash);
})(${args});`
}
