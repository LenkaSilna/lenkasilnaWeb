import {test, expect, hydrated, LOCALES} from './fixtures'
import {BOOKING_URL} from '../src/data/site'

const SECTIONS = [
	'top',
	'about',
	'expertise',
	'experience',
	'talks',
	'education',
	'faq',
	'help',
	'contact',
]
/** Anchors published before the redesign must keep working. */
const LEGACY_ANCHORS = [
	'about',
	'help',
	'experience',
	'skills',
	'courses',
	'languages',
	'education',
	'podcast',
	'speaking',
	'faq',
	'contact',
]

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`homepage ${code}`, () => {
		test.use({locale: browser})

		test('renders hero, sections in order and no raw keys @smoke', async ({
			page,
			pageErrors,
		}) => {
			await page.goto(path)
			await expect(page.locator('html')).toHaveAttribute('lang', code)
			await expect(page.getByRole('heading', {level: 1})).toHaveCount(1)
			await expect(page.getByRole('heading', {level: 1})).toHaveText(
				messages['hero.title']
			)
			await expect(
				page.locator('#top').getByText(messages['hero.role'])
			).toBeInViewport()

			const order = await page
				.locator('main > section[id]')
				.evaluateAll((nodes) => nodes.map((node) => node.id))
			expect(order).toEqual(SECTIONS)

			for (const id of LEGACY_ANCHORS)
				await expect(page.locator(`[id="${id}"]`)).toHaveCount(1)

			const duplicates = await page
				.locator('[id]')
				.evaluateAll((nodes) =>
					nodes
						.map((node) => node.id)
						.filter((id, i, all) => id && all.indexOf(id) !== i)
				)
			expect(duplicates).toEqual([])

			await expect(page.locator('body')).not.toContainText(
				/\b(nav|hero|about|expertise|journey|experience|talks|faq|contact|course|footer|services|education)\.[a-z][a-zA-Z0-9-]+\b(?!\.)/
			)
			expect(pageErrors).toEqual([])
		})

		test('hero CTAs lead to experience and contact @smoke', async ({
			page,
		}) => {
			await page.goto(path)
			await hydrated(page)
			const hero = page.locator('#top')
			await hero
				.getByRole('link', {name: messages['hero.cta.work']})
				.click()
			await expect(page).toHaveURL(new RegExp('#experience$'))
			await expect(page.locator('#experience-title')).toBeInViewport()

			await page.goto(path)
			await hydrated(page)
			await hero
				.getByRole('link', {name: messages['hero.cta.contact']})
				.click()
			await expect(page).toHaveURL(new RegExp('#contact$'))
			await expect(page.locator('#contact-title')).toBeInViewport()
		})

		test('SW Tester CTA points to the matching language', async ({
			page,
		}) => {
			await page.goto(path)
			const cta = page
				.locator('#help')
				.getByRole('link', {name: messages['services.cta']})
			await expect(cta).toHaveAttribute(
				'href',
				code === 'en'
					? 'https://sw-tester.cz/'
					: `https://sw-tester.cz/${code}/`
			)
		})

		for (const width of [320, 375, 768, 1440]) {
			test(`no horizontal scroll at ${width}px`, async ({page}) => {
				await page.setViewportSize({width, height: 800})
				await page.goto(path)
				await hydrated(page)
				await page
					.getByRole('button', {name: messages['experience.showAll']})
					.click()
				const overflow = await page.evaluate(
					() =>
						document.documentElement.scrollWidth -
						document.documentElement.clientWidth
				)
				expect(overflow).toBeLessThanOrEqual(0)
				// The sticky bar must not wrap or push controls off screen.
				const nav = page.getByRole('navigation', {
					name: messages['nav.main'],
				})
				const box = await nav.boundingBox()
				expect(box!.height).toBeLessThanOrEqual(58)
				for (const control of await nav.locator('a, button').all()) {
					if (!(await control.isVisible())) continue
					if (await control.evaluate((n) => !!n.closest('[inert]')))
						continue
					const rect = await control.boundingBox()
					expect(rect!.x).toBeGreaterThanOrEqual(0)
					expect(rect!.x + rect!.width).toBeLessThanOrEqual(width + 1)
					expect(rect!.height).toBeLessThanOrEqual(40)
				}
			})
		}
	})
}

test('career can be expanded and is ordered newest first', async ({page}) => {
	await page.goto('/')
	await hydrated(page)
	const list = page.locator('#experience-list > li')
	await expect(list).toHaveCount(6)
	await expect(list.first()).toContainText('02/2025–present')
	const toggle = page.getByRole('button', {name: 'Show full career'})
	await expect(toggle).toHaveAttribute('aria-expanded', 'false')
	await toggle.click()
	await expect(list).toHaveCount(9)
	const ends = (await list.locator('[data-period]').allTextContents()).map(
		(period) => {
			const last = period.split('–').pop()!
			if (last === 'present') return '9999'
			return last.split('/').reverse().join('-')
		}
	)
	expect(ends).toEqual([...ends].sort().reverse())
})

