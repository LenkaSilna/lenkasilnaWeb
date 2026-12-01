import {useTranslation} from '../../localization'
import {Body, DisplayTitle, EditorialSection} from './editorialStyles'
import {courses, education, languageCodes} from './homeData'
import SectionKicker from './SectionKicker'
import {
	Columns,
	CourseList,
	Levels,
	MoreCourses,
	School,
	Schools,
	Subtitle,
} from './educationStyles'

/** Courses shown without opening the rest */
const FEATURED = 3

const Education = ({index}: {index: number}) => {
	const {t} = useTranslation()

	const list = (items: typeof courses) => (
		<CourseList>
			{items.map(({key, year, url}) => (
				<li key={key}>
					<span>{year}</span>
					{url ? (
						<a href={url} target="_blank" rel="noopener noreferrer">
							{t(`course.${key}`)}
						</a>
					) : (
						<span>{t(`course.${key}`)}</span>
					)}
				</li>
			))}
		</CourseList>
	)

	return (
		<EditorialSection
			id="education"
			aria-labelledby="education-title"
			$tinted
		>
			<SectionKicker index={index} label={t('education.title')} />
			<DisplayTitle id="education-title">
				{t('education.title')}
			</DisplayTitle>

			<Body>
				<Schools>
					{education.map(({schoolKey, fieldKey, degreeKey, logo}) => (
						<School key={schoolKey}>
							<img src={logo} alt="" width={48} height={48} />
							<h3>{t(schoolKey)}</h3>
							<p>{t(fieldKey)}</p>
							<small>{t(degreeKey)}</small>
						</School>
					))}
				</Schools>

				<Columns>
					<div>
						<Subtitle id="courses">{t('courses.title')}</Subtitle>
						{list(courses.slice(0, FEATURED))}
						<MoreCourses>
							<summary>
								{t('courses.more')} ({courses.length - FEATURED}
								)
							</summary>
							{list(courses.slice(FEATURED))}
						</MoreCourses>
					</div>
					<div>
						<Subtitle id="languages">
							{t('education.languages')}
						</Subtitle>
						<Levels>
							{languageCodes.map(({code, level, flag}) => (
								<li key={code}>
									<span aria-hidden="true">{flag}</span>
									<span>{t(`languages.${code}`)}</span>
									<strong>
										{level ?? t('languages.native')}
									</strong>
								</li>
							))}
						</Levels>
					</div>
				</Columns>
			</Body>
		</EditorialSection>
	)
}

export default Education
