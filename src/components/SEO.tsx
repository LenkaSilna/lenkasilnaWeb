import Head from 'next/head'
import {useLanguage} from '../context/useLanguage'
import {useTranslation} from '../localization'
import {SUPPORTED_LOCALES} from '../localization/locales'
import {AUTHOR_NAME, localeUrl, PROFILE_LINKS, SITE_URL} from '../data/site'
import {
	education,
	expertiseAreas,
	languageCodes,
	toolCategories,
} from './home/homeData'
import seoData from '../data/seo.json'

interface SEOProps {
	page: keyof typeof seoData
}

const OG_LOCALE = {cs: 'cs_CZ', en: 'en_US', de: 'de_DE', es: 'es_ES'}

const SEO: React.FC<SEOProps> = ({page}) => {
	const {lang} = useLanguage()
	const {t} = useTranslation()
	const seo = seoData[page][lang]
	const url = localeUrl(lang)
	const image = `${SITE_URL}${seo.ogImage}`

	// Only facts that are visible on the page.
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		'@id': `${url}#profile`,
		url,
		name: seo.title,
		description: seo.description,
		inLanguage: lang,
		mainEntity: {
			'@type': 'Person',
			'@id': `${SITE_URL}/#person`,
			name: AUTHOR_NAME,
			url: `${SITE_URL}/`,
			jobTitle: t('hero.role'),
			description: t('hero.intro'),
			knowsAbout: [
				...expertiseAreas.map((area) => t(`expertise.${area}.title`)),
				...toolCategories.flatMap(({items}) =>
					items.map(({label}) => label)
				),
			],
			knowsLanguage: languageCodes.map(({code}) => code),
			alumniOf: education.map(({schoolKey}) => ({
				'@type': 'EducationalOrganization',
				name: t(schoolKey),
			})),
			sameAs: Object.values(PROFILE_LINKS),
		},
	}

	return (
		<Head>
			<title>{seo.title}</title>
			<meta name="description" content={seo.description} />
			<meta name="author" content={AUTHOR_NAME} />
			<meta name="keywords" content={seo.keywords} />
			<meta
				name="robots"
				content="index, follow, max-snippet:-1, max-image-preview:large"
			/>
			<link rel="canonical" href={url} />

			{/* Reciprocal hreflang: every language lists all of them */}
			{SUPPORTED_LOCALES.map((locale) => (
				<link
					key={locale}
					rel="alternate"
					hrefLang={locale}
					href={localeUrl(locale)}
				/>
			))}
			<link rel="alternate" hrefLang="x-default" href={localeUrl('en')} />

			{/* Open Graph */}
			<meta property="og:type" content="profile" />
			<meta property="og:site_name" content={AUTHOR_NAME} />
			<meta property="og:url" content={url} />
			<meta property="og:title" content={seo.title} />
			<meta property="og:description" content={seo.description} />
			<meta property="og:image" content={image} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content={seo.ogImageAlt} />
			<meta property="og:locale" content={OG_LOCALE[lang]} />
			{SUPPORTED_LOCALES.filter((locale) => locale !== lang).map(
				(locale) => (
					<meta
						key={`og-${locale}`}
						property="og:locale:alternate"
						content={OG_LOCALE[locale]}
					/>
				)
			)}

			{/* Twitter */}
			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={seo.title} />
			<meta name="twitter:description" content={seo.description} />
			<meta name="twitter:image" content={image} />

			{/* JSON-LD structured data */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
				}}
			/>
		</Head>
	)
}

export default SEO
