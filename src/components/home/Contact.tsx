import {BOOKING_URL, CONTACT_FORM_ENABLED, PROFILE_LINKS} from '../../data/site'
import {useTranslation} from '../../localization'
import ContactForm from '../ContactForm'
import {CalendarIcon, LinkedInIcon} from '../icons'
import AreaGlyph from './AreaGlyph'
import {
	BookingNote,
	ContactActions,
	ContactDetails,
	ContactHead,
	ContactIntro,
	ContactMotif,
	ContactSection,
	ContactTagline,
	ContactTitle,
	FormSlot,
} from './contactStyles'
import {expertiseAreas} from './homeData'
import {Action} from './heroStyles'
import SectionKicker from './SectionKicker'

/** The closing section: one invitation and one clear next step. */
const Contact = ({index}: {index: number}) => {
	const {t} = useTranslation()
	const newTab = (label: string) => `${label} (${t('footer.opensNew')})`

	return (
		<ContactSection id="contact" aria-labelledby="contact-title" $tinted>
			<SectionKicker index={index} label={t('nav.contact')} />
			<ContactHead>
				<div>
					<ContactTitle id="contact-title">
						{t('contact.heading')}
					</ContactTitle>
					<ContactTagline>{t('contact.tagline')}</ContactTagline>
				</div>
				<ContactMotif aria-hidden="true">
					{expertiseAreas.map((area) => (
						<AreaGlyph key={area} area={area} />
					))}
				</ContactMotif>
			</ContactHead>

			<ContactDetails>
				<ContactIntro>{t('contact.intro')}</ContactIntro>
				<ContactActions>
					{BOOKING_URL && (
						<li>
							<Action
								href={BOOKING_URL}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={newTab(t('contact.booking'))}
								aria-describedby="booking-note"
								$primary
							>
								<CalendarIcon />
								{t('contact.booking')}
							</Action>
							<BookingNote id="booking-note">
								{t('contact.bookingNote')}
							</BookingNote>
						</li>
					)}
					<li>
						<Action
							href={PROFILE_LINKS.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={newTab('LinkedIn')}
						>
							<LinkedInIcon />
							LinkedIn
						</Action>
					</li>
				</ContactActions>
			</ContactDetails>

			{CONTACT_FORM_ENABLED && (
				<FormSlot>
					<ContactForm />
				</FormSlot>
			)}
		</ContactSection>
	)
}

export default Contact
