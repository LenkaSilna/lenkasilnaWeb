import type {NextApiRequest, NextApiResponse} from 'next'
import {
	courses,
	education,
	experiences,
	expertiseAreas,
	faqEntries,
	formatPeriod,
	languageCodes,
	talkEntries,
	toolCategories,
} from '../../../components/home/homeData'
import {publicLabProjects} from '../../../components/home/labData'
import {
	AUTHOR_NAME,
	BOOKING_URL,
	localeUrl,
	PROFILE_LINKS,
	swTesterUrl,
} from '../../../data/site'
import {toLocale, type Locale} from '../../../localization/locales'
import {translator} from '../../../localization/translate'

/** Markdown twin of the homepage: same sections, order and facts. */
function homeMarkdown(locale: Locale): string {
	const t = translator(locale)

	const areas = [
		t('expertise.intro'),
		...expertiseAreas.map((area) =>
			[
				`### ${t(`expertise.${area}.title`)}`,
				area === 'ai'
					? [
							`- ${t('expertise.professionalExperience')}: ${t('expertise.ai.professional')}`,
							`- ${t('expertise.ownExploration')}: ${t('expertise.ai.own')}`,
						].join('\n')
					: t(`expertise.${area}.text`),
			].join('\n\n')
		),
		`### ${t('tools.title')}`,
		toolCategories
			.map(
				({key, items}) =>
					`- ${t(`tools.${key}`)}: ${items.map((i) => i.label).join(', ')}`
			)
			.join('\n'),
	].join('\n\n')

	const journey = experiences
		.filter((item) => !item.hidden)
		.map((item) =>
			[
				`### ${t(`experience.${item.key}.role`)} — ${item.organization} (${formatPeriod(item, t('experience.present'))})`,
				t(`experience.${item.key}.context`),
				t(`experience.${item.key}.contribution`),
				`${t('experience.technologies')}: ${item.technologies.join(', ')}`,
			].join('\n\n')
		)
		.join('\n\n')

	const lab = publicLabProjects.length
		? [
				`## ${t('lab.title')}`,
				...publicLabProjects.map(
					(p) =>
						`### ${p.title} (${t(`lab.status.${p.status}`)})\n\n${p.problem[locale]}\n\n${p.approach[locale]}`
				),
			].join('\n\n')
		: ''

	const talks = [
		...talkEntries.map((entry) =>
			entry.kind === 'talk'
				? `- [${t(`talks.${entry.id}.title`)}](${entry.url}) — ${t(`talks.${entry.id}.event`)}, ${entry.date}`
				: `- [${entry.title}](${entry.url}) — ${t('talks.podcast')}, ${entry.date}`
		),
		`- [${t('talks.articles.title')}](${swTesterUrl(locale, 'blog')}) — ${t('talks.articles')}`,
	].join('\n')

	return [
		`# ${AUTHOR_NAME} — ${t('hero.role')}`,
		`> ${t('hero.title')}`,
		t('hero.intro'),
		`## ${t('about.title')}`,
		t('about.p1'),
		t('about.p2'),
		`## ${t('expertise.title')}`,
		areas,
		`## ${t('journey.title')}`,
		journey,
		lab,
		`## ${t('talks.title')}`,
		talks,
		`## ${t('education.title')}`,
		education
			.map(
				(e) =>
					`- ${t(e.schoolKey)} — ${t(e.fieldKey)}, ${t(e.degreeKey)}`
			)
			.join('\n'),
		`### ${t('courses.title')}`,
		courses.map((c) => `- ${c.year}: ${t(`course.${c.key}`)}`).join('\n'),
		`### ${t('education.languages')}`,
		languageCodes
			.map(
				(l) =>
					`- ${t(`languages.${l.code}`)}: ${l.level ?? t('languages.native')}`
			)
			.join('\n'),
		`## ${t('faq.title')}`,
		faqEntries
			.map(({id, linkHref}) => {
				const answer = t(`faq.a${id}`)
				const link = linkHref
					? ` [${t(`faq.a${id}.link`)}](${localeUrl(locale)}${linkHref})`
					: ''
				return `### ${t(`faq.q${id}`)}\n\n${answer}${link}`
			})
			.join('\n\n'),
		`## ${t('services.title')}`,
		`[${t('services.cta')}](${swTesterUrl(locale)})`,
		`## ${t('contact.heading')}`,
		t('contact.tagline'),
		t('contact.intro'),
		[
			BOOKING_URL
				? `- ${t('contact.booking')} (${t('contact.bookingNote')}): ${BOOKING_URL}`
				: '',
			`- LinkedIn: ${PROFILE_LINKS.linkedin}`,
			'- Email: lenka.barica@gmail.com',
			`- GitHub: ${PROFILE_LINKS.github}`,
			`- Web: ${localeUrl(locale)}#contact`,
		]
			.filter(Boolean)
			.join('\n'),
	]
		.filter(Boolean)
		.join('\n\n')
		.concat('\n')
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
	const locale = toLocale(req.headers['x-md-locale'] as string | undefined)

	res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
	res.setHeader('Vary', 'Accept')
	res.setHeader('Cache-Control', 'no-store')
	res.status(200).send(homeMarkdown(locale))
}
