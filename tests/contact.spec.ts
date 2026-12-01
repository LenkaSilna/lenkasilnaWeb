import type {Page} from '@playwright/test'
import {test, expect, hydrated, LOCALES} from './fixtures'
import {BOOKING_URL, CONTACT_FORM_ENABLED} from '../src/data/site'

const FORM_OFF = 'The form is switched off in src/data/site.ts'

for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`closing section ${code}`, () => {
		test.use({locale: browser})

		test('invites to a call first, LinkedIn second @smoke', async ({
			page,
		}) => {
			await page.goto(`${path}#contact`)
			const section = page.locator('#contact')
			await expect(section.getByRole('heading', {level: 2})).toHaveText(
				messages['contact.heading']
			)
			await expect(section).toContainText(messages['contact.tagline'])
			await expect(section).toContainText(messages['contact.intro'])

			const links = section.getByRole('link')
			await expect(links).toHaveCount(2)
			await expect(links.first()).toHaveAttribute('href', BOOKING_URL)
			await expect(links.first()).toContainText(
				messages['contact.booking']
			)
			await expect(links.last()).toContainText('LinkedIn')
			await expect(links.first()).toHaveAccessibleDescription(
				messages['contact.bookingNote']
			)
			await expect(
				section.getByText(messages['contact.bookingNote'])
			).toBeVisible()
			const [primary, secondary] = await links.evaluateAll((nodes) =>
				nodes.map((n) => getComputedStyle(n).backgroundColor)
			)
			expect(primary).not.toBe(secondary)
			for (const link of await links.all())
				expect(
					(await link.boundingBox())!.height
				).toBeGreaterThanOrEqual(48)
		})

		test('the form follows the configuration', async ({page}) => {
			await page.goto(path)
			await expect(page.locator('#contact form')).toHaveCount(
				CONTACT_FORM_ENABLED ? 1 : 0
			)
		})
	})
}

/** The mail API is always mocked in the browser: nothing is ever sent. */
for (const {code, path, browser, messages} of LOCALES) {
	test.describe(`contact form ${code}`, () => {
		test.skip(!CONTACT_FORM_ENABLED, FORM_OFF)
		test.use({locale: browser})

		const fillAndSend = async (page: Page) => {
			await hydrated(page)
			const form = page.locator('#contact form')
			await form.locator('#contact-email').fill('a@example.com')
			await form.locator('#contact-message').fill('Hello there')
			await form.getByLabel(messages['contact.consent']).check()
			await form
				.getByRole('button', {name: messages['contact.submit']})
				.click()
		}

		test('sends the payload and confirms @smoke', async ({page}) => {
			let payload: unknown
			await page.route('**/api/contact/', async (route) => {
				payload = route.request().postDataJSON()
				await route.fulfill({status: 200, json: {ok: true}})
			})
			await page.goto(`${path}#contact`)
			await fillAndSend(page)
			await expect(page.getByRole('status')).toHaveText(
				messages['contact.success']
			)
			expect(payload).toEqual({
				name: '',
				email: 'a@example.com',
				message: 'Hello there',
				consent: true,
				honeypot: '',
			})
		})

		test('reports a server error', async ({page}) => {
			await page.route('**/api/contact/', (route) =>
				route.fulfill({status: 500, json: {error: 'x'}})
			)
			await page.goto(`${path}#contact`)
			await fillAndSend(page)
			await expect(page.locator('form').getByRole('alert')).toHaveText(
				messages['contact.error']
			)
		})
	})
}

test('does not submit without consent', async ({page}) => {
	test.skip(!CONTACT_FORM_ENABLED, FORM_OFF)
	let calls = 0
	await page.route('**/api/contact/', (route) => {
		calls++
		return route.fulfill({status: 200, json: {ok: true}})
	})
	await page.goto('/#contact')
	await hydrated(page)
	await page.locator('#contact-email').fill('a@example.com')
	await page.locator('#contact-message').fill('Hello there')
	await page.getByRole('button', {name: 'Send message'}).click()
	await expect(page.getByRole('checkbox')).toBeFocused()
	expect(calls).toBe(0)
})

test('a too short message is stopped in the browser', async ({page}) => {
	test.skip(!CONTACT_FORM_ENABLED, FORM_OFF)
	let calls = 0
	await page.route('**/api/contact/', (route) => {
		calls++
		return route.fulfill({status: 200, json: {ok: true}})
	})
	await page.goto('/#contact')
	await hydrated(page)
	await page.locator('#contact-email').fill('a@example.com')
	await page.locator('#contact-message').pressSequentially('Hi')
	await page.getByRole('checkbox').check()
	await page.getByRole('button', {name: 'Send message'}).click()
	await expect(page.locator('#contact-message:invalid')).toBeFocused()
	expect(calls).toBe(0)
})

test.describe('contact API validation', () => {
	// Each request uses its own address to stay clear of the rate limit.
	const from = (ip: string) => ({'x-forwarded-for': ip})

	// Both requests are invalid on purpose, so nothing could ever be sent.
	test('rejected input does not use up the rate limit', async ({
		request,
	}, info) => {
		for (let attempt = 0; attempt < 2; attempt++) {
			const response = await request.post('/api/contact/', {
				headers: from(`${info.project.name} retry`),
				data: {email: 'x', message: 'Hi', consent: true, honeypot: ''},
			})
			expect(response.status()).toBe(400)
		}
	})

	test('rejects other methods', async ({request}) => {
		const response = await request.get('/api/contact/')
		expect(response.status()).toBe(405)
	})

	for (const [name, data] of Object.entries({
		'invalid address': {email: 'x', message: 'Hello there'},
		'short message': {email: 'a@example.com', message: 'Hi'},
		'filled honeypot': {
			email: 'a@example.com',
			message: 'Hello there',
			honeypot: 'bot',
		},
		'missing consent': {
			email: 'a@example.com',
			message: 'Hello there',
			consent: false,
		},
	})) {
		test(`rejects ${name}`, async ({request}, info) => {
			const response = await request.post('/api/contact/', {
				headers: from(`${info.project.name} ${name}`),
				data: {consent: true, honeypot: '', ...data},
			})
			expect(response.status()).toBe(400)
		})
	}
})
