import styled from 'styled-components'

/* Shared pieces of the editorial direction: bands, numbered headings. */

export const EditorialSection = styled.section.withConfig({
	shouldForwardProp: (prop) => prop !== '$tinted',
})<{$tinted?: boolean}>`
	padding: clamp(4rem, 10vw, 7.5rem) 0;
	scroll-margin-top: var(--nav-height);

	/* Full-width background without leaving the content column */
	${({$tinted}) =>
		$tinted &&
		`
		background: var(--color-tint);
		box-shadow: 0 0 0 100vmax var(--color-tint);
		clip-path: inset(0 -100vmax);
	`}
`

export const Kicker = styled.p`
	display: flex;
	align-items: baseline;
	gap: var(--space-md);
	margin: 0 0 var(--space-lg);
	font-size: 0.8125rem;
	font-weight: 600;
	letter-spacing: 0.14em;
	text-transform: uppercase;
	color: var(--color-text-muted);

	span {
		font-family: var(--font-serif);
		font-size: 1.125rem;
		font-style: italic;
		letter-spacing: 0;
		color: var(--color-accent);
	}
`

export const Lead = styled.p`
	max-width: 34ch;
	margin: var(--space-lg) 0 0;
	font-family: var(--font-serif);
	font-size: clamp(1.25rem, 2.4vw, 1.625rem);
	font-style: italic;
	line-height: 1.45;
`

export const Body = styled.div`
	margin-top: clamp(2.5rem, 6vw, 4rem);
`

/** Heading on the left, content on the right */
export const Split = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: clamp(2.5rem, 6vw, 5rem);

	@media (min-width: 900px) {
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		align-items: start;
	}
`

export const DisplayTitle = styled.h2`
	margin: 0;
	font-size: clamp(2.125rem, 5.5vw, 3.75rem);
	line-height: 1.08;
	letter-spacing: -0.03em;
	text-wrap: balance;
	overflow-wrap: break-word;
	hyphens: auto;
`
