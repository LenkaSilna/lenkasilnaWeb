import {useLanguage} from '../../context/useLanguage'
import {swTesterUrl} from '../../data/site'
import {useTranslation} from '../../localization'
import BridgeBanner, {BridgeBannerSection} from '../BridgeBanner'
import About from './About'
import Contact from './Contact'
import Education from './Education'
import Expertise from './Expertise'
import Faq from './Faq'
import Hero from './Hero'
import Journey from './Journey'
import {publicLabProjects} from './labData'
import PersonalLab from './PersonalLab'
import Talks from './Talks'

const HomePageContent = () => {
	const {t} = useTranslation()
	const {lang} = useLanguage()
	// About is 01 and Expertise 02. A published Lab shifts what follows it.
	const lab = publicLabProjects.length > 0 ? 1 : 0

	return (
		<>
			<Hero />
			<About />
			<Expertise />
			<Journey index={3} />
			<PersonalLab index={4} />
			<Talks index={4 + lab} />
			<Education index={5 + lab} />
			<Faq index={6 + lab} />

			{/* The id keeps links to the former "How I can help" section alive */}
			<BridgeBannerSection id="help" aria-labelledby="services-title">
				<BridgeBanner
					id="services-title"
					title={t('services.title')}
					text={t('services.text')}
					ctaLabel={t('services.cta')}
					ctaHint={t('footer.opensNew')}
					href={swTesterUrl(lang)}
				/>
			</BridgeBannerSection>

			<Contact index={7 + lab} />
		</>
	)
}

export default HomePageContent
