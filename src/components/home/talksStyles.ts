import styled from 'styled-components'

export const Entries = styled.ol`
	list-style: none;
	margin: 0;
	padding: 0;
`

export const Entry = styled.li`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-sm);
	position: relative;
	padding: var(--space-lg) 0;
	border-top: 1px solid var(--color-border);

	&:last-child {
		border-bottom: 1px solid var(--color-border);
	}

	h3 {
		margin: 0 0 var(--space-xs);
		font-size: clamp(1.25rem, 2.6vw, 1.625rem);
		line-height: 1.3;
		letter-spacing: -0.015em;
		overflow-wrap: break-word;
	}

	h3 a {
		color: inherit;
		text-decoration: none;
	}

	h3 a > span[aria-hidden] {
		color: var(--color-accent);
	}

	h3 a:hover {
		color: var(--color-accent);
	}

	p + p {
		max-width: 56ch;
		margin: var(--space-sm) 0 0;
		line-height: 1.7;
	}

	@media (min-width: 900px) {
		grid-template-columns: 15rem minmax(0, 1fr);
		column-gap: 3rem;
	}
`

/** Type and date of an entry */
export const Aside = styled.p`
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	align-content: start;
	gap: var(--space-xs) var(--space-md);
	margin: 0;

	/* The anchor takes no space in the row */
	span[id] {
		position: absolute;
		top: 0;
	}

	span:not([id]) {
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	time {
		font-family: var(--font-serif);
		font-size: 1.125rem;
		font-style: italic;
		color: var(--color-accent);
	}

	@media (min-width: 900px) {
		flex-direction: column;
	}
`

export const Meta = styled.p`
	margin: 0;
	font-size: 0.875rem;
	color: var(--color-text-muted);
`

export const Player = styled.iframe`
	display: block;
	max-width: 40rem;
	margin-top: var(--space-md);
	border: 0;
	border-radius: 12px;
`
