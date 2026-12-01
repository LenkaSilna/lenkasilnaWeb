import {BOOKING_URL, PROFILE_LINKS} from '../../data/site'
import {useTranslation} from '../../localization'
import ContactForm from '../ContactForm'
import {CalendarIcon, LinkedInIcon} from '../icons'
import {ContactActions, ContactTitle} from './contactStyles'
import {EditorialSection, Lead, Split} from './editorialStyles'
import {Action} from './heroStyles'
import SectionKicker from './SectionKicker'

const Contact = ({index}: {index: number}) => {
	const {t} = useTranslation()

	return (
		<EditorialSection id="contact" aria-labelledby="contact-title" $tinted>
			<Split>
				<div>
					<SectionKicker index={index} label={t('nav.contact')} />
					<ContactTitle id="contact-title">
						{t('contact.heading')}
					</ContactTitle>
					<Lead>{t('contact.intro')}</Lead>
					<ContactActions>
						{BOOKING_URL && (
							<li>
								<Action
									href={BOOKING_URL}
									target="_blank"
									rel="noopener noreferrer"
									$primary
								>
									<CalendarIcon />
									{t('contact.booking')}
								</Action>
							</li>
						)}
						<li>
							<Action
								href={PROFILE_LINKS.linkedin}
								target="_blank"
								rel="noopener noreferrer"
							>
								<LinkedInIcon />
								LinkedIn
							</Action>
						</li>
					</ContactActions>
				</div>
				<ContactForm />
			</Split>
		</EditorialSection>
	)
}

export default Contact
