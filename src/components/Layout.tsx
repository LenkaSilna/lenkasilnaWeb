import React from 'react'
import styled from 'styled-components'
import {useTranslation} from '../localization'
import {useLanguage} from '../context/useLanguage'
import {CV_PATH, PROFILE_LINKS, swTesterUrl} from '../data/site'
import {publicLabProjects} from './home/labData'
import NavBar from './NavBar'
import {LinkedInIcon} from './icons'
import VersionBadge from './VersionBadge'

interface LayoutProps {
	children: React.ReactNode
}

const Container = styled.div`
	display: flex;
	flex-direction: column;
	min-height: 100vh;
`

const SkipLink = styled.a`
	position: absolute;
	left: var(--space-md);
	top: var(--space-sm);
	z-index: 300;
	padding: var(--space-sm) var(--space-md);
	background: var(--color-accent);
	color: var(--color-on-accent);
	border-radius: var(--radius-sm);
	transform: translateY(-200%);

	&:focus {
		transform: translateY(0);
	}
`

const Content = styled.main`
	width: 100%;
	max-width: 1200px;
	margin: 0 auto;
	padding: var(--space-lg) var(--space-md);

	@media (min-width: 768px) {
		padding: var(--space-xl) var(--space-lg);
	}
`

const Footer = styled.footer`
	width: 100%;
	padding: var(--space-md) var(--space-lg);
	font-size: 0.8rem;
	color: var(--color-text-muted);
	border-top: 1px solid var(--color-border);
	margin-top: auto;
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: var(--space-sm);
`

const FooterLinks = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: var(--space-md);
`

const FooterLink = styled.a`
	color: var(--color-text-muted);
	text-decoration: none;
	display: flex;
	align-items: center;
	gap: var(--space-xs);
	transition: color var(--transition-fast);

	&:hover {
		color: var(--color-text);
	}
`

const Layout: React.FC<LayoutProps> = ({children}) => {
	const {t} = useTranslation()
	const {lang} = useLanguage()

	const navLinks = [
		{href: '/#about', label: t('nav.about')},
		{href: '/#expertise', label: t('nav.expertise')},
		{href: '/#experience', label: t('nav.experience')},
		...(publicLabProjects.length > 0
			? [{href: '/#lab', label: t('nav.lab')}]
			: []),
		{href: '/#talks', label: t('nav.talks')},
		{href: '/#contact', label: t('nav.contact')},
	]

	return (
		<Container>
			<SkipLink href="#main">{t('nav.skip')}</SkipLink>
			<NavBar links={navLinks} />
			<Content id="main" tabIndex={-1}>
				{children}
			</Content>
			<Footer>
				<span lang="cs">
					© {new Date().getFullYear()} Lenka Silná · IČO 74243764 ·
					Fyzická osoba zapsaná v živnostenském rejstříku, Městský
					úřad Rakovník
				</span>
				<FooterLinks>
					<FooterLink
						href={swTesterUrl(lang)}
						target="_blank"
						rel="noopener noreferrer"
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M4 7h16" />
							<path d="M4 12h10" />
							<path d="M4 17h7" />
							<circle cx="18" cy="17" r="3" />
						</svg>
						sw-tester.cz
					</FooterLink>
					<FooterLink
						href={PROFILE_LINKS.linkedin}
						target="_blank"
						rel="noopener noreferrer"
					>
						<LinkedInIcon />
						LinkedIn
					</FooterLink>
					<FooterLink
						href={PROFILE_LINKS.github}
						target="_blank"
						rel="noopener noreferrer"
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
						>
							<path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
						</svg>
						GitHub
					</FooterLink>
					<FooterLink
						href={CV_PATH}
						download
						aria-label={t('footer.cvLabel')}
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
							<polyline points="14 2 14 8 20 8" />
							<line x1="12" y1="12" x2="12" y2="18" />
							<polyline points="9 15 12 18 15 15" />
						</svg>
						{t('footer.cv')}
					</FooterLink>
				</FooterLinks>
			</Footer>
			<VersionBadge />
		</Container>
	)
}

export default Layout
