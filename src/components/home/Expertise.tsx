import {useTranslation} from '../../localization'
import AreaGlyph from './AreaGlyph'
import {DisplayTitle, EditorialSection} from './editorialStyles'
import {
	Area,
	AreaBody,
	Areas,
	AreaTitle,
	Header,
	Intro,
	Stack,
	StackTitle,
	ToolList,
	ToolRow,
} from './expertiseStyles'
import {expertiseAreas, toolCategories} from './homeData'
import {Anchor} from './homeStyles'
import SectionKicker from './SectionKicker'

const Expertise = () => {
	const {t} = useTranslation()
	return (
		<EditorialSection id="expertise" aria-labelledby="expertise-title">
			<Anchor id="skills" />
			<SectionKicker index={2} label={t('nav.expertise')} />
			<Header>
				<DisplayTitle id="expertise-title">
					{t('expertise.title')}
				</DisplayTitle>
				<Intro>{t('expertise.intro')}</Intro>
			</Header>

			<Areas>
				{expertiseAreas.map((area) => (
					<Area key={area} aria-labelledby={`expertise-${area}`}>
						<AreaGlyph area={area} />
						<AreaTitle id={`expertise-${area}`}>
							{t(`expertise.${area}.title`)}
						</AreaTitle>
						<AreaBody>
							{area === 'ai' ? (
								<>
									<p>
										<strong>
											{t(
												'expertise.professionalExperience'
											)}
											.
										</strong>{' '}
										{t('expertise.ai.professional')}
									</p>
									<p>
										<strong>
											{t('expertise.ownExploration')}.
										</strong>{' '}
										{t('expertise.ai.own')}
									</p>
								</>
							) : (
								<p>{t(`expertise.${area}.text`)}</p>
							)}
						</AreaBody>
					</Area>
				))}
			</Areas>

			<Stack aria-labelledby="tools">
				<StackTitle id="tools">{t('tools.title')}</StackTitle>
				<ToolList>
					{toolCategories.map(({key, items}) => (
						<ToolRow key={key}>
							<dt>{t(`tools.${key}`)}</dt>
							<dd>
								<ul>
									{items.map(({label, icon}) => (
										<li key={label}>
											<img
												src={icon}
												alt=""
												width={16}
												height={16}
												loading="lazy"
											/>
											{label}
										</li>
									))}
								</ul>
							</dd>
						</ToolRow>
					))}
				</ToolList>
			</Stack>
		</EditorialSection>
	)
}

export default Expertise
