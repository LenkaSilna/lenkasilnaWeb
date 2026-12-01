import styled from 'styled-components'

export const Anchor = styled.span.attrs({'aria-hidden': true})`
	display: block;
	scroll-margin-top: var(--nav-height);
`

export const TextLink = styled.a`
	color: var(--color-accent);
	text-underline-offset: 3px;
	overflow-wrap: anywhere;
`

export const CardGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
	gap: var(--space-lg);
`

export const Card = styled.article`
	display: flex;
	flex-direction: column;
	gap: var(--space-md);
	background: var(--color-surface);
	border: 1px solid var(--color-border);
	border-radius: var(--radius-md);
	padding: var(--space-lg);
	line-height: 1.6;

	p {
		margin: 0;
	}
`

export const CardTitle = styled.h3`
	margin: 0;
	font-size: 1.0625rem;
	overflow-wrap: break-word;
`

export const Definition = styled.dl`
	margin: 0;

	dt {
		font-size: 0.8125rem;
		color: var(--color-text-muted);
	}

	dd {
		margin: 0 0 var(--space-sm);
	}
`
