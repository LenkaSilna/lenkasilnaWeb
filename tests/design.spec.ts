import {test, expect, LOCALES} from './fixtures'

const running = () =>
	document
		.getAnimations()
		.filter(
			(a) =>
				a.playState === 'running' &&
				(a.effect as KeyframeEffect).target?.closest('#top')
		).length

test('headline is fully visible from the first paint', async ({page}) => {
	await page.goto('/', {waitUntil: 'commit'})
	const heading = page.getByRole('heading', {level: 1})
	await expect(heading).toBeVisible()
	await expect(heading).toHaveCSS('opacity', '1')
	await expect(heading).toHaveCSS('animation-name', 'none')
})

test.describe('motion', () => {
	test('only the decorative motif animates, once', async ({page}) => {
		await page.goto('/')
		await expect.poll(() => page.evaluate(running)).toBe(0)
		const infinite = await page.evaluate(() =>
			document
				.getAnimations()
				.some((a) => a.effect?.getTiming().iterations === Infinity)
		)
		expect(infinite).toBe(false)
	})

	test.describe('reduced', () => {
		test.use({contextOptions: {reducedMotion: 'reduce'}})
		test('motif does not animate at all', async ({page}) => {
			await page.goto('/')
			for (const layer of await page.locator('#top svg g').all())
				await expect(layer).toHaveCSS('animation-name', 'none')
		})
	})
})

for (const {code, path, browser} of LOCALES) {
	test.describe(`editorial concept ${code}`, () => {
		test.use({locale: browser})

		test('sections are numbered without changing their names', async ({
			page,
		}) => {
			await page.goto(path)
			for (const [id, number] of [
				['about', '01'],
				['expertise', '02'],
				['experience', '03'],
				['talks', '04'],
				['education', '05'],
				['faq', '06'],
				['contact', '07'],
			]) {
				const marker = page.locator(`#${id} p > span[aria-hidden]`)
				await expect(marker.first()).toHaveText(number)
			}
		})

		test('motif never covers the hero text', async ({page}) => {
			for (const width of [320, 768, 1280]) {
				await page.setViewportSize({width, height: 800})
				await page.goto(path)
				const overlaps = await page.evaluate(() => {
					const motif = document
						.querySelector('#top svg')!
						.getBoundingClientRect()
					return [
						...document.querySelectorAll(
							'#top h1 span, #top p, #top a'
						),
					]
						.filter((node) => {
							const range = document.createRange()
							range.selectNodeContents(node)
							return [...range.getClientRects()].some(
								(r) =>
									r.left < motif.right &&
									r.right > motif.left &&
									r.top < motif.bottom &&
									r.bottom > motif.top
							)
						})
						.map((node) => node.textContent)
				})
				expect(overlaps).toEqual([])
			}
		})
	})
}
