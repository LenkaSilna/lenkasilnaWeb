/**
 * Lab performance report for every locale (mobile and desktop).
 * Usage: pnpm lighthouse  (needs a running production server, BASE_URL)
 * INP is a field metric and is not measured; TBT is reported as a lab proxy.
 */
import {execFileSync} from 'node:child_process'
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT = 'reports/lighthouse'
mkdirSync(OUT, {recursive: true})

const rows = []
for (const locale of ['en', 'cs', 'de', 'es']) {
	const path = locale === 'en' ? '/' : `/${locale}/`
	for (const device of ['mobile', 'desktop']) {
		const file = `${OUT}/${locale}-${device}.json`
		execFileSync(
			'pnpm',
			[
				'dlx',
				'lighthouse@12',
				BASE + path,
				...(device === 'desktop' ? ['--preset=desktop'] : []),
				// The browser language must match the page, or `/` would redirect.
				`--chrome-flags=--headless=new --lang=${locale} --accept-lang=${locale}`,
				'--quiet',
				'--output=json',
				`--output-path=${file}`,
			],
			{stdio: 'ignore'}
		)
		const report = JSON.parse(readFileSync(file))
		const score = (id) => Math.round(report.categories[id].score * 100)
		const value = (id) => report.audits[id].numericValue
		rows.push({
			page: path,
			device,
			finalPath: new URL(report.finalDisplayedUrl).pathname,
			performance: score('performance'),
			accessibility: score('accessibility'),
			bestPractices: score('best-practices'),
			seo: score('seo'),
			lcpS: +(value('largest-contentful-paint') / 1000).toFixed(2),
			cls: +value('cumulative-layout-shift').toFixed(3),
			tbtMs: Math.round(value('total-blocking-time')),
		})
	}
}
console.table(rows)
writeFileSync(`${OUT}/summary.json`, JSON.stringify(rows, null, 2))
