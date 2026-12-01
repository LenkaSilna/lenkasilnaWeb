import {AUTHOR_NAME} from '../../data/site'
import {useTranslation} from '../../localization'
import HeroMotif from './HeroMotif'
import {
	Action,
	Actions,
	Eyebrow,
	Headline,
	HeroSection,
	Intro,
	Lower,
	Role,
} from './heroStyles'

const Hero = () => {
	const {t} = useTranslation()
	// "First sentence. Second sentence." is set as two contrasting lines.
	const [first, ...rest] = t('hero.title').split('. ')

	return (
		<HeroSection id="top" aria-labelledby="hero-title">
			<Eyebrow>{AUTHOR_NAME}</Eyebrow>
			<Headline id="hero-title">
				<span>{first}.</span> <span>{rest.join('. ')}</span>
			</Headline>
			<Lower>
				<div>
					<Role>{t('hero.role')}</Role>
					<Intro>{t('hero.intro')}</Intro>
					<Actions>
						<Action href="#experience" $primary>
							{t('hero.cta.work')}
							<span aria-hidden="true">↓</span>
						</Action>
						<Action href="#contact">{t('hero.cta.contact')}</Action>
					</Actions>
				</div>
				<HeroMotif />
			</Lower>
		</HeroSection>
	)
}

export default Hero
