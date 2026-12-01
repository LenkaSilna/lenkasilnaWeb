import {defineConfig, devices} from '@playwright/test'

const PORT = Number(process.env.E2E_PORT ?? 4321)

export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	forbidOnly: Boolean(process.env.CI),
	retries: process.env.CI ? 1 : 0,
	reporter: [['list'], ['html', {open: 'never'}]],
	use: {
		baseURL: `http://localhost:${PORT}`,
		locale: 'en-US',
		trace: 'retain-on-failure',
	},
	projects: [
		{name: 'desktop-chromium', use: {...devices['Desktop Chrome']}},
		{name: 'mobile-chromium', use: {...devices['Pixel 7']}},
		{
			name: 'firefox-smoke',
			use: {...devices['Desktop Firefox']},
			grep: /@smoke/,
		},
		{
			name: 'webkit-smoke',
			use: {...devices['Desktop Safari']},
			grep: /@smoke/,
		},
	],
	webServer: {
		command: `pnpm exec next start -p ${PORT}`,
		url: `http://localhost:${PORT}`,
		reuseExistingServer: false,
		// Blank mail settings override local env files: tests never send mail.
		env: {
			RESEND_API_KEY: '',
			RESEND_FROM_EMAIL: '',
			CONTACT_TO_EMAIL: '',
		},
	},
})
