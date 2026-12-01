import styled from 'styled-components'

export const AboutGrid = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-xl);

	@media (min-width: 900px) {
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 5rem;
		align-items: start;
	}
`

export const AboutText = styled.div`
	/* The text starts lower than the heading: deliberate asymmetry */
	@media (min-width: 900px) {
		padding-top: 6.5rem;
	}

	p {
		max-width: 56ch;
		margin: 0;
		line-height: 1.75;
		color: var(--color-text-muted);
	}

	p:first-child {
		max-width: 34ch;
		font-size: clamp(1.25rem, 2.4vw, 1.75rem);
		line-height: 1.5;
		letter-spacing: -0.01em;
		color: var(--color-text);
	}

	p + p {
		margin-top: var(--space-xl);
		padding-left: var(--space-lg);
		border-left: 2px solid var(--color-accent);
	}
`
