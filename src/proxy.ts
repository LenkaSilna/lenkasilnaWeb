import {NextResponse} from 'next/server'
import type {NextRequest} from 'next/server'

export function proxy(request: NextRequest) {
	const {pathname, locale} = request.nextUrl
	const accept = request.headers.get('accept') ?? ''
	// The homepage is the only page. Everything else (files, 404s, API routes)
	// must keep its own response. `pathname` has the locale prefix stripped.
	if (!accept.includes('text/markdown') || pathname !== '/')
		return NextResponse.next()

	const headers = new Headers(request.headers)
	headers.set('x-md-locale', locale || 'en')
	const url = request.nextUrl.clone()
	url.pathname = '/api/md/handle'
	url.search = ''
	return NextResponse.rewrite(url, {request: {headers}})
}

export const config = {
	matcher: ['/:path*'],
}
