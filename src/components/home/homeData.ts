export type EvidenceSource = 'cv' | 'website'

export type Experience = {
	/** Prefix of the translation keys `experience.<key>.*` */
	key: string
	organization: string
	/** ISO-like `YYYY-MM`, or `YYYY` when only the year is verified */
	start: string
	/** `null` means the role is ongoing */
	end: string | null
	technologies: string[]
	links: string[]
	/** Where the facts come from. Not rendered. */
	evidence: EvidenceSource[]
	hidden?: boolean
}

const experienceRecords: Experience[] = [
	{
		key: 'vocalls',
		organization: 'Vocalls (Callminer)',
		start: '2025-02',
		end: null,
		technologies: ['Playwright', 'Locust', 'SQL'],
		links: ['https://callminer.com'],
		evidence: ['cv', 'website'],
	},
	{
		key: 'faktura',
		organization: 'FakturaOnline.cz',
		start: '2023-03',
		end: '2025-03',
		technologies: ['Cypress', 'Percy', 'CircleCI'],
		links: ['https://www.fakturaonline.cz'],
		evidence: ['cv', 'website'],
	},
	{
		key: 'alfa',
		organization: 'Alfa Industries s.r.o.',
		start: '2023-04',
		end: '2026-02',
		technologies: [
			'React',
			'Vite',
			'TypeScript',
			'Styled Components',
			'MUI',
			'Formik',
			'Firebase',
		],
		links: [
			'https://hyper.alphai.cz/',
			'https://magic-diary-ai.web.app',
			'https://ai-content-optimizer.web.app',
		],
		evidence: ['cv', 'website'],
	},
	{
		key: 'matchhype',
		organization: 'Matchhype.com',
		start: '2023-05',
		end: '2024-12',
		technologies: ['React', 'MUI', 'REST API', 'Auth0'],
		links: ['https://matchhype.com'],
		evidence: ['cv', 'website'],
	},
	{
		key: 'iguana',
		organization: 'Iguana Technology',
		start: '2021-12',
		end: '2024-05',
		technologies: ['Playwright', 'GitLab CI/CD', 'Jira'],
		links: ['https://www.campiri.com/cs-cz', 'https://www.dokempu.cz'],
		evidence: ['cv', 'website'],
	},
	{
		key: 'motionlab',
		organization: 'Motionlab.io',
		start: '2021-06',
		end: '2022-07',
		technologies: [
			'Next.js',
			'TypeScript',
			'Razor Pages',
			'JavaScript',
			'jQuery',
			'ExtendScript',
			'GitHub Actions',
		],
		links: ['https://motionlab.io'],
		evidence: ['cv', 'website'],
	},
	{
		key: 'czechinvest',
		organization: 'CzechInvest',
		start: '2007-06',
		end: '2021-03',
		technologies: ['CMS'],
		links: ['https://www.czechinvest.org'],
		evidence: ['website'],
		hidden: true,
	},
	{
		key: 'kasten',
		organization: 'Kasten s.r.o.',
		start: '2018',
		end: '2018',
		technologies: ['CMS'],
		links: [],
		evidence: ['cv', 'website'],
		hidden: true,
	},
	{
		key: 'grada',
		organization: 'Grada',
		start: '2022-02',
		end: '2022-12',
		technologies: ['Adobe InDesign', 'EPUB', 'HTML', 'CSS'],
		links: ['https://www.grada.cz'],
		evidence: ['cv', 'website'],
		hidden: true,
	},
]

/** Newest first: ongoing roles, then by end date, then by start date. */
const byRecency = (a: Experience, b: Experience) =>
	(b.end ?? '9999').localeCompare(a.end ?? '9999') ||
	b.start.localeCompare(a.start)

export const experiences = [...experienceRecords].sort(byRecency)

export const hasHiddenExperiences = experiences.some(
	(experience) => experience.hidden
)

const formatMonth = (value: string) => value.split('-').reverse().join('/')

export const formatPeriod = (
	{start, end}: Pick<Experience, 'start' | 'end'>,
	presentLabel: string
): string => {
	if (start === end) return formatMonth(start)
	return `${formatMonth(start)}–${end ? formatMonth(end) : presentLabel}`
}

export const expertiseAreas = ['quality', 'frontend', 'ai'] as const

export type Technology = {label: string; icon: string}

const tech = (label: string, file: string): Technology => ({
	label,
	icon: `/icons/${file}`,
})

type ToolCategory = {
	/** Translation key suffix: `tools.<key>` */
	key: string
	items: Technology[]
}