test('only the current role starts expanded; the rest open on demand', async ({
	page,
}) => {
	await page.goto('/')
	const details = page.locator('#experience details')
	await expect(details).toHaveCount(6)
	await expect(page.locator('#experience details[open]')).toHaveCount(1)
	await expect(details.first()).toHaveAttribute('open', '')
	// Collapsed content is still part of the HTML.
	await expect(page.locator('#experience')).toContainText('Auth0')
	const summary = page.getByLabel(
		'Contribution and technologies – Matchhype.com'
	)
	await summary.focus()
	await page.keyboard.press('Enter')
	await expect(page.getByRole('link', {name: /matchhype\.com/})).toBeVisible()
})

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`courses ${code}`, () => {
		test.use({locale: browser})

		test('three are shown, all can be opened', async ({page}) => {
			await page.goto(path)
			const items = page.locator('#education li:has(> span + *):visible')
			const courses = page
				.locator('#courses ~ ul li, #courses ~ details li')
				.filter({visible: true})
			await expect(items.first()).toBeVisible()
			await expect(courses).toHaveCount(3)
			await page
				.locator('#education summary', {
					hasText: messages['courses.more'],
				})
				.click()
			await expect(courses).toHaveCount(13)
		})
	})
}

test('FAQ opens with the keyboard and its links resolve', async ({page}) => {
	await page.goto('/')
	const question = page.locator('summary', {
		hasText: 'Are you open to new professional',
	})
	await question.focus()
	await page.keyboard.press('Enter')
	await page.getByRole('link', {name: 'Get in touch.'}).click()
	await expect(page).toHaveURL(/#contact$/)
})

test('Personal Lab stays unpublished', async ({page}) => {
	await page.goto('/')
	await expect(page.locator('#lab')).toHaveCount(0)
	await expect(page.locator('a[href*="#lab"]')).toHaveCount(0)
	await expect(page.locator('body')).not.toContainText(
		/Personal Lab|ToneSync|Business Hub/
	)
})

test('no public pricing', async ({page}) => {
	for (const {path} of LOCALES) {
		await page.goto(path)
		await expect(page.locator('main')).not.toContainText(
			/\d\s?(€|Kč|CZK|EUR)|price list|ceník/i
		)
	}
})

test('unknown URL returns 404', async ({page}) => {
	const response = await page.goto('/does-not-exist/')
	expect(response?.status()).toBe(404)
})

for (const [from, to] of [
	['/contact', '/#contact'],
	['/now', '/'],
	['/cs/contact/', '/cs/#contact'],
]) {
	test(`legacy URL ${from} redirects`, async ({page, baseURL}) => {
		await page.goto(from)
		await expect(page).toHaveURL(`${baseURL}${to}`)
	})
}

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`contact links ${code}`, () => {
		test.use({locale: browser})

		test('call and LinkedIn buttons; GitHub only in the footer', async ({
			page,
		}) => {
			await page.goto(path)
			const link = page
				.locator('#contact')
				.getByRole('link', {name: 'LinkedIn'})
			await expect(link.locator('svg')).toHaveCount(1)
			await expect(link).toHaveCSS('text-decoration-line', 'none')
			await expect(
				page.locator('#contact a[href*="github.com"]')
			).toHaveCount(0)
			await expect(
				page.locator('footer').getByRole('link', {name: 'GitHub'})
			).toHaveAttribute('href', 'https://github.com/LenkaSilna')
			const call = page.getByRole('link', {
				name: messages['contact.booking'],
			})
			await expect(call).toHaveAttribute('href', BOOKING_URL)
			await expect(call).toHaveAttribute('target', '_blank')
			await expect(
				page.locator('#languages + ul li').first()
			).toContainText(messages['languages.native'])
		})
	})
}

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`blog link ${code}`, () => {
		test.use({locale: browser})

		test('opens the blog in a new tab', async ({page}) => {
			await page.goto(path)
			const link = page
				.locator('#talks')
				.getByRole('link', {name: messages['talks.articles.link']})
			await expect(link).toHaveAttribute('target', '_blank')
			await expect(link).toHaveAttribute('rel', /noopener/)
			await expect(link).toHaveAttribute(
				'href',
				code === 'en'
					? 'https://sw-tester.cz/blog'
					: `https://sw-tester.cz/${code}/blog`
			)
		})
	})
}

test('CV download is available', async ({page, request}) => {
	await page.goto('/')
	const link = page.getByRole('link', {name: /Download CV/})
	const response = await request.get((await link.getAttribute('href'))!)
	expect(response.status()).toBe(200)
	expect(response.headers()['content-type']).toContain('pdf')
})

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`talks ${code}`, () => {
		test.use({locale: browser})

		test('talks, podcasts and articles share one layout', async ({
			page,
		}) => {
			await page.goto(path)
			const entries = page.locator('#talks ol > li')
			await expect(entries).toHaveCount(4)
			await expect(entries.locator('h3 a[target="_blank"]')).toHaveCount(
				4
			)
			await expect(entries.last()).toContainText(
				messages['talks.publication']
			)
			// Newest first.
			const dates = await entries
				.locator('time')
				.evaluateAll((nodes) =>
					nodes.map((n) => n.getAttribute('datetime')!)
				)
			expect(dates).toEqual([...dates].sort().reverse())
		})
	})
}

test('the Czech name of the quality area', async ({page}) => {
	await page.goto('/cs/')
	await expect(page.locator('#expertise-quality')).toHaveText(
		'Kvalita softwaru a automatizace'
	)
})
