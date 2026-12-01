import type {Page} from '@playwright/test'
import {test, expect, hydrated} from './fixtures'
import {resolvePreferredLocale} from '../src/localization/languageDetection'

const SUPPORTED = ['en', 'cs', 'de', 'es']
const stored = (page: Page) =>
	page.evaluate(() => localStorage.getItem('website-language'))

/** Seeds storage once, before the first document of the test. */
const seed = (page: Page, value: string) =>
	page.addInitScript((v) => {
		if (!sessionStorage.getItem('seeded')) {
			localStorage.setItem('website-language', v)
			sessionStorage.setItem('seeded', '1')
		}
	}, value)

/** Opens the language switcher, which is inside the menu on small screens. */
const switchTo = async (page: Page, label: 'CZ' | 'EN' | 'DE' | 'ES') => {
	await hydrated(page)
	const menu = page.locator('button[aria-controls="mobile-menu"]')
	if (await menu.isVisible()) await menu.click()
	await page
		.getByRole('button', {name: new RegExp(`^${label} `)})
		.filter({visible: true})
		.click()
}

/** Records every document request and any geolocation call. */
const track = (page: Page) => {
	const documents: string[] = []
	const geolocation: string[] = []
	page.on('request', (request) => {
		const url = new URL(request.url())
		if (
			request.resourceType() === 'document' &&
			request.frame() === page.mainFrame()
		)
			documents.push(url.pathname)
		if (/ipapi|geoip|ip-api/.test(url.hostname)) geolocation.push(url.href)
	})
	return {documents, geolocation}
}

test.describe('preference resolution', () => {
	const resolve = (value: string | null, browser: string[]) =>
		resolvePreferredLocale(value, browser, SUPPORTED, 'en')

	test('stored choice wins, including English', () => {
		expect(resolve('en', ['cs-CZ'])).toBe('en')
		expect(resolve('de', ['cs-CZ'])).toBe('de')
	})
	test('browser order decides without a stored choice', () => {
		expect(resolve(null, ['fr-FR', 'es-MX', 'de'])).toBe('es')
		expect(resolve(null, ['CS'])).toBe('cs')
		expect(resolve(null, ['en-GB', 'cs'])).toBe('en')
	})
	test('falls back to English', () => {
		expect(resolve(null, ['fr-FR', 'ja'])).toBe('en')
		expect(resolve(null, [])).toBe('en')
		expect(resolve('esp', ['ja'])).toBe('en')
	})
})

for (const [browser, path] of [
	['cs-CZ', '/cs/'],
	['de-AT', '/de/'],
	['es-MX', '/es/'],
]) {
	test.describe(`browser ${browser}`, () => {
		test.use({locale: browser})
		test(`neutral URL opens ${path} @smoke`, async ({
			page,
			baseURL,
			pageErrors,
		}) => {
			const seen = track(page)
			await page.goto('/?ref=test#contact')
			await expect(page).toHaveURL(`${baseURL}${path}?ref=test#contact`)
			await page.waitForLoadState('load')
			await expect(page.getByRole('heading', {level: 1})).toBeVisible()
			expect(seen.documents).toEqual(['/', path])
			expect(seen.geolocation).toEqual([])
			// Detection alone is not a manual choice.
			expect(await stored(page)).toBeNull()
			expect(pageErrors).toEqual([])
		})
	})
}

for (const browser of ['en-US', 'fr-FR']) {
	test.describe(`browser ${browser}`, () => {
		test.use({locale: browser})
		test('stays in English on the neutral URL @smoke', async ({
			page,
			baseURL,
		}) => {
			const seen = track(page)
			await page.goto('/')
			await page.waitForLoadState('load')
			await expect(page).toHaveURL(`${baseURL}/`)
			await expect(page.locator('html')).toHaveAttribute('lang', 'en')
			await expect(page.getByRole('heading', {level: 1})).toBeVisible()
			expect(seen.documents).toEqual(['/'])
		})
	})
}

test.describe('no flash of the wrong language', () => {
	test.use({locale: 'cs-CZ'})
	test('the neutral document is hidden while redirecting', async ({page}) => {
		// A 204 cancels the navigation, leaving the intermediate state visible
		// to the test.
		await page.route('**/cs/', (route) => route.fulfill({status: 204}))
		const requested = page.waitForRequest('**/cs/')
		await page.goto('/', {waitUntil: 'commit'})
		await requested
		await expect(page.locator('html')).toHaveCSS('visibility', 'hidden')
	})
})