/** The verified stack, grouped by purpose. */
export const toolCategories: ToolCategory[] = [
	{
		key: 'automation',
		items: [
			tech('Playwright', 'playwright.svg'),
			tech('Cypress', 'cypress.svg'),
			tech('TestCafe', 'testcafe.svg'),
			tech('Cucumber', 'cucumber.svg'),
			tech('Locust', 'locust.svg'),
		],
	},
	{
		key: 'data',
		items: [
			tech('Postman', 'postman.svg'),
			tech('Insomnia', 'insomnia.svg'),
			tech('SQL', 'sql.svg'),
		],
	},
	{
		key: 'management',
		items: [
			tech('Qase', 'qase.svg'),
			tech('TestRail', 'testrail.svg'),
			tech('Xray', 'xray.png'),
		],
	},
	{
		key: 'monitoring',
		items: [tech('Sentry', 'sentry.svg'), tech('Grafana', 'grafana.svg')],
	},
	{
		key: 'delivery',
		items: [
			tech('GitHub', 'github.svg'),
			tech('GitLab', 'gitlab.svg'),
			tech('GitHub Actions', 'githubactions.svg'),
			tech('CircleCI', 'circleci.svg'),
			tech('Docker', 'docker.svg'),
		],
	},
	{
		key: 'languages',
		items: [
			tech('TypeScript', 'typescript.svg'),
			tech('JavaScript', 'javascript.svg'),
			tech('Python', 'python.svg'),
		],
	},
	{
		key: 'frontend',
		items: [
			tech('React', 'react.svg'),
			tech('Next.js', 'nextjs.svg'),
			tech('Node.js', 'nodejs.svg'),
			tech('Styled Components', 'styledcomponents.svg'),
			tech('SCSS', 'sass.svg'),
		],
	},
	{
		key: 'design',
		items: [
			tech('Figma', 'figma.svg'),
			tech('Adobe CC', 'adobecc.svg'),
			tech('Affinity', 'affinity.svg'),
		],
	},
]

export type Talk = {
	id: string
	kind: 'talk' | 'podcast'
	/** Verified date of the event or episode release */
	date: string
	/** Spoken language */
	language: 'cs' | 'sk'
	url: string
	/** Original title of a podcast episode (not translated) */
	title?: string
	embedUrl?: string
}

export const pyconTalk: Talk = {
	id: 'pycon',
	kind: 'talk',
	date: '2023-09-15',
	language: 'cs',
	url: 'https://cz.pycon.org/2023/program/talks/78/',
}

const podcast = (
	id: string,
	episode: string,
	date: string,
	language: Talk['language'],
	title: string
): Talk => ({
	id,
	kind: 'podcast',
	date,
	language,
	title,
	url: `https://open.spotify.com/episode/${episode}`,
	embedUrl: `https://open.spotify.com/embed/episode/${episode}?utm_source=generator`,
})

export const podcasts: Talk[] = [
	podcast(
		'dev-stories',
		'6jx2qv04B5CrShN91Alhv5',
		'2024-01-24',
		'cs',
		'Dev Stories (#10): Lenka Silná (Motionlab) - Balancování mezi programováním a čtyřmi dětmi'
	),
	podcast(
		'dolezite-je-vydrzat',
		'5UdfhGbyFIfy7dGb8wySLg',
		'2023-09-04',
		'sk',
		'19. Lenka Silná: Dôležité je vydržať'
	),
]

/** The talk and the podcast episodes in one list, newest first. */
export const talkEntries: Talk[] = [pyconTalk, ...podcasts].sort((a, b) =>
	b.date.localeCompare(a.date)
)

export const education = [
	{
		schoolKey: 'education.school.charles',
		fieldKey: 'education.field.arts',
		degreeKey: 'education.degree.bc',
		logo: '/icons/Charles-University-symbol-4.svg',
	},
	{
		schoolKey: 'education.school.hollar',
		fieldKey: 'education.field.graphic',
		degreeKey: 'education.degree.maturita',
		logo: '/icons/hollarka.svg',
	},
]

export const languageCodes = [
	/** `level: null` marks the native language */
	{code: 'cs', level: null, flag: '🇨🇿'},
	{code: 'en', level: 'B2', flag: '🇬🇧'},
	{code: 'es', level: 'A2', flag: '🇪🇸'},
	{code: 'de', level: 'A1', flag: '🇩🇪'},
]

export const courses = [
	{key: 'devops', year: '2025', url: null},
	{key: 'webperf', year: '2023', url: null},
	{key: 'kitner', year: '2021', url: null},
	{key: 'czechitas-web', year: '2021', url: 'https://jaknafrontend.cz'},
	{key: 'czechitas-testing', year: '2021', url: null},
	{key: 'czechitas-auto', year: '2021', url: null},
	{key: 'czechitas-data', year: '2021', url: null},
	{key: 'czechitas-python', year: '2021', url: null},
	{key: 'google-ux', year: '2021', url: null},
	{key: 'google-support', year: '2021', url: null},
	{key: 'rpa', year: '2021', url: null},
	{key: 'czechitas-koderka', year: '2020', url: null},
	{key: 'holky', year: '2020', url: null},
]

export const faqEntries: {id: number; linkHref?: string}[] = [
	{id: 0},
	{id: 1, linkHref: '#tools'},
	{id: 2, linkHref: '#contact'},
	{id: 3},
	{id: 4},
	{id: 5},
]
