import styled from 'styled-components'

interface BridgeBannerProps {
	className?: string
	title: string
	text: string
	ctaLabel: string
	/** Announced to screen readers: the link opens in a new tab */
	ctaHint: string
	href: string
	id?: string
}

export const BridgeBannerSection = styled.section`
	padding: clamp(3.5rem, 8vw, 6rem) 0;
	scroll-margin-top: var(--nav-height);
`

const Root = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: var(--space-xl);
	padding-left: var(--space-lg);
	border-left: 3px solid var(--color-accent);
`

const Content = styled.div``

const Title = styled.h2`
	margin: 0 0 var(--space-sm);
	font-family: var(--font-serif);
	font-size: clamp(1.625rem, 4vw, 2.5rem);
	font-style: italic;
	font-weight: 400;
	line-height: 1.25;
`

const Text = styled.p`
	margin: 0;
	max-width: 60ch;
	line-height: 1.7;
	color: var(--color-text-muted);
`

const Actions = styled.div`
	display: flex;
	align-items: center;
`

const CTA = styled.a`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: var(--space-sm);
	padding: 0.85rem 1.35rem;
	border-radius: 999px;
	background: var(--color-accent);
	color: var(--color-on-accent);
	font-size: 0.9375rem;
	font-weight: 600;
	text-decoration: none;
	transition:
		transform var(--transition-fast),
		background-color var(--transition-fast),
		box-shadow var(--transition-fast);

	&:hover {
		transform: translateY(-1px);
		background: var(--color-accent-hover);
		box-shadow: 0 10px 24px rgba(0, 102, 204, 0.22);
	}
`

const BridgeBanner = ({
	className,
	title,
	text,
	ctaLabel,
	ctaHint,
	href,
	id,
}: BridgeBannerProps) => {
	return (
		<Root className={className}>
			<Content>
				<Title id={id}>{title}</Title>
				<Text>{text}</Text>
			</Content>
			<Actions>
				<CTA
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${ctaLabel} (${ctaHint})`}
				>
					{ctaLabel}
				</CTA>
			</Actions>
		</Root>
	)
}

export default BridgeBanner
