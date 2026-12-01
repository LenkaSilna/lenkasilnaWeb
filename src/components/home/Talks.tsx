import type {ReactNode} from 'react'
import {useLanguage} from '../../context/useLanguage'
import {swTesterUrl} from '../../data/site'
import {useTranslation} from '../../localization'
import {Body, DisplayTitle, EditorialSection, Lead} from './editorialStyles'
import {talkEntries, type Talk} from './homeData'
import {Anchor} from './homeStyles'
import SectionKicker from './SectionKicker'
import {Aside, Entries, Entry, Meta, Player} from './talksStyles'

type RowProps = {
	/** Target of an older link to this entry */
	anchor?: string
	kind: string
	/** Publications without a single date leave it out */
	date?: {value: string; label: string}
	title: string
	titleLang?: string
	linkLabel?: string
	href: string
	meta: string
	children?: ReactNode
}

/** Talks, podcasts and publications share one layout. */
const Row = ({
	anchor,
	kind,
	date,
	title,
	titleLang,
	linkLabel,
	href,
	meta,
	children,
}: RowProps) => (
	<>
		<Aside>
			{anchor && <Anchor id={anchor} />}
			<span>{kind}</span>
			{date && <time dateTime={date.value}>{date.label}</time>}
		</Aside>
		<div>
			<h3>
				<a
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={linkLabel}
				>
					<span lang={titleLang}>{title}</span>{' '}
					<span aria-hidden="true">↗</span>
				</a>
			</h3>
			<Meta>{meta}</Meta>
			{children}
		</div>
	</>
)

const Talks = ({index}: {index: number}) => {
	const {t} = useTranslation()
	const {lang} = useLanguage()
	const firstPodcast = talkEntries.find((e) => e.kind === 'podcast')

	const row = (entry: Talk) => {
		const isTalk = entry.kind === 'talk'
		const language = t(`talks.language.${entry.language}`)

		return (
			<Row
				anchor={entry === firstPodcast ? 'podcast' : undefined}
				kind={t(`talks.${entry.kind}`)}
				date={{value: entry.date, label: t(`talks.${entry.id}.date`)}}
				title={entry.title ?? t(`talks.${entry.id}.title`)}
				titleLang={entry.title ? entry.language : undefined}
				href={entry.url}
				meta={
					isTalk
						? `${t(`talks.${entry.id}.event`)} · ${language}`
						: `Spotify · ${language}`
				}
			>
				{isTalk && <p>{t(`talks.${entry.id}.desc`)}</p>}
				{entry.embedUrl && (
					<Player
						src={entry.embedUrl}
						title={entry.title}
						width="100%"
						height={80}
						allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
						loading="lazy"
					/>
				)}
			</Row>
		)
	}

	return (
		<EditorialSection id="talks" aria-labelledby="talks-title">
			<SectionKicker index={index} label={t('nav.talks')} />
			<DisplayTitle id="talks-title">{t('talks.title')}</DisplayTitle>
			<Lead>{t('talks.intro')}</Lead>

			<Body>
				<Anchor id="speaking" />
				<Entries>
					{talkEntries.map((entry) => (
						<Entry key={entry.id}>{row(entry)}</Entry>
					))}
					<Entry>
						<Row
							kind={t('talks.publication')}
							title={t('talks.articles.title')}
							linkLabel={`${t('talks.articles.title')} – ${t('talks.articles.link')} (${t('footer.opensNew')})`}
							href={swTesterUrl(lang, 'blog')}
							meta="SW Tester"
						>
							<p>{t('talks.articles')}</p>
						</Row>
					</Entry>
				</Entries>
			</Body>
		</EditorialSection>
	)
}

export default Talks
