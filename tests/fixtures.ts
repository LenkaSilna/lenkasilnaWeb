import {test as base, expect, type Page} from '@playwright/test'
import en from '../messages/en.json' with {type: 'json'}
import cs from '../messages/cs.json' with {type: 'json'}
import de from '../messages/de.json' with {type: 'json'}
import es from '../messages/es.json' with {type: 'json'}

export const LOCALES = [
	{code: 'en', path: '/', browser: 'en-US', messages: en},
	{code: 'cs', path: '/cs/', browser: 'cs-CZ', messages: cs},
	{code: 'de', path: '/de/', browser: 'de-DE', messages: de},
	{code: 'es', path: '/es/', browser: 'es-ES', messages: es},
] as const

/** Third parties are blocked so results do not depend on their uptime. */
export const test = base.extend<{pageErrors: string[]}>({
	context: async ({context}, use) => {
		await context.route(/(cloud\.umami\.is|open\.spotify\.com)/, (route) =>
			route.fulfill({status: 204, body: ''})
		)
		await use(context)
	},
	pageErrors: [
		async ({page}, use) => {
			const errors: string[] = []
			page.on('pageerror', (error) => errors.push(error.message))
			page.on('console', (message) => {
				if (message.type() === 'error') errors.push(message.text())
			})
			await use(errors)
		},
		{auto: true},
	],
})

/**
 * Buttons work only after React has hydrated. The theme attribute is set in an
 * effect, so its presence shows that event handlers are attached.
 */
export const hydrated = async (page: Page) => {
	await expect(page.locator('html')).toHaveAttribute(
		'data-theme',
		/light|dark/
	)
	// The router may still rewrite the address until it reports ready.
	await page.waitForFunction(
		() =>
			(window as {next?: {router?: {isReady?: boolean}}}).next?.router
				?.isReady
	)
}

export {expect}
