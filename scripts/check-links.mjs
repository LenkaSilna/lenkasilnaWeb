/**
 * Checks external links found in the rendered pages.
 * Usage: pnpm check:links  (needs a running server, BASE_URL)
 */
const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
/** Hosts that refuse automated clients; reported, not failed. */
const UNVERIFIABLE = {'www.linkedin.com': [999, 429, 403]}

const links = new Set()
for (const path of ['/', '/cs/', '/de/', '/es/']) {
	const response = await fetch(BASE + path)
	if (!response.ok) throw new Error(`${path}: ${response.status}`)
	const html = await response.text()
	const pattern = /<(?:a|iframe)\b[^>]*?\b(?:href|src)="(https:\/\/[^"]+)"/g
	for (const match of html.matchAll(pattern))
		links.add(match[1].replaceAll('&amp;', '&'))
}

let failed = 0
for (const url of [...links].sort()) {
	let status
	try {
		const response = await fetch(url, {
			signal: AbortSignal.timeout(20_000),
		})
		status = response.status
	} catch (error) {
		status = error.name
	}
	const skipped = UNVERIFIABLE[new URL(url).hostname]?.includes(status)
	const ok = status === 200
	if (!ok && !skipped) failed++
	console.log(ok ? 'OK  ' : skipped ? 'SKIP' : 'FAIL', status, url)
}
console.log(`${links.size} links, ${failed} failed`)
process.exit(failed ? 1 : 0)
