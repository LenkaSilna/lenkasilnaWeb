import {useTranslation} from '../../localization'
import {AboutGrid, AboutText} from './aboutStyles'
import {DisplayTitle, EditorialSection} from './editorialStyles'
import SectionKicker from './SectionKicker'

const About = () => {
	const {t} = useTranslation()

	return (
		<EditorialSection id="about" aria-labelledby="about-title" $tinted>
			<AboutGrid>
				<div>
					<SectionKicker index={1} label={t('nav.about')} />
					<DisplayTitle id="about-title">
						{t('about.title')}
					</DisplayTitle>
				</div>
				<AboutText>
					<p>{t('about.p1')}</p>
					<p>{t('about.p2')}</p>
				</AboutText>
			</AboutGrid>
		</EditorialSection>
	)
}

export default About
