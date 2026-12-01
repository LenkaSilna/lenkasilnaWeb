import {useState} from 'react'
import {useTranslation} from '../../localization'
import {Body, DisplayTitle, EditorialSection, Lead} from './editorialStyles'
import {experiences, formatPeriod, hasHiddenExperiences} from './homeData'
import {
	Context,
	Details,
	Entry,
	Meta,
	MoreButton,
	OrgLink,
	Period,
	Role,
	Tags,
	Timeline,
} from './journeyStyles'
import SectionKicker from './SectionKicker'

const Journey = ({index}: {index: number}) => {
	const {t} = useTranslation()
	const [showAll, setShowAll] = useState(false)
	const visible = experiences.filter((item) => showAll || !item.hidden)

	return (
		<EditorialSection
			id="experience"
			aria-labelledby="experience-title"
			$tinted
		>
			<SectionKicker index={index} label={t('nav.experience')} />
			<DisplayTitle id="experience-title">
				{t('journey.title')}
			</DisplayTitle>
			<Lead>{t('journey.intro')}</Lead>
			<Body>
				<Timeline id="experience-list">
					{visible.map((item) => {
						const role = t(`experience.${item.key}.role`)
						return (
							<Entry key={item.key} $current={item.end === null}>
								<Period data-period>
									{formatPeriod(
										item,
										t('experience.present')
									)}
								</Period>
								<div>
									<Role>{role}</Role>
									<Meta>
										<strong>{item.organization}</strong> ·{' '}
										{t(`experience.${item.key}.type`)}
									</Meta>
									<Context>
										{t(`experience.${item.key}.context`)}
									</Context>
									{/* The ongoing role starts expanded */}
									<Details open={item.end === null}>
										<summary
											aria-label={`${t('experience.details')} – ${item.organization}`}
										>
											{t('experience.details')}
										</summary>
										<p>
											{t(
												`experience.${item.key}.contribution`
											)}
										</p>
										<Tags
											aria-label={t(
												'experience.technologies'
											)}
										>
											{item.technologies.map((name) => (
												<li key={name}>{name}</li>
											))}
										</Tags>
										{item.links.map((link) => (
											<OrgLink
												key={link}
												href={link}
												target="_blank"
												rel="noopener noreferrer"
											>
												{new URL(link).hostname.replace(
													/^www\./,
													''
												)}{' '}
												<span aria-hidden="true">
													↗
												</span>
											</OrgLink>
										))}
									</Details>
								</div>
							</Entry>
						)
					})}
				</Timeline>
				{hasHiddenExperiences && (
					<MoreButton
						type="button"
						aria-expanded={showAll}
						aria-controls="experience-list"
						onClick={() => setShowAll((value) => !value)}
					>
						{showAll
							? t('experience.hide')
							: t('experience.showAll')}
					</MoreButton>
				)}
			</Body>
		</EditorialSection>
	)
}

export default Journey
