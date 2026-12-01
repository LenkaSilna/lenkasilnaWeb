import {useLanguage} from '../../context/useLanguage'
import {swTesterUrl} from '../../data/site'
import {useTranslation} from '../../localization'
import {Body, DisplayTitle, EditorialSection, Lead} from './editorialStyles'
import {podcasts, pyconTalk} from './homeData'
import {Anchor, TextLink} from './homeStyles'
import SectionKicker from './SectionKicker'
import {
	Articles,
	Episode,
	Episodes,
	Feature,
	FeatureDate,
	Meta,
	Player,
} from './talksStyles'

const Talks = ({index}: {index: number}) => {
	const {t} = useTranslation()
	const {lang} = useLanguage()

	return (
		<EditorialSection id="talks" aria-labelledby="talks-title">
			<SectionKicker index={index} label={t('nav.talks')} />
			<DisplayTitle id="talks-title">{t('talks.title')}</DisplayTitle>
			<Lead>{t('talks.intro')}</Lead>

			<Body>
				<Anchor id="speaking" />
				<Feature
					href={pyconTalk.url}
					target="_blank"
					rel="noopener noreferrer"
				>
					<FeatureDate dateTime={pyconTalk.date}>
						{t('talks.pycon.date')}
					</FeatureDate>
					<div>
						<h3>
							{t('talks.pycon.title')}{' '}
							<span aria-hidden="true">↗</span>
						</h3>
						<Meta>
							{t('talks.talk')} · {t('talks.pycon.event')} ·{' '}
							{t(`talks.language.${pyconTalk.language}`)}
						</Meta>
						<p>{t('talks.pycon.desc')}</p>
					</div>
				</Feature>

				<Anchor id="podcast" />
				<Episodes>
					{podcasts.map((episode) => (
						<Episode key={episode.id}>
							<Meta>
								{t('talks.podcast')} ·{' '}
								<time dateTime={episode.date}>
									{t(`talks.${episode.id}.date`)}
								</time>{' '}
								· {t(`talks.language.${episode.language}`)}
							</Meta>
							<Player
								src={episode.embedUrl}
								title={episode.title}
								width="100%"
								height={152}
								allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
								loading="lazy"
							/>
							<TextLink
								href={episode.url}
								lang={episode.language}
								target="_blank"
								rel="noopener noreferrer"
							>
								{episode.title}
							</TextLink>
						</Episode>
					))}
				</Episodes>

				<Articles>
					{t('talks.articles')}{' '}
					<TextLink
						href={swTesterUrl(lang, 'blog')}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`${t('talks.articles.link')} (${t('footer.opensNew')})`}
					>
						{t('talks.articles.link')}
					</TextLink>
				</Articles>
			</Body>
		</EditorialSection>
	)
}

export default Talks
