import {useTranslation} from '../../localization'
import {DisplayTitle, EditorialSection, Split} from './editorialStyles'
import {Questions} from './faqStyles'
import {faqEntries} from './homeData'
import SectionKicker from './SectionKicker'

const Faq = ({index}: {index: number}) => {
	const {t} = useTranslation()

	return (
		<EditorialSection id="faq" aria-labelledby="faq-title">
			<Split>
				<div>
					<SectionKicker index={index} label="FAQ" />
					<DisplayTitle id="faq-title">{t('faq.title')}</DisplayTitle>
				</div>
				<Questions>
					{faqEntries.map(({id, linkHref}) => (
						<details key={id}>
							<summary>{t(`faq.q${id}`)}</summary>
							<p>
								{t(`faq.a${id}`)}
								{linkHref && (
									<>
										{' '}
										<a href={linkHref}>
											{t(`faq.a${id}.link`)}
										</a>
									</>
								)}
							</p>
						</details>
					))}
				</Questions>
			</Split>
		</EditorialSection>
	)
}

export default Faq