test.describe('explicit localized URL', () => {
	test.use({locale: 'cs-CZ'})
	for (const path of ['/de/', '/es/', '/cs/']) {
		test(`${path} is never redirected`, async ({page, baseURL}) => {
			await seed(page, 'es')
			const seen = track(page)
			await page.goto(path)
			await page.waitForLoadState('load')
			await expect(page.getByRole('heading', {level: 1})).toBeVisible()
			await expect(page).toHaveURL(`${baseURL}${path}`)
			expect(seen.documents).toEqual([path])
			// Visiting does not overwrite the stored manual choice.
			expect(await stored(page)).toBe('es')
		})
	}
})

test.describe('explicit English alias', () => {
	test.use({locale: 'cs-CZ'})
	// Next.js rewrites the address to the canonical `/` without a new request.
	test('/en/ shows English without redirecting', async ({page}) => {
		await seed(page, 'es')
		const seen = track(page)
		await page.goto('/en/')
		await page.waitForLoadState('load')
		await expect(page.getByRole('heading', {level: 1})).toHaveText(
			'Different perspectives. Better products.'
		)
		await expect(page.locator('html')).toHaveAttribute('lang', 'en')
		expect(seen.documents).toEqual(['/en/'])
		expect(await stored(page)).toBe('es')
	})
})

test.describe('stored preference', () => {
	test.use({locale: 'cs-CZ'})
	test('beats the browser language', async ({page, baseURL}) => {
		await seed(page, 'de')
		await page.goto('/')
		await expect(page).toHaveURL(`${baseURL}/de/`)
	})
	test('unsupported value is ignored', async ({page, baseURL}) => {
		await seed(page, 'xx')
		await page.goto('/')
		await expect(page).toHaveURL(`${baseURL}/cs/`)
	})
})

test.describe('manual switch', () => {
	test.use({locale: 'cs-CZ'})
	test('English is stored and survives reload and revisit @smoke', async ({
		page,
		baseURL,
		pageErrors,
	}) => {
		await page.goto('/')
		await expect(page).toHaveURL(`${baseURL}/cs/`)
		await switchTo(page, 'EN')
		await expect(page).toHaveURL(`${baseURL}/`)
		await expect(page.locator('html')).toHaveAttribute('lang', 'en')
		expect(await stored(page)).toBe('en')

		for (const visit of [() => page.reload(), () => page.goto('/')]) {
			await visit()
			await expect(page.getByRole('heading', {level: 1})).toHaveText(
				'Different perspectives. Better products.'
			)
			await expect(page).toHaveURL(`${baseURL}/`)
		}
		expect(pageErrors).toEqual([])
	})

	for (const [label, code] of [
		['DE', 'de'],
		['ES', 'es'],
		['CZ', 'cs'],
	] as const) {
		test(`${label} persists`, async ({page, baseURL}) => {
			await seed(page, 'en')
			await page.goto('/')
			await switchTo(page, label)
			await expect(page).toHaveURL(`${baseURL}/${code}/`)
			await expect(page.locator('html')).toHaveAttribute('lang', code)
			expect(await stored(page)).toBe(code)
			await page.reload()
			await expect(page.locator('html')).toHaveAttribute('lang', code)
			await page.goto('/')
			await expect(page).toHaveURL(`${baseURL}/${code}/`)
		})
	}

	test('keeps the current anchor', async ({page, baseURL}) => {
		await page.goto('/cs/#education')
		await switchTo(page, 'DE')
		await expect(page).toHaveURL(`${baseURL}/de/#education`)
	})

	test('works when storage is unavailable', async ({
		page,
		baseURL,
		pageErrors,
	}) => {
		await page.addInitScript(() => {
			for (const method of ['getItem', 'setItem'] as const) {
				const original = Storage.prototype[method] as (
					...args: string[]
				) => string | null
				Storage.prototype[method] = function (
					this: Storage,
					...args: string[]
				) {
					if (args[0] === 'website-language')
						throw new Error('blocked')
					return original.apply(this, args) as never
				}
			}
		})
		await page.goto('/de/')
		await switchTo(page, 'ES')
		await expect(page).toHaveURL(`${baseURL}/es/`)
		expect(pageErrors).toEqual([])
	})
})
