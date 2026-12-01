import Document, {
	Html,
	Head,
	Main,
	NextScript,
	DocumentContext,
} from 'next/document'
import {ServerStyleSheet} from 'styled-components'
import {buildLanguageRedirectScript} from '../localization/languageDetection'

class MyDocument extends Document {
	static async getInitialProps(ctx: DocumentContext) {
		const sheet = new ServerStyleSheet()
		const originalRenderPage = ctx.renderPage

		try {
			ctx.renderPage = () =>
				originalRenderPage({
					enhanceApp: (App) => (props) =>
						sheet.collectStyles(<App {...props} />),
				})

			const initialProps = await Document.getInitialProps(ctx)
			return {
				...initialProps,
				styles: (
					<>
						{initialProps.styles}
						{sheet.getStyleElement()}
					</>
				),
			}
		} finally {
			sheet.seal()
		}
	}

	render() {
		return (
			<Html
				lang={this.props.__NEXT_DATA__.locale}
				suppressHydrationWarning
			>
				<Head>
					<script
						dangerouslySetInnerHTML={{
							__html: buildLanguageRedirectScript(),
						}}
					/>
					<link
						rel="icon"
						href="/images/favicon.svg"
						type="image/svg+xml"
					/>
					<link rel="shortcut icon" href="/images/vite.ico" />
					<meta
						name="viewport"
						content="width=device-width, initial-scale=1.0"
					/>
					<meta name="theme-color" content="#242424" />
					{/* <script
						defer
						src="https://cloud.umami.is/script.js"
						data-website-id="a179e40d-9c25-41bc-87b2-32755a09275a"
					/> */}
				</Head>
				<body>
					<Main />
					<NextScript />
				</body>
			</Html>
		)
	}
}

export default MyDocument
