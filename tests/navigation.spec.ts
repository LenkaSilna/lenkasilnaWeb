import type {Page} from '@playwright/test'
import {test, expect, hydrated, LOCALES} from './fixtures'

const ITEMS = [
	['about', 'nav.about'],
	['expertise', 'nav.expertise'],
	['experience', 'nav.experience'],
	['talks', 'nav.talks'],
	['contact', 'nav.contact'],
] as const

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`navigation ${code}`, () => {
		// Without animations a click cannot miss a menu that is still moving.
		test.use({locale: browser, contextOptions: {reducedMotion: 'reduce'}})

		test('every item reaches its section @smoke', async ({
			page,
			isMobile,
		}) => {
			await page.goto(path)
			await hydrated(page)
			const nav = page.getByRole('navigation', {
				name: messages['nav.main'],
			})
			for (const [id, key] of ITEMS) {
				if (isMobile)
					await nav
						.getByRole('button', {name: messages['nav.openMenu']})
						.click()
				await nav
					.getByRole('link', {name: messages[key], exact: true})
					.filter({visible: true})
					.click()
				await expect(page).toHaveURL(new RegExp(`#${id}$`))
				await expect(page.locator(`#${id} h2`).first()).toBeInViewport()
				// The desktop bar hides on scroll down; scrolling up restores it.
				if (!isMobile) {
					await page.evaluate(() =>
						window.scrollTo({top: 0, behavior: 'instant'})
					)
					await expect(nav.getByRole('link').first()).toBeInViewport()
				}
			}
		})
	})
}

test('skip link is first and moves focus to the content', async ({page}) => {
	await page.goto('/')
	await page.keyboard.press('Tab')
	const skip = page.getByRole('link', {name: 'Skip to content'})
	await expect(skip).toBeFocused()
	await expect(skip).toBeInViewport()
	await page.keyboard.press('Enter')
	await expect(page.locator('main')).toBeFocused()
})

test.describe('desktop bar visibility', () => {
	test.use({viewport: {width: 1280, height: 800}, isMobile: false})

	const top = (page: Page) =>
		page
			.getByRole('navigation')
			.evaluate((n) => Math.round(n.getBoundingClientRect().top))
	const scrollDown = async (page: Page) => {
		for (const y of [400, 900, 1500])
			await page.evaluate(
				(to) => window.scrollTo({top: to, behavior: 'instant'}),
				y
			)
	}

	test('hides on scroll after a mouse click', async ({page}) => {
		await page.goto('/')
		await hydrated(page)
		await page.getByRole('button', {name: 'Switch to dark mode'}).click()
		await scrollDown(page)
		await expect.poll(() => top(page)).toBeLessThan(0)
	})

	test('reappears when the mouse reaches the top edge', async ({page}) => {
		await page.goto('/')
		await hydrated(page)
		await page.mouse.move(600, 500)
		await scrollDown(page)
		await expect.poll(() => top(page)).toBeLessThan(0)

		await page.mouse.move(600, 8)
		await expect.poll(() => top(page)).toBe(0)
		// Moving down onto the links keeps it there, so they can be used.
		const link = page
			.getByRole('navigation')
			.getByRole('link', {name: 'Contact'})
			.filter({visible: true})
		await link.hover()
		await expect.poll(() => top(page)).toBe(0)

		await page.mouse.move(600, 500)
		await scrollDown(page)
		await page.evaluate(() => window.scrollBy(0, 200))
		await expect.poll(() => top(page)).toBeLessThan(0)
	})

	test('stays visible while used with the keyboard', async ({page}) => {
		await page.goto('/')
		await hydrated(page)
		await page.keyboard.press('Tab')
		await page.keyboard.press('Tab')
		await scrollDown(page)
		await expect.poll(() => top(page)).toBe(0)
	})
})

test.describe('mobile menu', () => {
	test.use({viewport: {width: 375, height: 800}})

	test('closed menu cannot be reached by keyboard', async ({page}) => {
		await page.goto('/')
		await expect(page.locator('#mobile-menu')).toHaveAttribute('inert', '')
		for (let i = 0; i < 12; i++) {
			await page.keyboard.press('Tab')
			const inside = await page.evaluate(() =>
				Boolean(document.activeElement?.closest('#mobile-menu'))
			)
			expect(inside).toBe(false)
		}
	})

	test('opens, closes with Escape and returns focus', async ({page}) => {
		await page.goto('/')
		await hydrated(page)
		const open = page.locator('button[aria-controls="mobile-menu"]')
		await open.click()
		await expect(open).toHaveAttribute('aria-expanded', 'true')
		await expect(page.locator('#mobile-menu')).not.toHaveAttribute('inert')
		await page.keyboard.press('Escape')
		await expect(open).toBeFocused()
		await expect(open).toHaveAttribute('aria-expanded', 'false')
		const box = await open.boundingBox()
		expect(box!.width).toBeGreaterThanOrEqual(24)
		expect(box!.height).toBeGreaterThanOrEqual(24)
	})
})

test('theme toggle persists', async ({page}) => {
	await page.goto('/')
	await hydrated(page)
	await page.getByRole('button', {name: 'Switch to dark mode'}).click()
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
	await page.reload()
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test.describe('reduced motion', () => {
	test.use({contextOptions: {reducedMotion: 'reduce'}})
	test('disables transitions', async ({page}) => {
		await page.goto('/')
		const duration = await page
			.getByRole('navigation')
			.evaluate((node) => getComputedStyle(node).transitionDuration)
		expect(parseFloat(duration)).toBeLessThan(0.001)
	})
})
