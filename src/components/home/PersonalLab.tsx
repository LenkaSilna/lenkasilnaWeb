import {useLanguage} from '../../context/useLanguage'
import {useTranslation} from '../../localization'
import {publicLabProjects} from './labData'
import {CardGrid, Card, CardTitle, Definition, TextLink} from './homeStyles'
import {Body, DisplayTitle, EditorialSection, Lead} from './editorialStyles'
import SectionKicker from './SectionKicker'

/** Renders nothing until at least one project is approved for publication. */
const PersonalLab = ({index}: {index: number}) => {
	const {t} = useTranslation()
	const {lang} = useLanguage()

	if (publicLabProjects.length === 0) return null

	return (
		<EditorialSection id="lab" aria-labelledby="lab-title">
			<SectionKicker index={index} label={t('nav.lab')} />
			<DisplayTitle id="lab-title">{t('lab.title')}</DisplayTitle>
			<Lead>{t('lab.intro')}</Lead>
			<Body>
				<CardGrid>
					{publicLabProjects.map((project) => (
						<Card key={project.id}>
							<CardTitle>{project.title}</CardTitle>
							<Definition>
								<dt>{t('lab.problem')}</dt>
								<dd>{project.problem[lang]}</dd>
								<dt>{t('lab.approach')}</dt>
								<dd>{project.approach[lang]}</dd>
								<dt>{t('lab.status')}</dt>
								<dd>{t(`lab.status.${project.status}`)}</dd>
							</Definition>
							{project.verifiedUrl && (
								<TextLink
									href={project.verifiedUrl}
									target="_blank"
									rel="noopener noreferrer"
								>
									{t('lab.open')}: {project.title}
								</TextLink>
							)}
						</Card>
					))}
				</CardGrid>
			</Body>
		</EditorialSection>
	)
}

export default PersonalLab
