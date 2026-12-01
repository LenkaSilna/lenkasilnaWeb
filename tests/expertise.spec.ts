import {test, expect, LOCALES} from './fixtures'
import {experiences, toolCategories} from '../src/components/home/homeData'

/** Verified stack. AI assistants are deliberately not part of it. */
const STACK = [
	'Playwright',
	'Cypress',
	'TestCafe',
	'Cucumber',
	'Locust',
	'Python',
	'SQL',
	'GitHub',
	'GitLab',
	'GitHub Actions',
	'CircleCI',
	'Docker',
	'Postman',
	'Insomnia',
	'Qase',
	'TestRail',
	'Xray',
	'Sentry',
	'Grafana',
	'React',
	'Next.js',
	'TypeScript',
	'JavaScript',
	'Styled Components',
	'SCSS',
	'Node.js',
	'Figma',
	'Adobe CC',
	'Affinity',
]
const REMOVED = /Claude Code|ChatGPT|Cursor/
const AREAS = ['quality', 'frontend', 'ai'] as const

test('the verified stack is listed exactly once', () => {
	const listed = toolCategories.flatMap((c) => c.items.map((i) => i.label))
	expect([...listed].sort()).toEqual([...STACK].sort())
})

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`expertise ${code}`, () => {
		test.use({locale: browser})

		test('three equal editorial areas without cards or CTAs @smoke', async ({
			page,
		}) => {
			await page.goto(path)
			const areas = page.locator('#expertise article')
			await expect(areas.locator('h3')).toHaveText(
				AREAS.map((a) => messages[`expertise.${a}.title`])
			)
			await expect(page.locator('#expertise')).toContainText(
				messages['expertise.intro']
			)
			await expect(areas.locator('a, button, ul')).toHaveCount(0)

			const styles = await areas.evaluateAll((nodes) =>
				nodes.map((n) => {
					const s = getComputedStyle(n)
					const h = getComputedStyle(n.querySelector('h3')!)
					return [
						s.borderTopWidth,
						s.borderLeftWidth,
						s.backgroundColor,
						h.fontSize,
					].join(' ')
				})
			)
			expect(new Set(styles).size).toBe(1)
			expect(styles[0]).toContain('0px 0px rgba(0, 0, 0, 0)')

			for (const text of await areas.allInnerTexts())
				expect(text.length).toBeLessThan(360)
		})

		test('the full stack is always visible @smoke', async ({page}) => {
			await page.goto(path)
			await expect(page.locator('#expertise details')).toHaveCount(0)
			const list = page.locator('#expertise dl')
			await expect(list).toBeVisible()
			await expect(list.locator('li')).toHaveCount(STACK.length)
		})

		test('every tool has a loaded icon', async ({page}) => {
			await page.goto(path)
			for (const row of await page.locator('#expertise dd').all())
				await row.scrollIntoViewIfNeeded()
			const icons = page.locator('#expertise dd img')
			await expect(icons).toHaveCount(STACK.length)
			await expect
				.poll(() =>
					icons.evaluateAll(
						(nodes) =>
							nodes.filter(
								(n) => !(n as HTMLImageElement).naturalWidth
							).length
					)
				)
				.toBe(0)
		})

		test('AI work and own experiments are told apart', async ({page}) => {
			await page.goto(path)
			const paragraphs = page
				.getByRole('article', {name: messages['expertise.ai.title']})
				.locator('p')
			await expect(paragraphs).toHaveCount(2)
			await expect(paragraphs.first()).toContainText(
				messages['expertise.professionalExperience']
			)
			await expect(paragraphs.first()).toContainText('RAG')
			await expect(paragraphs.first()).not.toContainText('n8n')
			await expect(paragraphs.last()).toContainText(
				messages['expertise.ownExploration']
			)
			await expect(paragraphs.last()).toContainText('n8n')
		})

		test('removed AI tools appear nowhere', async ({page, request}) => {
			await page.goto(path)
			expect(await page.content()).not.toMatch(REMOVED)
			const markdown = await request.get(path, {
				headers: {Accept: 'text/markdown'},
			})
			expect(await markdown.text()).not.toMatch(REMOVED)
			const llms = await request.get('/llms.txt')
			expect(await llms.text()).not.toMatch(REMOVED)
		})

		test('client names stay in the professional journey', async ({
			page,
		}) => {
			await page.goto(path)
			const text = await page.locator('#expertise').textContent()
			for (const {organization} of experiences)
				expect(text).not.toContain(organization.split(' ')[0])
		})

		test('FAQ link leads to Technology & Tools', async ({page}) => {
			await page.goto(path)
			await page.locator('summary', {hasText: messages['faq.q1']}).click()
			await page
				.getByRole('link', {name: messages['faq.a1.link']})
				.click()
			await expect(page).toHaveURL(/#tools$/)
			await expect(page.locator('#tools')).toBeInViewport()
		})
	})
}
