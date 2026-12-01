import styled from 'styled-components'

export const Feature = styled.a`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-md);
	padding: clamp(1.5rem, 4vw, 3rem);
	border-radius: 16px;
	background: var(--color-tint);
	color: inherit;
	text-decoration: none;

	h3 {
		margin: 0 0 var(--space-sm);
		font-size: clamp(1.5rem, 3.5vw, 2.25rem);
		line-height: 1.2;
		letter-spacing: -0.02em;
		overflow-wrap: break-word;
	}

	h3 span {
		color: var(--color-accent);
	}

	p:last-child {
		max-width: 56ch;
		margin: var(--space-md) 0 0;
		line-height: 1.7;
	}

	&:hover h3 {
		color: var(--color-accent);
	}

	@media (min-width: 900px) {
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: 3rem;
	}
`

export const FeatureDate = styled.time`
	font-family: var(--font-serif);
	font-size: 1.25rem;
	font-style: italic;
	color: var(--color-accent);
`

export const Meta = styled.p`
	margin: 0;
	font-size: 0.875rem;
	color: var(--color-text-muted);
`

export const Episodes = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
	gap: 2.5rem;
	margin-top: 3rem;
`

export const Episode = styled.div`
	display: flex;
	flex-direction: column;
	gap: var(--space-sm);
	font-size: 0.9375rem;
`

export const Player = styled.iframe`
	border: 0;
	border-radius: 12px;
`

export const Articles = styled.p`
	margin: 3rem 0 0;
	line-height: 1.7;
`
