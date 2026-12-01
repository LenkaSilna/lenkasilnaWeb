import {test, expect, LOCALES} from './fixtures'

const SITE = 'https://www.lenkasilna.cz'
const ALTERNATES = [
	['en', `${SITE}/`],
	['cs', `${SITE}/cs/`],
	['de', `${SITE}/de/`],
	['es', `${SITE}/es/`],
	['x-default', `${SITE}/`],
]

test.describe('server-rendered HTML without JavaScript', () => {
	test.use({javaScriptEnabled: false, locale: 'cs-CZ'})

	for (const {code, path, messages} of LOCALES) {
		test(`${code}: metadata, content and structured data`, async ({
			page,
			request,
		}) => {
			await page.goto(path)
			await expect(page.locator('html')).toHaveAttribute('lang', code)
			await expect(page.getByRole('heading', {level: 1})).toHaveText(
				messages['hero.title']
			)
			await expect(page.locator('#about')).toContainText(
				messages['about.p1']
			)

			const url = code === 'en' ? `${SITE}/` : `${SITE}/${code}/`
			const meta = (selector: string) => page.locator(`head ${selector}`)
			await expect(meta('link[rel="canonical"]')).toHaveCount(1)
			await expect(meta('link[rel="canonical"]')).toHaveAttribute(
				'href',
				url
			)
			await expect(meta('meta[property="og:url"]')).toHaveAttribute(
				'content',
				url
			)
			await expect(meta('meta[name="robots"]')).toHaveAttribute(
				'content',
				/^index, follow/
			)
			const alternates = await meta(
				'link[rel="alternate"][hreflang]'
			).evaluateAll((nodes) =>
				nodes.map((n) => [
					n.getAttribute('hreflang'),
					n.getAttribute('href'),
				])
			)
			expect(alternates).toEqual(ALTERNATES)
			expect(await page.title()).toContain('Lenka Silná')

			const image = await meta('meta[property="og:image"]').getAttribute(
				'content'
			)
			expect(image).toContain(`${SITE}/images/`)
			const file = await request.get(new URL(image!).pathname)
			expect(file.headers()['content-type']).toContain('image/jpeg')

			const raw = await page
				.locator('script[type="application/ld+json"]')
				.textContent()
			const data = JSON.parse(raw!)
			expect(data['@context']).toBe('https://schema.org')
			expect(data['@type']).toBe('ProfilePage')
			expect(data.url).toBe(url)
			expect(data.inLanguage).toBe(code)
			expect(data.mainEntity['@type']).toBe('Person')
			expect(data.mainEntity.name).toBe('Lenka Silná')
			expect(data.mainEntity.knowsLanguage).toContain('cs')
			expect(data.mainEntity.jobTitle).toBe(messages['hero.role'])
			expect(raw).not.toMatch(/"offers"|"price"|"Service"/i)

			// Structured data may only claim what the page shows.
			const body = await page.locator('main').textContent()
			for (const item of data.mainEntity.knowsAbout)
				expect(body).toContain(item)
			for (const school of data.mainEntity.alumniOf)
				expect(body).toContain(school.name)
			for (const link of data.mainEntity.sameAs)
				await expect(
					page.locator(`a[href^="${link}"]`).first()
				).toBeAttached()
		})
	}
})

test('titles and descriptions differ per language', async ({request}) => {
	const found = await Promise.all(
		LOCALES.map(async ({path}) => {
			const html = await (await request.get(path)).text()
			return [
				html.match(/<title[^>]*>(.*?)<\/title>/)![1],
				html.match(/name="description" content="([^"]*)"/)![1],
			]
		})
	)
	expect(new Set(found.map((f) => f[0])).size).toBe(LOCALES.length)
	expect(new Set(found.map((f) => f[1])).size).toBe(LOCALES.length)
})

test('sitemap lists exactly the canonical URLs, all returning 200', async ({
	request,
}) => {
	const xml = await (await request.get('/sitemap.xml')).text()
	const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
	expect(urls).toEqual(ALTERNATES.slice(0, 4).map(([, url]) => url))
	for (const url of urls) {
		const response = await request.get(new URL(url).pathname, {
			maxRedirects: 0,
		})
		expect(response.status()).toBe(200)
	}
})

test('robots.txt allows crawling and names the sitemap', async ({request}) => {
	const text = await (await request.get('/robots.txt')).text()
	expect(text).not.toMatch(/^Disallow: \/\s*$/m)
	expect(text).toContain(`Sitemap: ${SITE}/sitemap.xml`)
})

test('llms.txt follows the personal positioning', async ({request}) => {
	const text = await (await request.get('/llms.txt')).text()
	expect(text).toContain('Independent Software Quality Engineer')
	expect(text).toContain('https://sw-tester.cz/')
	// The freelance block is the owner's own wording; prices stay unpublished.
	expect(text).not.toMatch(/pricing|price list|\d\s?(€|CZK|EUR)/i)
	expect(text).toContain('Czech (native)')
	expect(text).toContain('https://github.com/LenkaSilna')
})

for (const {code, path, messages} of LOCALES) {
	test(`markdown version of ${code}`, async ({request}) => {
		const response = await request.get(path, {
			headers: {Accept: 'text/markdown'},
		})
		expect(response.headers()['content-type']).toContain('text/markdown')
		const text = await response.text()
		for (const key of [
			'hero.title',
			'about.p1',
			'journey.title',
			'talks.title',
			'education.title',
			'faq.q5',
			'services.cta',
		] as const)
			expect(text).toContain(messages[key])
		expect(text).not.toContain(messages['lab.title'])
		expect(text).not.toContain('undefined')
		// FAQ answers keep their links, so none ends mid-sentence.
		for (const [key, anchor] of [
			['faq.a1.link', '#tools'],
			['faq.a2.link', '#contact'],
		] as const)
			expect(text).toMatch(
				new RegExp(
					`\\[${messages[key].replace('.', '\\.')}\\]\\(\\S+${anchor}\\)`
				)
			)
		expect(text).toContain(
			`${messages['languages.cs']}: ${messages['languages.native']}`
		)
		expect(text).toContain('https://github.com/LenkaSilna')
	})
}

test('markdown negotiation leaves other URLs alone', async ({request}) => {
	const headers = {Accept: 'text/markdown'}
	for (const [path, type] of [
		['/robots.txt', 'text/plain'],
		['/sitemap.xml', 'xml'],
		['/images/favicon.svg', 'image/svg'],
	]) {
		const response = await request.get(path, {headers})
		expect(response.headers()['content-type']).toContain(type)
	}
	const missing = await request.get('/does-not-exist/', {headers})
	expect(missing.status()).toBe(404)
})
