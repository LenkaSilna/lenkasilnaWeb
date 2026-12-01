import AxeBuilder from '@axe-core/playwright'
import {test, expect, hydrated, LOCALES} from './fixtures'

for (const {code, path, browser} of LOCALES) {
	for (const theme of ['light', 'dark'] as const) {
		test.describe(`accessibility ${code} ${theme}`, () => {
			test.use({
				locale: browser,
				contextOptions: {reducedMotion: 'reduce'},
			})

			test('has no axe WCAG A/AA violations', async ({page}, info) => {
				await page.addInitScript(
					(value) => localStorage.setItem('theme', value),
					theme
				)
				await page.goto(path)
				await expect(page.locator('html')).toHaveAttribute(
					'data-theme',
					theme
				)
				await hydrated(page)
				// Check collapsed content too.
				await page
					.locator('button[aria-controls="experience-list"]')
					.click()
				await page
					.locator('details')
					.evaluateAll((nodes) =>
						nodes.forEach((n) => n.setAttribute('open', ''))
					)

				const result = await new AxeBuilder({page})
					.withTags([
						'wcag2a',
						'wcag2aa',
						'wcag21a',
						'wcag21aa',
						'wcag22aa',
					])
					// Third-party player content is outside our control.
					.exclude('iframe')
					.analyze()
				await info.attach('axe.json', {
					body: JSON.stringify(result.violations, null, 2),
					contentType: 'application/json',
				})
				expect(
					result.violations.map((v) => ({
						id: v.id,
						nodes: v.nodes.map((n) => n.target.join(' ')),
					}))
				).toEqual([])
			})
		})
	}
}

test('page works when browser storage is blocked', async ({
	page,
	pageErrors,
}) => {
	await page.addInitScript(() => {
		for (const method of ['getItem', 'setItem'] as const)
			Storage.prototype[method] = () => {
				throw new DOMException('blocked', 'SecurityError')
			}
	})
	await page.goto('/de/')
	await hydrated(page)
	await expect(page.getByRole('heading', {level: 1})).toBeVisible()
	await page.locator('button[aria-label*="Modus"]').click()
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
	expect(pageErrors.filter((e) => /blocked|SecurityError/.test(e))).toEqual(
		[]
	)
})

test('podcast players have accessible titles', async ({page}) => {
	await page.goto('/')
	const frames = page.locator('iframe')
	await expect(frames).toHaveCount(2)
	for (const frame of await frames.all())
		await expect(frame).toHaveAttribute('title', /Lenka Silná/)
})
