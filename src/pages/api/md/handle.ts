import type {NextApiRequest, NextApiResponse} from 'next'
import en from '../../../../messages/en.json'
import cs from '../../../../messages/cs.json'
import de from '../../../../messages/de.json'
import es from '../../../../messages/es.json'
import {experiences, skillGroups} from '../../../components/home/homeData'

type Messages = Record<string, string>

const messagesMap: Record<string, Messages> = {en, cs, de, es}

function homeMarkdown(t: Messages): string {
	const visibleExperiences = experiences.filter((e) => !e.hidden)
	const expLines = visibleExperiences
		.map((e) => {
			const role = t[`experience.${e.key}.role`] ?? ''
			const period = t[`experience.${e.key}.period`] ?? ''
			const desc = t[`experience.${e.key}.desc`] ?? ''
			return `### ${role} — ${e.company} (${period})\n${desc}`
		})
		.join('\n\n')

	const skillLines = skillGroups
		.map(
			({titleKey, items}) =>
				`**${t[titleKey]}:** ${items.map((i) => i.label).join(', ')}`
		)
		.join('\n\n')

	const helpLines = [0, 1, 2, 3, 4]
		.map((i) => `- ${t[`help.item${i}`]}`)
		.join('\n')

	return `# ${t['hi']}

${t['about.subtitle']}

${t['about.intro']}

> ${t['about.tagline']}

## ${t['help.title']}

${t['help.intro']}

${helpLines}

## ${t['nav.experience']}

${expLines}

## ${t['nav.skills']}

${skillLines}

## ${t['nav.education']}

- Charles University in Prague — ${t['education.field.arts']}, ${t['education.degree.bc']}
- Vaclav Hollar Art School — ${t['education.field.graphic']}, ${t['education.degree.maturita']}

## ${t['nav.contact']}

Web: https://www.lenkasilna.cz
Email: lenka.barica@gmail.com
`
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
	const locale = (req.headers['x-md-locale'] as string) ?? 'en'
	const t: Messages = messagesMap[locale] ?? messagesMap['en']

	const content = homeMarkdown(t)

	res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
	res.setHeader('Vary', 'Accept')
	res.setHeader('Cache-Control', 'no-store')
	res.status(200).send(content)
}
